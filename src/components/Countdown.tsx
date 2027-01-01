import { memo } from 'react'
import { useCountdown } from '../hooks/useCountdown'

const pad = (n: number) => String(n).padStart(2, '0')

const Cell = memo(function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="latin text-[1.7rem] leading-none tabular-nums text-burgundy sm:text-4xl">{label === 'يوم' ? value : pad(value)}</span>
      <span className="mt-1.5 text-[.8rem] text-cocoa/75 sm:text-base">{label}</span>
    </div>
  )
})

export default function Countdown() {
  const c = useCountdown()
  if (c.phase !== 'before') {
    return (
      <p className="font-display text-2xl font-bold text-burgundy">
        {c.phase === 'today' ? 'اليوم يوم فرحتنا ✨' : 'شكرًا لكل من شاركنا فرحتنا'}
      </p>
    )
  }
  return (
    <div role="timer" aria-label="العد التنازلي" className="grid grid-cols-4">
      <Cell value={c.days} label="يوم" />
      <Cell value={c.hours} label="ساعة" />
      <Cell value={c.minutes} label="دقيقة" />
      <Cell value={c.seconds} label="ثانية" />
    </div>
  )
}
