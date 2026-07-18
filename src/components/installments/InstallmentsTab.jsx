import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { computeCashToBring, computeInstallmentCalendar } from '../../utils/finance.js'
import { formatCurrency } from '../../utils/format.js'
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
  const cash = useMemo(() => computeCashToBring(purchases), [purchases])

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

      {cash.items.length > 0 && (
        <div className="rounded-xl bg-card p-4 shadow-sm shadow-ink/5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-base font-bold text-jadeDark">💵 Dinheiro pra levar</span>
            <span className="font-money text-lg font-semibold text-ink">{formatCurrency(cash.total)}</span>
          </div>
          <p className="text-xs text-inkSoft">Saques antes da viagem — fora do calendário de parcelas</p>
          <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3">
            {cash.items.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-2 text-sm">
                <span className="min-w-0 truncate text-ink">{item.name}</span>
                <span className="font-money shrink-0 text-inkSoft">{formatCurrency(Number(item.totalValue) || 0)}</span>
              </li>
            ))}
          </ul>
        </div>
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
