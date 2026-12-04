import { Link } from 'react-router'
import { getErrorMessage } from '../../../shared/api/httpClient'
import Button from '../../../shared/ui/Button'
import StateMessage from '../../../shared/ui/StateMessage'
import { useJobs } from '../../jobs/model/queries'
import JobCard from '../../jobs/ui/JobCard'
import { useSavedStore } from '../model/savedStore'

// /saved — збережені вакансії: id беремо з Zustand, дані вакансій — з кешу TanStack Query
function SavedPage() {
  const saved = useSavedStore((state) => state.saved)
  const remove = useSavedStore((state) => state.remove)
  const jobs = useJobs()

  if (saved.length === 0) {
    return (
      <section className="page">
        <h1 className="page__title">Збережені вакансії</h1>
        <StateMessage type="empty" text="Ви ще нічого не зберегли. Натисніть «☆ Зберегти» на вакансії." />
        <Link to="/jobs">Переглянути вакансії →</Link>
      </section>
    )
  }

  return (
    <section className="page">
      <h1 className="page__title">Збережені вакансії ({saved.length})</h1>

      {jobs.isPending && <StateMessage type="loading" text="Завантаження вакансій…" />}

      {jobs.isError && <StateMessage type="error" text={getErrorMessage(jobs.error)} onRetry={() => jobs.refetch()} />}

      {jobs.isSuccess &&
        saved.map(({ jobId }) => {
          const job = jobs.data.find((item) => item.id === jobId)
          if (job) return <JobCard key={jobId} job={job} />
          // Вакансію зняли з публікації — показуємо це і даємо прибрати її зі збережених
          return (
            <div key={jobId} className="card page__removed">
              <span>Вакансію #{jobId} знято з публікації.</span>
              <Button onClick={() => remove(jobId)}>Прибрати</Button>
            </div>
          )
        })}
    </section>
  )
}

export default SavedPage
