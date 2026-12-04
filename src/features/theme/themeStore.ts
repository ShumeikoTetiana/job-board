import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// UI state: світла / темна тема, зберігається між візитами (розширення: темна тема з persistence)
interface ThemeState {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    { name: 'job-board:theme' },
  ),
)
