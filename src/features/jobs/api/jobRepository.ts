import { request } from '../../../shared/api/httpClient'
import type { Category, Job } from '../model/types'

// Формат Remotive API (DTO). Назовні repository його не видно

// як вакансія виглядає на сервері
interface ApiJob {
  id: number
  url: string
  title: string
  company_name: string
  company_logo: string | null
  category: string
  tags: string[] | null
  job_type: string | null
  publication_date: string
  candidate_required_location: string | null
  salary: string | null
  description: string
}

interface JobsResponse {
  'job-count': number
  jobs: ApiJob[]
}

interface ApiCategory {
  id: number
  name: string
  slug: string
}

// Remotive повертає категорії в полі jobs (особливість API), на всяк випадок підтримуємо обидва
interface CategoriesResponse {
  jobs?: ApiCategory[]
  categories?: ApiCategory[]
}

const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: 'Повна зайнятість',
  part_time: 'Часткова зайнятість',
  contract: 'Контракт',
  freelance: 'Фриланс',
  internship: 'Стажування',
}

// Mapping: ApiJob → Job
function toJob(dto: ApiJob): Job {
  return {
    id: dto.id,
    title: dto.title,
    company: dto.company_name,
    companyLogo: dto.company_logo || null,
    category: dto.category,
    tags: dto.tags ?? [],
    jobType: (dto.job_type && JOB_TYPE_LABELS[dto.job_type]) || dto.job_type || 'Не вказано',
    location: dto.candidate_required_location || 'Будь-де',
    salary: dto.salary || 'Не вказано',
    publishedAt: dto.publication_date,
    url: dto.url,
    description: dto.description,
  }
}

// Repository: єдина точка доступу до вакансій і категорій
export const jobRepository = {
  // GET /remote-jobs
  async getAll(signal?: AbortSignal): Promise<Job[]> {
    const data = await request<JobsResponse>('/remote-jobs', signal)
    return data.jobs.map(toJob)
  },

  // GET /remote-jobs/categories
  async getCategories(signal?: AbortSignal): Promise<Category[]> {
    const data = await request<CategoriesResponse>('/remote-jobs/categories', signal)
    const list = data.jobs ?? data.categories ?? []
    return list.map(({ id, name, slug }) => ({ id, name, slug }))
  },
}
