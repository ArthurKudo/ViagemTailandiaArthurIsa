import { useState } from 'react'
import { formatCurrency } from '../../utils/format.js'

export function StatCard({ label, value, accent, editable, onSave }) {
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
    <div className="rounded-2xl bg-card p-4 shadow-sm shadow-ink/5 sm:p-5" style={{ containerType: 'inline-size' }}>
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
        <p
          className={`font-money mt-2 whitespace-nowrap font-semibold leading-tight ${accent ?? 'text-ink'}`}
          style={{ fontSize: 'clamp(0.9rem, 11cqw, 1.5rem)' }}
        >
          {typeof value === 'number' ? formatCurrency(value) : value}
        </p>
      )}
    </div>
  )
}
