import { formatCurrency, formatMonthKey } from '../../utils/format.js'

export function SavingsEvolution({ evolution }) {
  const maxMonthTotal = Math.max(0, ...evolution.map((e) => e.monthTotal))

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Evolução mês a mês</h3>

      {evolution.length === 0 ? (
        <p className="mt-3 text-sm text-inkSoft">Nenhum lançamento registrado ainda.</p>
      ) : (
        <div className="mt-4 space-y-2.5">
          {evolution.map((e) => (
            <div key={e.month}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
                <span className="font-medium text-inkSoft">{formatMonthKey(e.month)}</span>
                <span className="font-money text-ink">
                  {formatCurrency(e.monthTotal)}{' '}
                  <span className="text-inkSoft">· acumulado {formatCurrency(e.cumulative)}</span>
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full bg-jade transition-all duration-500"
                  style={{ width: `${maxMonthTotal > 0 ? Math.max((e.monthTotal / maxMonthTotal) * 100, 4) : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
