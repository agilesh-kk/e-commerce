import { useEffect, useState } from 'react'
import api from '../../api/axios.js'

export default function ProductOrdersPage() {
  const [products, setProducts] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await api.get('/admin/products')
        if (!active) return
        setProducts(res.data)
        if (res.data.length > 0) setSelectedId(String(res.data[0].id))
      } catch {
        if (active) setError('Failed to load products')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!selectedId) {
      setOrders([])
      return undefined
    }
    let active = true
    setError('')
    ;(async () => {
      try {
        const res = await api.get(`/admin/products/${selectedId}/orders`)
        if (active) setOrders(res.data)
      } catch {
        if (active) setError('Failed to load orders')
      }
    })()
    return () => {
      active = false
    }
  }, [selectedId])

  return (
    <div>
      <h1>Product Orders</h1>
      {loading ? (
        <p>Loading…</p>
      ) : products.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <>
          <div className="filter-row">
            <label>
              Product
              <select className="admin-select" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {error && <p className="error">{error}</p>}
          {orders.length === 0 ? (
            <p>No orders for this product.</p>
          ) : (
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{new Date(order.orderDate).toLocaleString()}</td>
                    <td>{order.items.map((item) => `${item.productName} × ${item.quantity}`).join(', ')}</td>
                    <td>${Number(order.totalAmount).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  )
}
