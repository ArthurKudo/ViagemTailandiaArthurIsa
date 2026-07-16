import { useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { toDateInputValue, todayDateOnly } from '../../utils/date.js'
import { DEFAULT_GUIA, GUIAS } from '../../utils/constants.js'

const NEW_CATEGORY_VALUE = '__new__'

export function PurchaseForm({ initialData, defaultGuia, onSubmit, onCancel }) {
  const { categories, addCategory, defaultSplitArthur } = useAppData()
  const isEditing = Boolean(initialData)

  const [name, setName] = useState(initialData?.name ?? '')
  const [guia, setGuia] = useState(initialData?.guia ?? defaultGuia ?? DEFAULT_GUIA)
  const [category, setCategory] = useState(initialData?.category ?? categories[0] ?? '')
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [totalValue, setTotalValue] = useState(initialData ? String(initialData.totalValue) : '')
  const [cashToBring, setCashToBring] = useState(initialData?.cashToBring ?? false)
  const [installments, setInstallments] = useState(initialData ? String(initialData.installments) : '1')
  const [date, setDate] = useState(initialData?.date ?? toDateInputValue(todayDateOnly()))
  const [splitArthur, setSplitArthur] = useState(
    initialData ? initialData.splitArthur : defaultSplitArthur,
  )
  const [error, setError] = useState('')

  function handleCategoryChange(e) {
    const value = e.target.value
    if (value === NEW_CATEGORY_VALUE) {
      setIsAddingCategory(true)
      setNewCategoryName('')
    } else {
      setIsAddingCategory(false)
      setCategory(value)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    const trimmedName = name.trim()
    const parsedValue = Number(String(totalValue).replace(',', '.'))
    const parsedInstallments = cashToBring ? 1 : Math.max(1, parseInt(installments, 10) || 1)
    let finalCategory = category

    if (isAddingCategory) {
      const trimmedCategory = newCategoryName.trim()
      if (!trimmedCategory) {
        setError('Informe o nome da nova categoria.')
        return
      }
      finalCategory = addCategory(trimmedCategory)
    }

    if (!trimmedName) {
      setError('Informe o nome da compra.')
      return
    }
    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      setError('Informe um valor total válido.')
      return
    }
    if (!date) {
      setError('Informe a data da compra.')
      return
    }

    onSubmit({
      name: trimmedName,
      guia,
      category: finalCategory,
      totalValue: parsedValue,
      cashToBring,
      installments: parsedInstallments,
      date,
      splitArthur: Number(splitArthur),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm font-medium text-coral">{error}</p>}

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Nome da compra</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Passagem aérea ITJ-BKK"
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Guia</label>
        <select
          value={guia}
          onChange={(e) => setGuia(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
        >
          {GUIAS.map((g) => (
            <option key={g.key} value={g.key}>
              {g.label}
              {g.dateRange ? ` (${g.dateRange})` : ''}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Categoria</label>
        {!isAddingCategory ? (
          <select
            value={category}
            onChange={handleCategoryChange}
            className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value={NEW_CATEGORY_VALUE}>+ Nova categoria…</option>
          </select>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              autoFocus
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Nome da nova categoria"
              className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
            />
            <button
              type="button"
              onClick={() => setIsAddingCategory(false)}
              className="shrink-0 rounded-xl px-3 text-sm font-medium text-inkSoft hover:bg-ink/5"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-ink/15 bg-paper px-4 py-3">
        <input
          type="checkbox"
          checked={cashToBring}
          onChange={(e) => setCashToBring(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-jade"
        />
        <span className="text-sm text-ink">
          <span className="font-semibold">💵 Dinheiro pra levar</span>
          <br />
          <span className="text-inkSoft">
            Saque antes da viagem — não entra no calendário de parcelas
          </span>
        </span>
      </label>

      <div className={cashToBring ? '' : 'grid grid-cols-2 gap-3'}>
        <div>
          <label className="mb-1 block text-sm font-medium text-inkSoft">Valor total (R$)</label>
          <input
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            value={totalValue}
            onChange={(e) => setTotalValue(e.target.value)}
            placeholder="0,00"
            className="font-money w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
          />
        </div>
        {!cashToBring && (
          <div>
            <label className="mb-1 block text-sm font-medium text-inkSoft">Parcelas</label>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              value={installments}
              onChange={(e) => setInstallments(e.target.value)}
              className="font-money w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
            />
          </div>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Data</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none focus:border-jade"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-inkSoft">Divisão Arthur / Isa</label>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={splitArthur}
          onChange={(e) => setSplitArthur(Number(e.target.value))}
          style={{ '--fill': `${splitArthur}%` }}
          className="w-full"
          aria-label="Divisão Arthur e Isa nesta compra"
        />
        <div className="mt-2 flex justify-between text-sm font-semibold">
          <span className="text-jade">Arthur {splitArthur}%</span>
          <span className="text-coral">Isa {100 - splitArthur}%</span>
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
          {isEditing ? 'Salvar alterações' : 'Adicionar compra'}
        </button>
      </div>
    </form>
  )
}
