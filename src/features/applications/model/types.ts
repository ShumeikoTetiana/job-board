// Заявка на вакансію — власна client-owned сутність (Remotive не дає нічого змінювати)
export type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected'

export interface Application {
  id: string
  jobId: number
  jobTitle: string // назва і компанія — частина запису заявки «на що я подавалась»
  company: string
  fullName: string
  email: string
  coverLetter: string
  status: ApplicationStatus
  note: string
  createdAt: string
  updatedAt: string
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: 'Подано',
  interview: 'Співбесіда',
  offer: 'Пропозиція',
  rejected: 'Відмова',
}
