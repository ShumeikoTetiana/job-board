import { Link } from 'react-router'
import { getErrorMessage } from '../../../shared/api/httpClient'
import StateMessage from '../../../shared/ui/StateMessage'
import { useApplications } from '../model/queries'
import ApplicationCard from '../ui/ApplicationCard'

// /applications — мої заявки та статус подачі
function ApplicationsPage() {
  const applications = useApplications()

  return (
    <section className="page">
      <h1 className="page__title">Мої заявки</h1>

      {applications.isPending && <StateMessage type="loading" text="Завантаження заявок…" />}

      {applications.isError && (
        <StateMessage
          type="error"
          text={getErrorMessage(applications.error)}
          onRetry={() => applications.refetch()}
        />
      )}

      {applications.isSuccess && applications.data.length === 0 && (
        <>
          <StateMessage type="empty" text="Ви ще не подали жодної заявки." />
          <Link to="/jobs">Переглянути вакансії →</Link>
        </>
      )}

      {applications.data?.map((application) => (
        <ApplicationCard key={application.id} application={application} />
      ))}
    </section>
  )
}

export default ApplicationsPage
