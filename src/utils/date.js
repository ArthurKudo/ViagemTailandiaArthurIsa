// Utilitários de data. Sempre trabalhamos com datas "sem fuso" (meia-noite local)
// para evitar o clássico bug de `new Date('YYYY-MM-DD')` interpretar a string como UTC
// e exibir o dia anterior em fusos negativos (Brasil).

export function parseDateOnly(dateStr) {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function todayDateOnly() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function toDateInputValue(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function parseMonthKey(key) {
  if (!key) return null
  const [y, m] = key.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

export function addMonths(date, months) {
  return new Date(date.getFullYear(), date.getMonth() + months, date.getDate())
}

export function monthsBetween(from, to) {
  return (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth())
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

const MONTH_LABELS_SHORT = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
]

export function monthLabel(date) {
  return `${MONTH_LABELS_SHORT[date.getMonth()]}/${String(date.getFullYear()).slice(2)}`
}
