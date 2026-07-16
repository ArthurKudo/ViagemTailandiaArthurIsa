export function SplitGauge({ arthurPct, size = 'md' }) {
  const safeArthur = Math.min(Math.max(arthurPct ?? 50, 0), 100)
  const isaPct = 100 - safeArthur
  const height = size === 'sm' ? 'h-1.5' : 'h-2.5'

  return (
    <div className="w-full min-w-[6rem] md:w-28">
      <div className={`flex w-full overflow-hidden rounded-full bg-ink/10 ${height}`}>
        <div className="bg-jade" style={{ width: `${safeArthur}%` }} />
        <div className="bg-coral" style={{ width: `${isaPct}%` }} />
      </div>
      <div className="mt-1 flex justify-between text-[11px] font-medium text-inkSoft">
        <span>{Math.round(safeArthur)}%</span>
        <span>{Math.round(isaPct)}%</span>
      </div>
    </div>
  )
}
