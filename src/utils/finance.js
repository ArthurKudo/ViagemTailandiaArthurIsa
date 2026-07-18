// Todas as telas (Dashboard, Compras, Parcelas, Poupança) derivam seus números
// chamando estas funções puras a partir do array de compras/economias.
// Nenhuma tela deve guardar um total em useState separado — sempre useMemo(() => fn(purchases), [purchases]).

import { addMonths, clamp, monthKey, monthLabel, monthsBetween, parseDateOnly, todayDateOnly } from './date.js'
import { DEFAULT_GUIA, GUIAS } from './constants.js'

export function computeGuiaTotals(purchases) {
  const totals = new Map(GUIAS.map((g) => [g.key, { total: 0, count: 0 }]))
  for (const p of purchases) {
    const key = totals.has(p.guia) ? p.guia : DEFAULT_GUIA
    const entry = totals.get(key)
    entry.total += Number(p.totalValue) || 0
    entry.count += 1
  }
  return GUIAS.map((g) => ({ ...g, ...totals.get(g.key) }))
}

export function computePurchaseTotals(purchases, budgetTotal) {
  const totalCommitted = purchases.reduce((sum, p) => sum + (Number(p.totalValue) || 0), 0)
  return {
    totalCommitted,
    remaining: (Number(budgetTotal) || 0) - totalCommitted,
    count: purchases.length,
  }
}

export function computeContributions(purchases) {
  return purchases.reduce(
    (acc, p) => {
      const total = Number(p.totalValue) || 0
      const arthurPct = clamp(p.splitArthur ?? 50, 0, 100)
      acc.arthur += total * (arthurPct / 100)
      acc.isa += total * (1 - arthurPct / 100)
      return acc
    },
    { arthur: 0, isa: 0 },
  )
}

export function firstPurchaseDate(purchases) {
  const dates = purchases.map((p) => parseDateOnly(p.date)).filter(Boolean)
  if (dates.length === 0) return null
  return new Date(Math.min(...dates.map((d) => d.getTime())))
}

export function installmentsElapsed(purchase, today = todayDateOnly()) {
  const installments = Math.max(1, Number(purchase.installments) || 1)
  if (installments <= 1) return 1
  const purchaseDate = parseDateOnly(purchase.date)
  if (!purchaseDate) return 0
  const months = monthsBetween(purchaseDate, today) + 1
  return clamp(months, 0, installments)
}

export function installmentLabel(purchase, today = todayDateOnly()) {
  if (purchase.cashToBring) return '💵 Dinheiro'
  const installments = Math.max(1, Number(purchase.installments) || 1)
  if (installments <= 1) return 'à vista'
  return `${installmentsElapsed(purchase, today)}/${installments}x`
}

export function installmentUnitValue(purchase) {
  const installments = Math.max(1, Number(purchase.installments) || 1)
  return (Number(purchase.totalValue) || 0) / installments
}

export function computeInstallmentCalendar(purchases, monthsAhead = 6, today = todayDateOnly()) {
  const startMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const months = Array.from({ length: monthsAhead }, (_, i) => addMonths(startMonth, i))
  const buckets = months.map(() => ({ total: 0, items: [] }))

  for (const purchase of purchases) {
    if (purchase.cashToBring) continue
    const installments = Math.max(1, Number(purchase.installments) || 1)
    const unit = installmentUnitValue(purchase)
    const purchaseDate = parseDateOnly(purchase.date)
    if (!purchaseDate) continue
    const purchaseMonth = new Date(purchaseDate.getFullYear(), purchaseDate.getMonth(), 1)
    for (let i = 0; i < installments; i++) {
      const installmentMonth = addMonths(purchaseMonth, i)
      const idx = monthsBetween(startMonth, installmentMonth)
      if (idx >= 0 && idx < monthsAhead) {
        buckets[idx].total += unit
        buckets[idx].items.push({
          id: purchase.id,
          name: purchase.name,
          value: unit,
          installmentNumber: i + 1,
          installments,
        })
      }
    }
  }

  return months.map((date, i) => ({
    key: monthKey(date),
    label: monthLabel(date),
    total: buckets[i].total,
    items: buckets[i].items.sort((a, b) => b.value - a.value),
  }))
}

export function computeCashToBring(purchases) {
  const items = purchases.filter((p) => p.cashToBring)
  const total = items.reduce((sum, p) => sum + (Number(p.totalValue) || 0), 0)
  return { total, items }
}

export function computeCountdown(targetDate, now = new Date()) {
  const diff = targetDate.getTime() - now.getTime()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    isPast: false,
  }
}

export function computeJourneyProgress(startDate, targetDate, now = new Date()) {
  if (!startDate) return 0
  const total = targetDate.getTime() - startDate.getTime()
  if (total <= 0) return 100
  const elapsed = now.getTime() - startDate.getTime()
  return clamp((elapsed / total) * 100, 0, 100)
}

export function computeSavingsSplit(goal, splitArthur) {
  const safeGoal = Number(goal) || 0
  const arthurPct = clamp(splitArthur ?? 50, 0, 100)
  return {
    arthur: safeGoal * (arthurPct / 100),
    isa: safeGoal * (1 - arthurPct / 100),
  }
}

export function computeSavingsSummary({ goal, initial, entries }, tripDate, today = todayDateOnly()) {
  const totalEntries = entries.reduce((sum, e) => sum + (Number(e.value) || 0), 0)
  const totalSaved = (Number(initial) || 0) + totalEntries
  const safeGoal = Number(goal) || 0
  const progressPct = safeGoal > 0 ? clamp((totalSaved / safeGoal) * 100, 0, 100) : 0
  const goalReached = safeGoal > 0 && totalSaved >= safeGoal

  let monthsRemaining = monthsBetween(today, tripDate)
  if (today.getDate() > tripDate.getDate()) {
    monthsRemaining -= 1
  }
  monthsRemaining = Math.max(monthsRemaining, 1)

  const remaining = safeGoal - totalSaved
  const suggestedMonthly = goalReached ? 0 : Math.max(remaining, 0) / monthsRemaining

  return { totalSaved, progressPct, goalReached, monthsRemaining, suggestedMonthly, remaining }
}

export function computeSavingsEvolution(entries, initial) {
  const groups = new Map()
  for (const entry of entries) {
    if (!entry.month) continue
    groups.set(entry.month, (groups.get(entry.month) || 0) + (Number(entry.value) || 0))
  }
  const sortedKeys = Array.from(groups.keys()).sort()
  let cumulative = Number(initial) || 0
  return sortedKeys.map((key) => {
    const monthTotal = groups.get(key)
    cumulative += monthTotal
    return { month: key, monthTotal, cumulative }
  })
}
