// HTTP client — єдине місце, де є fetch і адреса API.
// Repository викликає request(), а компоненти про HTTP взагалі не знають

const API_URL = import.meta.env.VITE_API_URL

export class HttpError extends Error {
  status: number

  constructor(status: number) {
    super(`HTTP ${status}`)
    this.name = 'HttpError'
    this.status = status
  }
}

export async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { signal })

  // fetch не кидає помилку на 4xx/5xx — перевіряємо самі
  if (!response.ok) {
    throw new HttpError(response.status)
  }

  return (await response.json()) as T
}

// Будь-яку помилку перетворюємо на зрозумілий текст для UI
export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 429) return 'Забагато запитів до сервера. Спробуйте за хвилину'
    if (error.status >= 500) return 'Сервер тимчасово недоступний'
    return `Сервер повернув помилку (${error.status})`
  }
  if (error instanceof TypeError) return 'Немає з’єднання з сервером. Перевірте інтернет'
  if (error instanceof Error) return error.message
  return 'Сталася невідома помилка'
}
