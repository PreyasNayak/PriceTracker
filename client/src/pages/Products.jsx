import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, Search, ExternalLink, Trash2, Pencil, Package } from "lucide-react";
import api from "../services/api";

const empty = { title:"", productUrl:"", imageUrl:"", store:"", currentPrice:"", targetPrice:"", currency:"INR" };
const money = (n,c="INR") => new Intl.NumberFormat("en-IN",{style:"currency",currency:c,maximumFractionDigits:0}).format(Number(n||0));

export default function Products() {
  const [products,setProducts]=useState([]);
  const [query,setQuery]=useState("");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [form,setForm]=useState(empty);
  const [editing,setEditing]=useState(null);
  const [saving,setSaving]=useState(false);
  const location=useLocation();

  const load=async()=>{try{const r=await api.get("/products");setProducts(r.data.products||[]);}catch(e){setError(e.response?.data?.message||"Could not load products.");}finally{setLoading(false);}};
  useEffect(()=>{load();},[]);
  useEffect(()=>{if(location.pathname.endsWith("/new")){setEditing(null);setForm(empty);}},[location.pathname]);

  const filtered=useMemo(()=>products.filter(p=>`${p.title} ${p.store}`.toLowerCase().includes(query.toLowerCase())),[products,query]);
  const edit=p=>{setEditing(p._id);setForm({title:p.title,productUrl:p.productUrl,imageUrl:p.imageUrl||"",store:p.store,currentPrice:String(p.currentPrice),targetPrice:String(p.targetPrice),currency:p.currency||"INR"});window.scrollTo({top:0,behavior:"smooth"});};
  const reset=()=>{setEditing(null);setForm(empty);};

  const submit=async e=>{
    e.preventDefault();setSaving(true);setError("");
    const payload={...form,currentPrice:Number(form.currentPrice),targetPrice:Number(form.targetPrice)};
    try{if(editing)await api.patch(`/products/${editing}`,payload);else await api.post("/products",payload);reset();await load();}
    catch(e){setError(e.response?.data?.message||e.response?.data?.errors?.[0]?.message||"Could not save product.");}
    finally{setSaving(false);}
  };
  const remove=async p=>{
    if(!window.confirm(`Delete "${p.title}"?`))return;
    try{await api.delete(`/products/${p._id}`);setProducts(old=>old.filter(x=>x._id!==p._id));}
    catch(e){setError(e.response?.data?.message||"Could not delete product.");}
  };

  if(loading)return <div className="loading-screen">Loading products...</div>;
  return <div className="page">
    <header className="page-header"><div><p className="eyebrow">TRACKING</p><h1>My Products</h1><p className="muted">Manage the products you want to monitor.</p></div></header>
    {error&&<div className="alert-error">{error}</div>}
    <section className="panel">
      <div className="section-heading"><div><h2>{editing?"Edit product":"Add a product"}</h2><p>Prices are entered manually and recorded in your price history.</p></div></div>
      <form className="product-form" onSubmit={submit}>
        <label>Product name<input required minLength="2" maxLength="150" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Wireless headphones"/></label>
        <label>Store<input required value={form.store} onChange={e=>setForm({...form,store:e.target.value})} placeholder="Amazon"/></label>
        <label>Product URL<input required type="url" value={form.productUrl} onChange={e=>setForm({...form,productUrl:e.target.value})} placeholder="https://..."/></label>
        <label>Image URL <span className="optional">(optional)</span><input type="url" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} placeholder="https://..."/></label>
        <label>Current price<input required type="number" min="0" step="0.01" value={form.currentPrice} onChange={e=>setForm({...form,currentPrice:e.target.value})}/></label>
        <label>Target price<input required type="number" min="0" step="0.01" value={form.targetPrice} onChange={e=>setForm({...form,targetPrice:e.target.value})}/></label>
        <label>Currency<select value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})}><option value="INR">INR (₹)</option><option value="USD">USD ($)</option></select></label>
        <div className="form-actions"><button className="button button-primary" disabled={saving}><Plus size={16}/>{saving?"Saving...":editing?"Save changes":"Add product"}</button>{editing&&<button type="button" className="button button-secondary" onClick={reset}>Cancel</button>}</div>
      </form>
    </section>
    <section className="panel">
      <div className="section-heading"><div><h2>Tracked products <span className="count">{products.length}</span></h2><p>Search and manage your tracked items.</p></div><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products or stores"/></div></div>
      {filtered.length===0?<div className="empty-state"><Package size={28}/><h3>No matching products</h3><p>Try another search or add a product above.</p></div>:
      <div className="product-grid">{filtered.map(p=><article className="product-card" key={p._id}>
        {p.imageUrl?<img className="product-image" src={p.imageUrl} alt={p.title} onError={e=>{e.currentTarget.style.display="none";}}/>:<div className="product-image-placeholder"><Package size={30}/></div>}
        <div className="product-card-body"><div className="product-card-top"><span className="store-tag">{p.store}</span><span className={`status ${p.currentPrice<=p.targetPrice?"status-reached":"status-tracking"}`}>{p.currentPrice<=p.targetPrice?"Target reached":"Tracking"}</span></div>
          <h3>{p.title}</h3><div className="price-pair"><div><small>Current</small><strong>{money(p.currentPrice,p.currency)}</strong></div><div><small>Target</small><strong>{money(p.targetPrice,p.currency)}</strong></div></div>
          <div className="product-actions"><Link className="button button-secondary button-small" to={`/products/${p._id}`}>Details</Link><button className="icon-action" onClick={()=>edit(p)} title="Edit"><Pencil size={16}/></button><a className="icon-action" href={p.productUrl} target="_blank" rel="noreferrer" title="Open product"><ExternalLink size={16}/></a><button className="icon-action danger" onClick={()=>remove(p)} title="Delete"><Trash2 size={16}/></button></div>
        </div>
      </article>)}</div>}
    </section>
  </div>;
}
