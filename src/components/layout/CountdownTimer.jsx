import { useEffect, useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { TRIP_DATE } from '../../utils/constants.js'
import { computeCountdown, computeJourneyProgress, firstPurchaseDate } from '../../utils/finance.js'

function TimeBlock({ value, label, pulse }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-jadeDark shadow-inner sm:h-20 sm:w-20">
        {pulse && (
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
        )}
        <span
          key={display}
          className="animate-flip-in font-display text-2xl font-bold tabular-nums text-goldLight sm:text-4xl"
        >
          {display}
        </span>
      </div>
      <span className="hidden text-[11px] font-medium uppercase tracking-wider text-inkSoft sm:block">
        {label}
      </span>
    </div>
  )
}

export function CountdownTimer() {
  const { purchases } = useAppData()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const countdown = useMemo(() => computeCountdown(TRIP_DATE, now), [now])
  const journeyStart = useMemo(() => firstPurchaseDate(purchases), [purchases])
  const progressPct = useMemo(
    () => computeJourneyProgress(journeyStart, TRIP_DATE, now),
    [journeyStart, now],
  )

  if (countdown.isPast) {
    return (
      <div className="rounded-2xl bg-jadeDark px-5 py-8 text-center">
        <p className="font-display text-3xl font-bold text-goldLight">Boa viagem! ✈️🌴</p>
        <p className="mt-1 text-sm text-paper/80">O embarque para a Tailândia já rolou.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-center gap-2.5 sm:gap-4">
        <TimeBlock value={countdown.days} label="Dias" />
        <span className="pb-5 font-display text-xl font-bold text-jadeDark/40 sm:pb-7 sm:text-2xl">:</span>
        <TimeBlock value={countdown.hours} label="Horas" />
        <span className="pb-5 font-display text-xl font-bold text-jadeDark/40 sm:pb-7 sm:text-2xl">:</span>
        <TimeBlock value={countdown.minutes} label="Min" />
        <span className="pb-5 font-display text-xl font-bold text-jadeDark/40 sm:pb-7 sm:text-2xl">:</span>
        <TimeBlock value={countdown.seconds} label="Seg" pulse />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-inkSoft">
          <span className="hidden sm:inline">
            {journeyStart ? 'Primeira compra' : 'Registre a 1ª compra'}
          </span>
          <span className="mx-auto font-display text-base font-bold text-jadeDark sm:mx-0 sm:text-sm sm:font-medium sm:text-inkSoft">
            {Math.round(progressPct)}% do caminho andado
          </span>
          <span className="hidden sm:inline">Embarque 07/02/2027</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-jade to-gold transition-all duration-700 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  )
}
