import { config } from '../config'

const [Y, M, D] = config.dateISO.slice(0, 10).split('-').map(Number)
const WEEK = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'] // Saturday-first (Egypt)
const monthName = new Intl.DateTimeFormat('ar-EG', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(Y, M - 1, 1)))
const offset = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 1) % 7
const days = new Date(Date.UTC(Y, M, 0)).getUTCDate()
const cells = [...Array<null>(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]

/** Compact hairline month grid; only the wedding day is emphasised. */
export default function Calendar() {
  return (
    <div dir="rtl" className="mx-auto w-full max-w-[14.5rem]">
      <p className="mb-2 text-center text-[.7rem] uppercase tracking-[.3em] text-gold">{monthName} {Y}</p>
      <div className="grid grid-cols-7 text-center">
        {WEEK.map((w) => <span key={w} className="pb-1 text-[.65rem] text-cocoa/40">{w}</span>)}
        {cells.map((d, i) => (
          <span key={i} className="latin relative grid h-7 place-items-center text-[.8rem] font-light text-cocoa/55">
            {d === D ? (
              <>
                <span className="absolute inset-0 m-auto h-7 w-7 rounded-full bg-burgundy" />
                <span className="relative font-medium text-ivory">{d}</span>
              </>
            ) : d}
          </span>
        ))}
      </div>
    </div>
  )
}
