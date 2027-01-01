import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '../config'
import { EASE, Particles } from './DecorativeElements'

/**
 * Opening timeline, in seconds after the tap:
 *   flap lifts with its seal -> card slides out of the pocket -> card fades while
 *   still rising -> envelope sinks and dissolves into the invitation.
 */
const T = {
  flap: { delay: 0.15, duration: 1.25 },
  card: { delay: 1.05, duration: 2 },
  cardFade: { delay: 2.2, duration: 0.65 },
  sink: { delay: 1.05, duration: 1.8 },
  gateFade: { delay: 2.5, duration: 0.8 },
}
const INTRO_AT = 2500
const DONE_AT = (T.gateFade.delay + T.gateFade.duration) * 1000 + 50

// Envelope artwork uses a 290 x 200 box, the same 1.45 ratio as the button.
const FLAP = 'M5 0H285Q290 0 286 4L154 111Q145 119 136 111L4 4Q0 0 5 0Z'
const LEFT = 'M0 6Q0 0 5 4L141 104Q148 110 141 116L6 200Q0 200 0 194Z'
const RIGHT = 'M290 6Q290 0 285 4L149 104Q142 110 149 116L284 200Q290 200 290 194Z'
const BOTTOM = 'M4 196L135 100Q145 93 155 100L286 196Q290 200 282 200H8Q0 200 4 196Z'

