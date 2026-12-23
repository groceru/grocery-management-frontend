import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { StoreProvider } from './context/StoreContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Orders from './pages/Orders'
import Dashboard from './admin/Dashboard'
import ManageProducts from './admin/ManageProducts'
import ManageOrders from './admin/ManageOrders'

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function Layout() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  return <><ScrollToTop/>{!isAdmin && <Navbar/>}<Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/products" element={<Products/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/checkout" element={<Checkout/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/orders" element={<Orders/>}/>
    <Route path="/admin" element={<Dashboard/>}/>
    <Route path="/admin/products" element={<ManageProducts/>}/>
    <Route path="/admin/orders" element={<ManageOrders/>}/>
    <Route path="*" element={<main className="container empty-page"><h2>Page not found</h2><a className="primary-btn" href="/">Go home</a></main>}/>
  </Routes>{!isAdmin && <Footer/>}</>
}
export default function App() {
  return <StoreProvider><Layout/></StoreProvider>
}