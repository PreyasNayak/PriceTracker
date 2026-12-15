import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Target, Bell, Wallet, Plus, ArrowUpRight } from "lucide-react";
import api from "../services/api";

const money = (n, currency = "INR") => new Intl.NumberFormat("en-IN", {
  style: "currency", currency, maximumFractionDigits: 0
}).format(Number(n || 0));

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/products"), api.get("/alerts")])
      .then(([p, a]) => {
        setProducts(p.data.products || []);
        setUnread(a.data.unreadCount || 0);
      })
      .catch(e => setError(e.response?.data?.message || "Could not load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen">Loading your dashboard...</div>;

  const reached = products.filter(p => Number(p.currentPrice) <= Number(p.targetPrice)).length;
  const savings = products.reduce((sum,p) => sum + Math.max(Number(p.currentPrice)-Number(p.targetPrice),0),0);
  const stats = [
    { label:"Tracked products", value:products.length, note:"Products in your account", icon:Package },
    { label:"Targets reached", value:reached, note:"At or below target price", icon:Target },
    { label:"Unread alerts", value:unread, note:"Notifications waiting", icon:Bell },
    { label:"Potential savings", value:money(savings), note:"Current price minus target", icon:Wallet }
  ];

  return <div className="page">
    <header className="page-header">
      <div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Track prices. Make smarter buying decisions.</p></div>
      <Link className="button button-primary" to="/products/new"><Plus size={17}/> Add product</Link>
    </header>
    {error && <div className="alert-error">{error}</div>}
    <section className="stats-grid">
      {stats.map(({label,value,note,icon:Icon}) => <article className="stat-card" key={label}>
        <div className="stat-top"><span>{label}</span><Icon size={19}/></div><strong className="stat-value">{value}</strong><p>{note}</p>
      </article>)}
    </section>
    <section className="panel">
      <div className="section-heading"><div><h2>Recently tracked</h2><p>Your latest products and target prices.</p></div><Link className="text-link" to="/products">View all <ArrowUpRight size={15}/></Link></div>
      {products.length===0 ? <div className="empty-state"><Package size={30}/><h3>No products yet</h3><p>Add a product to start tracking its price.</p><Link className="button button-primary" to="/products/new"><Plus size={16}/> Add your first product</Link></div> :
      <div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>STORE</th><th>CURRENT PRICE</th><th>TARGET PRICE</th><th>STATUS</th><th></th></tr></thead><tbody>
        {products.slice(0,6).map(p=><tr key={p._id}><td><Link className="table-product" to={`/products/${p._id}`}>{p.title}</Link></td><td>{p.store}</td><td>{money(p.currentPrice,p.currency)}</td><td>{money(p.targetPrice,p.currency)}</td><td><span className={`status ${p.currentPrice<=p.targetPrice?"status-reached":"status-tracking"}`}>{p.currentPrice<=p.targetPrice?"Target reached":"Tracking"}</span></td><td><Link className="text-link" to={`/products/${p._id}`}>Details</Link></td></tr>)}
      </tbody></table></div>}
    </section>
  </div>;
}
