import { formatCurrency } from '../../utils/format.js'

export function InstallmentsCalendar({ months }) {
  const maxTotal = Math.max(0, ...months.map((m) => m.total))

  return (
    <div className="space-y-3">
      {months.map((m) => (
        <div key={m.key} className="rounded-xl bg-card p-4 shadow-sm shadow-ink/5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-base font-bold text-jadeDark">{m.label}</span>
            <span className="font-money text-lg font-semibold text-ink">{formatCurrency(m.total)}</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-jade to-gold transition-all duration-500"
              style={{ width: `${m.total > 0 ? Math.max((m.total / maxTotal) * 100, 4) : 0}%` }}
            />
          </div>

          {m.items.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3">
              {m.items.map((item) => (
                <li
                  key={`${item.id}-${item.installmentNumber}`}
                  className="flex items-baseline justify-between gap-2 text-sm"
                >
                  <span className="min-w-0 truncate text-ink">
                    {item.name}
                    <span className="ml-1.5 text-xs text-inkSoft">
                      {item.installments > 1 ? `${item.installmentNumber}/${item.installments}x` : 'à vista'}
                    </span>
                  </span>
                  <span className="font-money shrink-0 text-inkSoft">{formatCurrency(item.value)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}
