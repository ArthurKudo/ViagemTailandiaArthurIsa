import { CountdownTimer } from './CountdownTimer.jsx'

function PerforatedDivider() {
  const holes = Array.from({ length: 18 })
  return (
    <div className="relative bg-card px-3 py-2.5">
      <div className="border-t-2 border-dashed border-hairline" />
      <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
        {holes.map((_, i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-paper" />
        ))}
      </div>
    </div>
  )
}

export function BoardingHeader() {
  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-md shadow-ink/5">
      <div className="bg-jadeDark px-5 py-4 sm:px-8 sm:py-5">
        <div className="flex items-center justify-between text-goldLight/80">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]">
            Cartão de embarque
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]">
            Arthur &amp; Isa
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 sm:gap-3">
          <div>
            <p className="font-display text-4xl font-extrabold leading-none text-paper sm:text-5xl">
              ITJ
            </p>
            <p className="mt-1 text-[11px] text-paper/70 sm:text-xs">Itajaí</p>
          </div>
          <div className="flex flex-1 items-center gap-2 px-1 text-goldLight sm:px-2">
            <span className="h-px flex-1 border-t-2 border-dashed border-goldLight/40" />
            <span className="text-lg sm:text-2xl">✈</span>
            <span className="h-px flex-1 border-t-2 border-dashed border-goldLight/40" />
          </div>
          <div className="text-right">
            <p className="font-display text-4xl font-extrabold leading-none text-paper sm:text-5xl">
              BKK
            </p>
            <p className="mt-1 text-[11px] text-paper/70 sm:text-xs">Bangkok</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-paper/90">
          <p className="font-display text-lg font-bold sm:text-xl">Viagem Tailândia</p>
          <p className="font-money text-sm tracking-wide">07 FEV 2027</p>
        </div>
      </div>

      <PerforatedDivider />

      <div className="px-4 py-6 sm:px-8 sm:py-7">
        <CountdownTimer />
      </div>
    </div>
  )
}
