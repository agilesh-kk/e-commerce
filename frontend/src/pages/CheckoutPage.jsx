import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import api from '../api/axios.js'
import { useCart } from '../context/CartContext.jsx'

export default function CheckoutPage() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handlePlaceOrder = async () => {
    setError('')
    setSubmitting(true)
    try {
      const payload = {
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      }
      const res = await api.post('/orders', payload)
      clear()
      navigate(`/orders/${res.data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order')
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1>Checkout</h1>
      <div className="summary-card">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.productId}>
                <td>{item.name}</td>
                <td>${Number(item.price).toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td>${(Number(item.price) * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cart-summary">
          <span>
            Total: <strong>${total.toFixed(2)}</strong>
          </span>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="checkout-actions">
          <Link to="/cart" className="primary-link">
            Back to cart
          </Link>
          <button type="button" className="primary" disabled={submitting} onClick={handlePlaceOrder}>
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
        </div>
      </div>
    </div>
  )
}
