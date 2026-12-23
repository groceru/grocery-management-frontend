import { ShoppingCart, Check } from 'lucide-react'
import { useStore } from '../context/StoreContext'
export default function ProductCard({ product }) {
  const { addToCart, cart } = useStore()
  const added = cart.some(item => item.id === product.id)
  const unavailable = product.stock <= 0
  return <article className="product-card">
    <div className="product-image-wrap">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <img src={product.image} alt={product.name} loading="lazy" onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80' }}/>
    </div>
    <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><div className="product-bottom"><div><strong>₹{product.price}</strong><small> / {product.unit}</small></div>
      <button className={added ? 'add-btn added' : 'add-btn'} disabled={unavailable} onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>{unavailable ? 'Sold out' : added ? <><Check size={16}/> Add more</> : <><ShoppingCart size={16}/> Add</>}</button>
    </div></div>
  </article>
}