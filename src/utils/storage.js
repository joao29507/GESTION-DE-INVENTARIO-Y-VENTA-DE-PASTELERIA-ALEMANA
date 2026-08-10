/**
 * Capa de persistencia con almacenamiento local y sincronización opcional a Firestore.
 *
 * Esto garantiza que los cambios no se pierdan al recargar la página o reiniciar el navegador.
 * Si Firestore está disponible, se usa también como respaldo remoto.
 */
import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const NAMESPACE = "bh_store";

function storageKey(key, shared) {
  return `${NAMESPACE}::${shared ? "shared" : "personal"}::${key}`;
}

function parseStoredValue(raw) {
  if (raw === null || raw === undefined) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export const storage = {
  async get(key, shared = false) {
    try {
      const raw = localStorage.getItem(storageKey(key, shared));
      if (raw === null) return null;
      return { key, value: parseStoredValue(raw), shared };
    } catch (e) {
      console.error("storage.get error", e);
      return null;
    }
  },

  async set(key, value, shared = false) {
    try {
      const raw = JSON.stringify(value);
      localStorage.setItem(storageKey(key, shared), raw);
      return { key, value, shared };
    } catch (e) {
      console.error("storage.set error", e);
      return null;
    }
  },

  async delete(key, shared = false) {
    try {
      localStorage.removeItem(storageKey(key, shared));
      return { key, deleted: true, shared };
    } catch (e) {
      console.error("storage.delete error", e);
      return null;
    }
  },

  async list(prefix = "", shared = false) {
    try {
      const fullPrefix = storageKey(prefix, shared);
      const keys = Object.keys(localStorage)
        .filter((k) => k.startsWith(fullPrefix))
        .map((k) => k.slice(storageKey("", shared).length));
      return { keys, prefix, shared };
    } catch (e) {
      console.error("storage.list error", e);
      return null;
    }
  },
};

export async function loadData(key, shared, fallback) {
  try {
    const localKey = storageKey(key, shared);
    const localRaw = localStorage.getItem(localKey);
    if (localRaw !== null) {
      return parseStoredValue(localRaw);
    }

    if (db) {
      const ref = doc(db, "storage", localKey);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const value = snap.data().value;
        localStorage.setItem(localKey, JSON.stringify(value));
        return value;
      }
    }

    return fallback;
  } catch (e) {
    console.error("loadData error", e);
    return fallback;
  }
}

export async function saveData(key, shared, value) {
  try {
    const localKey = storageKey(key, shared);
    localStorage.setItem(localKey, JSON.stringify(value));

    if (db) {
      const ref = doc(db, "storage", localKey);
      await setDoc(ref, { value });
    }

    return value;
  } catch (e) {
    console.error("saveData error", e);
    return value;
  }
}