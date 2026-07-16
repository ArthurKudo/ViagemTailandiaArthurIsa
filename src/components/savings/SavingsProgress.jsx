import { formatCurrency, formatPercent } from '../../utils/format.js'

export function SavingsProgress({ summary, goal }) {
  const hasGoal = Number(goal) > 0

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Progresso da meta</h3>

      <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-jade to-gold transition-all duration-500"
          style={{ width: `${summary.progressPct}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="font-money font-semibold text-ink">{formatCurrency(summary.totalSaved)}</span>
        <span className="text-inkSoft">
          {hasGoal ? `${formatPercent(summary.progressPct)} da meta de ${formatCurrency(goal)}` : 'Meta não definida'}
        </span>
      </div>

      <div className="mt-5 rounded-xl bg-gold/10 p-4">
        {!hasGoal ? (
          <p className="text-sm font-medium text-inkSoft">
            Defina uma meta acima pra ver a sugestão de quanto guardar por mês.
          </p>
        ) : summary.goalReached ? (
          <p className="font-semibold text-gold">🎉 Meta batida! Vocês já têm o valor planejado guardado.</p>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-inkSoft">Sugestão de economia mensal</p>
            <p className="font-money mt-1 text-2xl font-bold text-gold">{formatCurrency(summary.suggestedMonthly)}</p>
            <p className="text-xs text-inkSoft">
              Faltam {formatCurrency(summary.remaining)} em {summary.monthsRemaining}{' '}
              {summary.monthsRemaining === 1 ? 'mês' : 'meses'} até o embarque
            </p>
          </>
        )}
      </div>
    </div>
  )
}
