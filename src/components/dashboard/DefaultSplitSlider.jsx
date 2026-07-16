import { useAppData } from '../../context/AppDataContext.jsx'

export function DefaultSplitSlider() {
  const { defaultSplitArthur, setDefaultSplitArthur } = useAppData()

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Divisão padrão entre Arthur e Isa</h3>
      <p className="text-xs text-inkSoft">
        Valor pré-preenchido ao criar uma nova compra — dá pra ajustar em cada compra individualmente
      </p>

      <div className="mt-6">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={defaultSplitArthur}
          onChange={(e) => setDefaultSplitArthur(Number(e.target.value))}
          style={{ '--fill': `${defaultSplitArthur}%` }}
          className="w-full"
          aria-label="Divisão padrão entre Arthur e Isa"
        />
        <div className="mt-3 flex justify-between text-sm font-semibold">
          <span className="text-jade">Arthur {defaultSplitArthur}%</span>
          <span className="text-coral">Isa {100 - defaultSplitArthur}%</span>
        </div>
      </div>
    </div>
  )
}
