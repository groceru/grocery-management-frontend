import { Link } from 'react-router-dom'
import { ShoppingBasket, MapPin, Phone, Mail } from 'lucide-react'
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><ShoppingBasket size={22}/></span><span>fresh<span className="brand-accent">cart</span><small>YOUR DAILY GROCERY STORE</small></span></Link><p>Good food, good mood. Bringing the freshest everyday essentials right to your neighbourhood.</p></div>
    <div><h4>Explore</h4><Link to="/products">Shop groceries</Link><Link to="/cart">Your cart</Link><Link to="/orders">My orders</Link></div>
    <div><h4>Get in touch</h4><span><MapPin size={15}/> Your neighbourhood store</span><span><Phone size={15}/> +91 98765 43210</span><span><Mail size={15}/> hello@freshcart.example</span></div>
  </div><div className="footer-bottom">© {new Date().getFullYear()} FreshCart Grocery. Made for your everyday.</div></footer>
}