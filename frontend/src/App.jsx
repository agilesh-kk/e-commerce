import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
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
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<BillPage />} />
          <Route path="/admin/products" element={<ManageProductsPage />} />
          <Route path="/admin/product-orders" element={<ProductOrdersPage />} />
          <Route path="/admin/customer-orders" element={<CustomerOrdersPage />} />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </>
  )
}
