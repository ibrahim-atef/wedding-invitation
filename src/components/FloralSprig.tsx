import { memo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const
type P = [number, number]

/* The stem is two joined curves; leaves are attached by sampling them, so they always sit on it. */
const STEM: [P, P, P, P][] = [
  [[10, 252], [42, 196], [28, 128], [92, 76]],
  [[92, 76], [156, 24], [160, 24], [186, 10]],
]
const STEM_D = 'M10 252C42 196 28 128 92 76S160 24 186 10'

function onStem(seg: number, t: number) {
  const [a, b, c, d] = STEM[seg]
  const u = 1 - t
  const at = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]
  const slope = (i: 0 | 1) => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i])
  return { x: at(0), y: at(1), angle: (Math.atan2(slope(1), slope(0)) * 180) / Math.PI }
}

// [segment, position, angle away from the stem, scale]
const LEAVES = ([
  [0, 0.1, 48, 0.62], [0, 0.2, -44, 0.85], [0, 0.34, 46, 0.95], [0, 0.47, -50, 1],
  [0, 0.72, 52, 0.95], [0, 0.84, -46, 0.95], [1, 0.08, 50, 0.9], [1, 0.22, -48, 0.85],
  [1, 0.72, -46, 0.62], [1, 0.8, 50, 0.55],
] as const).map(([seg, t, turn, s]) => {
  const p = onStem(seg, t)
  return { x: p.x, y: p.y, r: p.angle + turn, s, flip: turn > 0 ? 1 : -1 }
})

const LEAF = 'M0 0C6-10 20-14 40-3 27 7 10 9 0 0Z'
const LEAF_SHADE = 'M0 0C12-3 25-4.500 40-3 27 7 10 9 0 0Z'
const VEINS = 'M8-1.800Q12-6 17-8M16-3Q21-7 26-8M25-3.600Q29-6 33-6M10-1.500Q15 2 19 4M19-2.800Q24 0 28 1.500'
const PETAL = 'M0 0C-7-4-12-14-8-21-6-25-2-25 0-22 2-25 6-25 8-21 12-14 7-4 0 0Z'
const PETAL_VEINS = 'M0-5V-18M-1.500-6Q-4-12-5-17M1.500-6Q4-12 5-17'

// small per-petal differences keep the flowers from looking stamped
const OUTER = [[2, 1], [70, 0.94], [146, 1.04], [214, 0.97], [289, 1.02]]
const INNER = [[36, 0.62], [110, 0.66], [179, 0.6], [252, 0.66], [324, 0.62]]
const STAMENS = [5, 42, 80, 117, 150, 192, 226, 265, 300, 334]

function Petals({ set }: { set: number[][] }) {
  return set.map(([a, s]) => (
    <g key={a} transform={`rotate(${a}) scale(${s})`}>
      <path d={PETAL} fill="url(#petal)" stroke="#b98087" strokeOpacity=".55" strokeWidth=".5" />
      <path d={PETAL_VEINS} stroke="#a65f6d" strokeOpacity=".3" strokeWidth=".4" strokeLinecap="round" />
    </g>
  ))
}

function Flower({ x, y, r, rot, delay, animate }: { x: number; y: number; r: number; rot: number; delay: number; animate: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`}>
      <motion.g
        initial={animate ? { scale: 0.2, opacity: 0, rotate: -35 } : false}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.6, delay, ease: EASE }}
      >
        <circle r="21" cx="1.500" cy="3" fill="url(#bloomShade)" />
        <Petals set={OUTER} />
        <Petals set={INNER} />
        <circle r="5" fill="#8e4658" fillOpacity=".35" />
        {STAMENS.map((a, i) => {
          const len = i % 2 ? 7.5 : 9.5
          return (
            <g key={a} transform={`rotate(${a})`}>
              <path d={`M0 0V${-len}`} stroke="#c9a869" strokeWidth=".5" />
              <circle cy={-len} r="1" fill="#b08a45" />
            </g>
          )
        })}
        <circle r="2.300" fill="#c9a869" />
      </motion.g>
    </g>
  )
}

function Bud({ x, y, rot, s }: { x: number; y: number; rot: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C-6-3-6-11 0-16 6-11 6-3 0 0Z" fill="url(#petal)" stroke="#b98087" strokeOpacity=".6" strokeWidth=".5" />
      <path d="M0-1Q-2-8 0-15" stroke="#a65f6d" strokeOpacity=".4" strokeWidth=".5" />
      <path d="M0 1C-5 0-5.500-4-5-7-3-5-1-4 0-4 1-4 3-5 5-7 5.500-4 5 0 0 1Z" fill="url(#leaf)" />
    </g>
  )
}

/** Blossom branch in soft watercolour tones. */
export const FloralSprig = memo(function FloralSprig({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const animate = !useReducedMotion()
  return (
    <svg viewBox="0 0 200 260" className={`overflow-visible ${className}`} aria-hidden fill="none">
      <defs>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d8450" /><stop offset=".55" stopColor="#b3a672" /><stop offset="1" stopColor="#d3c698" />
        </linearGradient>
        <radialGradient id="petal" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="25">
          <stop offset="0" stopColor="#b5697a" /><stop offset=".35" stopColor="#dba9ab" /><stop offset=".75" stopColor="#f0d6d1" /><stop offset="1" stopColor="#fbf0ea" />
        </radialGradient>
        <radialGradient id="bloomShade">
          <stop offset=".5" stopColor="#642b3a" stopOpacity=".2" /><stop offset="1" stopColor="#642b3a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.path d={STEM_D} stroke="#94804c" strokeWidth="2.100" strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false} animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay, ease: EASE }} />

      <motion.g initial={animate ? { opacity: 0 } : false} animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: delay + 0.8, ease: EASE }}>
        <path d={STEM_D} stroke="#d6c590" strokeWidth=".6" strokeLinecap="round" transform="translate(-.5 -.3)" />
        {/* short stalks for the buds and side flower */}
        <path d="M43 150Q52 138 66 128M33 190Q22 180 16 166M107 64Q104 50 108 38M70 97Q86 104 98 103" stroke="#94804c" strokeWidth="1.100" strokeLinecap="round" />
        {LEAVES.map((l, i) => (
          <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.r.toFixed(1)}) scale(${l.s} ${l.s * l.flip})`}>
            <path d={LEAF} fill="url(#leaf)" />
            <path d={LEAF_SHADE} fill="#5f5a30" fillOpacity=".2" />
            <path d="M0 0C12-3 25-4.500 40-3" stroke="#efe6c4" strokeOpacity=".75" strokeWidth=".7" />
            <path d={VEINS} stroke="#efe6c4" strokeOpacity=".4" strokeWidth=".45" />
          </g>
        ))}
        <Bud x={16} y={167} rot={-18} s={0.9} />
        <Bud x={108} y={39} rot={8} s={0.85} />
        <Bud x={97} y={103} rot={88} s={0.75} />
      </motion.g>

      <Flower x={66} y={128} r={0.8} rot={-20} delay={delay + 0.9} animate={animate} />
      <Flower x={150} y={46} r={1.08} rot={12} delay={delay + 1.2} animate={animate} />
      <Flower x={186} y={12} r={0.6} rot={30} delay={delay + 1.5} animate={animate} />
    </svg>
  )
})
