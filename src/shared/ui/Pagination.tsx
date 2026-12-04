import Button from './Button'
import './Pagination.scss'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

// Перевикористовувана пагінація «← Попередня · 2 з 5 · Наступна →»
function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Сторінки">
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ← Попередня
      </Button>
      <span className="pagination__info">
        {page} з {totalPages}
      </span>
      <Button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Наступна →
      </Button>
    </nav>
  )
}

export default Pagination
