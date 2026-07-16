import { installmentLabel } from '../../utils/finance.js'
import { formatCurrency, formatDate } from '../../utils/format.js'
import { SplitGauge } from './SplitGauge.jsx'

export function PurchaseCard({ purchase, onEdit, onDelete }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-card p-4 md:flex md:items-center md:gap-4">
      <div className="min-w-0 md:flex-1">
        <p className="truncate font-display text-lg font-bold text-ink">{purchase.name}</p>
        <p className="text-xs uppercase tracking-wide text-inkSoft">{purchase.category}</p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 md:mt-0 md:w-40 md:justify-end">
        <span className="font-money text-base font-semibold text-ink">
          {formatCurrency(purchase.totalValue)}
        </span>
        <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
          {installmentLabel(purchase)}
        </span>
      </div>

      <div className="mt-3 md:mt-0">
        <SplitGauge arthurPct={purchase.splitArthur} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 md:mt-0">
        <span className="text-xs text-inkSoft md:w-20 md:text-right">{formatDate(purchase.date)}</span>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Editar ${purchase.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-inkSoft hover:bg-ink/5 md:h-9 md:w-9"
          >
            ✏️
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Excluir ${purchase.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-coral hover:bg-coral/10 md:h-9 md:w-9"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}
