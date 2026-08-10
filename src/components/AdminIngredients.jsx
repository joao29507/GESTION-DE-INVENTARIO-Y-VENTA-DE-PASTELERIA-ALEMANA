import { useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import StockStamp from "./StockStamp.jsx";
import IngredientFormModal from "./IngredientFormModal.jsx";

export default function AdminIngredients({ ingredients, onSave, onDelete }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const filtered = ingredients.filter((ingredient) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return ingredient.name.toLowerCase().includes(query);
  });

  return (
    <div style={{ padding: 26, maxWidth: 1180, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
        <h2 className="bh-serif" style={{ fontSize: 26, fontWeight: 700 }}>Ingredientes</h2>
        <button className="bh-btn bh-btn-primary bh-focus" onClick={() => setModal({})}>
          <Plus size={16} /> Nuevo ingrediente
        </button>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 260px" }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "#8a7a54" }} />
          <input
            className="bh-input bh-focus"
            style={{ paddingLeft: 36 }}
            placeholder="Buscar ingrediente por nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bh-card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
          <thead>
            <tr style={{ background: "#efe3c2", textAlign: "left" }}>
              {['Ingrediente', 'Unidad', 'Cantidad disponible', 'Cantidad mínima', 'Proveedor', ''].map((h) => (
                <th key={h} style={{ padding: "10px 14px", fontWeight: 700, color: "var(--forest)", fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((ingredient) => (
              <tr key={ingredient.id} style={{ borderTop: "1px solid #eee0bc" }}>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ fontWeight: 700 }}>{ingredient.name}</div>
                </td>
                <td style={{ padding: "10px 14px" }}>{ingredient.unit}</td>
                <td style={{ padding: "10px 14px" }}><StockStamp stock={ingredient.available} /></td>
                <td style={{ padding: "10px 14px" }}>{ingredient.minAlert}</td>
                <td style={{ padding: "10px 14px" }}>{ingredient.proveedor || "—"}</td>
                <td style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>
                  <button className="bh-btn bh-btn-outline bh-btn-sm bh-focus" style={{ marginRight: 6 }} onClick={() => setModal(ingredient)}><Pencil size={13} /></button>
                  <button className="bh-btn bh-btn-danger bh-btn-sm bh-focus" onClick={() => setConfirmDel(ingredient)}><Trash2 size={13} /></button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: 24, textAlign: "center", color: "#8a7a54" }}>No se encontraron ingredientes.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal !== null && (
        <IngredientFormModal
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={(data) => {
            onSave(modal.id ? { ...modal, ...data } : data);
            setModal(null);
          }}
        />
      )}

      {confirmDel && (
        <div className="bh-modal-backdrop" onClick={() => setConfirmDel(null)}>
          <div className="bh-card" onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 360, padding: 24 }}>
            <h3 className="bh-serif" style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>¿Eliminar ingrediente?</h3>
            <p style={{ fontSize: 13.5, color: "#6b5c3f", marginBottom: 18 }}>
              Esta acción eliminará <b>{confirmDel.name}</b> del inventario de ingredientes de forma permanente.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="bh-btn bh-btn-outline bh-focus" style={{ flex: 1 }} onClick={() => setConfirmDel(null)}>Cancelar</button>
              <button
                className="bh-btn bh-focus"
                style={{ flex: 1, background: "var(--brick)", color: "var(--cream)" }}
                onClick={() => {
                  onDelete(confirmDel.id);
                  setConfirmDel(null);
                }}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
