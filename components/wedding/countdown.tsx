'use client'

import { useEffect, useState } from 'react'
import { DiamondDivider } from './ornaments'

const NIKKAH_AT = new Date('2026-12-31T10:00:00+05:30').getTime()

function getRemaining(now: number) {
  const diff = Math.max(0, NIKKAH_AT - now)
  return {
    done: diff === 0,
    units: [
      { label: 'Days', value: Math.floor(diff / 86_400_000) },
      { label: 'Hours', value: Math.floor(diff / 3_600_000) % 24 },
      { label: 'Minutes', value: Math.floor(diff / 60_000) % 60 },
      { label: 'Seconds', value: Math.floor(diff / 1000) % 60 },
    ],
  }
}

export function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const { done, units } = getRemaining(now)

  return (
    <section
      aria-labelledby="countdown-heading"
      className="card-enter flex w-full max-w-xl flex-col items-center gap-6 rounded-3xl border border-gold/40 bg-card/70 px-6 py-10 shadow-xl shadow-primary/5 backdrop-blur-md [animation-delay:100ms] md:px-12"
    >
      <h2 id="countdown-heading" className="font-script text-4xl text-primary md:text-5xl">
        Counting the Days
      </h2>
      <DiamondDivider />
      {done ? (
        <p className="font-script text-3xl text-gold">Alhamdulillah, the day has arrived</p>
      ) : (
        <ol className="grid w-full grid-cols-4 gap-2 md:gap-4" aria-label="Time remaining until the Nikkah">
          {units.map((unit) => (
            <li
              key={unit.label}
              className="flex flex-col items-center gap-1 rounded-t-full border border-gold/50 px-1 pb-4 pt-6"
            >
              <span className="text-3xl font-semibold tabular-nums text-primary md:text-5xl">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold md:text-xs md:tracking-[0.3em]">
                {unit.label}
              </span>
            </li>
          ))}
        </ol>
      )}
      <p className="text-sm tracking-[0.2em] text-foreground/70">Thursday, 31 December 2026 · 10:00 AM</p>
    </section>
  )
}
