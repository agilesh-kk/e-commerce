import { useEffect, useState } from 'react'
import api from '../../api/axios.js'

const emptyForm = { name: '', description: '', price: '', stockQuantity: '' }

export default function ManageProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const res = await api.get('/admin/products')
      setProducts(res.data)
    } catch {
      setError('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const startEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description || '',
      price: String(product.price),
      stockQuantity: String(product.stockQuantity),
    })
    setError('')
    setMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setSubmitting(true)
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stockQuantity: Number(form.stockQuantity),
    }
    try {
      if (editingId) {
        const current = products.find((product) => product.id === editingId)
        await api.put(`/products/${editingId}`, { ...payload, active: current?.active ?? true })
        setMessage('Product updated')
      } else {
        await api.post('/products', payload)
        setMessage('Product created')
      }
      resetForm()
      await load()
    } catch (err) {
      const data = err.response?.data
      const fieldError = data?.fieldErrors && Object.values(data.fieldErrors)[0]
      setError(fieldError || data?.message || 'Failed to save product')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? It will be marked inactive.')) return
    setError('')
    setMessage('')
    try {
      await api.delete(`/products/${id}`)
      if (editingId === id) resetForm()
      setMessage('Product deleted')
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete product')
    }
  }

  const handleRestore = async (id) => {
    setError('')
    setMessage('')
    try {
      await api.post(`/products/${id}/restore`)
      setMessage('Product restored')
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to restore product')
    }
  }

  return (
    <div>
      <h1>Manage Products</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? `Edit product #${editingId}` : 'New product'}</h2>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={2} />
        </label>
        <div className="form-row">
          <label>
            Price
            <input
              name="price"
              type="number"
              step="0.01"
              min="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Stock
            <input
              name="stockQuantity"
              type="number"
              min="0"
              value={form.stockQuantity}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <div className="form-actions">
          {editingId && (
            <button type="button" className="link-button" onClick={resetForm}>
              Cancel
            </button>
          )}
          <button type="submit" className="primary" disabled={submitting}>
            {submitting ? 'Saving…' : editingId ? 'Update product' : 'Create product'}
          </button>
        </div>
      </form>

      {loading ? (
        <p>Loading products…</p>
      ) : products.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>${Number(product.price).toFixed(2)}</td>
                <td>{product.stockQuantity}</td>
                <td>
                  <span className={product.active ? 'badge badge-active' : 'badge badge-inactive'}>
                    {product.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button type="button" className="link-button" onClick={() => startEdit(product)}>
                      Edit
                    </button>
                    {product.active ? (
                      <button type="button" className="link-button remove" onClick={() => handleDelete(product.id)}>
                        Delete
                      </button>
                    ) : (
                      <button type="button" className="link-button" onClick={() => handleRestore(product.id)}>
                        Restore
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
