import { useEffect, useState } from 'react'
import api from '../../api/axios.js'

export default function CustomerOrdersPage() {
  const [users, setUsers] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await api.get('/admin/users')
        if (!active) return
        setUsers(res.data)
        if (res.data.length > 0) setSelectedId(String(res.data[0].id))
      } catch {
        if (active) setError('Failed to load customers')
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
        const res = await api.get(`/admin/users/${selectedId}/orders`)
        if (active) setOrders(res.data)
      } catch {
        if (active) setError('Failed to load orders')
      }
    })()
    return () => {
      active = false
    }
  }, [selectedId])

  const selectedUser = users.find((user) => String(user.id) === selectedId)

  return (
    <div>
      <h1>Customer Orders</h1>
      {loading ? (
        <p>Loading…</p>
      ) : users.length === 0 ? (
        <p>No customers yet.</p>
      ) : (
        <>
          <div className="filter-row">
            <label>
              Customer
              <select className="admin-select" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.fullName} ({user.email})
                  </option>
                ))}
              </select>
            </label>
          </div>
          {selectedUser && (
            <p className="bill-meta">
              {selectedUser.fullName} · {selectedUser.email} · {selectedUser.role}
            </p>
          )}
          {error && <p className="error">{error}</p>}
          {orders.length === 0 ? (
            <p>This customer has no orders.</p>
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
                {orders.map((order) => {
                  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)
                  return (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{new Date(order.orderDate).toLocaleString()}</td>
                      <td>{itemCount}</td>
                      <td>${Number(order.totalAmount).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  )
}
