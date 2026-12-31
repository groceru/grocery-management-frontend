import { NavLink, Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  Package,
  ClipboardList,
  ShoppingBasket,
  LogOut,
  Tags,
  MessageCircle
} from 'lucide-react'

import { useStore } from '../context/StoreContext'

export default function AdminLayout({ children, title, subtitle }) {

  const { user, setUser } = useStore()
  const navigate = useNavigate()

  const logout = () => {
    setUser(null)

    localStorage.removeItem('user')
    localStorage.removeItem('role')
    localStorage.removeItem('token')

    navigate('/login')
  }

  return (

    <div className="admin-shell">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link to="/" className="brand admin-brand">

          <span className="brand-mark">
            <ShoppingBasket size={21} />
          </span>

          <span>
            fresh<span className="brand-accent">cart</span>
            <small>STORE ADMIN</small>
          </span>

        </Link>

        {/* Admin Profile */}
        <div className="admin-profile">

          <div className="profile-avatar">
            A
          </div>

          <span>
            <b>{user?.name || 'Store Admin'}</b>
            <small>Administrator</small>
          </span>

        </div>

        {/* Navigation */}
        <nav>

          <NavLink to="/admin" end>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/categories">
            <Tags size={18} />
            Categories
          </NavLink>

          <NavLink to="/admin/products">
            <Package size={18} />
            Products
          </NavLink>

          <NavLink to="/admin/orders">
            <ClipboardList size={18} />
            Orders
          </NavLink>
            <NavLink to="/admin/chat">
    <MessageCircle size={18} />
    Customer Chat
</NavLink>
        </nav>

        {/* Logout */}
        <button
          className="sidebar-logout"
          onClick={logout}
        >
          <LogOut size={17} />
          Sign out
        </button>

        <Link className="back-store" to="/">
          ← Back to store
        </Link>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-topbar">

          <span>Store management</span>

          <span className="admin-live">
            <i />
            Store overview
          </span>

        </header>

        <div className="admin-content">

          <div className="admin-page-heading">

            <div>

              <span className="eyebrow">
                FRESHCART ADMIN
              </span>

              <h1>{title}</h1>

              <p>{subtitle}</p>

            </div>

          </div>

          {children}

        </div>

      </main>

    </div>

  )
}