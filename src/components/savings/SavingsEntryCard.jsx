import { PEOPLE, SAVINGS_ENTRY_TYPES } from '../../utils/constants.js'
import { formatCurrency, formatMonthKey } from '../../utils/format.js'

export function SavingsEntryCard({ entry, onEdit, onDelete }) {
  const person = PEOPLE[entry.person]
  const type = SAVINGS_ENTRY_TYPES[entry.type]
  const isArthur = entry.person === 'arthur'

  return (
    <div className="rounded-xl border border-ink/10 bg-card p-4 md:flex md:items-center md:gap-4">
      <div className="min-w-0 md:flex-1">
        <p className="font-display text-base font-bold text-ink">{formatMonthKey(entry.month)}</p>
        <div className="mt-0.5 flex items-center gap-2 text-xs uppercase tracking-wide text-inkSoft">
          <span className={`flex items-center gap-1 font-semibold ${isArthur ? 'text-jade' : 'text-coral'}`}>
            <span className={`h-2 w-2 rounded-full ${isArthur ? 'bg-jade' : 'bg-coral'}`} />
            {person?.label ?? entry.person}
          </span>
          <span>·</span>
          <span>{type?.label ?? entry.type}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 md:mt-0">
        <span className="font-money text-base font-semibold text-ink">{formatCurrency(entry.value)}</span>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Editar lançamento de ${formatMonthKey(entry.month)}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-inkSoft hover:bg-ink/5 md:h-9 md:w-9"
          >
            ✏️
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Excluir lançamento de ${formatMonthKey(entry.month)}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-coral hover:bg-coral/10 md:h-9 md:w-9"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}
