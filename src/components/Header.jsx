import { BASE } from '../config'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { COLLECTIONS, FAMILIES } from '../data/products'
import { BagIcon, ChevronIcon, CloseIcon, GlobeIcon, HeartIcon, MenuIcon, SearchIcon } from './Icons'

export function Logo({ small }) {
  return (
    <Link to="/" className={`logo ${small ? 'logo-sm' : ''}`} aria-label="DEDA Perfume">
      <img src={BASE + 'images/logo-round.png'} alt="" className="logo-mark" />
      <span className="logo-text">
        <b>DEDA</b>
        <small>Perfume</small>
      </span>
    </Link>
  )
}

export default function Header() {
  const { t, tr, lang, setLang, cartCount, wishlist, setCartOpen, setSearchOpen } = useStore()
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()

  useEffect(() => { setMobile(false) }, [loc])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <div className="announce">
        <div className="announce-track">
          {[0, 1, 2].map((i) => <span key={i}>{tr(CONFIG.announcement)}</span>)}
        </div>
      </div>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-in">
          <button className="icon-btn only-mobile" onClick={() => setMobile(true)} aria-label="Menu"><MenuIcon /></button>
          <Logo />
          <nav className="nav only-desktop">
            <NavLink to="/" end>{t('home')}</NavLink>
            <div className="nav-drop">
              <NavLink to="/shop">{t('shop')} <ChevronIcon size={14} /></NavLink>
              <div className="mega">
                <div>
                  <h4>{t('collections')}</h4>
                  {COLLECTIONS.map((c) => <Link key={c.id} to={`/shop?collection=${c.id}`}>{tr(c.name)}</Link>)}
                </div>
                <div>
                  <h4>{t('categories')}</h4>
                  {FAMILIES.map((f) => <Link key={f.id} to={`/shop?family=${f.id}`}>{f.icon} {tr(f.name)}</Link>)}
                </div>
                <Link to="/shop?collection=ready-to-glow" className="mega-promo">
                  <img src={BASE + 'images/signature.webp'} alt="" />
                  <span>Ready to Glow ♡<small>{t('shopNow')}</small></span>
                </Link>
              </div>
            </div>
            <NavLink to="/collections">{t('collections')}</NavLink>
            <Link to="/shop?gender=her">{t('forHer')}</Link>
            <Link to="/shop?gender=him">{t('forHim')}</Link>
            <NavLink to="/quiz">{t('quiz')}</NavLink>
            <NavLink to="/reviews">{t('reviews')}</NavLink>
          </nav>
          <div className="header-actions">
            <button className="icon-btn lang-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label="Language">
              <GlobeIcon size={18} /> <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label={t('search')}><SearchIcon /></button>
            <Link className="icon-btn only-desktop-flex" to="/wishlist" aria-label={t('wishlist')}>
              <HeartIcon />{wishlist.length > 0 && <i className="count">{wishlist.length}</i>}
            </Link>
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label={t('cart')}>
              <BagIcon />{cartCount > 0 && <i className="count">{cartCount}</i>}
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer-backdrop ${mobile ? 'open' : ''}`} onClick={() => setMobile(false)} />
      <aside className={`side-menu ${mobile ? 'open' : ''}`}>
        <div className="side-head">
          <Logo small />
          <button className="icon-btn" onClick={() => setMobile(false)} aria-label="Close"><CloseIcon /></button>
        </div>
        <nav className="side-nav">
          <Link to="/">{t('home')}</Link>
          <Link to="/shop">{t('shop')}</Link>
          <Link to="/shop?gender=her">{t('forHer')}</Link>
          <Link to="/shop?gender=him">{t('forHim')}</Link>
          <details>
            <summary>{t('collections')} <ChevronIcon size={16} /></summary>
            {COLLECTIONS.map((c) => <Link key={c.id} to={`/shop?collection=${c.id}`}>{tr(c.name)}</Link>)}
          </details>
          <details>
            <summary>{t('categories')} <ChevronIcon size={16} /></summary>
            {FAMILIES.map((f) => <Link key={f.id} to={`/shop?family=${f.id}`}>{f.icon} {tr(f.name)}</Link>)}
          </details>
          <Link to="/quiz">✨ {t('quiz')}</Link>
          <Link to="/wishlist">{t('wishlist')} ({wishlist.length})</Link>
          <Link to="/reviews">{t('reviews')}</Link>
          <Link to="/about">{t('about')}</Link>
          <Link to="/faq">{t('faq')}</Link>
        </nav>
      </aside>
    </>
  )
}
