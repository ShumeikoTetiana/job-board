import { useState, type FormEvent } from 'react'
import Button from '../../../shared/ui/Button'
import { useCategories } from '../model/queries'
import { SORT_LABELS, type JobSort } from '../model/types'
import { useJobFilters } from '../model/useJobFilters'
import './JobFilters.scss'

// Пошук, категорія, сортування. Значення записуються в URL через useJobFilters
function JobFilters() {
  const { q, category, sort, setQuery, setCategory, setSort, reset } = useJobFilters()
  const categories = useCategories()
  const [text, setText] = useState(q)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery(text)
  }

  function handleReset() {
    setText('')
    reset()
  }

  return (
    <form className="job-filters" role="search" onSubmit={handleSubmit}>
      <input
        className="field__input job-filters__search"
        type="search"
        placeholder="Посада, компанія або навичка"
        aria-label="Пошук вакансій"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <Button type="submit" variant="primary">
        Знайти
      </Button>

      <select
        className="field__input job-filters__select"
        aria-label="Категорія"
        value={category}
        disabled={!categories.data}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="">{categories.isError ? 'Категорії недоступні' : 'Усі категорії'}</option>
        {categories.data?.map((item) => (
          <option key={item.id} value={item.slug}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        className="field__input job-filters__select"
        aria-label="Сортування"
        value={sort}
        onChange={(event) => setSort(event.target.value as JobSort)}
      >
        {(Object.keys(SORT_LABELS) as JobSort[]).map((value) => (
          <option key={value} value={value}>
            {SORT_LABELS[value]}
          </option>
        ))}
      </select>

      <Button onClick={handleReset}>Скинути</Button>
    </form>
  )
}

export default JobFilters
