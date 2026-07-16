import { computeSavingsSplit } from '../../utils/finance.js'
import { formatCurrency } from '../../utils/format.js'

export function SavingsSplitSlider({ goal, splitArthur, onChange }) {
  const split = computeSavingsSplit(goal, splitArthur)

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm shadow-ink/5 sm:p-6">
      <h3 className="font-display text-lg font-bold text-jadeDark">Divisão da meta entre Arthur e Isa</h3>
      <p className="text-xs text-inkSoft">Quanto cada um precisa guardar, do total da meta</p>

      <div className="mt-6">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={splitArthur}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ '--fill': `${splitArthur}%` }}
          className="w-full"
          aria-label="Divisão da meta de poupança entre Arthur e Isa"
        />
        <div className="mt-3 flex justify-between text-sm font-semibold">
          <span className="text-jade">Arthur {splitArthur}%</span>
          <span className="text-coral">Isa {100 - splitArthur}%</span>
        </div>
      </div>

      <div className="mt-4 flex justify-between">
        <div>
          <p className="text-xs text-inkSoft">Arthur precisa guardar</p>
          <p className="font-money mt-1 text-lg font-semibold text-jade">{formatCurrency(split.arthur)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-inkSoft">Isa precisa guardar</p>
          <p className="font-money mt-1 text-lg font-semibold text-coral">{formatCurrency(split.isa)}</p>
        </div>
      </div>
    </div>
  )
}
