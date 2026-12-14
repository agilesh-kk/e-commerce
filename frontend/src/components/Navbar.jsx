import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar({ menuOpen, setMenuOpen }) {
  const { user, logout } = useAuth()
  const { count, clear } = useCart()
  const navigate = useNavigate()

  const handleLogout = async () => {
    setMenuOpen(false)
    await logout()
    clear()
    navigate('/')
  }

  const closeMenuOnNavigation = (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false)
    }
  }

  return (
    <>
      <nav id="nav-sidebar" className="sidebar" aria-label="Main navigation" hidden={!menuOpen}>
        <div className="sidebar-header">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            E-Commerce
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-sidebar"
            onClick={() => setMenuOpen(false)}
          >
            Close menu
          </button>
        </div>
        <div className="nav-links" onClick={closeMenuOnNavigation}>
          <Link to="/">Shop</Link>
          {user?.role === 'CUSTOMER' && <Link to="/cart">Cart{count > 0 ? ` (${count})` : ''}</Link>}
          {user && <Link to="/orders">Orders</Link>}
          {user?.role === 'ADMIN' && (
            <>
              <Link to="/admin/products">Manage Products</Link>
              <Link to="/admin/product-orders">Product Orders</Link>
              <Link to="/admin/customer-orders">Customer Orders</Link>
            </>
          )}
          {user ? (
            <>
              <span className="nav-user">Hi, {user.fullName}</span>
              <button type="button" className="link-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
      {!menuOpen && (
        <button
          type="button"
          className="menu-toggle menu-toggle-closed"
          aria-expanded="false"
          aria-controls="nav-sidebar"
          onClick={() => setMenuOpen(true)}
        >
          Menu
        </button>
      )}
    </>
  )
}
