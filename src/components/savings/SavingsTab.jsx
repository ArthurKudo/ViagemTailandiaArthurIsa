import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { TRIP_DATE } from '../../utils/constants.js'
import { computeSavingsEvolution, computeSavingsSummary } from '../../utils/finance.js'
import { formatMonthKey } from '../../utils/format.js'
import { ConfirmDialog } from '../common/ConfirmDialog.jsx'
import { Modal } from '../common/Modal.jsx'
import { StatCard } from '../common/StatCard.jsx'
import { SavingsEntryCard } from './SavingsEntryCard.jsx'
import { SavingsEntryForm } from './SavingsEntryForm.jsx'
import { SavingsEvolution } from './SavingsEvolution.jsx'
import { SavingsProgress } from './SavingsProgress.jsx'
import { SavingsSplitSlider } from './SavingsSplitSlider.jsx'

export function SavingsTab() {
  const {
    savingsGoal,
    setSavingsGoal,
    savingsInitial,
    setSavingsInitial,
    savingsSplitArthur,
    setSavingsSplitArthur,
    savingsEntries,
    addSavingsEntry,
    updateSavingsEntry,
    deleteSavingsEntry,
  } = useAppData()

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formDefaultType, setFormDefaultType] = useState('monthly')
  const [editingEntry, setEditingEntry] = useState(null)
  const [deletingEntry, setDeletingEntry] = useState(null)

  const summary = useMemo(
    () => computeSavingsSummary({ goal: savingsGoal, initial: savingsInitial, entries: savingsEntries }, TRIP_DATE),
    [savingsGoal, savingsInitial, savingsEntries],
  )
  const evolution = useMemo(
    () => computeSavingsEvolution(savingsEntries, savingsInitial),
    [savingsEntries, savingsInitial],
  )
  const sortedEntries = useMemo(
    () => [...savingsEntries].sort((a, b) => (a.month < b.month ? 1 : -1)),
    [savingsEntries],
  )

  function openNewForm(defaultType) {
    setEditingEntry(null)
    setFormDefaultType(defaultType)
    setIsFormOpen(true)
  }

  function openEditForm(entry) {
    setEditingEntry(entry)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingEntry(null)
  }

  function handleSubmit(data) {
    if (editingEntry) {
      updateSavingsEntry(editingEntry.id, data)
    } else {
      addSavingsEntry(data)
    }
    closeForm()
  }

  function handleConfirmDelete() {
    deleteSavingsEntry(deletingEntry.id)
    setDeletingEntry(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-jadeDark">Poupança</h2>
          <p className="text-sm text-inkSoft">Reserva de dinheiro vivo pra viagem</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openNewForm('thirteenth')}
            className="rounded-xl bg-gold/15 px-4 py-3 text-center font-semibold text-gold hover:bg-gold/25"
          >
            + 13º salário
          </button>
          <button
            type="button"
            onClick={() => openNewForm('monthly')}
            className="rounded-xl bg-jade px-5 py-3 text-center font-semibold text-white shadow-sm hover:opacity-90"
          >
            + Novo lançamento
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard label="Meta da viagem" value={savingsGoal} editable onSave={setSavingsGoal} />
        <StatCard label="Valor inicial" value={savingsInitial} editable onSave={setSavingsInitial} />
        <StatCard label="Total guardado" value={summary.totalSaved} accent="text-jade" />
      </div>

      <SavingsProgress summary={summary} goal={savingsGoal} />

      <SavingsSplitSlider goal={savingsGoal} splitArthur={savingsSplitArthur} onChange={setSavingsSplitArthur} />

      <SavingsEvolution evolution={evolution} />

      <div className="space-y-3">
        <h3 className="font-display text-lg font-bold text-jadeDark">Lançamentos</h3>
        {sortedEntries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-hairline bg-card/60 p-8 text-center text-inkSoft">
            Nenhum lançamento registrado ainda.
          </div>
        ) : (
          <div className="space-y-3">
            {sortedEntries.map((entry) => (
              <SavingsEntryCard
                key={entry.id}
                entry={entry}
                onEdit={() => openEditForm(entry)}
                onDelete={() => setDeletingEntry(entry)}
              />
            ))}
          </div>
        )}
      </div>

      {isFormOpen && (
        <Modal title={editingEntry ? 'Editar lançamento' : 'Novo lançamento'} onClose={closeForm}>
          <SavingsEntryForm
            initialData={editingEntry}
            defaultType={formDefaultType}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {deletingEntry && (
        <ConfirmDialog
          message={`Tem certeza que deseja excluir o lançamento de ${formatMonthKey(deletingEntry.month)}? Essa ação não pode ser desfeita.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingEntry(null)}
        />
      )}
    </div>
  )
}
