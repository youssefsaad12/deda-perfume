import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { Butterfly } from '../components/Icons'

export default function NotFound() {
  const { t } = useStore()
  return (
    <section className="section">
      <div className="container narrow center-col">
        <Butterfly size={80} />
        <h1>404</h1>
        <p className="muted">{t('notFound')}</p>
        <Link to="/" className="btn btn-gold">{t('backHome')}</Link>
      </div>
    </section>
  )
}
