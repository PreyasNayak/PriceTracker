import { useEffect, useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import api from "../services/api";

export default function Notifications(){
  const [alerts,setAlerts]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
  const load=async()=>{try{const r=await api.get("/alerts");setAlerts(r.data.alerts||[]);}catch(e){setError(e.response?.data?.message||"Could not load notifications.");}finally{setLoading(false);}};
  useEffect(()=>{load();},[]);
  const markOne=async id=>{try{await api.patch(`/alerts/${id}/read`);setAlerts(old=>old.map(a=>a._id===id?{...a,isRead:true}:a));}catch(e){setError(e.response?.data?.message||"Could not update alert.");}};
  const markAll=async()=>{try{await api.patch("/alerts/read-all");setAlerts(old=>old.map(a=>({...a,isRead:true})));}catch(e){setError(e.response?.data?.message||"Could not update alerts.");}};
  const remove=async id=>{try{await api.delete(`/alerts/${id}`);setAlerts(old=>old.filter(a=>a._id!==id));}catch(e){setError(e.response?.data?.message||"Could not delete alert.");}};
  if(loading)return <div className="loading-screen">Loading notifications...</div>;
  return <div className="page"><header className="page-header"><div><p className="eyebrow">UPDATES</p><h1>Notifications</h1><p className="muted">Price alerts for your tracked products.</p></div><button className="button button-secondary" onClick={markAll}><CheckCheck size={16}/> Mark all as read</button></header>
    {error&&<div className="alert-error">{error}</div>}<section className="panel notification-list">
      {alerts.length===0?<div className="empty-state"><Bell size={30}/><h3>You're all caught up</h3><p>Price alerts will appear here when targets are reached.</p></div>:alerts.map(a=><article className={`notification-item ${a.isRead?"read":""}`} key={a._id}><div className="notification-icon"><Bell size={18}/></div><div className="notification-content"><div className="notification-title-row"><strong>{a.title}</strong><span>{new Date(a.createdAt).toLocaleString()}</span></div><p>{a.message}</p>{a.product?.title&&<small>Product: {a.product.title}</small>}</div><div className="notification-actions">{!a.isRead&&<button className="icon-action" title="Mark as read" onClick={()=>markOne(a._id)}><CheckCheck size={17}/></button>}<button className="icon-action danger" title="Delete alert" onClick={()=>remove(a._id)}><Trash2 size={17}/></button></div></article>)}
    </section>
  </div>;
}
