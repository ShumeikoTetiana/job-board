import { useQuery } from '@tanstack/react-query'
import { jobRepository } from '../api/jobRepository'

// Ключі кешу TanStack Query в одному місці
export const jobKeys = {
  all: ['jobs'] as const,
  categories: ['categories'] as const,
}

// Server state: усі вакансії. signal — TanStack Query сам скасує запит, якщо він більше не потрібен
export function useJobs() {
  return useQuery({
    queryKey: jobKeys.all,
    queryFn: ({ signal }) => jobRepository.getAll(signal),
  })
}

// Server state: категорії (друга сутність)
export function useCategories() {
  return useQuery({
    queryKey: jobKeys.categories,
    queryFn: ({ signal }) => jobRepository.getCategories(signal),
    staleTime: 60 * 60 * 1000, // категорії змінюються рідко — свіжі цілу годину
  })
}

// Одна вакансія. Окремого endpoint у Remotive немає, тому беремо її з того самого кешу
// списку через select — повторного запиту не буде, якщо список уже завантажений
export function useJob(id: number) {
  return useQuery({
    queryKey: jobKeys.all,
    queryFn: ({ signal }) => jobRepository.getAll(signal),
    select: (jobs) => jobs.find((job) => job.id === id) ?? null,
  })
}
