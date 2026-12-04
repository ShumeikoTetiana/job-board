import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Client-owned state: які вакансії користувач зберіг.
// Зберігаємо лише id і дату — самі дані вакансії беруться з server state (TanStack Query),
// щоб не дублювати їх
interface SavedState {
  saved: { jobId: number; savedAt: string }[]
  toggle: (jobId: number) => void
  remove: (jobId: number) => void
}

export const useSavedStore = create<SavedState>()(
  // persist — автоматично зберігає state у localStorage і відновлює після F5
  persist(
    (set) => ({
      saved: [],
      toggle: (jobId) =>
        set((state) =>
          state.saved.some((item) => item.jobId === jobId)
            ? { saved: state.saved.filter((item) => item.jobId !== jobId) }
            : { saved: [{ jobId, savedAt: new Date().toISOString() }, ...state.saved] },
        ),
      remove: (jobId) => set((state) => ({ saved: state.saved.filter((item) => item.jobId !== jobId) })),
    }),
    { name: 'job-board:saved' },
  ),
)

// Селектор: чи збережена конкретна вакансія (компонент перемальовується лише коли це змінюється)
export function useIsSaved(jobId: number) {
  return useSavedStore((state) => state.saved.some((item) => item.jobId === jobId))
}
