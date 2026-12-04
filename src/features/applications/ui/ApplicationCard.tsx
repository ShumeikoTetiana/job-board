import { useState } from 'react'
import { Link } from 'react-router'
import { getErrorMessage } from '../../../shared/api/httpClient'
import { formatDate } from '../../../shared/lib/format'
import Button from '../../../shared/ui/Button'
import { useDeleteApplication } from '../model/queries'
import { STATUS_LABELS, type Application } from '../model/types'
import ApplicationEditForm from './ApplicationEditForm'
import './ApplicationCard.scss'

// Одна заявка: перегляд, зміна статусу, видалення з підтвердженням
function ApplicationCard({ application }: { application: Application }) {
  const [mode, setMode] = useState<'view' | 'edit' | 'confirm'>('view')
  const deleteApplication = useDeleteApplication()

  return (
    <article className="application-card">
      <div className="application-card__header">
        <div>
          <Link className="application-card__title" to={`/jobs/${application.jobId}`}>
            {application.jobTitle}
          </Link>
          <p className="application-card__meta">
            {application.company} · подано {formatDate(application.createdAt)}
          </p>
        </div>
        <span className={`application-card__status application-card__status--${application.status}`}>
          {STATUS_LABELS[application.status]}
        </span>
      </div>

      {application.note && mode !== 'edit' && <p className="application-card__note">{application.note}</p>}

      {mode === 'edit' && <ApplicationEditForm application={application} onDone={() => setMode('view')} />}

      {mode === 'view' && (
        <div className="application-card__actions">
          <Button onClick={() => setMode('edit')}>Змінити статус</Button>
          <Button variant="danger" onClick={() => setMode('confirm')}>
            Видалити
          </Button>
        </div>
      )}

      {mode === 'confirm' && (
        <div className="application-card__actions">
          <span>Видалити заявку?</span>
          <Button
            variant="danger"
            disabled={deleteApplication.isPending}
            onClick={() => deleteApplication.mutate(application.id)}
          >
            {deleteApplication.isPending ? 'Видалення…' : 'Так'}
          </Button>
          <Button disabled={deleteApplication.isPending} onClick={() => setMode('view')}>
            Ні
          </Button>
        </div>
      )}

      {deleteApplication.isError && (
        <p className="field__error" role="alert">
          {getErrorMessage(deleteApplication.error)}
        </p>
      )}
    </article>
  )
}

export default ApplicationCard
