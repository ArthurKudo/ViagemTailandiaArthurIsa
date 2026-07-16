import { monthLabel, parseDateOnly, parseMonthKey } from './date.js'

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrency(value) {
  const safe = Number.isFinite(value) ? value : 0
  return currencyFormatter.format(safe)
}

export function formatDate(dateStr) {
  const date = parseDateOnly(dateStr)
  if (!date) return '—'
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function formatPercent(value, digits = 0) {
  const safe = Number.isFinite(value) ? value : 0
  return `${safe.toFixed(digits)}%`
}

export function formatMonthKey(key) {
  const date = parseMonthKey(key)
  if (!date) return '—'
  return monthLabel(date)
}
