import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { PRODUCTS } from '../data/products'
import { CloseIcon, InstagramIcon, SearchIcon, WhatsappIcon } from './Icons'

export function ShipBar({ ship }) {
  const { t } = useStore()
  const pct = Math.min(100, (ship.count / CONFIG.freeShippingQty) * 100)
  return (
    <div className={`ship-bar ${ship.free ? 'ok' : ''}`}>
      <p>{ship.free ? t('shipUnlocked') : t('shipMore')(ship.need)}</p>
      <div className="ship-track"><span style={{ width: pct + '%' }} /></div>
    </div>
  )
}

export function CartDrawer() {
  const { t, cartLines, cartOpen, setCartOpen, setQty, removeFromCart, priceOf, formatPrice, totalOf, shipOf } = useStore()
  const nav = useNavigate()
  const total = totalOf(cartLines)
  const ship = shipOf(cartLines)
  return (
    <>
      <div className={`drawer-backdrop ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
        <div className="side-head">
          <h3>{t('cart')}</h3>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close"><CloseIcon /></button>
        </div>
        {cartLines.length === 0 ? (
          <div className="empty">
            <p>{t('emptyCart')}</p>
            <button className="btn btn-gold" onClick={() => { setCartOpen(false); nav('/shop') }}>{t('shopNow')}</button>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {cartLines.map((l) => {
                const price = priceOf(l.id, l.ml)
                return (
                  <li key={l.id + l.ml}>
                    <img src={l.product.image} alt="" />
                    <div>
                      <Link to={`/product/${l.id}`} onClick={() => setCartOpen(false)}>{l.product.name}</Link>
                      <small>{l.ml}ml · {price == null ? t('priceSoon') : formatPrice(price)}</small>
                      <div className="qty">
                        <button onClick={() => setQty(l.id, l.ml, l.qty - 1)}>−</button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(l.id, l.ml, l.qty + 1)}>+</button>
                      </div>
                    </div>
                    <button className="link-btn" onClick={() => removeFromCart(l.id, l.ml)}>{t('remove')}</button>
                  </li>
                )
              })}
            </ul>
            <div className="cart-foot">
              <ShipBar ship={ship} />
              <div className="row-between"><span>{t('subtotal')}</span><b>{total == null ? t('priceOnOrder') : formatPrice(total)}</b></div>
              <button className="btn btn-gold btn-block" onClick={() => { setCartOpen(false); nav('/checkout') }}>{t('checkout')}</button>
              <button className="btn btn-outline btn-block" onClick={() => setCartOpen(false)}>{t('continueShopping')}</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export function SearchOverlay() {
  const { t, searchOpen, setSearchOpen } = useStore()
  const [q, setQ] = useState('')
  const ref = useRef()
  useEffect(() => {
    if (searchOpen) setTimeout(() => ref.current?.focus(), 50)
    else setQ('')
  }, [searchOpen])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setSearchOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [setSearchOpen])
  const res = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return []
    return PRODUCTS.filter((p) => [p.name, p.inspiredBy, ...Object.values(p.notes).flat()].join(' ').toLowerCase().includes(s)).slice(0, 8)
  }, [q])
  if (!searchOpen) return null
  return (
    <div className="search-overlay" onClick={() => setSearchOpen(false)}>
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <div className="search-input">
          <SearchIcon />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} />
          <button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close"><CloseIcon /></button>
        </div>
        {q && (
          <ul className="search-res">
            {res.length === 0 && <li className="muted">{t('noResults')}</li>}
            {res.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.id}`} onClick={() => setSearchOpen(false)}>
                  <img src={p.image} alt="" />
                  <span><b>{p.name}</b>{p.inspiredBy && <small>{p.inspiredBy}</small>}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!q && (
          <div className="search-tags">
            {['Coconut', 'Oud', 'Vanilla', 'Rose', 'Black Lexus', 'Khamra'].map((s) => (
              <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function Toast() {
  const { toast } = useStore()
  return <div className={`toast ${toast ? 'show' : ''}`} key={toast?.id}>{toast?.msg}</div>
}

export function FloatingContact() {
  const href = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : CONFIG.instagramUrl
  return (
    <a className="float-contact" href={href} target="_blank" rel="noreferrer" aria-label="Contact">
      {CONFIG.whatsapp ? <WhatsappIcon size={26} /> : <InstagramIcon size={26} />}
    </a>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function Lightbox({ src, onClose }) {
  useEffect(() => {
    if (!src) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [src, onClose])
  if (!src) return null
  return (
    <div className="lightbox" onClick={onClose}>
      <img src={src} alt="" />
      <button className="icon-btn" aria-label="Close"><CloseIcon /></button>
    </div>
  )
}
