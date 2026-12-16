import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { COLLECTIONS, FAMILIES } from '../data/products'
import { Logo } from './Header'
import { InstagramIcon, WhatsappIcon } from './Icons'

export default function Footer() {
  const { t, tr, notify } = useStore()
  const [email, setEmail] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    notify(t('subscribed'))
    setEmail('')
  }
  return (
    <footer className="footer">
      <div className="container">
        <div className="news">
          <div>
            <h3 className="script">Your signature scent starts now</h3>
            <p>{t('newsletter')}</p>
          </div>
          <form onSubmit={submit}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('emailPh')} required />
            <button className="btn btn-gold">{t('subscribe')}</button>
          </form>
        </div>
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="muted">Your scent, your story. <br />Luxury in every drop.</p>
            <div className="socials">
              <a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              {CONFIG.whatsapp && <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon /></a>}
            </div>
          </div>
          <div>
            <h4>{t('collections')}</h4>
            {COLLECTIONS.map((c) => <Link key={c.id} to={`/shop?collection=${c.id}`}>{tr(c.name)}</Link>)}
          </div>
          <div>
            <h4>{t('categories')}</h4>
            {FAMILIES.map((f) => <Link key={f.id} to={`/shop?family=${f.id}`}>{tr(f.name)}</Link>)}
          </div>
          <div>
            <h4>DEDA</h4>
            <Link to="/about">{t('about')}</Link>
            <Link to="/reviews">{t('reviews')}</Link>
            <Link to="/quiz">{t('quiz')}</Link>
            <Link to="/faq">{t('faq')}</Link>
            <Link to="/wishlist">{t('wishlist')}</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DEDA Perfume</span>
          <span>{t('delivery')} • {t('cod')}</span>
        </div>
      </div>
    </footer>
  )
}
