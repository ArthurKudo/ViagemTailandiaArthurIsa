import { formatCurrency } from '../../utils/format.js'

export function GuiaTabs({ guiaTotals, activeGuia, onChange }) {
  return (
    <div className="relative rounded-2xl bg-card p-1.5 shadow-sm shadow-ink/5">
      <div
        className="flex gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none' }}
      >
        {guiaTotals.map((guia) => {
          const isActive = guia.key === activeGuia
          return (
            <button
              key={guia.key}
              type="button"
              onClick={() => onChange(guia.key)}
              className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                isActive ? 'bg-jadeDark text-goldLight shadow-sm' : 'text-inkSoft hover:bg-ink/5'
              }`}
            >
              {guia.label}
              {guia.total > 0 && (
                <span className={`ml-2 font-money text-xs ${isActive ? 'text-goldLight/80' : 'text-inkSoft/70'}`}>
                  {formatCurrency(guia.total)}
                </span>
              )}
            </button>
          )
        })}
        <span className="shrink-0 w-2" aria-hidden="true" />
      </div>
      <div className="pointer-events-none absolute inset-y-1.5 right-1.5 w-8 rounded-r-xl bg-gradient-to-l from-card to-transparent" />
    </div>
  )
}
