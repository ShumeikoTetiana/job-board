// Модель вакансії, з якою працює UI (не збігається з форматом API — див. jobRepository)
export interface Job {
  id: number
  title: string
  company: string
  companyLogo: string | null
  category: string
  tags: string[]
  jobType: string
  location: string
  salary: string
  publishedAt: string // ISO-дата
  url: string // сторінка вакансії на Remotive
  description: string // HTML з API
}

// Категорія вакансій — друга server-side сутність
export interface Category {
  id: number
  name: string
  slug: string
}

export type JobSort = 'newest' | 'oldest' | 'title' | 'company'

export const SORT_LABELS: Record<JobSort, string> = {
  newest: 'Спочатку нові',
  oldest: 'Спочатку старі',
  title: 'За назвою',
  company: 'За компанією',
}
