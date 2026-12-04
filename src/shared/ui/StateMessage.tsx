import Button from './Button'
import './StateMessage.scss'

interface StateMessageProps {
  type: 'loading' | 'error' | 'empty'
  text: string
  onRetry?: () => void // для помилки — кнопка «Спробувати ще»
}

// Перевикористовуваний блок для станів loading / error / empty
function StateMessage({ type, text, onRetry }: StateMessageProps) {
  return (
    <div className={`state state--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <span className="state__spinner" aria-hidden="true" />}
      <p className="state__text">{text}</p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          Спробувати ще
        </Button>
      )}
    </div>
  )
}

export default StateMessage
