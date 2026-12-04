// Дата у форматі «3 грудня 2026»
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Опис вакансії приходить як HTML. Щоб не вставляти чужий HTML на сторінку,
// беремо з нього лише текст і ділимо на абзаци
export function htmlToParagraphs(html: string): string[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const blocks = doc.body.querySelectorAll('p, li, h1, h2, h3, h4')
  const texts = blocks.length > 0 ? [...blocks].map((el) => el.textContent ?? '') : [doc.body.textContent ?? '']
  return texts.map((text) => text.trim()).filter(Boolean)
}
