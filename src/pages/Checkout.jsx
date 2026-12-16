import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/Store'
import { CONFIG } from '../config'
import { findProduct } from '../data/products'
import { ShipBar } from '../components/Overlays'

const GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'مطروح', 'الوادي الجديد', 'شمال سيناء', 'جنوب سيناء']

export default function Checkout() {
  const { t, cartLines, priceOf, formatPrice, totalOf, shipOf, clearCart } = useStore()
  const { state } = useLocation()
  const buyNow = state?.buyNow
  const lines = buyNow ? [{ ...buyNow, product: findProduct(buyNow.id) }] : cartLines
  const [f, setF] = useState({ name: '', phone: '', city: '', address: '', notes: '', gift: false, giftMsg: '', pay: 'cod' })
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const total = totalOf(lines)
  const ship = shipOf(lines)

  const igUrl = `https://ig.me/m/${CONFIG.instagramHandle}`
  const [copied, setCopied] = useState(false)
  const copyMsg = (text) => {
    const fallback = () => {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      ta.remove()
    }
    try { navigator.clipboard.writeText(text).catch(fallback) } catch { fallback() }
    setCopied(true)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!f.name.trim() || !/^[0-9+\s]{10,15}$/.test(f.phone.trim()) || !f.city || !f.address.trim()) return setErr(t('required'))
    setErr('')
    const msg = [
      '🛍️ طلب جديد — DEDA Perfume',
      '',
      ...lines.map((l) => `• ${l.product.name} — ${l.ml}ml × ${l.qty}${priceOf(l.id, l.ml) != null ? ` = ${priceOf(l.id, l.ml) * l.qty} ج.م` : ''}`),
      '',
      `الإجمالي: ${total == null ? 'يتأكد مع خدمة العملاء' : formatPrice(total)}`,
      `الشحن: ${ship.free ? 'مجاني (3 زجاجات أو أكتر)' : 'يتحدد حسب المحافظة'}`,
      `الاسم: ${f.name}`,
      `الموبايل: ${f.phone}`,
      `المحافظة: ${f.city}`,
      `العنوان: ${f.address}`,
      `الدفع: ${f.pay === 'cod' ? 'عند الاستلام' : 'إنستاباي / محفظة'}`,
      f.gift ? `🎁 تغليف هدية${f.giftMsg ? ` — رسالة: ${f.giftMsg}` : ''}` : '',
      f.notes ? `ملاحظات: ${f.notes}` : '',
    ].filter(Boolean).join('\n')

    // انستجرام مش بيسمح نكتب الرسالة جوه الشات تلقائي، فبننسخها ونفتح الشات والعميل يعمل لصق وإرسال
    copyMsg(msg)
    window.open(igUrl, '_blank')
    setDone(msg)
    if (!buyNow) clearCart()
  }

  if (done) {
    return (
      <section className="section"><div className="container narrow center-col">
        <div className="done-ic">✓</div>
        <h1>{t('orderReady')}</h1>
        <ol className="ig-steps">
          <li>{t('igStep1')}</li>
          <li>{t('igStep2')}</li>
          <li>{t('igStep3')}</li>
        </ol>
        <a href={igUrl} target="_blank" rel="noreferrer" className="btn btn-gold btn-lg" onClick={() => copyMsg(done)}>{t('openIgChat')}</a>
        <button type="button" className="btn btn-outline" onClick={() => copyMsg(done)}>{copied ? t('copiedAgain') : t('copyOrder')}</button>
        <pre className="order-msg" dir="rtl">{done}</pre>
        <Link to="/shop" className="link-btn">{t('continueShopping')}</Link>
      </div></section>
    )
  }

  if (lines.length === 0) {
    return (
      <section className="section"><div className="container narrow center-col">
        <h1>{t('emptyCart')}</h1>
        <Link to="/shop" className="btn btn-gold">{t('shopNow')}</Link>
      </div></section>
    )
  }

  return (
    <section className="section">
      <div className="container checkout">
        <form onSubmit={submit} className="co-form" noValidate>
          <h1>{t('checkout')}</h1>
          <label>{t('name')} *<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label>{t('phone')} *<input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="01xxxxxxxxx" /></label>
          <label>{t('city')} *
            <select value={f.city} onChange={set('city')}>
              <option value="">—</option>
              {GOVS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </label>
          <label>{t('address')} *<textarea rows="2" value={f.address} onChange={set('address')} autoComplete="street-address" /></label>
          <label>{t('notesField')}<textarea rows="2" value={f.notes} onChange={set('notes')} /></label>
          <label className="check"><input type="checkbox" checked={f.gift} onChange={set('gift')} /> {t('giftWrap')} <small className="muted">({CONFIG.giftWrapPrice == null ? t('free') : formatPrice(CONFIG.giftWrapPrice)})</small></label>
          {f.gift && <label>{t('giftMsg')}<input value={f.giftMsg} onChange={set('giftMsg')} maxLength={120} /></label>}
          <fieldset>
            <legend>{t('payment')}</legend>
            <label className="check"><input type="radio" name="pay" value="cod" checked={f.pay === 'cod'} onChange={set('pay')} /> {t('cod')}</label>
            <label className="check"><input type="radio" name="pay" value="instapay" checked={f.pay === 'instapay'} onChange={set('pay')} /> {t('instapay')}</label>
          </fieldset>
          {err && <p className="err">{err}</p>}
          <button className="btn btn-gold btn-lg btn-block">{t('placeOrder')} — {t('orderVia')} Instagram</button>
        </form>
        <aside className="co-summary">
          <h3>{t('orderSummary')}</h3>
          <ul className="cart-lines">
            {lines.map((l) => (
              <li key={l.id + l.ml}>
                <img src={l.product.image} alt="" />
                <div><b>{l.product.name}</b><small>{l.ml}ml × {l.qty}</small></div>
                <span>{priceOf(l.id, l.ml) == null ? '—' : formatPrice(priceOf(l.id, l.ml) * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="row-between"><span>{t('shipping')}</span><b>{ship.free ? t('shipFree') : t('shipByGov')}</b></div>
          <ShipBar ship={ship} />
          <div className="row-between total"><span>{t('total')}</span><b>{total == null ? t('priceOnOrder') : formatPrice(total)}</b></div>
        </aside>
      </div>
    </section>
  )
}
