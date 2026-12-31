import { useEffect, useState } from 'react'

import {
    Plus,
    Pencil,
    Trash2,
    X,
    Search,
    Package,
    AlertTriangle
} from 'lucide-react'

import AdminLayout from './AdminLayout'
import { api } from '../services/api'

const blank = {
    name: '',
    categoryId: '',
    price: '',
    unit: '1 kg',
    stock: '',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80'
}

export default function ManageProducts() {

    const [products, setProducts] = useState([])
    const [categoryList, setCategoryList] = useState([])

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [show, setShow] = useState(false)
    const [editing, setEditing] = useState(null)

    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    const [form, setForm] = useState(blank)

    // Fetch products and categories
    const fetchData = async () => {

        try {

            setLoading(true)
            setError('')

            const [productResponse, categoryResponse] =
                await Promise.all([
                    api.get('/products'),
                    api.get('/categories')
                ])

            const categories = categoryResponse.data.map(category => ({
                id: category.id,
                name: category.categoryName
            }))

            const formattedProducts = productResponse.data.map(product => {

                const category = categories.find(
                    item => item.id === product.categoryId
                )

                return {
                    id: product.id,
                    name: product.productName,
                    categoryId: product.categoryId,
                    category: category?.name || 'Unknown Category',
                    description: product.description || '',
                    price: Number(product.price),
                    unit: product.unit || '1 kg',
                    stock: product.stockQuantity,
                    lowStockThreshold: product.lowStockThreshold ?? 20,
                    image: product.imageUrl || '',
                    status: product.status || 'ACTIVE'
                }

            })

            setCategoryList(categories)
            setProducts(formattedProducts)

        } catch (err) {

            console.error('Product fetching error:', err)

            setError('Unable to load products or categories. Please check the backend.')

        } finally {

            setLoading(false)

        }

    }

    useEffect(() => {
        fetchData()
    }, [])

    // Open Add/Edit Form
    const open = (product = null) => {

        setEditing(product)

        setForm(
            product
                ? {
                    name: product.name,
                    categoryId: String(product.categoryId),
                    price: String(product.price),
                    unit: product.unit,
                    stock: String(product.stock),
                    image: product.image
                }
                : {
                    ...blank,
                    categoryId: categoryList.length
                        ? String(categoryList[0].id)
                        : ''
                }
        )

        setShow(true)

    }

    // Save or Update Product
    const save = async (e) => {

        e.preventDefault()

        const name = form.name.trim()
        const price = Number(form.price)
        const stock = Number(form.stock)

        if (!name || !form.categoryId || !form.unit.trim()) {
            alert('Please fill in all required fields.')
            return
        }

        if (form.price === '' || price <= 0 || !Number.isFinite(price)) {
            alert('Please enter a valid price.')
            return
        }

        if (form.stock === '' || stock < 0 || !Number.isInteger(stock)) {
            alert('Please enter a valid stock quantity.')
            return
        }

        const duplicate = products.some(
            product =>
                product.name.trim().toLowerCase() === name.toLowerCase() &&
                product.id !== editing?.id
        )

        if (duplicate) {
            alert('A product with this name already exists.')
            return
        }

        const productData = {

            categoryId: Number(form.categoryId),

            productName: name,

            description: editing?.description || '',

            price: price,

            unit: form.unit.trim(),

            stockQuantity: stock,

            lowStockThreshold: editing?.lowStockThreshold ?? 20,

            imageUrl: form.image.trim(),

            status: editing?.status || 'ACTIVE'

        }

        try {

            if (editing) {

                await api.put(
                    `/products/${editing.id}`,
                    productData
                )

                alert('Product updated successfully!')

            } else {

                await api.post('/products', productData)

                alert('Product added successfully!')

            }

            setShow(false)
            setEditing(null)
            setForm(blank)

            await fetchData()

        } catch (err) {

            console.error('Product saving error:', err)

            const message = err.response?.data

            alert(
                typeof message === 'string'
                    ? message
                    : message?.message || 'Unable to save product.'
            )

        }

    }

    // Delete Product
    const remove = async (id) => {

        if (window.confirm('Delete this product?')) {

            try {

                await api.delete(`/products/${id}`)

                alert('Product deleted successfully!')

                await fetchData()

            } catch (err) {

                console.error('Product deletion error:', err)

                alert('Unable to delete product. Please try again.')

            }

        }

    }

    // Search and Category Filter
    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesCategory =
            selectedCategory === 'All' ||
            product.category === selectedCategory

        return matchesSearch && matchesCategory

    })

    const lowStock = products.filter(
        product =>
            product.stock > 0 &&
            product.stock <= product.lowStockThreshold
    ).length

    const outOfStock = products.filter(
        product => product.stock === 0
    ).length

    return (

        <AdminLayout
            title="Products"
            subtitle="Add and update the products available in your store."
        >

            {/* Summary */}

            <div className="stats-grid">

                <div className="stat-card">
                    <span className="stat-icon green">
                        <Package size={20} />
                    </span>

                    <span>Total products</span>

                    <strong>{products.length}</strong>
                </div>

                <div className="stat-card">
                    <span className="stat-icon yellow">
                        <AlertTriangle size={20} />
                    </span>

                    <span>Low stock</span>

                    <strong>{lowStock}</strong>
                </div>

                <div className="stat-card">
                    <span className="stat-icon peach">
                        <Package size={20} />
                    </span>

                    <span>Out of stock</span>

                    <strong>{outOfStock}</strong>
                </div>

            </div>

            {/* Toolbar */}

            <div className="admin-toolbar">

                <span>
                    Showing {filteredProducts.length} of {products.length} products
                </span>

                <button
                    className="primary-btn"
                    onClick={() => open()}
                    disabled={categoryList.length === 0}
                >
                    <Plus size={17} /> Add product
                </button>

            </div>

            {/* Search and Filter */}

            <div className="product-filters">

                <div className="product-search">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

                <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                >

                    <option value="All">All categories</option>

                    {categoryList.map(category => (

                        <option
                            key={category.id}
                            value={category.name}
                        >
                            {category.name}
                        </option>

                    ))}

                </select>

            </div>

            {/* Loading and Error */}

            {loading && (
                <div className="panel-empty">
                    <p>Loading products...</p>
                </div>
            )}

            {!loading && error && (
                <div className="panel-empty">
                    <AlertTriangle size={35} />
                    <h3>Something went wrong</h3>
                    <p>{error}</p>

                    <button
                        className="primary-btn"
                        onClick={fetchData}
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Products Table */}

            {!loading && !error && (

                <div className="admin-table-wrap">

                    <table className="admin-table">

                        <thead>

                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredProducts.map(product => (

                                <tr key={product.id}>

                                    <td>

                                        <div className="table-product">

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                            />

                                            <b>{product.name}</b>

                                        </div>

                                    </td>

                                    <td>{product.category}</td>

                                    <td>
                                        ₹{product.price} / {product.unit}
                                    </td>

                                    <td>{product.stock} units</td>

                                    <td>

                                        {product.stock === 0 ? (

                                            <span className="product-status out">
                                                Out of stock
                                            </span>

                                        ) : product.stock <= product.lowStockThreshold ? (

                                            <span className="product-status low">
                                                Low stock
                                            </span>

                                        ) : (

                                            <span className="product-status available">
                                                Available
                                            </span>

                                        )}

                                    </td>

                                    <td>

                                        <div className="table-actions">

                                            <button
                                                onClick={() => open(product)}
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                onClick={() => remove(product.id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {filteredProducts.length === 0 && (

                        <div className="panel-empty">

                            <Package size={35} />

                            <h3>No products found</h3>

                            <p>
                                Try another search or add a new product.
                            </p>

                        </div>

                    )}

                </div>

            )}

            {/* Add/Edit Modal */}

            {show && (

                <div
                    className="modal-backdrop"
                    onClick={() => setShow(false)}
                >

                    <div
                        className="product-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="modal-heading">

                            <h2>
                                {editing ? 'Edit product' : 'Add a product'}
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShow(false)}
                            >
                                <X />
                            </button>

                        </div>

                        <form
                            className="auth-form"
                            onSubmit={save}
                        >

                            <label>

                                Product name

                                <input
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            name: e.target.value
                                        })
                                    }
                                />

                            </label>

                            <label>

                                Category

                                <select
                                    required
                                    value={form.categoryId}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            categoryId: e.target.value
                                        })
                                    }
                                >

                                    {categoryList.map(category => (

                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>

                                    ))}

                                </select>

                            </label>

                            <div className="form-grid">

                                <label>

                                    Price (₹)

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        required
                                        value={form.price}
                                        onChange={e =>
                                            setForm({
                                                ...form,
                                                price: e.target.value
                                            })
                                        }
                                    />

                                </label>

                                <label>

                                    Stock quantity

                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        value={form.stock}
                                        onChange={e =>
                                            setForm({
                                                ...form,
                                                stock: e.target.value
                                            })
                                        }
                                    />

                                </label>

                            </div>

                            <label>

                                Unit

                                <input
                                    type="text"
                                    required
                                    value={form.unit}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            unit: e.target.value
                                        })
                                    }
                                />

                            </label>

                            <label>

                                Image URL

                                <input
                                    type="url"
                                    value={form.image}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            image: e.target.value
                                        })
                                    }
                                />

                            </label>

                            <button
                                type="submit"
                                className="primary-btn full-btn"
                            >
                                {editing ? 'Save changes' : 'Add product'}
                            </button>

                        </form>

                    </div>

                </div>

            )}

        </AdminLayout>

    )

}