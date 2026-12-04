import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { getErrorMessage } from '../../../shared/api/httpClient'
import Button from '../../../shared/ui/Button'
import { useUpdateApplication } from '../model/queries'
import { applicationEditSchema, type ApplicationEditFormData } from '../model/schemas'
import { STATUS_LABELS, type Application, type ApplicationStatus } from '../model/types'

interface ApplicationEditFormProps {
  application: Application
  onDone: () => void
}

// Друга форма: зміна статусу подачі і нотатки (update mutation)
function ApplicationEditForm({ application, onDone }: ApplicationEditFormProps) {
  const updateApplication = useUpdateApplication()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationEditFormData>({
    resolver: zodResolver(applicationEditSchema),
    defaultValues: { status: application.status, note: application.note },
  })

  function onSubmit(changes: ApplicationEditFormData) {
    updateApplication.mutate({ id: application.id, changes }, { onSuccess: onDone })
  }

  const isPending = updateApplication.isPending

  return (
    <form className="application-card__form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className="field">
        <span className="field__label">Статус</span>
        <select className="field__input" {...register('status')}>
          {(Object.keys(STATUS_LABELS) as ApplicationStatus[]).map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span className="field__label">Нотатка</span>
        <textarea
          rows={2}
          className={`field__input ${errors.note ? 'field__input--invalid' : ''}`}
          placeholder="Напр.: співбесіда у вівторок о 14:00"
          {...register('note')}
        />
        {errors.note && <span className="field__error">{errors.note.message}</span>}
      </label>

      {updateApplication.isError && (
        <p className="field__error" role="alert">
          {getErrorMessage(updateApplication.error)}
        </p>
      )}

      <div className="application-card__actions">
        <Button type="submit" variant="primary" disabled={isPending}>
          {isPending ? 'Збереження…' : 'Зберегти'}
        </Button>
        <Button onClick={onDone} disabled={isPending}>
          Скасувати
        </Button>
      </div>
    </form>
  )
}

export default ApplicationEditForm
