import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  if (items.length === 0) {
    return (
      <div>
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="primary-link">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Cart</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.productId}>
              <td>{item.name}</td>
              <td>${Number(item.price).toFixed(2)}</td>
              <td>
                <div className="qty-control">
                  <button
                    type="button"
                    className="qty-button"
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-button"
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    disabled={item.quantity >= item.stockQuantity}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>${(Number(item.price) * item.quantity).toFixed(2)}</td>
              <td>
                <button type="button" className="link-button remove" onClick={() => removeItem(item.productId)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart-summary">
        <span>
          Total: <strong>${total.toFixed(2)}</strong>
        </span>
        <Link to="/checkout" className="button-link">
          Proceed to checkout
        </Link>
      </div>
    </div>
  )
}
