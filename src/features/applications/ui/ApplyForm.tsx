import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { getErrorMessage } from '../../../shared/api/httpClient'
import Button from '../../../shared/ui/Button'
import type { Job } from '../../jobs/model/types'
import { useCreateApplication } from '../model/queries'
import { applySchema, type ApplyFormData } from '../model/schemas'

// Форма подачі заявки — основна предметна операція (create mutation)
function ApplyForm({ job }: { job: Job }) {
  const createApplication = useCreateApplication()

  // React Hook Form + Zod: правила перевірки беруться зі схеми applySchema
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: { fullName: '', email: '', coverLetter: '' },
  })

  function onSubmit(data: ApplyFormData) {
    createApplication.mutate({ ...data, jobId: job.id, jobTitle: job.title, company: job.company })
  }

  const isPending = createApplication.isPending

  return (
    <form className="apply-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="apply-form__title">Подати заявку</h2>

      <label className="field">
        <span className="field__label">Ім’я та прізвище</span>
        <input
          className={`field__input ${errors.fullName ? 'field__input--invalid' : ''}`}
          {...register('fullName')}
        />
        {errors.fullName && <span className="field__error">{errors.fullName.message}</span>}
      </label>

      <label className="field">
        <span className="field__label">Email</span>
        <input
          type="email"
          className={`field__input ${errors.email ? 'field__input--invalid' : ''}`}
          {...register('email')}
        />
        {errors.email && <span className="field__error">{errors.email.message}</span>}
      </label>

      <label className="field">
        <span className="field__label">Супровідний лист</span>
        <textarea
          rows={5}
          className={`field__input ${errors.coverLetter ? 'field__input--invalid' : ''}`}
          {...register('coverLetter')}
        />
        {errors.coverLetter && <span className="field__error">{errors.coverLetter.message}</span>}
      </label>

      {/* Помилка mutation — повторити можна, натиснувши кнопку ще раз */}
      {createApplication.isError && (
        <p className="field__error" role="alert">
          {getErrorMessage(createApplication.error)}
        </p>
      )}

      {/* Pending state: поки йде запит, кнопка неактивна */}
      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? 'Надсилання…' : createApplication.isError ? 'Спробувати ще' : 'Надіслати заявку'}
      </Button>
    </form>
  )
}

export default ApplyForm
