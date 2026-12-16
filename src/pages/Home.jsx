import { BASE } from '../config'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { COLLECTIONS, FAMILIES, PRODUCTS, findProduct } from '../data/products'
import { REVIEW_QUOTES, REVIEW_SHOTS } from '../data/reviews'
import ProductCard from '../components/ProductCard'
import { Lightbox } from '../components/Overlays'
import { BottleIcon, Butterfly, DiamondIcon, GiftIcon, InstagramIcon, SparkIcon, StarIcon } from '../components/Icons'

const IG = [BASE + 'images/inspired-collection.webp', BASE + 'images/coconut-poster.webp', BASE + 'images/her-him.webp', BASE + 'images/collection-grid.webp', BASE + 'images/bottle-classic.webp', BASE + 'images/box-50ml.webp']

export function SectionHead({ eyebrow, title, sub, to, cta }) {
  return (
    <div className="sec-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="divider"><Butterfly size={26} /></div>
      {sub && <p className="muted">{sub}</p>}
      {to && <Link to={to} className="link-gold">{cta} →</Link>}
    </div>
  )
}

export default function Home() {
  const { t, tr, lang } = useStore()
  const nav = useNavigate()
  const [tab, setTab] = useState('best')
  const [shot, setShot] = useState(null)

  const tabs = {
    best: PRODUCTS.filter((p) => p.badges.includes('best')),
    new: PRODUCTS.filter((p) => p.collections.includes('ready-to-glow')),
    him: PRODUCTS.filter((p) => p.gender === 'him'),
  }
  const spot = findProduct('coconut')

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="sparkles" aria-hidden="true">{Array.from({ length: 24 }).map((_, i) => <i key={i} style={{ '--i': i }} />)}</div>
        <div className="container hero-in">
          <div className="hero-text">
            <span className="eyebrow">DEDA PERFUME • {lang === 'ar' ? 'كوليكشن جديد' : 'New Collection'}</span>
            <h1>
              <span className="gold-text">Luxury</span>
              <span className="script rose">in every drop</span>
            </h1>
            <p>{t('heroSub')}</p>
            <div className="hero-cta">
              <Link to="/shop" className="btn btn-gold btn-lg">{t('heroCta')}</Link>
              <Link to="/quiz" className="btn btn-outline btn-lg">✨ {t('heroCta2')}</Link>
            </div>
            <div className="hero-stats">
              <div><b>55+</b><span>{lang === 'ar' ? 'ريحة' : 'Scents'}</span></div>
              <div><b>50 / 100</b><span>ml</span></div>
              <div><b>★ 5.0</b><span>{lang === 'ar' ? 'تقييم العملاء' : 'Customer rating'}</span></div>
            </div>
          </div>
          <div className="hero-media">
            <div className="hero-glow" />
            <img src={BASE + 'images/brand-model.webp'} alt="DEDA Perfume" className="hero-round" />
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="perks">
        <div className="container perks-in">
          {[[BottleIcon, 'perk1'], [DiamondIcon, 'perk2'], [SparkIcon, 'perk3'], [GiftIcon, 'perk4']].map(([I, k]) => (
            <div key={k} className="perk"><I size={34} /><div><b>{t(k)}</b><span>{t(k + 'd')}</span></div></div>
          ))}
        </div>
      </section>

      {/* OFFER */}
      <section className="offer">
        <div className="container offer-in">
          <img src={BASE + 'images/offer.webp'} alt={t('offerTitle')} loading="lazy" />
          <div className="offer-text">
            <span className="eyebrow">{t('offerTitle')}</span>
            <div className="offer-prices">
              <div><small>50ml</small><b>300</b><em>{lang === 'ar' ? 'ج.م' : 'EGP'}</em></div>
              <div><small>100ml</small><b>500</b><em>{lang === 'ar' ? 'ج.م' : 'EGP'}</em></div>
            </div>
            <p>{t('offerText')}</p>
            <Link to="/shop" className="btn btn-gold">{t('offerCta')}</Link>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Collections" title={lang === 'ar' ? 'اكتشف الكوليكشنز' : 'Discover our collections'} to="/collections" cta={t('viewAll')} />
          <div className="coll-grid">
            {COLLECTIONS.map((c, i) => (
              <Link key={c.id} to={`/shop?collection=${c.id}`} className={`coll-card ${i === 0 ? 'big' : ''}`}>
                <img src={c.image} alt={tr(c.name)} loading="lazy" />
                <div className="coll-info">
                  <h3>{tr(c.name)}</h3>
                  <span>{tr(c.tagline)}</span>
                  <em>{t('explore')} →</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS TABS */}
      <section className="section section-dark">
        <div className="container">
          <SectionHead eyebrow="Shop" title={lang === 'ar' ? 'اختار ريحتك المفضلة' : 'Choose your favorite scent'} />
          <div className="tabs">
            {[['best', t('bestSellers')], ['new', 'Ready to Glow'], ['him', t('forHim')]].map(([k, l]) => (
              <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
            ))}
          </div>
          <div className="grid">
            {tabs[tab].slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
          <div className="center"><Link to="/shop" className="btn btn-outline">{t('viewAll')}</Link></div>
        </div>
      </section>

      {/* SPOTLIGHT */}
      <section className="spotlight">
        <div className="container spot-in">
          <div className="spot-media"><img src={BASE + 'images/coconut-bottle.webp'} alt={spot.name} /></div>
          <div className="spot-text">
            <span className="eyebrow">{lang === 'ar' ? 'برفان الشهر' : 'Scent of the month'}</span>
            <h2>COCONUT <span className="script rose">Passion</span></h2>
            <p className="caps">Unforgettable. Irresistible.</p>
            <p>{tr(spot.tagline)}</p>
            <ul className="spot-notes">
              <li><span>🥥</span><div><b>Coconut Milk</b><small>{lang === 'ar' ? 'فخامة استوائية' : 'Embrace the essence of paradise'}</small></div></li>
              <li><span>🍓</span><div><b>Fruity & Vibrant</b><small>{lang === 'ar' ? 'انفجار من البهجة' : 'A playful burst of joy'}</small></div></li>
              <li><span>🌼</span><div><b>Warm Vanilla</b><small>{lang === 'ar' ? 'لمسة دافية بتفضل معاك' : 'Leaves a lasting, sweet impression'}</small></div></li>
            </ul>
            <div className="hero-cta">
              <button className="btn btn-gold" onClick={() => nav('/checkout', { state: { buyNow: { id: 'coconut', ml: 100, qty: 1 } } })}>{t('buyNow')}</button>
              <Link to="/product/coconut" className="btn btn-outline">{t('explore')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAMILIES */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Scent Families" title={t('categories')} />
          <div className="fam-grid">
            {FAMILIES.map((f) => (
              <Link key={f.id} to={`/shop?family=${f.id}`} className="fam">
                <span className="fam-ic">{f.icon}</span>
                <b>{tr(f.name)}</b>
                <small>{PRODUCTS.filter((p) => p.family === f.id).length} {t('results')}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HER / HIM */}
      <section className="split">
        <Link to="/shop?gender=her" className="split-card" style={{ backgroundImage: `url(${BASE}images/elegant-girl.webp)` }}>
          <div><span className="script">For Every</span><h3>Elegant Girl</h3><em>{t('forHer')} →</em></div>
        </Link>
        <Link to="/shop?gender=him" className="split-card" style={{ backgroundImage: `url(${BASE}images/black-lexus.webp)` }}>
          <div><span className="script">Follow to be</span><h3>Unique</h3><em>{t('forHim')} →</em></div>
        </Link>
      </section>

      {/* STORY */}
      <section className="section story">
        <div className="container story-in">
          <img src={BASE + 'images/model-blue.webp'} alt="" className="story-img" loading="lazy" />
          <div>
            <span className="eyebrow">Inspired by the original • Crafted with passion</span>
            <h2>{t('storyTitle')}</h2>
            <p className="script rose big">Fall in love with every spray ♡</p>
            <p>{t('storyText')}</p>
            <div className="pills"><span>High quality oils</span><span>Expertly blended</span><span>Made with love</span></div>
            <Link to="/about" className="link-gold">{t('about')} →</Link>
          </div>
        </div>
      </section>

      {/* MENUS */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="DEDA MENU" title={t('menuTitle')} sub={t('menuSub')} />
          <div className="menus">
            {['menu-women', 'menu-men', 'collage'].map((n) => (
              <button key={n} className="menu-card" onClick={() => setShot(BASE + 'images/' + n + '.webp')}>
                <img src={BASE + 'images/' + n + '.webp'} alt={t('menuTitle')} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section section-dark">
        <div className="container">
          <SectionHead eyebrow="Reviews" title={t('reviewsTitle')} sub={t('reviewsSub')} to="/reviews" cta={t('viewAll')} />
          <div className="quotes">
            {REVIEW_QUOTES.slice(0, 3).map((q, i) => (
              <blockquote key={i} className="quote" dir="rtl">
                <div className="stars">{Array.from({ length: q.stars }).map((_, j) => <StarIcon key={j} size={16} />)}</div>
                <p>“{q.text}”</p>
              </blockquote>
            ))}
          </div>
          <div className="shots-row">
            {REVIEW_SHOTS.slice(0, 5).map((s) => (
              <button key={s} className="shot" onClick={() => setShot(s)}><img src={s} alt="review" loading="lazy" /></button>
            ))}
          </div>
        </div>
      </section>

      {/* QUIZ CTA */}
      <section className="quiz-cta">
        <div className="container quiz-cta-in">
          <div>
            <span className="script gold-text big">Your signature scent starts now ✨</span>
            <p>{t('quizSub')}</p>
          </div>
          <Link to="/quiz" className="btn btn-gold btn-lg">{t('quiz')}</Link>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={`@${CONFIG.instagramHandle}`} title={t('igTitle')} />
          <div className="ig-grid">
            {IG.map((s) => (
              <a key={s} href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="ig">
                <img src={s} alt="" loading="lazy" />
                <span><InstagramIcon size={28} /></span>
              </a>
            ))}
          </div>
          <div className="center"><a className="btn btn-outline" href={CONFIG.instagramUrl} target="_blank" rel="noreferrer"><InstagramIcon size={18} /> {t('followUs')} @{CONFIG.instagramHandle}</a></div>
        </div>
      </section>

      <Lightbox src={shot} onClose={() => setShot(null)} />
    </>
  )
}
