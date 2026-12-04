# Job Board

Підсумковий проєкт курсу React (лабораторна робота №12), варіант 17 → тема **№7 Job Board**.

Автор: Шумейко Тетяна Сергіївна ([ShumeikoTetiana](https://github.com/ShumeikoTetiana))

Дошка віддалених вакансій: список вакансій з пошуком, фільтром за категорією, сортуванням і пагінацією, сторінка деталей, збережені вакансії та власні заявки зі статусом подачі.

**Deployed version:** https://shumeikotetiana.github.io/job-board/

Вакансії надає [Remotive](https://remotive.com) (публічне API, без ключа).

## Технології

React 19 · TypeScript · Vite · React Router 8 · TanStack Query 5 · Zustand 5 · React Hook Form + Zod · SCSS + BEM · ESLint

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
cp .env.example .env   # VITE_API_URL=https://remotive.com/api
npm install
npm run dev            # режим розробки
npm run lint           # ESLint
npm run build          # TypeScript check + збірка
npm run deploy         # збірка і публікація на GitHub Pages (гілка gh-pages)
```

## Маршрути

| Адреса | Сторінка |
|---|---|
| `/` | перенаправлення на `/jobs` |
| `/jobs?q=&category=&sort=&page=` | список вакансій; пошук, категорія, сортування і сторінка — у query params |
| `/jobs/:jobId` | деталі вакансії (dynamic route) + форма заявки |
| `/saved` | збережені вакансії |
| `/applications` | мої заявки, зміна статусу, видалення |
| `*` | 404 |

## Архітектура — feature-first

```
src/
├── app/                     # App (QueryClient, роутер, lazy routes), Layout, 404
├── shared/                  # спільне, без предметної логіки
│   ├── api/httpClient.ts    # fetch, VITE_API_URL, перевірка response.ok, тексти помилок
│   ├── ui/                  # Button, StateMessage, Pagination — перевикористовувані компоненти
│   ├── lib/format.ts        # дата, HTML опису → безпечний текст
│   └── styles/main.scss     # CSS-змінні (світла/темна тема), поля форм
└── features/
    ├── jobs/                # вакансії та категорії (server state)
    │   ├── api/jobRepository.ts   # Repository: endpoint-и Remotive, mapping ApiJob → Job
    │   ├── model/                 # типи, TanStack Query хуки, фільтри в URL
    │   ├── ui/                    # JobCard, JobFilters
    │   └── pages/                 # JobsPage, JobDetailsPage
    ├── applications/        # заявки (власна client-owned сутність, CRUD)
    │   ├── api/applicationRepository.ts  # async repository над localStorage
    │   ├── model/                        # типи, Zod-схеми, query + mutations
    │   ├── ui/                           # ApplyForm, ApplicationEditForm, ApplicationCard
    │   └── pages/ApplicationsPage.tsx
    ├── saved/               # збережені вакансії (Zustand + persist)
    └── theme/               # темна тема (Zustand + persist)
```

Feature-first обрано, бо все, що стосується однієї функції (вакансії, заявки, збережені), лежить поруч. Залежності йдуть в один бік: `app → features → shared`. `shared` нічого не знає про features.

**Межа UI / data-access:** компоненти не знають ні URL, ні `fetch`, ні формату API. Дані проходять так:

```
Remotive API → httpClient.request → jobRepository (ApiJob → Job) → useQuery (кеш) → сторінка → компоненти
```

## Server state і client state

| Що | Де | Чому |
|---|---|---|
| Вакансії, категорії | **TanStack Query** (`useJobs`, `useCategories`, `useJob`) | дані належать серверу; кеш, loading/error, повтор, скасування запитів |
| Заявки | **TanStack Query** (`useApplications` + `useMutation`) над `applicationRepository` | Remotive не дозволяє змін, тому заявки — власна сутність; repository асинхронний, як backend, тож є pending state та інвалідація кешу |
| Збережені вакансії | **Zustand + persist** (`savedStore`) | client-owned: існують лише в браузері користувача; зберігаються лише id, дані вакансії беруться з кешу Query |
| Тема | **Zustand + persist** (`themeStore`) | UI state |
| Пошук, категорія, сортування, сторінка | **URL (query params)** | зберігаються після F5, посиланням можна поділитися |

Remotive просить не робити частих запитів і не має пагінації на сервері, тому список завантажується один раз і тримається в кеші 10 хв (`staleTime`), а пошук / фільтр / сортування / пагінація рахуються на клієнті. Сторінка деталей бере вакансію з того самого кешу через `select`.

## Розширення

- **Lazy routes / code splitting** — сторінки підвантажуються через `React.lazy` + `Suspense`.
- **Темна тема з persistence** — Zustand `persist`, CSS-змінні.
