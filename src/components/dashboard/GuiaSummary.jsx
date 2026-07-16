import { formatCurrency } from '../../utils/format.js'

export function GuiaSummary({ guiaTotals }) {
  const maxTotal = Math.max(0, ...guiaTotals.map((g) => g.total))

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Gasto por guia</h3>
      <p className="text-xs text-inkSoft">Onde o dinheiro está concentrado em cada etapa da viagem</p>

      <div className="mt-4 space-y-2.5">
        {guiaTotals.map((guia) => {
          const pct = maxTotal > 0 ? (guia.total / maxTotal) * 100 : 0
          return (
            <div key={guia.key}>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-inkSoft">{guia.label}</span>
                <span className="font-money text-ink">{formatCurrency(guia.total)}</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full bg-jade transition-all duration-500"
                  style={{ width: `${guia.total > 0 ? Math.max(pct, 4) : 0}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
