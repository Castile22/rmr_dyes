import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'

const STORAGE_KEY = 'rmrdyes.cart.v1'
const CartContext = createContext(null)

function stockFor(slug) {
  return products.find((product) => product.slug === slug)?.stock ?? 1
}

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((line) => products.some((product) => product.slug === line?.slug))
      .map((line) => ({
        slug: line.slug,
        size: String(line.size ?? ''),
        color: String(line.color ?? ''),
        qty: Math.min(Math.max(1, Number(line.qty) || 1), stockFor(line.slug)),
      }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage can be unavailable in private modes — the cart still works for the session */
    }
  }, [items])

  const addItem = useCallback((product, options = {}) => {
    const size = options.size ?? product.sizes[0]
    const color = options.color ?? product.colourway
    setItems((previous) => {
      const existing = previous.find((line) => line.slug === product.slug)
      if (existing) {
        return previous.map((line) =>
          line.slug === product.slug
            ? { ...line, qty: Math.min(line.qty + 1, product.stock ?? 1) }
            : line,
        )
      }
      return [...previous, { slug: product.slug, size, color, qty: 1 }]
    })
    setIsOpen(true)
  }, [])

  const updateQty = useCallback((slug, qty) => {
    setItems((previous) =>
      previous.map((line) =>
        line.slug === slug
          ? { ...line, qty: Math.min(Math.max(1, Number(qty) || 1), stockFor(slug)) }
          : line,
      ),
    )
  }, [])

  const removeItem = useCallback((slug) => {
    setItems((previous) => previous.filter((line) => line.slug !== slug))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => {
    const lines = items
      .map((item) => {
        const product = products.find((entry) => entry.slug === item.slug)
        if (!product) return null
        return { ...item, product, lineTotal: product.price * item.qty }
      })
      .filter(Boolean)

    const subtotal = lines.reduce((total, line) => total + line.lineTotal, 0)
    const count = lines.reduce((total, line) => total + line.qty, 0)

    return {
      items,
      lines,
      count,
      subtotal,
      isOpen,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    }
  }, [items, isOpen, addItem, updateQty, removeItem, clearCart, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
