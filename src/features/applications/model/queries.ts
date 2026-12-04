import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { applicationRepository, type ApplicationChanges, type NewApplication } from '../api/applicationRepository'

export const applicationKeys = {
  all: ['applications'] as const,
}

// Список заявок
export function useApplications() {
  return useQuery({
    queryKey: applicationKeys.all,
    queryFn: () => applicationRepository.getAll(),
  })
}

// Заявка на конкретну вакансію (з того самого кешу, через select)
export function useApplicationForJob(jobId: number) {
  return useQuery({
    queryKey: applicationKeys.all,
    queryFn: () => applicationRepository.getAll(),
    select: (list) => list.find((item) => item.jobId === jobId) ?? null,
  })
}

// Mutations. Після успіху — invalidateQueries: кеш заявок позначається застарілим
// і TanStack Query сам завантажує актуальний список
export function useCreateApplication() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: NewApplication) => applicationRepository.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: applicationKeys.all }),
  })
}

export function useUpdateApplication() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: ApplicationChanges }) =>
      applicationRepository.update(id, changes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: applicationKeys.all }),
  })
}

export function useDeleteApplication() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => applicationRepository.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: applicationKeys.all }),
  })
}
