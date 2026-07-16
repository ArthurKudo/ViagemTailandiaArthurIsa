import { useMemo } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { computeContributions, computeGuiaTotals, computePurchaseTotals } from '../../utils/finance.js'
import { StatCard } from '../common/StatCard.jsx'
import { ContributionBar } from './ContributionBar.jsx'
import { DefaultSplitSlider } from './DefaultSplitSlider.jsx'
import { GuiaSummary } from './GuiaSummary.jsx'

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