/** Slightly uneven outline, like wax that spread under the stamp. */
const WAX = (() => {
  const radii = [46, 43, 47, 44, 48, 45, 43, 47, 45, 48, 44, 46, 43, 47]
  const pts = radii.map((r, i) => {
    const a = (i / radii.length) * Math.PI * 2
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]
  })
  const mid = (i: number) => {
    const [a, b] = [pts[i % pts.length], pts[(i + 1) % pts.length]]
    return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`
  }
  return `M${mid(0)}` + pts.map((_, i) => {
    const p = pts[(i + 1) % pts.length]
    return `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(i + 1)}`
  }).join('') + 'Z'
})()

function WaxSeal() {
  const text = { x: 50, y: 59, textAnchor: 'middle' as const, fontSize: 27, fontStyle: 'italic', fontWeight: 600 }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="wax" cx=".34" cy=".26" r=".85">
          <stop offset="0" stopColor="#f0dfb6" /><stop offset=".38" stopColor="#c9ab6e" /><stop offset="1" stopColor="#8a6d33" />
        </radialGradient>
        <linearGradient id="waxDish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5854a" /><stop offset="1" stopColor="#d6bb82" />
        </linearGradient>
      </defs>
      <path d={WAX} fill="#2a0d16" opacity=".35" transform="translate(1.5 4)" />
      <path d={WAX} fill="url(#wax)" />
      {/* pressed centre: dark rim on top, light rim below */}
      <circle cx="50" cy="50" r="33" fill="url(#waxDish)" />
      <circle cx="50" cy="49.300" r="33" fill="none" stroke="#6f5526" strokeOpacity=".55" strokeWidth="1.2" />
      <circle cx="50" cy="51" r="33.500" fill="none" stroke="#fff4d6" strokeOpacity=".6" strokeWidth=".9" />
      <g fontFamily="Cormorant Garamond, serif" direction="ltr">
        <text {...text} y={60} fill="#fff1cf" opacity=".75">I&amp;H</text>
        <text {...text} fill="#642b3a">I&amp;H</text>
      </g>
    </svg>
  )
}

const art = { viewBox: '0 0 290 200', preserveAspectRatio: 'none', 'aria-hidden': true } as const
const layer = 'absolute inset-0 h-full w-full overflow-visible'

/** Wax-sealed envelope: tap to open the invitation. */
export default function EnvelopeGate({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false)
  const [flapBehind, setFlapBehind] = useState(false)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const go = () => {
    if (open) return
    setOpen(true)
    timers.current = [window.setTimeout(onOpen, INTRO_AT), window.setTimeout(onDone, DONE_AT)]
  }

  return (
    <motion.div
      className="grain fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #fffdf7 0%, #faf7f0 50%, #efe2cb 100%)' }}
      animate={{ opacity: open ? 0 : 1 }}
      transition={{ ...T.gateFade, ease: 'easeInOut' }}
    >
      <Particles count={14} />
      <motion.p
        className="mb-10 text-center font-display text-2xl font-bold text-burgundy"
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        دعوة زفاف
      </motion.p>

      <motion.button
        onClick={go}
        aria-label="افتح الدعوة"
        className="relative isolate aspect-[1.45] w-[min(84vw,440px)] cursor-pointer rounded-lg outline-offset-8 [-webkit-tap-highlight-color:transparent] [perspective:1100px]"
        animate={open ? { y: '16%' } : { y: [0, -6, 0] }}
        transition={open ? { ...T.sink, ease: [0.4, 0, 0.3, 1] } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* soft shadow on the table */}
        <span aria-hidden className="absolute inset-x-[5%] -bottom-[9%] z-0 h-[22%] rounded-[50%] bg-[#4e1f2d]/45 blur-xl" />

        {/* back panel and champagne lining, visible once the flap is up */}
        <svg {...art} className={`${layer} z-[1]`}>
          <defs>
            <linearGradient id="lining" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#cdb688" /><stop offset=".6" stopColor="#a98f60" /><stop offset="1" stopColor="#7c6540" />
            </linearGradient>
            <pattern id="lattice" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0H12M0 0V12" stroke="#fff6de" strokeOpacity=".4" strokeWidth=".6" />
              <circle r="1.1" fill="#642b3a" fillOpacity=".35" cx="6" cy="6" />
            </pattern>
          </defs>
          <rect width="290" height="200" rx="5" fill="#5a2533" />
          <rect x="6" y="3" width="278" height="190" rx="3" fill="url(#lining)" />
          <rect x="6" y="3" width="278" height="190" rx="3" fill="url(#lattice)" />
        </svg>

        {/* flap: a real two-sided sheet that swings over its top edge.
            It starts in front of everything and drops behind the card once past vertical. */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 block h-full origin-top [transform-style:preserve-3d]"
          initial={false}
          style={{ zIndex: flapBehind ? 2 : 20 }}
          animate={{ rotateX: open ? 180 : 0 }}
          transition={{ ...T.flap, ease: [0.45, 0.05, 0.4, 1] }}
          onUpdate={(v) => { if (Number(v.rotateX) >= 90) setFlapBehind(true) }}
        >
          <span className="absolute inset-0 [backface-visibility:hidden]">
            <svg {...art} className={layer}>
              <defs>
                <linearGradient id="flapOut" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7d3546" /><stop offset=".7" stopColor="#8d4054" /><stop offset="1" stopColor="#994a5f" />
                </linearGradient>
              </defs>
              <path d={FLAP} fill="url(#flapOut)" />
              <path d="M4 4L136 111Q145 119 154 111L286 4" fill="none" stroke="#d9a3ae" strokeOpacity=".45" strokeWidth=".8" />
            </svg>
            {/* the seal is stuck to the flap, so it lifts away with it */}
            <motion.span
              className="absolute left-1/2 top-[55%] block aspect-square w-[21%]"
              style={{ x: '-50%', y: '-50%' }}
              animate={open ? { scale: [1, 0.93, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <WaxSeal />
            </motion.span>
          </span>
          {/* inner face: drawn upside down because the face itself is turned over */}
          <span className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: 'rotateX(180deg)' }}>
            <svg {...art} className={layer}>
              <g transform="translate(0 200) scale(1 -1)">
                <path d={FLAP} fill="#6b2d3d" />
                <path d="M16 3H274L151 103Q145 108 139 103Z" fill="url(#lining)" />
                <path d="M16 3H274L151 103Q145 108 139 103Z" fill="url(#lattice)" />
              </g>
            </svg>
          </span>
        </motion.span>

        {/* the invitation card: behind the pocket, in front of the opened flap */}
        <motion.span
          className="absolute inset-x-[6%] bottom-[5%] top-[5%] z-10 flex flex-col items-center justify-center rounded-[5px] p-[2.5%] shadow-[0_2px_12px_rgba(52,20,30,.35)]"
          style={{ background: 'linear-gradient(170deg,#fffdf8 0%,#faf5ea 60%,#efe5d2 100%)' }}
          initial={false}
          animate={open ? { y: '-108%', opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ ...T.card, ease: [0.45, 0, 0.5, 1], opacity: { ...T.cardFade, ease: 'easeInOut' } }}
        >
          <span className="flex h-full w-full flex-col items-center justify-center rounded-[3px] border border-gold/60">
            <span className="latin text-[clamp(1.5rem,7.5vw,2.5rem)] uppercase leading-none tracking-[.14em] text-burgundy">{config.groom}</span>
            <span className="latin my-1 text-2xl italic leading-none text-gold">&amp;</span>
            <span className="latin text-[clamp(1.5rem,7.5vw,2.5rem)] uppercase leading-none tracking-[.14em] text-burgundy">{config.bride}</span>
          </span>
        </motion.span>

        {/* front pocket: two side folds under the bottom fold */}
        <svg {...art} className={`${layer} z-[15]`}>
          <defs>
            <linearGradient id="foldL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6c2e3e" /><stop offset="1" stopColor="#5b2433" /></linearGradient>
            <linearGradient id="foldR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#662b3a" /><stop offset="1" stopColor="#55212f" /></linearGradient>
            <linearGradient id="foldB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f3849" /><stop offset="1" stopColor="#642b3a" /></linearGradient>
            <filter id="soft" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
            <clipPath id="body"><rect width="290" height="200" rx="5" /></clipPath>
          </defs>
          <g clipPath="url(#body)">
            <path d={LEFT} fill="url(#foldL)" />
            <path d={RIGHT} fill="url(#foldR)" />
            <path d="M5 4L141 104M285 4L149 104" fill="none" stroke="#c98b98" strokeOpacity=".35" strokeWidth=".7" />
            <path d={BOTTOM} fill="#2a0d16" opacity=".45" filter="url(#soft)" transform="translate(0 -2)" />
            <path d={BOTTOM} fill="url(#foldB)" />
            <path d="M4 196L135 100Q145 93 155 100L286 196" fill="none" stroke="#d9a3ae" strokeOpacity=".4" strokeWidth=".8" />
          </g>
        </svg>

        {/* shadow the closed flap casts on the pocket; softens away as it lifts */}
        <motion.svg
          {...art} className={`${layer} z-[16]`}
          animate={open ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: T.flap.delay }}
        >
          <path d={FLAP} fill="#1f0810" opacity=".5" filter="url(#soft)" transform="translate(0 3)" clipPath="url(#body)" />
        </motion.svg>
      </motion.button>

      <motion.p
        className="mt-12 font-display text-xl font-bold text-burgundy"
        animate={open ? { opacity: 0 } : { opacity: [0.45, 1, 0.45] }}
        transition={open ? { duration: 0.3, ease: EASE } : { duration: 2.2, repeat: Infinity }}
      >
        اضغط لفتح الدعوة
      </motion.p>
    </motion.div>
  )
}
