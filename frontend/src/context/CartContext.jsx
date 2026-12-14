import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from './AuthContext.jsx'

const CartContext = createContext(null)
const LEGACY_KEY = 'cart'

function loadFrom(key) {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const { user, loading } = useAuth()
  const [items, setItems] = useState([])
  const prevUserId = useRef(undefined)
  const hydratedKey = useRef(null)

  const storageKey = user ? `cart:user:${user.id}` : 'cart:guest'

  useEffect(() => {
    localStorage.removeItem(LEGACY_KEY)
  }, [])

  useEffect(() => {
    if (loading) return
    const currentId = user?.id ?? null
    const prevId = prevUserId.current

    if (prevId !== undefined && prevId !== null && currentId === null) {
      localStorage.removeItem(`cart:user:${prevId}`)
      setItems([])
      prevUserId.current = null
      hydratedKey.current = storageKey
      return
    }

    setItems(loadFrom(storageKey))
    hydratedKey.current = storageKey
    prevUserId.current = currentId
  }, [loading, user?.id, storageKey])

  useEffect(() => {
    if (loading) return
    if (hydratedKey.current !== storageKey) return
    localStorage.setItem(storageKey, JSON.stringify(items))
  }, [items, storageKey, loading])

  const addItem = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id)
      if (existing) {
        const max = product.stockQuantity ?? existing.stockQuantity
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, max), stockQuantity: max }
            : item,
        )
      }
      if ((product.stockQuantity ?? 0) <= 0) {
        return prev
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          stockQuantity: product.stockQuantity,
          quantity: 1,
        },
      ]
    })
  }

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item
        const max = item.stockQuantity || 1
        return { ...item, quantity: Math.max(1, Math.min(quantity, max)) }
      }),
    )
  }

  const clear = () => setItems([])

  const { count, total } = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.count += item.quantity
          acc.total += Number(item.price) * item.quantity
          return acc
        },
        { count: 0, total: 0 },
      ),
    [items],
  )

  const value = { items, addItem, removeItem, updateQuantity, clear, count, total }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
