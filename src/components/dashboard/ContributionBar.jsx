import { formatCurrency } from '../../utils/format.js'

export function ContributionBar({ arthurTotal, isaTotal }) {
  const total = arthurTotal + isaTotal
  const arthurPct = total > 0 ? (arthurTotal / total) * 100 : 50
  const isaPct = 100 - arthurPct

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Contribuição por pessoa</h3>
      <p className="text-xs text-inkSoft">Somando quanto cada um já gastou, pela % de divisão de cada compra</p>

      <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-ink/10">
        {total > 0 ? (
          <>
            <div className="bg-jade transition-all duration-500" style={{ width: `${arthurPct}%` }} />
            <div className="bg-coral transition-all duration-500" style={{ width: `${isaPct}%` }} />
          </>
        ) : (
          <div className="flex w-full items-center justify-center text-[11px] text-inkSoft">
            Nenhuma compra registrada ainda
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-jade">
            <span className="h-2.5 w-2.5 rounded-full bg-jade" /> Arthur
          </p>
          <p className="font-money mt-1 text-lg font-semibold text-ink">{formatCurrency(arthurTotal)}</p>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-2 text-sm font-semibold text-coral">
            Isa <span className="h-2.5 w-2.5 rounded-full bg-coral" />
          </p>
          <p className="font-money mt-1 text-lg font-semibold text-ink">{formatCurrency(isaTotal)}</p>
        </div>
      </div>
    </div>
  )
}
