import { getErrorMessage } from '../../../shared/api/httpClient'
import Pagination from '../../../shared/ui/Pagination'
import StateMessage from '../../../shared/ui/StateMessage'
import { useCategories, useJobs } from '../model/queries'
import { PAGE_SIZE, filterJobs, useJobFilters } from '../model/useJobFilters'
import JobCard from '../ui/JobCard'
import JobFilters from '../ui/JobFilters'
import './JobsPage.scss'

// /jobs — список вакансій з пошуком, фільтром, сортуванням і пагінацією
function JobsPage() {
  const jobs = useJobs()
  const categories = useCategories()
  const { q, category, sort, page, setPage } = useJobFilters()

  // Обчислюємо під час рендеру з server state + параметрів URL
  const filtered = filterJobs(jobs.data ?? [], categories.data ?? [], q, category, sort)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function goToPage(next: number) {
    setPage(next)
    window.scrollTo({ top: 0 })
  }

  return (
    <section className="jobs-page">
      <h1 className="jobs-page__title">Віддалені вакансії</h1>
      {/* key: при «Назад» у браузері поле пошуку підхоплює q з URL */}
      <JobFilters key={q} />

      {jobs.isPending && <StateMessage type="loading" text="Завантаження вакансій…" />}

      {jobs.isError && (
        <StateMessage type="error" text={getErrorMessage(jobs.error)} onRetry={() => jobs.refetch()} />
      )}

      {jobs.isSuccess && filtered.length === 0 && (
        <StateMessage type="empty" text="За вашим запитом вакансій не знайдено." />
      )}

      {jobs.isSuccess && filtered.length > 0 && (
        <>
          <p className="jobs-page__count">Знайдено вакансій: {filtered.length}</p>
          <div className="jobs-page__list">
            {visible.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onChange={goToPage} />
        </>
      )}
    </section>
  )
}

export default JobsPage
