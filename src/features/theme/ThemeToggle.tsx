import { useEffect } from 'react'
import Button from '../../shared/ui/Button'
import { useThemeStore } from './themeStore'

// Перемикач теми. Клас theme-dark на <html> перевизначає CSS-змінні кольорів
function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark')
  }, [theme])

  return (
    <Button onClick={toggleTheme} aria-label="Змінити тему">
      {theme === 'dark' ? '☀ Світла' : '☾ Темна'}
    </Button>
  )
}

export default ThemeToggle
