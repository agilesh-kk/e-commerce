import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminRoute from './components/AdminRoute.jsx'
import ShopPage from './pages/ShopPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import BillPage from './pages/BillPage.jsx'
import ManageProductsPage from './pages/admin/ManageProductsPage.jsx'
import ProductOrdersPage from './pages/admin/ProductOrdersPage.jsx'
import CustomerOrdersPage from './pages/admin/CustomerOrdersPage.jsx'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className={`container ${menuOpen ? 'sidebar-open' : 'menu-closed'}`}>
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']}>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <ProtectedRoute>
                <BillPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <ManageProductsPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/product-orders"
            element={
              <AdminRoute>
                <ProductOrdersPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/customer-orders"
            element={
              <AdminRoute>
                <CustomerOrdersPage />
              </AdminRoute>
            }
          />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </>
  )
}
