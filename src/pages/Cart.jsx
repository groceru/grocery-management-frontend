import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBasket } from 'lucide-react'
import { useStore } from '../context/StoreContext'
export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useStore()
  const navigate = useNavigate()
  const delivery = cartTotal >= 499 || cartTotal === 0 ? 0 : 35
  return <main className="page-section container"><div className="page-title-row"><div><span className="eyebrow">YOUR BASKET</span><h1>Shopping cart</h1><p>A little goodness is on its way.</p></div></div>
    {!cart.length ? <div className="empty-state"><span><ShoppingBasket size={42}/></span><h3>Your cart is taking a little break</h3><p>Add some fresh favourites to get started.</p><Link className="primary-btn" to="/products">Browse groceries <ArrowRight size={17}/></Link></div> :
    <div className="cart-layout"><div className="cart-items"><div className="cart-table-head"><span>Product</span><span>Quantity</span><span>Total</span></div>{cart.map(item=><div className="cart-row" key={item.id}><div className="cart-product"><img src={item.image} alt={item.name}/><div><b>{item.name}</b><small>{item.unit} · ₹{item.price}</small></div></div><div className="quantity-control"><button onClick={()=>updateQuantity(item.id,item.quantity-1)}><Minus size={14}/></button><b>{item.quantity}</b><button onClick={()=>updateQuantity(item.id,item.quantity+1)}><Plus size={14}/></button></div><div className="cart-line-total"><b>₹{item.price*item.quantity}</b><button className="remove-btn" onClick={()=>removeFromCart(item.id)} aria-label="Remove item"><Trash2 size={16}/></button></div></div>)}</div>
    <aside className="summary-card"><h3>Order summary</h3><div><span>Subtotal</span><b>₹{cartTotal}</b></div><div><span>Delivery</span><b>{delivery===0?'FREE':`₹${delivery}`}</b></div><div className="summary-total"><span>Total</span><strong>₹{cartTotal+delivery}</strong></div><p className="summary-hint">{cartTotal<499?`Add ₹${499-cartTotal} more for free delivery.`:'You unlocked free delivery!'}</p><button className="primary-btn full-btn" onClick={()=>navigate('/checkout')}>Continue to checkout <ArrowRight size={17}/></button><Link className="continue-link" to="/products">Continue shopping</Link></aside></div>}
  </main>
}