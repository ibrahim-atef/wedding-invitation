import { config, weddingWeekday } from '../config'
import Countdown from './Countdown'
import LocationSection from './LocationSection'
import { CornerSprigs, Reveal } from './DecorativeElements'

const [Y, M, D] = config.dateISO.slice(0, 10).split('-').map(Number)
const month = new Intl.DateTimeFormat('ar-EG', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(Y, M - 1, 1)))

/** Page 2: the date laid out horizontally, then the countdown. */
export default function DateCard() {
  const side = 'border-y border-gold/70 py-2 text-center font-display text-xl font-bold text-burgundy sm:text-2xl'
  return (
    <section id="date" className="grain relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-24"
      style={{ background: 'linear-gradient(180deg,#f1e6d1 0%,#faf7f0 35%,#faf7f0 70%,#f4eadb 100%)' }}>
      <CornerSprigs />
      <Reveal className="w-full max-w-md">
        <div dir="rtl" className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
          <p className={side}>{weddingWeekday}</p>
          <div className="text-center">
            <p className="latin text-[4.5rem] font-light leading-[.9] text-burgundy sm:text-8xl">{String(D).padStart(2, '0')}</p>
            <p className="mt-2 font-display text-2xl font-bold text-burgundy">{month}</p>
          </div>
          <p className={`latin ${side} tracking-[.2em]`}>{Y}</p>
        </div>
        <p className="mt-5 text-center font-display text-2xl font-bold text-burgundy sm:text-3xl">{config.timeDisplay}</p>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 w-full max-w-xs sm:max-w-sm">
        <div className="mx-auto mb-6 h-px w-16 bg-gold/60" />
        <Countdown />
      </Reveal>
      <div className="mt-14 w-full max-w-sm">
        <div className="mx-auto mb-8 h-px w-16 bg-gold/60" />
        <LocationSection />
      </div>
    </section>
  )
}
