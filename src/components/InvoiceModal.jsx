import { X } from "lucide-react";
import { euro, fmtDate } from "../utils/format.js";
import StatusPill from "./StatusPill.jsx";

export default function InvoiceModal({ order, onClose }) {
  if (!order) return null;

  const itemCount = order.items.reduce((sum, it) => sum + Number(it.qty || 0), 0);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(22, 18, 12, 0.56)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div
        className="bh-ticket"
        style={{
          width: "min(560px, 100%)",
          padding: 20,
          position: "relative",
          background: "#fffaf0",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "#6f5838",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Cerrar factura"
        >
          <X size={18} />
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
          <div>
            <div className="bh-eyebrow" style={{ marginBottom: 4 }}>Factura</div>
            <div className="bh-serif" style={{ fontSize: 28, fontWeight: 700 }}>#{order.invoiceId || order.id.slice(-6).toUpperCase()}</div>
          </div>
          <StatusPill status={order.status} />
        </div>

        <div style={{ borderTop: "1px dashed #cbb98a", borderBottom: "1px dashed #cbb98a", padding: "12px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
            <span style={{ color: "#8a7a54" }}>Cliente</span>
            <strong>{order.customerName}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
            <span style={{ color: "#8a7a54" }}>Fecha</span>
            <strong className="bh-mono">{fmtDate(order.date)}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#8a7a54" }}>Productos</span>
            <strong>{itemCount} uds.</strong>
          </div>
        </div>

        <div style={{ paddingTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
          {order.items.map((it) => (
            <div key={it.productId} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
              <span>
                {it.qty} × {it.name}
              </span>
              <span className="bh-mono">{euro(it.qty * it.price)}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px dashed #cbb98a", marginTop: 16, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 700, fontSize: 16 }}>
          <span>Total</span>
          <span className="bh-mono" style={{ color: "var(--forest)" }}>{euro(order.total)}</span>
        </div>
      </div>
    </div>
  );
}
