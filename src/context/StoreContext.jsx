import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState
} from 'react'

import { api } from '../services/api'

const StoreContext = createContext(null)

const read = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
        return fallback
    }
}

export function StoreProvider({ children }) {

    const [products, setProducts] = useState([])
    const [cart, setCart] = useState(() => read('fc_cart', []))
    const [orders, setOrders] = useState(() => read('fc_orders', []))
    const [user, setUser] = useState(() => read('fc_user', null))

    // Customer support chats
    const [chats, setChats] = useState(() => read('fc_chats', []))

    // Fetch products and categories from backend
    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const [productResponse, categoryResponse] =
                    await Promise.all([
                        api.get('/products'),
                        api.get('/categories')
                    ])

                const categories = categoryResponse.data

                const formattedProducts = productResponse.data.map(product => {

                    const category = categories.find(
                        item => item.id === product.categoryId
                    )

                    return {
                        id: product.id,
                        name: product.productName,
                        category: category?.categoryName || 'Unknown Category',
                        categoryId: product.categoryId,
                        description: product.description || '',
                        price: Number(product.price),
                        unit: product.unit || '1 kg',
                        stock: product.stockQuantity,
                        lowStockThreshold: product.lowStockThreshold ?? 20,
                        image: product.imageUrl || '',
                        status: product.status || 'ACTIVE'
                    }

                })

                setProducts(formattedProducts)

            } catch (error) {

                console.error('Unable to fetch products:', error)

            }

        }

        fetchProducts()

    }, [])

    // Save cart, orders, user and chats in localStorage
    useEffect(() => {
        localStorage.setItem('fc_cart', JSON.stringify(cart))
    }, [cart])

    useEffect(() => {
        localStorage.setItem('fc_orders', JSON.stringify(orders))
    }, [orders])

    useEffect(() => {
        localStorage.setItem('fc_user', JSON.stringify(user))
    }, [user])

    useEffect(() => {
        localStorage.setItem('fc_chats', JSON.stringify(chats))
    }, [chats])

    // Add to Cart
    const addToCart = (product) => setCart(current => {

        const found = current.find(item => item.id === product.id)

        if (found) {

            return current.map(item =>
                item.id === product.id
                    ? {
                        ...item,
                        quantity: Math.min(
                            item.quantity + 1,
                            product.stock
                        )
                    }
                    : item
            )

        }

        if (product.stock <= 0) {
            return current
        }

        return [...current, { ...product, quantity: 1 }]

    })

    // Update Cart Quantity
    const updateQuantity = (id, quantity) =>
        setCart(current =>
            quantity <= 0
                ? current.filter(item => item.id !== id)
                : current.map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: Math.min(quantity, item.stock)
                        }
                        : item
                )
        )

    // Remove from Cart
    const removeFromCart = (id) =>
        setCart(current => current.filter(item => item.id !== id))

    const cartCount = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    )

    const cartTotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    const value = useMemo(() => ({

        products,
        setProducts,

        cart,
        addToCart,
        updateQuantity,
        removeFromCart,

        cartCount,
        cartTotal,

        orders,
        setOrders,

        user,
        setUser,

        chats,
        setChats

    }), [
        products,
        cart,
        cartCount,
        cartTotal,
        orders,
        user,
        chats
    ])

    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    )

}

export const useStore = () => useContext(StoreContext)