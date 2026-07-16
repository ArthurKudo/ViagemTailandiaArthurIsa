import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { computeInstallmentCalendar } from '../../utils/finance.js'
import { ConfirmDialog } from '../common/ConfirmDialog.jsx'
import { Modal } from '../common/Modal.jsx'
import { PurchaseForm } from '../purchases/PurchaseForm.jsx'
import { InstallmentsCalendar } from './InstallmentsCalendar.jsx'
import { InstallmentsList } from './InstallmentsList.jsx'

export function InstallmentsTab() {
  const { purchases, updatePurchase, deletePurchase } = useAppData()
  const [view, setView] = useState('calendar')
  const [editingPurchase, setEditingPurchase] = useState(null)
  const [deletingPurchase, setDeletingPurchase] = useState(null)

  const months = useMemo(() => computeInstallmentCalendar(purchases, 6), [purchases])

  function handleSubmit(data) {
    updatePurchase(editingPurchase.id, data)
    setEditingPurchase(null)
  }

  function handleConfirmDelete() {
    deletePurchase(deletingPurchase.id)
    setDeletingPurchase(null)
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-jadeDark">Parcelas</h2>
        <p className="text-sm text-inkSoft">Quanto cai no cartão nos próximos meses</p>
      </div>

      <div className="inline-flex rounded-xl bg-card p-1 shadow-sm shadow-ink/5">
        <button
          type="button"
          onClick={() => setView('calendar')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            view === 'calendar' ? 'bg-jadeDark text-goldLight' : 'text-inkSoft hover:bg-ink/5'
          }`}
        >
          Calendário
        </button>
        <button
          type="button"
          onClick={() => setView('list')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            view === 'list' ? 'bg-jadeDark text-goldLight' : 'text-inkSoft hover:bg-ink/5'
          }`}
        >
          Lista
        </button>
      </div>

      {view === 'calendar' ? (
        <InstallmentsCalendar months={months} />
      ) : (
        <InstallmentsList purchases={purchases} onEdit={setEditingPurchase} onDelete={setDeletingPurchase} />
      )}

      {editingPurchase && (
        <Modal title="Editar compra" onClose={() => setEditingPurchase(null)}>
          <PurchaseForm
            initialData={editingPurchase}
            onSubmit={handleSubmit}
            onCancel={() => setEditingPurchase(null)}
          />
        </Modal>
      )}

      {deletingPurchase && (
        <ConfirmDialog
          message={`Tem certeza que deseja excluir "${deletingPurchase.name}"? Essa ação não pode ser desfeita.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingPurchase(null)}
        />
      )}
    </div>
  )
}
