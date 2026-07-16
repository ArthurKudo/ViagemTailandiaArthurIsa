import { useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { DEFAULT_GUIA, GUIAS, SEED_ITEMS } from '../../utils/constants.js'
import { toDateInputValue, todayDateOnly } from '../../utils/date.js'
import { computeGuiaTotals } from '../../utils/finance.js'
import { formatCurrency } from '../../utils/format.js'
import { ConfirmDialog } from '../common/ConfirmDialog.jsx'
import { Modal } from '../common/Modal.jsx'
import { GuiaTabs } from './GuiaTabs.jsx'
import { PurchaseCard } from './PurchaseCard.jsx'
import { PurchaseForm } from './PurchaseForm.jsx'

function GuiaHeader({ guia }) {
  return (
    <div className="rounded-2xl bg-card p-4 shadow-sm shadow-ink/5 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-bold text-jadeDark sm:text-2xl">{guia.label}</p>
          {guia.dateRange && (
            <p className="text-sm text-inkSoft">
              {guia.dateRange}
              {guia.nights ? ` · ${guia.nights} noites` : ''}
            </p>
          )}
        </div>
        <div className="text-right">
          <p className="text-[11px] font-medium uppercase tracking-wide text-inkSoft">Subtotal do guia</p>
          <p className="font-money text-xl font-semibold text-jade sm:text-2xl">{formatCurrency(guia.total)}</p>
        </div>
      </div>
    </div>
  )
}

export function PurchasesTab() {
  const { purchases, categories, defaultSplitArthur, addPurchase, updatePurchase, deletePurchase } =
    useAppData()

  // Abre no guia que já tem compras (importante pra quem já usava o app antes desta
  // versão — as compras antigas caem em "geral" por padrão, então não faz sentido
  // sempre abrir no primeiro guia cronológico, que ficaria vazio e pareceria "sumiu tudo").
  // Sem compra nenhuma ainda (uso novo), abre no início do itinerário.
  const [activeGuia, setActiveGuia] = useState(() => {
    const withData = computeGuiaTotals(purchases).find((g) => g.count > 0)
    return withData ? withData.key : GUIAS[0].key
  })
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingPurchase, setEditingPurchase] = useState(null)
  const [deletingPurchase, setDeletingPurchase] = useState(null)

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const guiaTotals = useMemo(() => computeGuiaTotals(purchases), [purchases])
  const activeGuiaData = guiaTotals.find((g) => g.key === activeGuia)

  const guiaPurchases = useMemo(
    () => purchases.filter((p) => (GUIAS.some((g) => g.key === p.guia) ? p.guia : DEFAULT_GUIA) === activeGuia),
    [purchases, activeGuia],
  )

  const filteredPurchases = useMemo(() => {
    const term = search.trim().toLowerCase()
    return guiaPurchases
      .filter((p) => (categoryFilter === 'all' ? true : p.category === categoryFilter))
      .filter((p) => (term ? p.name.toLowerCase().includes(term) : true))
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [guiaPurchases, search, categoryFilter])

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

  function handleSeedGuia() {
    // Data = hoje (quando o item é adicionado ao orçamento), não a data do trecho da
    // viagem — `date` em todo o app representa quando a compra foi paga, não quando o
    // serviço é usado, e usar a data do guia quebraria a barra de progresso do timer
    // (a "primeira compra" ficaria depois do embarque).
    const date = toDateInputValue(todayDateOnly())
    for (const item of SEED_ITEMS[activeGuia] ?? []) {
      addPurchase({
        name: item.name,
        guia: activeGuia,
        category: item.category,
        totalValue: '',
        installments: 1,
        date,
        splitArthur: defaultSplitArthur,
      })
    }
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

      <GuiaTabs guiaTotals={guiaTotals} activeGuia={activeGuia} onChange={setActiveGuia} />

      {activeGuiaData && <GuiaHeader guia={activeGuiaData} />}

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
        {guiaPurchases.length === 0 ? (
          <div className="rounded-xl border border-dashed border-hairline bg-card/60 p-8 text-center text-inkSoft">
            <p>Nenhuma compra registrada ainda neste guia.</p>
            {SEED_ITEMS[activeGuia]?.length > 0 && (
              <button
                type="button"
                onClick={handleSeedGuia}
                className="mt-4 rounded-xl bg-gold/15 px-5 py-2.5 font-semibold text-gold hover:bg-gold/25"
              >
                + Carregar itens sugeridos
              </button>
            )}
          </div>
        ) : filteredPurchases.length === 0 ? (
          <div className="rounded-xl border border-dashed border-hairline bg-card/60 p-8 text-center text-inkSoft">
            Nenhuma compra encontrada com esse filtro neste guia.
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
          <PurchaseForm
            initialData={editingPurchase}
            defaultGuia={activeGuia}
            onSubmit={handleSubmit}
            onCancel={closeForm}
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
