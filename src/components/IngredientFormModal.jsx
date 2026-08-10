import { useState } from "react";
import { X } from "lucide-react";

const UNIT_OPTIONS = ["kg", "g", "l", "ml", "unidad"];

export default function IngredientFormModal({ initial, onClose, onSave }) {
  const initialForm = initial || {
    name: "",
    unit: "kg",
    available: "",
    minAlert: "",
    proveedor: "",
  };

  const [form, setForm] = useState(initialForm);

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e) {
    e.preventDefault();

    const available = Number(form.available);
    const minAlert = Number(form.minAlert);

    if (available < 0 || minAlert < 0) {
      return;
    }

    onSave({
      ...form,
      available,
      minAlert,
    });
  }

  return (
    <div className="bh-modal-backdrop" onClick={onClose}>
      <form className="bh-card" onClick={(e) => e.stopPropagation()} onSubmit={submit} style={{ width: "100%", maxWidth: 460, padding: 26, maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h3 className="bh-serif" style={{ fontSize: 20, fontWeight: 700 }}>{initial ? "Editar ingrediente" : "Nuevo ingrediente"}</h3>
          <X size={20} style={{ cursor: "pointer" }} onClick={onClose} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label className="bh-label">Nombre</label>
            <input className="bh-input bh-focus" required value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label className="bh-label">Unidad</label>
              <select className="bh-input bh-focus" value={form.unit} onChange={(e) => set("unit", e.target.value)}>
                {UNIT_OPTIONS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="bh-label">Proveedor</label>
              <input className="bh-input bh-focus" value={form.proveedor || ""} onChange={(e) => set("proveedor", e.target.value)} placeholder="Opcional" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label className="bh-label">Cantidad disponible</label>
              <input
                className="bh-input bh-focus"
                required
                type="number"
                min="0"
                step="0.01"
                value={form.available}
                onChange={(e) => set("available", e.target.value)}
              />
            </div>

            <div>
              <label className="bh-label">Cantidad mínima</label>
              <input
                className="bh-input bh-focus"
                required
                type="number"
                min="0"
                step="0.01"
                value={form.minAlert}
                onChange={(e) => set("minAlert", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button type="button" className="bh-btn bh-btn-outline bh-focus" style={{ flex: 1 }} onClick={onClose}>Cancelar</button>
          <button type="submit" className="bh-btn bh-btn-primary bh-focus" style={{ flex: 1 }}>Guardar</button>
        </div>
      </form>
    </div>
  );
}
