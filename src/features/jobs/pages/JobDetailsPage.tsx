import { Link, useParams } from 'react-router'
import { getErrorMessage } from '../../../shared/api/httpClient'
import { formatDate, htmlToParagraphs } from '../../../shared/lib/format'
import StateMessage from '../../../shared/ui/StateMessage'
import { useApplicationForJob } from '../../applications/model/queries'
import { STATUS_LABELS } from '../../applications/model/types'
import ApplyForm from '../../applications/ui/ApplyForm'
import SaveButton from '../../saved/ui/SaveButton'
import { useJob } from '../model/queries'
import './JobDetailsPage.scss'

// /jobs/:jobId — деталі вакансії і подача заявки
function JobDetailsPage() {
  const { jobId } = useParams()
  const id = Number(jobId)
  const job = useJob(id)
  const application = useApplicationForJob(id)

  if (job.isPending) return <StateMessage type="loading" text="Завантаження вакансії…" />

  if (job.isError) {
    return <StateMessage type="error" text={getErrorMessage(job.error)} onRetry={() => job.refetch()} />
  }

  if (!job.data) {
    return (
      <div className="job-details">
        <StateMessage type="empty" text="Вакансію не знайдено. Можливо, її вже знято з публікації." />
        <Link to="/jobs">← До списку вакансій</Link>
      </div>
    )
  }

  const data = job.data

  return (
    <div className="job-details">
      <Link to="/jobs">← До списку вакансій</Link>

      <article className="card job-details__info">
        <div className="job-details__header">
          <div>
            <h1 className="job-details__title">{data.title}</h1>
            <p className="job-details__company">{data.company}</p>
          </div>
          <SaveButton jobId={data.id} />
        </div>

        <dl className="job-details__facts">
          <dt>Категорія</dt>
          <dd>{data.category}</dd>
          <dt>Тип</dt>
          <dd>{data.jobType}</dd>
          <dt>Локація</dt>
          <dd>{data.location}</dd>
          <dt>Зарплата</dt>
          <dd>{data.salary}</dd>
          <dt>Опубліковано</dt>
          <dd>{formatDate(data.publishedAt)}</dd>
        </dl>

        {data.tags.length > 0 && (
          <ul className="job-details__tags">
            {data.tags.map((tag) => (
              <li key={tag} className="job-details__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="job-details__description">
          {htmlToParagraphs(data.description).map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <a href={data.url} target="_blank" rel="noreferrer">
          Відкрити вакансію на Remotive ↗
        </a>
      </article>

      <section className="card">
        {application.isPending && <StateMessage type="loading" text="Перевіряємо ваші заявки…" />}
        {application.isError && (
          <StateMessage type="error" text="Не вдалося завантажити заявки" onRetry={() => application.refetch()} />
        )}
        {application.isSuccess &&
          (application.data ? (
            <p className="job-details__applied">
              Ви вже подали заявку. Статус: <strong>{STATUS_LABELS[application.data.status]}</strong>.{' '}
              <Link to="/applications">Мої заявки →</Link>
            </p>
          ) : (
            <ApplyForm job={data} />
          ))}
      </section>
    </div>
  )
}

export default JobDetailsPage
