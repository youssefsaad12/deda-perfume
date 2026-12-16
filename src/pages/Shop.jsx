import { BASE } from '../config'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../context/Store'
import { COLLECTIONS, FAMILIES, PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'
import { CloseIcon, SearchIcon } from '../components/Icons'

export default function Shop() {
  const { t, tr } = useStore()
  const [params, setParams] = useSearchParams()
  const [panel, setPanel] = useState(false)
  const gender = params.get('gender') || ''
  const family = params.get('family') || ''
  const collection = params.get('collection') || ''
  const sort = params.get('sort') || 'featured'
  const q = params.get('q') || ''

  const set = (k, v) => {
    const n = new URLSearchParams(params)
    v ? n.set(k, v) : n.delete(k)
    setParams(n, { replace: true })
  }

  const list = useMemo(() => {
    let l = PRODUCTS.filter(
      (p) =>
        (!gender || p.gender === gender || (p.gender === 'unisex' && gender !== '')) &&
        (!family || p.family === family) &&
        (!collection || p.collections.includes(collection)) &&
        (!q || [p.name, p.inspiredBy, ...Object.values(p.notes).flat()].join(' ').toLowerCase().includes(q.toLowerCase())),
    )
    if (sort === 'az') l = [...l].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'za') l = [...l].sort((a, b) => b.name.localeCompare(a.name))
    if (sort === 'featured') l = [...l].sort((a, b) => b.badges.length - a.badges.length)
    return l
  }, [gender, family, collection, sort, q])

  const coll = COLLECTIONS.find((c) => c.id === collection)
  const fam = FAMILIES.find((f) => f.id === family)
  const title = coll ? tr(coll.name) : fam ? tr(fam.name) : gender === 'her' ? t('forHer') : gender === 'him' ? t('forHim') : t('shop')

  const Filters = (
    <div className="filters">
      <div className="f-group">
        <h4>{t('gender')}</h4>
        {[['', t('all')], ['her', t('forHer')], ['him', t('forHim')]].map(([v, l]) => (
          <button key={v} className={`chip ${gender === v ? 'on' : ''}`} onClick={() => set('gender', v)}>{l}</button>
        ))}
      </div>
      <div className="f-group">
        <h4>{t('collection')}</h4>
        <button className={`chip ${!collection ? 'on' : ''}`} onClick={() => set('collection', '')}>{t('all')}</button>
        {COLLECTIONS.map((c) => (
          <button key={c.id} className={`chip ${collection === c.id ? 'on' : ''}`} onClick={() => set('collection', c.id)}>{tr(c.name)}</button>
        ))}
      </div>
      <div className="f-group">
        <h4>{t('family')}</h4>
        <button className={`chip ${!family ? 'on' : ''}`} onClick={() => set('family', '')}>{t('all')}</button>
        {FAMILIES.map((f) => (
          <button key={f.id} className={`chip ${family === f.id ? 'on' : ''}`} onClick={() => set('family', f.id)}>{f.icon} {tr(f.name)}</button>
        ))}
      </div>
    </div>
  )

  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(${coll?.image || BASE + 'images/collection-grid.webp'})` }}>
        <div className="container">
          <span className="eyebrow">DEDA Perfume</span>
          <h1>{title}</h1>
          {coll && <p>{tr(coll.tagline)}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container shop">
          <aside className="only-desktop">{Filters}</aside>
          <div>
            <div className="toolbar">
              <div className="search-inline">
                <SearchIcon size={18} />
                <input value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('search')} />
              </div>
              <button className="btn btn-outline btn-sm only-mobile" onClick={() => setPanel(true)}>{t('filters')}</button>
              <span className="muted">{list.length} {t('results')}</span>
              <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label={t('sort')}>
                <option value="featured">{t('sortFeatured')}</option>
                <option value="az">{t('sortAZ')}</option>
                <option value="za">{t('sortZA')}</option>
              </select>
            </div>
            {list.length === 0 ? <p className="empty">{t('noResults')}</p> : (
              <div className="grid grid-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            )}
          </div>
        </div>
      </section>
      <div className={`drawer-backdrop ${panel ? 'open' : ''}`} onClick={() => setPanel(false)} />
      <aside className={`side-menu ${panel ? 'open' : ''}`}>
        <div className="side-head"><h3>{t('filters')}</h3><button className="icon-btn" onClick={() => setPanel(false)}><CloseIcon /></button></div>
        {Filters}
        <button className="btn btn-gold btn-block" onClick={() => setPanel(false)}>{list.length} {t('results')}</button>
      </aside>
    </>
  )
}
