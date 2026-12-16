import { BASE } from '../config'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../context/Store'
import { FAMILIES, PRODUCTS, findProduct } from '../data/products'
import { REVIEW_QUOTES } from '../data/reviews'
import ProductCard from '../components/ProductCard'
import { BottleIcon, GiftIcon, HeartIcon, ShareIcon, StarIcon, TruckIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function Product() {
  const { id } = useParams()
  const p = findProduct(id)
  const { t, tr, addToCart, wishlist, toggleWish, formatPrice, notify } = useStore()
  const nav = useNavigate()
  const [ml, setMl] = useState(p?.sizes[p.sizes.length - 1].ml)
  const [qty, setQty] = useState(1)
  const [img, setImg] = useState(p?.image)

  useEffect(() => {
    if (!p) return
    setMl(p.sizes[p.sizes.length - 1].ml); setQty(1); setImg(p.image)
    document.title = `${p.name} | DEDA Perfume`
    return () => { document.title = 'DEDA Perfume | Luxury in every drop' }
  }, [p])

  if (!p) return <NotFound />
  const fam = FAMILIES.find((f) => f.id === p.family)
  const size = p.sizes.find((s) => s.ml === ml)
  const images = [p.image, ...(p.gallery || []), BASE + 'images/box-50ml.webp']
  const related = PRODUCTS.filter((x) => x.id !== p.id && (x.family === p.family || x.gender === p.gender)).slice(0, 4)
  const wished = wishlist.includes(p.id)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) { try { await navigator.share({ title: p.name, url }) } catch { /* cancelled */ } }
    else { await navigator.clipboard.writeText(url); notify(t('copied')) }
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <nav className="crumbs">
            <Link to="/">{t('home')}</Link> / <Link to="/shop">{t('shop')}</Link> / <Link to={`/shop?family=${p.family}`}>{tr(fam.name)}</Link> / <span>{p.name}</span>
          </nav>
          <div className="pdp">
            <div className="pdp-gallery">
              <div className="pdp-main"><img src={img} alt={p.name} /></div>
              <div className="thumbs">
                {[...new Set(images)].map((s) => (
                  <button key={s} className={img === s ? 'on' : ''} onClick={() => setImg(s)}><img src={s} alt="" /></button>
                ))}
              </div>
            </div>
            <div className="pdp-info">
              <span className="eyebrow">{fam.icon} {tr(fam.name)} • {p.gender === 'her' ? t('forHer') : p.gender === 'him' ? t('forHim') : t('unisex')}</span>
              <h1>{p.name}</h1>
              {p.inspiredBy && <p className="insp">{t('inspiredBy')} <b>{p.inspiredBy}</b></p>}
              <div className="stars gold">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} size={16} />)} <small className="muted">5.0</small></div>
              <p className="price">{size.price == null ? t('priceSoon') : formatPrice(size.price * qty)}</p>
              <p className="lead">{tr(p.tagline)}</p>

              <div className="opt">
                <h4>{t('size')}</h4>
                <div className="sizes">
                  {p.sizes.map((s) => (
                    <button key={s.ml} className={`size ${ml === s.ml ? 'on' : ''}`} onClick={() => setMl(s.ml)}>
                      <BottleIcon size={s.ml === 50 ? 18 : 24} />
                      <b>{s.ml} ml</b>
                      <small>{s.price == null ? t('priceSoon') : formatPrice(s.price)}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="buy-row">
                <div className="qty qty-lg">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)}>+</button>
                </div>
                <button className="btn btn-outline grow" onClick={() => addToCart(p.id, ml, qty)}>{t('addToCart')}</button>
                <button className={`icon-btn wish-lg ${wished ? 'on' : ''}`} onClick={() => toggleWish(p.id)} aria-label={t('wishlist')}><HeartIcon filled={wished} /></button>
              </div>
              <button className="btn btn-gold btn-block btn-lg" onClick={() => nav('/checkout', { state: { buyNow: { id: p.id, ml, qty } } })}>{t('buyNow')}</button>

              <div className="notes">
                <h4>{t('notes')}</h4>
                {['top', 'heart', 'base'].map((k, i) => (
                  <div key={k} className="note-row" style={{ '--w': `${100 - i * 18}%` }}>
                    <span className="note-label">{t(k)}</span>
                    <div className="note-chips">{p.notes[k].map((n) => <span key={n} className="chip on">{n}</span>)}</div>
                  </div>
                ))}
              </div>

              <ul className="assure">
                <li><TruckIcon size={20} /> {t('delivery')}</li>
                <li><GiftIcon size={20} /> {t('giftWrap')}</li>
                <li><BottleIcon size={20} /> {t('authentic')}</li>
                <li><button className="link-btn" onClick={share}><ShareIcon size={18} /> {t('share')}</button></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2 className="h-center">{t('reviewsTitle')}</h2>
          <div className="quotes">
            {REVIEW_QUOTES.slice(3, 6).map((r, i) => (
              <blockquote key={i} className="quote" dir="rtl">
                <div className="stars">{Array.from({ length: 5 }).map((_, j) => <StarIcon key={j} size={14} />)}</div>
                <p>“{r.text}”</p>
              </blockquote>
            ))}
          </div>
          <div className="center"><Link to="/reviews" className="link-gold">{t('viewAll')} →</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h-center">{t('related')}</h2>
          <div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </div>
      </section>

      <div className="sticky-buy only-mobile">
        <div><b>{p.name}</b><small>{ml}ml · {size.price == null ? t('priceSoon') : formatPrice(size.price)}</small></div>
        <button className="btn btn-gold" onClick={() => nav('/checkout', { state: { buyNow: { id: p.id, ml, qty } } })}>{t('buyNow')}</button>
      </div>
    </>
  )
}
