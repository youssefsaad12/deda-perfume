import { useState } from 'react'
import { useStore } from '../context/Store'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'
import { SectionHead } from './Home'

const STEPS = [
  { key: 'gender', q: 'q1', opts: [['her', 'a_her', '👩'], ['him', 'a_him', '👨'], ['gift', 'a_gift', '🎁']] },
  { key: 'family', q: 'q2', opts: [['sweet', 'a_sweet', '🍬'], ['floral', 'a_floral', '🌸'], ['fruity', 'a_fruity', '🍓'], ['oriental', 'a_oriental', '🪵'], ['fresh', 'a_fresh', '🌊'], ['woody', 'a_woody', '🌲']] },
  { key: 'when', q: 'q3', opts: [['day', 'a_day', '☀️'], ['night', 'a_night', '🌙'], ['summer', 'a_summer', '🏖️'], ['always', 'a_always', '✨']] },
]

const score = (p, a) => {
  let s = 0
  if (a.gender === 'gift' || p.gender === a.gender || p.gender === 'unisex') s += 3
  else s -= 10
  if (p.family === a.family) s += 4
  if (a.when === 'night' && ['oriental', 'sweet'].includes(p.family)) s += 2
  if (a.when === 'day' && ['fresh', 'floral', 'woody'].includes(p.family)) s += 2
  if (a.when === 'summer' && ['fresh', 'fruity'].includes(p.family)) s += 2
  if (p.badges.includes('best')) s += 1
  return s
}

export default function Quiz() {
  const { t } = useStore()
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState({})
  const done = step >= STEPS.length
  const pick = (k, v) => { setAns({ ...ans, [k]: v }); setStep(step + 1) }
  const results = done ? [...PRODUCTS].sort((a, b) => score(b, ans) - score(a, ans)).slice(0, 4) : []

  return (
    <section className="section quiz">
      <div className="container">
        <SectionHead eyebrow="DEDA" title={done ? t('quizResult') : t('quizTitle')} sub={!done && t('quizSub')} />
        {!done ? (
          <div className="quiz-box">
            <div className="progress"><i style={{ width: `${(step / STEPS.length) * 100}%` }} /></div>
            <h3>{step + 1}/{STEPS.length} — {t(STEPS[step].q)}</h3>
            <div className="quiz-opts">
              {STEPS[step].opts.map(([v, l, ic]) => (
                <button key={v} className="quiz-opt" onClick={() => pick(STEPS[step].key, v)}><span>{ic}</span>{t(l)}</button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="grid">{results.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            <div className="center"><button className="btn btn-outline" onClick={() => { setStep(0); setAns({}) }}>{t('restart')}</button></div>
          </>
        )}
      </div>
    </section>
  )
}
