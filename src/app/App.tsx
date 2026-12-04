import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './Layout'
import NotFoundPage from './NotFoundPage'

// Lazy routes: код кожної сторінки завантажується лише коли на неї переходять
const JobsPage = lazy(() => import('../features/jobs/pages/JobsPage'))
const JobDetailsPage = lazy(() => import('../features/jobs/pages/JobDetailsPage'))
const SavedPage = lazy(() => import('../features/saved/pages/SavedPage'))
const ApplicationsPage = lazy(() => import('../features/applications/pages/ApplicationsPage'))

// QueryClient — сховище кешу server state і налаштування для всіх запитів
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10 * 60 * 1000, // 10 хв дані вважаються свіжими — Remotive просить рідко робити запити
      refetchOnWindowFocus: false,
      retry: 1, // одна автоматична повторна спроба, далі — кнопка «Спробувати ще»
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/jobs" replace />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="jobs/:jobId" element={<JobDetailsPage />} />
            <Route path="saved" element={<SavedPage />} />
            <Route path="applications" element={<ApplicationsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
