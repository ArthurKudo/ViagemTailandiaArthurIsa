import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { computeContributions, computeGuiaTotals, computePurchaseTotals } from '../../utils/finance.js'
import { formatCurrency } from '../../utils/format.js'
import { ContributionBar } from './ContributionBar.jsx'
import { DefaultSplitSlider } from './DefaultSplitSlider.jsx'
import { GuiaSummary } from './GuiaSummary.jsx'

function StatCard({ label, value, accent, editable, onSave }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(String(value))

  function startEdit() {
    setDraft(String(value))
    setEditing(true)
  }

  function save() {
    const parsed = Number(draft.replace(',', '.'))
    onSave(Number.isFinite(parsed) ? parsed : 0)
    setEditing(false)
  }

  return (
    <div className="rounded-2xl bg-card p-4 shadow-sm shadow-ink/5 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium uppercase tracking-wide text-inkSoft sm:text-xs">{label}</p>
        {editable && !editing && (
          <button
            type="button"
            onClick={startEdit}
            className="shrink-0 text-inkSoft hover:text-jade"
            aria-label={`Editar ${label}`}
          >
            ✏️
          </button>
        )}
      </div>
      {editing ? (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            inputMode="decimal"
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            className="font-money w-full min-w-0 rounded-lg border border-ink/15 bg-paper px-3 py-2 text-lg font-semibold text-ink outline-none focus:border-jade"
          />
          <button
            type="button"
            onClick={save}
            className="shrink-0 rounded-lg bg-jade px-3 py-2 text-sm font-semibold text-white"
          >
            OK
          </button>
        </div>
      ) : (
        <p className={`font-money mt-2 truncate text-xl font-semibold sm:text-2xl ${accent ?? 'text-ink'}`}>
          {typeof value === 'number' ? formatCurrency(value) : value}
        </p>
      )}
    </div>
  )
}

export function Dashboard() {
  const { purchases, budgetTotal, setBudgetTotal } = useAppData()

  const totals = useMemo(() => computePurchaseTotals(purchases, budgetTotal), [purchases, budgetTotal])
  const contributions = useMemo(() => computeContributions(purchases), [purchases])
  const guiaTotals = useMemo(() => computeGuiaTotals(purchases), [purchases])

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Orçamento total" value={budgetTotal} editable onSave={setBudgetTotal} />
        <StatCard label="Total comprometido" value={totals.totalCommitted} />
        <StatCard
          label="Saldo restante"
          value={totals.remaining}
          accent={totals.remaining < 0 ? 'text-coral' : 'text-jade'}
        />
        <StatCard label="Compras registradas" value={String(totals.count)} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ContributionBar arthurTotal={contributions.arthur} isaTotal={contributions.isa} />
        <DefaultSplitSlider />
      </div>

      <GuiaSummary guiaTotals={guiaTotals} />
    </div>
  )
}
