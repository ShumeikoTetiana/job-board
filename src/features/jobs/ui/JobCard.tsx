import { Link } from 'react-router'
import { formatDate } from '../../../shared/lib/format'
import SaveButton from '../../saved/ui/SaveButton'
import type { Job } from '../model/types'
import './JobCard.scss'

// Картка вакансії — використовується у списку вакансій і на сторінці збережених
function JobCard({ job }: { job: Job }) {
  return (
    <article className="job-card">
      <div className="job-card__main">
        <Link className="job-card__title" to={`/jobs/${job.id}`}>
          {job.title}
        </Link>
        <p className="job-card__company">{job.company}</p>
        <p className="job-card__meta">
          <span>{job.category}</span>
          <span>{job.location}</span>
          <span>{job.jobType}</span>
          <span>{formatDate(job.publishedAt)}</span>
        </p>
      </div>
      <SaveButton jobId={job.id} />
    </article>
  )
}

export default JobCard
