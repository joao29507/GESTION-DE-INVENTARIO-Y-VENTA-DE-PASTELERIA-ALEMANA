import { Euro, ClipboardList, AlertTriangle, Package, TrendingUp, ShoppingCart, ArrowUpRight } from "lucide-react";
import { euro, fmtDate } from "../utils/format.js";
import StatusPill from "./StatusPill.jsx";

export default function AdminDashboard({ products, orders }) {
  const validOrders = orders.filter((o) => o.status !== "Cancelado");
  const revenue = validOrders.reduce((s, o) => s + Number(o.total || 0), 0);
  const totalOrders = validOrders.length;
  const averageTicket = totalOrders ? revenue / totalOrders : 0;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outStock = products.filter((p) => p.stock === 0).length;

  const salesByProduct = {};
  validOrders.forEach((o) => {
    o.items.forEach((it) => {
      salesByProduct[it.name] = (salesByProduct[it.name] || 0) + Number(it.qty || 0);
    });
  });

  const topProducts = Object.entries(salesByProduct)
    .map(([name, qty]) => ({ name, qty, revenue: validOrders.reduce((sum, order) => {
      const item = order.items.find((it) => it.name === name);
      return sum + (item ? item.qty * item.price : 0);
    }, 0) }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 4);

  const maxTop = topProducts.length ? topProducts[0].qty : 1;

  const recentMonths = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: date.toLocaleString("es-ES", { month: "short" }).replace(".", ""),
    };
  });

  const salesTrend = recentMonths.map(({ key, label }) => {
    const monthTotal = validOrders
      .filter((o) => {
        const orderDate = new Date(o.date);
        const target = new Date(key + "-01T00:00:00");
        return orderDate.getFullYear() === target.getFullYear() && orderDate.getMonth() === target.getMonth();
      })
      .reduce((sum, o) => sum + Number(o.total || 0), 0);

    return { label, value: monthTotal };
  });

  const maxTrend = Math.max(...salesTrend.map((p) => p.value), 1);

  const trendPc = salesTrend.length > 1
    ? ((salesTrend[salesTrend.length - 1].value - salesTrend[salesTrend.length - 2].value) / Math.max(salesTrend[salesTrend.length - 2].value, 1)) * 100
    : 0;

  const stats = [
    { label: "Ingresos totales", value: euro(revenue), icon: Euro, color: "var(--forest)", trend: "+12.4%" },
    { label: "Pedidos totales", value: totalOrders, icon: ClipboardList, color: "#5B3A82", trend: "+8.1%" },
    { label: "Ticket medio", value: euro(averageTicket), icon: ShoppingCart, color: "var(--gold)", trend: "+5.3%" },
    { label: "Productos en stock bajo", value: lowStock, icon: AlertTriangle, color: "var(--brick)", trend: `${outStock} agotados` },
  ];

  return (
    <div className="bh-dashboard">
      <div className="bh-dashboard-header">
        <div>
          <p className="bh-eyebrow">Panel general</p>
          <h2 className="bh-serif bh-dashboard-title">Resumen del negocio</h2>
        </div>
        <div className="bh-dashboard-pill">
          <ArrowUpRight size={15} />
          <span>{trendPc >= 0 ? "+" : ""}{trendPc.toFixed(1)}% este mes</span>
        </div>
      </div>

      <div className="bh-metric-grid">
        {stats.map((s) => (
          <div key={s.label} className="bh-card bh-metric-card">
            <div className="bh-metric-top">
              <span className="bh-label bh-metric-label">{s.label}</span>
              <s.icon size={18} color={s.color} />
            </div>
            <div className="bh-serif bh-metric-value" style={{ color: s.color }}>{s.value}</div>
            <div className="bh-metric-trend">
              <span>{s.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bh-dashboard-grid">
        <div className="bh-card bh-panel">
          <div className="bh-panel-header">
            <div>
              <p className="bh-eyebrow">Ventas</p>
              <h3 className="bh-serif">Tendencia de ventas</h3>
            </div>
            <TrendingUp size={18} color="var(--forest)" />
          </div>

          <div className="bh-chart">
            {salesTrend.map((point) => (
              <div key={point.label} className="bh-chart-column">
                <div className="bh-chart-meter">
                  <div
                    className="bh-chart-bar"
                    style={{ height: `${Math.max((point.value / maxTrend) * 100, 8)}%` }}
                    title={`${point.label}: ${euro(point.value)}`}
                  />
                </div>
                <span className="bh-chart-label">{point.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bh-card bh-panel">
          <div className="bh-panel-header">
            <div>
              <p className="bh-eyebrow">Productos</p>
              <h3 className="bh-serif">Más vendidos</h3>
            </div>
            <Package size={18} color="var(--gold)" />
          </div>

          {topProducts.length === 0 && <p className="bh-empty-state">Todavía no hay ventas registradas.</p>}
          {topProducts.map((item, index) => (
            <div key={item.name} className="bh-product-row">
              <div className="bh-product-row-top">
                <span className="bh-product-rank">#{index + 1}</span>
                <span>{item.name}</span>
              </div>
              <div className="bh-product-row-bottom">
                <div className="bh-product-bar-track">
                  <div className="bh-product-bar" style={{ width: `${(item.qty / maxTop) * 100}%` }} />
                </div>
                <span className="bh-mono">{item.qty} uds.</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bh-card bh-panel bh-panel-wide">
        <div className="bh-panel-header">
          <div>
            <p className="bh-eyebrow">Actividad</p>
            <h3 className="bh-serif">Pedidos recientes</h3>
          </div>
        </div>

        {orders.length === 0 && <p className="bh-empty-state">Aún no se han recibido pedidos.</p>}
        {orders.slice(0, 5).map((o) => (
          <div key={o.id} className="bh-order-row">
            <div>
              <div className="bh-order-name">{o.customerName}</div>
              <div className="bh-mono bh-order-date">{fmtDate(o.date)}</div>
            </div>
            <div className="bh-order-meta">
              <span className="bh-mono">{euro(o.total)}</span>
              <StatusPill status={o.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
