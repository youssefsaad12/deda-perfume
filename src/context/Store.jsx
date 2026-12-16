import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { STRINGS } from '../i18n'
import { CONFIG } from '../config'
import { findProduct } from '../data/products'

const StoreCtx = createContext(null)

const load = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d }
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => load('deda-lang', 'ar'))
  const [cart, setCart] = useState(() => load('deda-cart', []))
  const [wishlist, setWishlist] = useState(() => load('deda-wish', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => { localStorage.setItem('deda-lang', JSON.stringify(lang)) }, [lang])
  useEffect(() => { localStorage.setItem('deda-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('deda-wish', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = useCallback((k) => STRINGS[lang][k] ?? k, [lang])
  const tr = useCallback((obj) => (obj && typeof obj === 'object' ? obj[lang] ?? obj.en : obj), [lang])

  const notify = useCallback((msg) => {
    setToast({ msg, id: Date.now() })
  }, [])
  useEffect(() => {
    if (!toast) return
    const h = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(h)
  }, [toast])

  const addToCart = useCallback((id, ml, qty = 1, open = true) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.id === id && x.ml === ml)
      if (i > -1) return c.map((x, j) => (j === i ? { ...x, qty: x.qty + qty } : x))
      return [...c, { id, ml, qty }]
    })
    if (open) setCartOpen(true)
    notify(STRINGS[lang].added)
  }, [lang, notify])

  const setQty = (id, ml, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((x) => !(x.id === id && x.ml === ml)) : c.map((x) => (x.id === id && x.ml === ml ? { ...x, qty } : x))))
  const removeFromCart = (id, ml) => setCart((c) => c.filter((x) => !(x.id === id && x.ml === ml)))
  const clearCart = () => setCart([])

  const toggleWish = (id) => {
    const has = wishlist.includes(id)
    notify(STRINGS[lang][has ? 'removedWish' : 'addedWish'])
    setWishlist((w) => (has ? w.filter((x) => x !== id) : [...w, id]))
  }

  const priceOf = (id, ml) => findProduct(id)?.sizes.find((s) => s.ml === ml)?.price ?? null
  const formatPrice = (n) => (n == null ? t('priceSoon') : `${n.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${CONFIG.currency[lang]}`)

  const cartLines = useMemo(() => cart.map((l) => ({ ...l, product: findProduct(l.id) })).filter((l) => l.product), [cart])
  const cartCount = cart.reduce((s, l) => s + l.qty, 0)
  const totalOf = (lines) => {
    if (lines.some((l) => priceOf(l.id, l.ml) == null)) return null
    return lines.reduce((s, l) => s + priceOf(l.id, l.ml) * l.qty, 0)
  }

  const shipOf = (lines) => {
    const n = lines.reduce((s, l) => s + l.qty, 0)
    const need = Math.max(0, CONFIG.freeShippingQty - n)
    return { count: n, free: need === 0, need }
  }

  const value = {
    lang, setLang, t, tr, cart, cartLines, cartCount, addToCart, setQty, removeFromCart, clearCart,
    wishlist, toggleWish, cartOpen, setCartOpen, searchOpen, setSearchOpen, toast, notify,
    priceOf, formatPrice, totalOf, shipOf,
  }
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export const useStore = () => useContext(StoreCtx)
