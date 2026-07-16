import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { ConfirmDialog } from '../common/ConfirmDialog.jsx'
import { Modal } from '../common/Modal.jsx'
import { PurchaseCard } from './PurchaseCard.jsx'
import { PurchaseForm } from './PurchaseForm.jsx'

export function PurchasesTab() {
  const { purchases, categories, addPurchase, updatePurchase, deletePurchase } = useAppData()

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingPurchase, setEditingPurchase] = useState(null)
  const [deletingPurchase, setDeletingPurchase] = useState(null)

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filteredPurchases = useMemo(() => {
    const term = search.trim().toLowerCase()
    return purchases
      .filter((p) => (categoryFilter === 'all' ? true : p.category === categoryFilter))
      .filter((p) => (term ? p.name.toLowerCase().includes(term) : true))
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [purchases, search, categoryFilter])

  function openNewForm() {
    setEditingPurchase(null)
    setIsFormOpen(true)
  }

  function openEditForm(purchase) {
    setEditingPurchase(purchase)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingPurchase(null)
  }

  function handleSubmit(data) {
    if (editingPurchase) {
      updatePurchase(editingPurchase.id, data)
    } else {
      addPurchase(data)
    }
    closeForm()
  }

  function handleConfirmDelete() {
    deletePurchase(deletingPurchase.id)
    setDeletingPurchase(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-jadeDark">Compras</h2>
          <p className="text-sm text-inkSoft">
            {purchases.length} {purchases.length === 1 ? 'registrada' : 'registradas'} no total
          </p>
        </div>
        <button
          type="button"
          onClick={openNewForm}
          className="rounded-xl bg-jade px-5 py-3 text-center font-semibold text-white shadow-sm hover:opacity-90"
        >
          + Nova compra
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome…"
          className="w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-base outline-none focus:border-jade sm:flex-1"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-base outline-none focus:border-jade sm:w-56"
        >
          <option value="all">Todas as categorias</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {filteredPurchases.length === 0 ? (
          <div className="rounded-xl border border-dashed border-hairline bg-card/60 p-8 text-center text-inkSoft">
            {purchases.length === 0
              ? 'Nenhuma compra registrada ainda. Toque em "+ Nova compra" para começar.'
              : 'Nenhuma compra encontrada com esse filtro.'}
          </div>
        ) : (
          filteredPurchases.map((purchase) => (
            <PurchaseCard
              key={purchase.id}
              purchase={purchase}
              onEdit={() => openEditForm(purchase)}
              onDelete={() => setDeletingPurchase(purchase)}
            />
          ))
        )}
      </div>

      {isFormOpen && (
        <Modal title={editingPurchase ? 'Editar compra' : 'Nova compra'} onClose={closeForm}>
          <PurchaseForm initialData={editingPurchase} onSubmit={handleSubmit} onCancel={closeForm} />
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
