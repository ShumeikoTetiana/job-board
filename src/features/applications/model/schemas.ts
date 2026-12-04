import { z } from 'zod'

// Форма подачі заявки
export const applySchema = z.object({
  fullName: z.string().trim().min(2, 'Вкажіть ім’я та прізвище').max(60, 'Не більше 60 символів'),
  email: z.email('Некоректний email'),
  coverLetter: z
    .string()
    .trim()
    .min(20, 'Супровідний лист — щонайменше 20 символів')
    .max(1000, 'Не більше 1000 символів'),
})

export type ApplyFormData = z.infer<typeof applySchema>

// Форма зміни статусу заявки
export const applicationEditSchema = z.object({
  status: z.enum(['applied', 'interview', 'offer', 'rejected']),
  note: z.string().trim().max(300, 'Нотатка — не більше 300 символів'),
})

export type ApplicationEditFormData = z.infer<typeof applicationEditSchema>
