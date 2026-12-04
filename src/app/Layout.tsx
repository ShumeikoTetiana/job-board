import { Suspense } from 'react'
import { NavLink, Outlet } from 'react-router'
import StateMessage from '../shared/ui/StateMessage'
import { useSavedStore } from '../features/saved/model/savedStore'
import ThemeToggle from '../features/theme/ThemeToggle'
import './Layout.scss'

function linkClass({ isActive }: { isActive: boolean }) {
  return `header__link ${isActive ? 'header__link--active' : ''}`
}

// Спільний layout: шапка з навігацією, сторінка (<Outlet />), підвал з атрибуцією
function Layout() {
  const savedCount = useSavedStore((state) => state.saved.length)

  return (
    <div className="layout">
      <header className="header">
        <span className="header__logo">Job Board</span>
        <nav className="header__nav" aria-label="Головна навігація">
          <NavLink to="/jobs" className={linkClass}>
            Вакансії
          </NavLink>
          <NavLink to="/saved" className={linkClass}>
            Збережені{savedCount > 0 && ` (${savedCount})`}
          </NavLink>
          <NavLink to="/applications" className={linkClass}>
            Мої заявки
          </NavLink>
        </nav>
        <ThemeToggle />
      </header>

      <main className="layout__main">
        {/* Сторінки завантажуються ліниво — поки код сторінки вантажиться, показуємо loader */}
        <Suspense fallback={<StateMessage type="loading" text="Завантаження сторінки…" />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="layout__footer">
      </footer>
    </div>
  )
}

export default Layout
