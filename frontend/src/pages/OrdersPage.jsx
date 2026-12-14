import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios.js'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await api.get('/orders')
        if (active) setOrders(res.data)
      } catch {
        if (active) setError('Failed to load your orders')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  if (loading) return <p>Loading orders…</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <div>
          <p>You have no orders yet.</p>
          <Link to="/" className="primary-link">
            Start shopping
          </Link>
        </div>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th></th>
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
                  <td>
                    <Link to={`/orders/${order.id}`} className="primary-link">
                      View bill
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
