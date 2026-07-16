import { useState } from 'react'
import { PEOPLE, SAVINGS_ENTRY_TYPES } from '../../utils/constants.js'
import { monthKey, todayDateOnly } from '../../utils/date.js'

export function SavingsEntryForm({ initialData, defaultType, onSubmit, onCancel }) {
  const isEditing = Boolean(initialData)

  const [month, setMonth] = useState(initialData?.month ?? monthKey(todayDateOnly()))
  const [value, setValue] = useState(initialData ? String(initialData.value) : '')
  const [person, setPerson] = useState(initialData?.person ?? 'arthur')
  const [type, setType] = useState(initialData?.type ?? defaultType ?? 'monthly')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const parsedValue = Number(String(value).replace(',', '.'))

    if (!month) {
      setError('Informe o mês.')
      return
    }
    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      setError('Informe um valor válido.')
      return
    }

    onSubmit({ month, value: parsedValue, person, type })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm font-medium text-coral">{error}</p>}

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Mês</label>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Valor (R$)</label>
        <input
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="0,00"
          className="font-money w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Quem guardou</label>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(PEOPLE).map((p) => {
            const isActive = person === p.key
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => setPerson(p.key)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  isActive
                    ? p.key === 'arthur'
                      ? 'bg-jade text-white'
                      : 'bg-coral text-white'
                    : 'bg-paper text-inkSoft hover:bg-ink/5'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Tipo</label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {Object.values(SAVINGS_ENTRY_TYPES).map((t) => {
            const isActive = type === t.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setType(t.key)}
                className={`rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive ? 'bg-jadeDark text-goldLight' : 'bg-paper text-inkSoft hover:bg-ink/5'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-3 font-medium text-inkSoft hover:bg-ink/5"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="rounded-xl bg-jade px-6 py-3 font-semibold text-white shadow-sm hover:opacity-90"
        >
          {isEditing ? 'Salvar alterações' : 'Adicionar lançamento'}
        </button>
      </div>
    </form>
  )
}
