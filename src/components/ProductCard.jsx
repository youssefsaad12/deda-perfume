import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/Store'
import { FAMILIES } from '../data/products'
import { HeartIcon } from './Icons'

export default function ProductCard({ p }) {
  const { t, tr, wishlist, toggleWish, addToCart, formatPrice } = useStore()
  const nav = useNavigate()
  const fam = FAMILIES.find((f) => f.id === p.family)
  const from = p.sizes[0]
  const wished = wishlist.includes(p.id)

  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${p.id}`} aria-label={p.name}>
          <img src={p.image} alt={p.name} loading="lazy" />
        </Link>
        <div className="badges">
          {p.badges.includes('best') && <span className="badge">{t('bestSellers')}</span>}
          {p.collections.includes('ready-to-glow') && <span className="badge badge-rose">NEW</span>}
        </div>
        <button className={`wish ${wished ? 'on' : ''}`} onClick={() => toggleWish(p.id)} aria-label={t('wishlist')}>
          <HeartIcon size={18} filled={wished} />
        </button>
        <div className="card-actions">
          <button className="btn btn-sm btn-ghost-light" onClick={() => addToCart(p.id, from.ml)}>{t('addToCart')}</button>
          <button className="btn btn-sm btn-gold" onClick={() => nav('/checkout', { state: { buyNow: { id: p.id, ml: from.ml, qty: 1 } } })}>{t('buyNow')}</button>
        </div>
      </div>
      <div className="card-body">
        <span className="card-fam">{fam?.icon} {tr(fam?.name)}</span>
        <Link to={`/product/${p.id}`} className="card-title">{p.name}</Link>
        {p.inspiredBy && <span className="card-insp">{t('inspiredBy')} {p.inspiredBy}</span>}
        <span className="card-price">{from.price == null ? t('priceSoon') : formatPrice(from.price)}</span>
      </div>
    </article>
  )
}
