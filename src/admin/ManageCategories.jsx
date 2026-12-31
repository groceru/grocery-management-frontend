import { useEffect, useState } from 'react'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Tags,
  Package
} from 'lucide-react'

import AdminLayout from './AdminLayout'
import { useStore } from '../context/StoreContext'
import { api } from '../services/api'

export default function ManageCategories() {

  const { products } = useStore()

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    name: '',
    description: ''
  })

  // Fetch categories from Spring Boot
  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/categories')

      setCategories(
        response.data.map(category => ({
          id: category.id,
          name: category.categoryName,
          description: category.description || ''
        }))
      )

    } catch (err) {
      console.error('Category fetching error:', err)
      setError('Unable to load categories. Please check the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const resetForm = () => {
    setForm({ name: '', description: '' })
    setEditingId(null)
    setShowForm(false)
  }

  // Add or update category
  const handleSubmit = async (e) => {

    e.preventDefault()

    const name = form.name.trim()
    const description = form.description.trim()

    if (!name) return

    const duplicate = categories.some(
      category =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.id !== editingId
    )

    if (duplicate) {
      alert('This category already exists.')
      return
    }

    const categoryData = {
      categoryName: name,
      description: description
    }

    try {

      if (editingId) {

        await api.put(`/categories/${editingId}`, categoryData)

        alert('Category updated successfully!')

      } else {

        await api.post('/categories', categoryData)

        alert('Category added successfully!')

      }

      resetForm()

      fetchCategories()

    } catch (err) {

      console.error('Category save error:', err)

      const message = err.response?.data

      alert(
        typeof message === 'string'
          ? message
          : message?.message || 'Unable to save category. Please try again.'
      )
    }
  }

  // Edit category
  const handleEdit = (category) => {

    setEditingId(category.id)

    setForm({
      name: category.name,
      description: category.description
    })

    setShowForm(true)
  }

  // Delete category
  const handleDelete = async (id) => {

    const category = categories.find(item => item.id === id)

    const linkedProducts = products.filter(
      product =>
        product.category?.toLowerCase() === category?.name.toLowerCase()
    )

    if (linkedProducts.length > 0) {

      alert(
        `Cannot delete this category because ${linkedProducts.length} product(s) are using it.`
      )

      return
    }

    if (window.confirm('Are you sure you want to delete this category?')) {

      try {

        await api.delete(`/categories/${id}`)

        alert('Category deleted successfully!')

        fetchCategories()

      } catch (err) {

        console.error('Category delete error:', err)

        alert('Unable to delete category. Please try again.')
      }
    }
  }

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(search.toLowerCase()) ||
    category.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AdminLayout
      title="Categories"
      subtitle="Organise and manage your grocery categories."
    >

      <div className="category-summary">

        <div>
          <span className="category-summary-icon">
            <Tags size={22} />
          </span>

          <div>
            <p>Total categories</p>
            <h2>{categories.length}</h2>
          </div>
        </div>

        <div>
          <span className="category-summary-icon">
            <Package size={22} />
          </span>

          <div>
            <p>Total products</p>
            <h2>{products.length}</h2>
          </div>
        </div>

      </div>

      <section className="admin-panel category-management">

        <div className="category-toolbar">

          <div>
            <h3>All categories</h3>
            <p>Manage your store's product categories.</p>
          </div>

          <button
            className="primary-btn category-add-btn"
            onClick={() => {
              setEditingId(null)
              setForm({ name: '', description: '' })
              setShowForm(true)
            }}
          >
            <Plus size={17} />
            Add category
          </button>

        </div>

        <div className="category-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

        </div>

        <div className="category-table-wrapper">

          <table className="category-table">

            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Products</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {!loading && filteredCategories.map(category => {

                const count = products.filter(
                  product =>
                    product.category?.toLowerCase() ===
                    category.name.toLowerCase()
                ).length

                return (
                  <tr key={category.id}>

                    <td>
                      <div className="category-name">

                        <span>
                          <Tags size={17} />
                        </span>

                        <strong>{category.name}</strong>

                      </div>
                    </td>

                    <td>
                      {category.description || 'No description'}
                    </td>

                    <td>
                      <span className="category-product-count">
                        {count}
                      </span>
                    </td>

                    <td>
                      <div className="category-actions">

                        <button
                          title="Edit category"
                          onClick={() => handleEdit(category)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete category"
                          className="delete-action"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                )
              })}

            </tbody>

          </table>

          {loading && (
            <div className="category-empty">
              <p>Loading categories...</p>
            </div>
          )}

          {!loading && error && (
            <div className="category-empty">
              <p>{error}</p>
              <button
                className="primary-btn"
                onClick={fetchCategories}
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && filteredCategories.length === 0 && (
            <div className="category-empty">
              <Tags size={35} />
              <h3>No categories found</h3>
              <p>Try another search or add a new category.</p>
            </div>
          )}

        </div>

      </section>

      {showForm && (

        <div className="category-modal-overlay">

          <div className="category-modal">

            <div className="category-modal-header">

              <div>
                <h2>
                  {editingId ? 'Edit category' : 'Add new category'}
                </h2>

                <p>Enter the category information below.</p>
              </div>

              <button onClick={resetForm}>
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <label>
                Category name

                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="Example: Fruits"
                  value={form.name}
                  onChange={e =>
                    setForm({ ...form, name: e.target.value })
                  }
                />

              </label>

              <label>
                Description

                <textarea
                  rows="4"
                  maxLength={200}
                  placeholder="Describe this category..."
                  value={form.description}
                  onChange={e =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

              </label>

              <div className="category-modal-actions">

                <button
                  type="button"
                  className="category-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                >
                  {editingId ? 'Save changes' : 'Add category'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </AdminLayout>
  )
}