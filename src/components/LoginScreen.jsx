import { useState } from "react";
import { Loader2 } from "lucide-react";
import { STORE_NAME, TAGLINE } from "../data/constants.js";

export default function LoginScreen({ onLogin, onRegister }) {
  const [busy, setBusy] = useState(false);

  async function selectRole(role) {
    setBusy(true);
    if (role === "admin") {
      await onLogin("admin", "admin123");
    } else {
      const tempName = "Vendedor";
      const tempUser = `vendedor_${Date.now()}`;
      const tempPass = "vendedor123";
      const success = await onRegister(tempUser, tempPass, tempName);
      if (!success) {
        await onLogin(tempUser, tempPass);
      }
    }
    setBusy(false);
  }

  return (
    <div className="bh-root" style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{
          flex: "1 1 46%",
          background: "linear-gradient(160deg, var(--forest) 0%, var(--forest-dark) 100%)",
          color: "var(--parchment-light)",
          padding: "56px 48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: "100vh",
        }}
      >
        <div>
          <div className="bh-logo" style={{ fontSize: 40, lineHeight: 1 }}>{STORE_NAME}</div>
          <div className="bh-mono" style={{ fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", opacity: .75, marginTop: 10 }}>{TAGLINE}</div>
        </div>

        <div>
          <div style={{ display: "inline-block", transform: "rotate(-4deg)" }}>
            <div
              className="bh-mono"
              style={{
                border: "3px solid var(--gold-light)",
                color: "var(--gold-light)",
                borderRadius: 8,
                padding: "10px 18px",
                fontWeight: 700,
                letterSpacing: ".1em",
                fontSize: 13,
                textTransform: "uppercase",
              }}
            >
              Ofenfrisch · Seit 1987
            </div>
          </div>
          <p className="bh-serif" style={{ fontSize: 26, lineHeight: 1.4, marginTop: 28, maxWidth: 420, fontWeight: 500, fontStyle: "italic" }}>
            "Cada Torte, cada Brezel, horneado como en la Selva Negra."
          </p>
        </div>

        <div className="bh-mono" style={{ fontSize: 12, opacity: .6 }}>
          Sistema de gestión de inventario y ventas
        </div>
      </div>

      <div style={{ flex: "1 1 54%", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          <h2 className="bh-serif" style={{ fontSize: 32, fontWeight: 700, marginBottom: 10 }}>Selecciona tu perfil</h2>
          <p style={{ fontSize: 14, color: "#6b5c3f", marginBottom: 22 }}>
            Elige el acceso que necesitas para gestionar la pastelería.
          </p>

          <div style={{ display: "grid", gap: 14 }}>
            <button
              className="bh-btn bh-btn-primary bh-focus"
              onClick={() => selectRole("admin")}
              disabled={busy}
              style={{ padding: "18px 18px", justifyContent: "space-between", fontSize: 18 }}
            >
              <span>Admin</span>
              <span className="bh-mono" style={{ fontSize: 12, opacity: 0.8 }}>Gestión completa</span>
            </button>

            <button
              className="bh-btn bh-btn-gold bh-focus"
              onClick={() => selectRole("vendedor")}
              disabled={busy}
              style={{ padding: "18px 18px", justifyContent: "space-between", fontSize: 18 }}
            >
              <span>Vendedor</span>
              <span className="bh-mono" style={{ fontSize: 12, opacity: 0.8 }}>Ventas y stock</span>
            </button>
          </div>

          <div
            className="bh-mono"
            style={{ marginTop: 26, fontSize: 11.5, color: "#8a7a54", background: "#efe3c2", padding: "10px 12px", borderRadius: 4, border: "1px dashed #cbb98a" }}
          >
            Acceso directo: <b>Admin</b> usa la cuenta maestra y <b>Vendedor</b> entra con un perfil rápido de ventas.
          </div>
        </div>
      </div>
    </div>
  );
}
