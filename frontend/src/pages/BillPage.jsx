import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api/axios.js'

export default function BillPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await api.get(`/orders/${id}`)
        if (active) setOrder(res.data)
      } catch (err) {
        if (active) {
          const status = err.response?.status
          if (status === 403) setError('You are not allowed to view this order.')
          else if (status === 404) setError('Order not found.')
          else setError('Failed to load order.')
        }
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [id])

  if (loading) return <p>Loading order…</p>
  if (error) return <p className="error">{error}</p>
  if (!order) return null

  return (
    <div>
      <h1>Order #{order.id}</h1>
      <p className="bill-meta">Placed on {new Date(order.orderDate).toLocaleString()}</p>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Unit price</th>
            <th>Qty</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.productId}>
              <td>{item.productName}</td>
              <td>${Number(item.unitPrice).toFixed(2)}</td>
              <td>{item.quantity}</td>
              <td>${Number(item.subtotal).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart-summary">
        <span>
          Total: <strong>${Number(order.totalAmount).toFixed(2)}</strong>
        </span>
      </div>
      <Link to="/orders" className="primary-link">
        Back to my orders
      </Link>
    </div>
  )
}
