import { Link } from 'react-router'
import StateMessage from '../shared/ui/StateMessage'

function NotFoundPage() {
  return (
    <section className="page">
      <StateMessage type="empty" text="404 — такої сторінки не існує." />
      <Link to="/jobs">До вакансій →</Link>
    </section>
  )
}

export default NotFoundPage
