import { useSearchParams } from 'react-router'
import type { Category, Job, JobSort } from './types'

export const PAGE_SIZE = 10
const SORTS: JobSort[] = ['newest', 'oldest', 'title', 'company']

// Пошук, категорія, сортування і сторінка живуть у URL:
// Окремого state немає — URL і є state, тому все зберігається після F5 і посиланням можна поділитися
export function useJobFilters() {
  const [params, setParams] = useSearchParams()

  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const sortParam = params.get('sort') as JobSort | null
  const sort: JobSort = sortParam && SORTS.includes(sortParam) ? sortParam : 'newest'
  const page = Math.max(1, Number(params.get('page')) || 1)

  // Змінити один параметр. При зміні фільтрів повертаємось на 1 сторінку
  function update(name: 'q' | 'category' | 'sort' | 'page', value: string) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(name, value)
      else next.delete(name)
      if (name !== 'page') next.delete('page')
      return next
    })
  }

  return {
    q,
    category,
    sort,
    page,
    setQuery: (value: string) => update('q', value.trim()),
    setCategory: (value: string) => update('category', value),
    setSort: (value: JobSort) => update('sort', value === 'newest' ? '' : value),
    setPage: (value: number) => update('page', value > 1 ? String(value) : ''),
    reset: () => setParams({}),
  }
}

// Чиста функція: пошук → фільтр категорії → сортування (derived state, без useState)
export function filterJobs(jobs: Job[], categories: Category[], q: string, categorySlug: string, sort: JobSort): Job[] {
  const query = q.toLowerCase()
  const categoryName = categories.find((c) => c.slug === categorySlug)?.name

  const result = jobs.filter((job) => {
    if (categoryName && job.category !== categoryName) return false
    if (!query) return true
    return (
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  })

  return result.sort((a, b) => {
    switch (sort) {
      case 'oldest':
        return a.publishedAt.localeCompare(b.publishedAt)
      case 'title':
        return a.title.localeCompare(b.title)
      case 'company':
        return a.company.localeCompare(b.company)
      default:
        return b.publishedAt.localeCompare(a.publishedAt)
    }
  })
}
