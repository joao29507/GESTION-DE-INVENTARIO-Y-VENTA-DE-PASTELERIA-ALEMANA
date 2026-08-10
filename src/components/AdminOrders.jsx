import { useState } from "react";
import { ReceiptText } from "lucide-react";
import { STATUSES } from "../data/constants.js";
import { euro, fmtDate } from "../utils/format.js";
import StatusPill from "./StatusPill.jsx";
import InvoiceModal from "./InvoiceModal.jsx";

export default function AdminOrders({ orders, onUpdateStatus }) {
  const [filter, setFilter] = useState("Todos");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const filtered = filter === "Todos" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div style={{ padding: 26, maxWidth: 1180, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
        <h2 className="bh-serif" style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>Pedidos</h2>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Todos", ...STATUSES].map((s) => (
            <div key={s} className={`bh-chip${filter === s ? " active" : ""}`} onClick={() => setFilter(s)}>{s}</div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.length === 0 && <p style={{ color: "#8a7a54", fontSize: 13.5 }}>No hay pedidos en esta categoría.</p>}
        {filtered.map((o) => {
          const itemCount = o.items.reduce((sum, it) => sum + it.qty, 0);
          return (
            <div key={o.id} className="bh-ticket" style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{o.customerName}</div>
                  <div className="bh-mono" style={{ fontSize: 11.5, color: "#8a7a54" }}>
                    {o.invoiceId || `Factura #${o.id.slice(-6).toUpperCase()}`} · {fmtDate(o.date)} · {itemCount} productos
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <div className="bh-mono" style={{ fontSize: 14, fontWeight: 700, color: "var(--forest)" }}>{euro(o.total)}</div>
                  <StatusPill status={o.status} />
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(o)}
                    className="bh-btn bh-btn-secondary"
                    style={{ padding: "6px 10px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    <ReceiptText size={14} />
                    Ver factura
                  </button>
                  <select
                    className="bh-input bh-focus"
                    style={{ width: 150, padding: "6px 8px", minHeight: 34 }}
                    value={o.status}
                    onChange={(e) => onUpdateStatus(o.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ borderTop: "1px dashed #cbb98a", marginTop: 12, paddingTop: 10, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {o.items.map((it) => (
                  <span
                    key={it.productId}
                    className="bh-mono"
                    style={{
                      fontSize: 11.5,
                      color: "#6b5c3f",
                      background: "#f6eed7",
                      border: "1px solid #e9d6a0",
                      padding: "5px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {it.qty} × {it.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <InvoiceModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
}
