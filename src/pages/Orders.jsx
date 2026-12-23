import { Link } from 'react-router-dom'
import { PackageCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
export default function Orders() {
 const {orders,user}=useStore()
 return <main className="page-section container"><div className="page-title-row"><div><span className="eyebrow">YOUR FRESH FINDS</span><h1>My orders</h1><p>Keep an eye on your grocery orders.</p></div></div>{!orders.length?<div className="empty-state"><span><PackageCheck size={42}/></span><h3>No orders yet</h3><p>Your next grocery run is just around the corner.</p><Link to="/products" className="primary-btn">Start shopping</Link></div>:<div className="orders-list">{orders.map(o=><article className="order-card" key={o.id}><div className="order-card-head"><div><small>ORDER #{String(o.id).slice(-6)}</small><h3>{o.date}</h3></div><span className={`status-pill ${o.status.toLowerCase()}`}>{o.status}</span></div><div className="order-items-preview">{o.items.map(i=><span key={i.id}>{i.name} × {i.quantity}</span>)}</div><div className="order-card-foot"><span>{o.method} · {o.customer||user?.name}</span><b>₹{o.total}</b></div></article>)}</div>}</main>
}