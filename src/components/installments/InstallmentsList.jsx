import { installmentsElapsed, installmentUnitValue } from '../../utils/finance.js'
import { formatCurrency, formatDate } from '../../utils/format.js'

export function InstallmentsList({ purchases, onEdit, onDelete }) {
  const installmentPurchases = purchases
    .filter((p) => !p.cashToBring && Number(p.installments) > 1)
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  if (installmentPurchases.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-hairline bg-card/60 p-8 text-center text-inkSoft">
        Nenhuma compra parcelada registrada ainda.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {installmentPurchases.map((purchase) => {
        const elapsed = installmentsElapsed(purchase)
        const pct = (elapsed / purchase.installments) * 100
        return (
          <div key={purchase.id} className="rounded-xl bg-card p-4 shadow-sm shadow-ink/5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold text-ink">{purchase.name}</p>
                <p className="text-xs uppercase tracking-wide text-inkSoft">{purchase.category}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => onEdit(purchase)}
                  aria-label={`Editar ${purchase.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-inkSoft hover:bg-ink/5"
                >
                  ✏️
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(purchase)}
                  aria-label={`Excluir ${purchase.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-coral hover:bg-coral/10"
                >
                  🗑️
                </button>
              </div>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-jade transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-inkSoft">
              <span className="font-money font-semibold text-ink">
                {formatCurrency(installmentUnitValue(purchase))}/mês
              </span>
              <span>{elapsed}/{purchase.installments} parcelas</span>
              <span>{formatDate(purchase.date)}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
