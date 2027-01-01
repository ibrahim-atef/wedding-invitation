import { useEffect, useState } from 'react'
import { config } from '../config'

const TARGET = new Date(config.dateISO).getTime()
const DAY = 86_400_000
/** How long after the start the page still says "today". */
const PARTY = 8 * 3_600_000

export interface Countdown {
  days: number; hours: number; minutes: number; seconds: number
  phase: 'before' | 'today' | 'after'
}

function compute(now: number): Countdown {
  const diff = TARGET - now
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: now - TARGET < PARTY ? 'today' : 'after' }
  }
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
    phase: 'before',
  }
}

export function useCountdown(): Countdown {
  const [state, setState] = useState(() => compute(Date.now()))
  useEffect(() => {
    // align ticks to whole seconds so the display never skips
    let t: number
    const tick = () => {
      setState(compute(Date.now()))
      t = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => clearTimeout(t)
  }, [])
  return state
}
