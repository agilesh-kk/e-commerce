import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function ShopPage() {
  const { addItem } = useCart()
  const { user, loading: authLoading } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await api.get('/products')
        if (active) setProducts(res.data)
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

  if (loading) return <p>Loading products…</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>{user?.role === 'ADMIN' ? 'Available Products' : 'Shop'}</h1>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={authLoading || user?.role === 'ADMIN' ? undefined : addItem}
            />
          ))}
        </div>
      )}
    </div>
  )
}
