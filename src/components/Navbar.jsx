import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
ShoppingBasket,
Search,
Menu,
X,
UserRound,
LayoutDashboard
} from 'lucide-react'

import { useStore } from '../context/StoreContext'

export default function Navbar() {
const { cartCount, user, setUser } = useStore()
const [open, setOpen] = useState(false)
const navigate = useNavigate()

const closeMenu = () => setOpen(false)

const isAdmin = String(user?.role || '').toUpperCase() === 'ADMIN'

const logout = () => {
setUser(null)
closeMenu()
navigate('/')
}

return (
<header className="site-header">

  <div className="top-strip">
    Fresh groceries, friendly prices.
    <strong> Free delivery on orders above ₹499</strong>
  </div>

  <div className="nav-wrap container">

    <Link to="/" className="brand" onClick={closeMenu}>
      <span className="brand-mark">
        <ShoppingBasket size={22} />
      </span>

      <span>
        fresh<span className="brand-accent">cart</span>
        <small>YOUR DAILY GROCERY STORE</small>
      </span>
    </Link>

    <button
      className="mobile-menu"
      onClick={() => setOpen(!open)}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
    >
      {open ? <X size={23} /> : <Menu size={23} />}
    </button>

    <nav className={open ? 'main-nav show' : 'main-nav'}>
      <NavLink to="/" end onClick={closeMenu}>
        Home
      </NavLink>

      <NavLink to="/products" onClick={closeMenu}>
        Shop
      </NavLink>

      <a href="/#why-us" onClick={closeMenu}>
        Why FreshCart
      </a>
    </nav>

    <div className="nav-actions">

      <button
        className="icon-btn"
        aria-label="Search products"
        onClick={() => {
          closeMenu()
          navigate('/products')
        }}
      >
        <Search size={19} />
      </button>

      {isAdmin ? (
        <Link className="icon-btn" to="/admin" onClick={closeMenu}>
          <LayoutDashboard size={19} />
        </Link>
      ) : (
        <Link
          className="icon-btn"
          to={user ? '/orders' : '/login'}
          onClick={closeMenu}
        >
          <UserRound size={19} />
        </Link>
      )}

      <Link to="/cart" className="cart-button" onClick={closeMenu}>
        <ShoppingBasket size={18} />
        <span>Cart</span>
        <b>{cartCount}</b>
      </Link>

      {user && (
        <button
          className="text-btn logout-btn"
          onClick={logout}
        >
          Sign out
        </button>
      )}

    </div>
  </div>
</header>

)
}