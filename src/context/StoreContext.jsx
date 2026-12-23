import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialProducts } from '../data'

const StoreContext = createContext(null)
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => read('fc_products', initialProducts))
  const [cart, setCart] = useState(() => read('fc_cart', []))
  const [orders, setOrders] = useState(() => read('fc_orders', []))
  const [user, setUser] = useState(() => read('fc_user', null))

  useEffect(() => localStorage.setItem('fc_products', JSON.stringify(products)), [products])
  useEffect(() => localStorage.setItem('fc_cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('fc_orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('fc_user', JSON.stringify(user)), [user])

  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.id === product.id)
    if (found) return current.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item)
    return [...current, { ...product, quantity: 1 }]
  })
  const updateQuantity = (id, quantity) => setCart(current => quantity <= 0 ? current.filter(item => item.id !== id) : current.map(item => item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item))
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id))
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo(() => ({
    products, setProducts, cart, addToCart, updateQuantity, removeFromCart, cartCount, cartTotal,
    orders, setOrders, user, setUser,
  }), [products, cart, cartCount, cartTotal, orders, user])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export const useStore = () => useContext(StoreContext)
