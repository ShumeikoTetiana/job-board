import Button from '../../../shared/ui/Button'
import { useIsSaved, useSavedStore } from '../model/savedStore'

// Кнопка «Зберегти» — читає і змінює client state у Zustand
function SaveButton({ jobId }: { jobId: number }) {
  const isSaved = useIsSaved(jobId)
  const toggle = useSavedStore((state) => state.toggle)

  return (
    <Button variant={isSaved ? 'primary' : 'secondary'} aria-pressed={isSaved} onClick={() => toggle(jobId)}>
      {isSaved ? 'Збережено' : 'Зберегти'}
    </Button>
  )
}

export default SaveButton
