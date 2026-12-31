import { weddingWeekday } from '../config'
import Calendar from './Calendar'
import Countdown from './Countdown'
import { Reveal } from './DecorativeElements'

/** One ivory arch-shaped card: day, calendar, countdown. */
export default function DateCard() {
  return (
    <section id="date" className="grain relative flex justify-center px-5 pb-10 pt-16 sm:pt-24"
      style={{ background: 'linear-gradient(180deg,#f1e6d1 0%,#faf7f0 40%)' }}>
      <Reveal className="relative w-full max-w-[18.5rem]">
        <div className="rounded-t-[10rem] rounded-b-[1.5rem] border border-gold/60 p-1">
          <div className="rounded-t-[9.6rem] rounded-b-[1.2rem] bg-white/70 px-5 pb-7 pt-12 text-center shadow-[0_24px_50px_-24px_rgba(100,43,58,.35)] backdrop-blur-sm">
            <p className="font-display text-3xl font-bold text-burgundy">{weddingWeekday}</p>
            <p className="mb-6 mt-0.5 font-display text-xl text-gold">8 يناير 2027</p>
            <Calendar />
            <div className="mx-auto my-5 h-px w-16 bg-gold/60" />
            <Countdown />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
