import type { Application } from '../model/types'

// Repository для заявок. Remotive лише віддає вакансії, тому заявки — власна client-owned сутність,
// яка зберігається в localStorage. Repository асинхронний і має невелику затримку, як справжній backend:
// UI працює з ним через TanStack Query (useQuery / useMutation) і не знає, де лежать дані.
// Щоб перейти на реальний API, достатньо переписати лише цей файл

const STORAGE_KEY = 'job-board:applications'
const DELAY = 400

function wait() {
  return new Promise((resolve) => setTimeout(resolve, DELAY))
}

function read(): Application[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as Application[]) : []
  } catch {
    return [] // пошкоджені дані не ламають застосунок
  }
}

function write(list: Application[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export type NewApplication = Pick<Application, 'jobId' | 'jobTitle' | 'company' | 'fullName' | 'email' | 'coverLetter'>
export type ApplicationChanges = Pick<Application, 'status' | 'note'>

export const applicationRepository = {
  async getAll(): Promise<Application[]> {
    await wait()
    return read()
  },

  async create(data: NewApplication): Promise<Application> {
    await wait()
    const list = read()
    if (list.some((item) => item.jobId === data.jobId)) {
      throw new Error('Ви вже подали заявку на цю вакансію')
    }
    const now = new Date().toISOString()
    const application: Application = {
      ...data,
      id: crypto.randomUUID(),
      status: 'applied',
      note: '',
      createdAt: now,
      updatedAt: now,
    }
    write([application, ...list])
    return application
  },

  async update(id: string, changes: ApplicationChanges): Promise<Application> {
    await wait()
    const list = read()
    const current = list.find((item) => item.id === id)
    if (!current) throw new Error('Заявку не знайдено')
    const updated: Application = { ...current, ...changes, updatedAt: new Date().toISOString() }
    write(list.map((item) => (item.id === id ? updated : item)))
    return updated
  },

  async delete(id: string): Promise<void> {
    await wait()
    write(read().filter((item) => item.id !== id))
  },
}
