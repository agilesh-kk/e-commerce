import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'cart'

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitial)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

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
