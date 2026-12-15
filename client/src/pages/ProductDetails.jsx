import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, TrendingDown } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../services/api";

const money=(n,c="INR")=>new Intl.NumberFormat("en-IN",{style:"currency",currency:c,maximumFractionDigits:0}).format(Number(n||0));
export default function ProductDetails(){
  const {id}=useParams();const [product,setProduct]=useState(null);const [history,setHistory]=useState([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
  useEffect(()=>{Promise.all([api.get(`/products/${id}`),api.get(`/products/${id}/history`)]).then(([p,h])=>{setProduct(p.data.product);setHistory(h.data.history||[]);}).catch(e=>setError(e.response?.data?.message||"Could not load product details.")).finally(()=>setLoading(false));},[id]);
  if(loading)return <div className="loading-screen">Loading product...</div>;
  if(error||!product)return <div className="page"><div className="alert-error">{error||"Product not found."}</div><Link to="/products" className="text-link"><ArrowLeft size={16}/> Back to products</Link></div>;
  const chart=history.map(h=>({date:new Date(h.recordedAt).toLocaleString(),price:Number(h.price)}));
  return <div className="page">
    <Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to products</Link>
    <header className="page-header detail-header"><div><p className="eyebrow">PRODUCT DETAILS</p><h1>{product.title}</h1><p className="muted">{product.store} · Added {new Date(product.createdAt).toLocaleDateString()}</p></div><a className="button button-secondary" href={product.productUrl} target="_blank" rel="noreferrer">Open product <ExternalLink size={16}/></a></header>
    <section className="stats-grid detail-stats">
      <article className="stat-card"><div className="stat-top">Current price</div><strong className="stat-value">{money(product.currentPrice,product.currency)}</strong><p>Latest recorded price</p></article>
      <article className="stat-card"><div className="stat-top">Target price</div><strong className="stat-value">{money(product.targetPrice,product.currency)}</strong><p>Your desired price</p></article>
      <article className="stat-card"><div className="stat-top">Price difference</div><strong className="stat-value">{money(Math.abs(product.currentPrice-product.targetPrice),product.currency)}</strong><p>{product.currentPrice<=product.targetPrice?"Target reached":"Amount above target"}</p></article>
    </section>
    <section className="panel chart-panel"><div className="section-heading"><div><h2><TrendingDown size={19}/> Price history</h2><p>Recorded price changes over time.</p></div></div>
      {chart.length===0?<div className="empty-state">No price history available yet.</div>:<div className="chart-area"><ResponsiveContainer width="100%" height="100%"><LineChart data={chart}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date"/><YAxis domain={["auto","auto"]} tickFormatter={v=>money(v,product.currency)}/><Tooltip formatter={v=>money(v,product.currency)}/><Line type="monotone" dataKey="price" stroke="#2d6a3b" strokeWidth={3} dot={{r:4}} activeDot={{r:6}}/></LineChart></ResponsiveContainer></div>}
    </section>
    <section className="panel"><div className="section-heading"><div><h2>Price records</h2><p>All recorded price entries.</p></div></div><div className="table-wrap"><table><thead><tr><th>RECORDED AT</th><th>PRICE</th></tr></thead><tbody>{history.map(h=><tr key={h._id}><td>{new Date(h.recordedAt).toLocaleString()}</td><td>{money(h.price,h.currency)}</td></tr>)}</tbody></table></div></section>
  </div>;
}
