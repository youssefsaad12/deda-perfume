import { BASE } from '../config'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { COLLECTIONS, PRODUCTS } from '../data/products'
import { REVIEW_QUOTES, REVIEW_SHOTS } from '../data/reviews'
import ProductCard from '../components/ProductCard'
import { Lightbox } from '../components/Overlays'
import { ChevronIcon, InstagramIcon, StarIcon } from '../components/Icons'
import { SectionHead } from './Home'

function PageHero({ title, sub, img = BASE + 'images/bottle-spray.webp' }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `url(${img})` }}>
      <div className="container"><span className="eyebrow">DEDA Perfume</span><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
    </section>
  )
}

export function Collections() {
  const { t, tr } = useStore()
  return (
    <>
      <PageHero title={t('collections')} sub="Your scent, your story" img={BASE + 'images/her-him.webp'} />
      <section className="section">
        <div className="container coll-list">
          {COLLECTIONS.map((c, i) => {
            const items = PRODUCTS.filter((p) => p.collections.includes(c.id))
            return (
              <div key={c.id} className={`coll-row ${i % 2 ? 'rev' : ''}`}>
                <Link to={`/shop?collection=${c.id}`} className="coll-row-img"><img src={c.image} alt={tr(c.name)} loading="lazy" /></Link>
                <div>
                  <span className="eyebrow">{items.length} {t('results')}</span>
                  <h2>{tr(c.name)}</h2>
                  <p className="muted">{tr(c.tagline)}</p>
                  <div className="mini-list">{items.slice(0, 8).map((p) => <Link key={p.id} to={`/product/${p.id}`} className="chip">{p.name}</Link>)}</div>
                  <Link to={`/shop?collection=${c.id}`} className="btn btn-gold">{t('shopNow')}</Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}

export function Wishlist() {
  const { t, wishlist } = useStore()
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id))
  return (
    <section className="section">
      <div className="container">
        <SectionHead title={t('wishlist')} />
        {items.length === 0 ? (
          <div className="center-col"><p className="muted">{t('emptyWishlist')}</p><Link to="/shop" className="btn btn-gold">{t('shopNow')}</Link></div>
        ) : <div className="grid">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
      </div>
    </section>
  )
}

export function Reviews() {
  const { t } = useStore()
  const [shot, setShot] = useState(null)
  return (
    <>
      <PageHero title={t('reviewsTitle')} sub={t('reviewsSub')} img={BASE + 'images/elegant-girl.webp'} />
      <section className="section section-dark">
        <div className="container">
          <div className="rating-big"><b>5.0</b><div className="stars">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} size={22} />)}</div><span>{t('reviewsSub')}</span></div>
          <div className="quotes">
            {REVIEW_QUOTES.map((q, i) => (
              <blockquote key={i} className="quote" dir="rtl">
                <div className="stars">{Array.from({ length: q.stars }).map((_, j) => <StarIcon key={j} size={14} />)}</div>
                <p>“{q.text}”</p>
              </blockquote>
            ))}
          </div>
          <div className="masonry">
            {REVIEW_SHOTS.map((s) => (
              <button key={s} className="shot" onClick={() => setShot(s)}><img src={s} alt="review" loading="lazy" /></button>
            ))}
          </div>
          <div className="center"><a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-outline"><InstagramIcon size={18} /> @{CONFIG.instagramHandle}</a></div>
        </div>
      </section>
      <Lightbox src={shot} onClose={() => setShot(null)} />
    </>
  )
}

export function About() {
  const { t, lang } = useStore()
  const ar = lang === 'ar'
  return (
    <>
      <PageHero title={t('about')} sub="Inspired by the original. Crafted with passion." img={BASE + 'images/bottle-classic.webp'} />
      <section className="section">
        <div className="container story-in">
          <img src={BASE + 'images/model-blue.webp'} alt="" className="story-img" />
          <div>
            <h2>{t('aboutTitle')}</h2>
            <p>{t('storyText')}</p>
            <p>{ar ? 'بدأت DEDA بحلم بسيط: إن كل حد يقدر يلبس ريحة فخمة بتعبر عنه، بجودة عالية وسعر في المتناول. بنختار كل ريحة بعناية، ونختبر الثبات والفوحان قبل ما توصلك.' : 'DEDA started with a simple dream: everyone deserves a luxurious scent that tells their story — premium quality at an accessible price. Every scent is carefully selected and tested for longevity and projection before it reaches you.'}</p>
            <div className="pills"><span>High quality oils</span><span>Expertly blended</span><span>Made with love</span></div>
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container stats">
          <div><b>40+</b><span>{ar ? 'ريحة' : 'Scents'}</span></div>
          <div><b>12h+</b><span>{ar ? 'ثبات' : 'Longevity'}</span></div>
          <div><b>27</b><span>{ar ? 'محافظة بنوصلها' : 'Governorates delivered'}</span></div>
          <div><b>♡</b><span>{ar ? 'عملاء سعداء' : 'Happy customers'}</span></div>
        </div>
      </section>
    </>
  )
}

const FAQ = [
  { q: { ar: 'البرفانات بتثبت قد إيه؟', en: 'How long do the perfumes last?' }, a: { ar: 'برفاناتنا Eau de Parfum بتركيز عالي، وبتثبت معاك طول اليوم حسب نوع البشرة والجو.', en: 'Our perfumes are high-concentration Eau de Parfum and last all day, depending on skin type and weather.' } },
  { q: { ar: 'يعني إيه "مستوحى من"؟', en: 'What does "Inspired by" mean?' }, a: { ar: 'يعني الريحة مستوحاة من عطر عالمي مشهور، بتركيبة DEDA الخاصة وجودة عالية وسعر أوفر.', en: 'The scent is inspired by a famous designer fragrance, made with DEDA’s own blend, high quality and a friendlier price.' } },
  { q: { ar: 'الأحجام المتاحة إيه؟', en: 'Which sizes are available?' }, a: { ar: 'متاح 50ml و 100ml.', en: '50ml and 100ml.' } },
  { q: { ar: 'بتوصلوا فين؟', en: 'Where do you deliver?' }, a: { ar: 'بنوصل لكل محافظات مصر، والدفع عند الاستلام متاح.', en: 'We deliver all over Egypt, with cash on delivery available.' } },
  { q: { ar: 'أطلب إزاي؟', en: 'How do I order?' }, a: { ar: 'اختار البرفان والحجم واضغط "اشتري الآن"، اكتب بياناتك والطلب هيتبعتلنا ونأكد معاك.', en: 'Pick your perfume and size, tap "Buy Now", fill in your details and we’ll confirm your order.' } },
  { q: { ar: 'ينفع أطلبه هدية؟', en: 'Can I order it as a gift?' }, a: { ar: 'طبعًا! اختار تغليف الهدية واكتب رسالة الكارت وإحنا نجهزها.', en: 'Of course! Choose gift wrapping, add a card message and we’ll prepare it.' } },
  { q: { ar: 'مش عارف أختار ريحة؟', en: 'Not sure which scent to choose?' }, a: { ar: 'جرب كويز "اعرف ريحتك" أو ابعتلنا DM بكلمة VIBE ونرشحلك.', en: 'Try our "Find your scent" quiz or DM us "VIBE" for personal recommendations.' } },
]

export function Faq() {
  const { t, tr } = useStore()
  return (
    <section className="section">
      <div className="container narrow">
        <SectionHead title={t('faq')} />
        <div className="faq">
          {FAQ.map((x, i) => (
            <details key={i}>
              <summary>{tr(x.q)} <ChevronIcon size={18} /></summary>
              <p>{tr(x.a)}</p>
            </details>
          ))}
        </div>
        <div className="center"><a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-gold"><InstagramIcon size={18} /> {t('contact')}</a></div>
      </div>
    </section>
  )
}
