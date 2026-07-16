const TABS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'purchases', label: 'Compras' },
  { key: 'installments', label: 'Parcelas' },
  { key: 'savings', label: 'Poupança' },
]

export function TabNav({ activeTab, onChange }) {
  return (
    <nav className="grid grid-cols-4 gap-1 rounded-2xl bg-card p-1.5 shadow-sm shadow-ink/5">
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`truncate rounded-xl px-2 py-2.5 text-xs font-semibold transition-colors sm:px-4 sm:text-base ${
              isActive ? 'bg-jadeDark text-goldLight shadow-sm' : 'text-inkSoft hover:bg-ink/5'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
