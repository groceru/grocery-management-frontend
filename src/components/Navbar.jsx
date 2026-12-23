import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBasket, Search, Menu, X, UserRound, LayoutDashboard } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Navbar() {
  const { cartCount, user, setUser } = useStore()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const logout = () => { setUser(null); navigate('/') }
  return <header className="site-header">
    <div className="top-strip">Fresh groceries, friendly prices. <strong>Free delivery on orders above ₹499</strong></div>
    <div className="nav-wrap container">
      <Link to="/" className="brand"><span className="brand-mark"><ShoppingBasket size={22}/></span><span>fresh<span className="brand-accent">cart</span><small>YOUR DAILY GROCERY STORE</small></span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'main-nav show' : 'main-nav'}>
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/products" onClick={() => setOpen(false)}>Shop</NavLink>
        <a href="/#why-us" onClick={() => setOpen(false)}>Why FreshCart</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => navigate('/products')}><Search size={19}/></button>
        {user?.role === 'admin' ? <Link className="icon-btn" to="/admin"><LayoutDashboard size={19}/></Link> : <Link className="icon-btn" to={user ? '/orders' : '/login'}><UserRound size={19}/></Link>}
        <Link to="/cart" className="cart-button"><ShoppingBasket size={18}/><span>Cart</span><b>{cartCount}</b></Link>
        {user && <button className="text-btn logout-btn" onClick={logout}>Sign out</button>}
      </div>
    </div>
  </header>
}