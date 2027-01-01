import { memo, useMemo, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FloralSprig } from './FloralSprig'

export const EASE = [0.22, 1, 0.36, 1] as const

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children, delay = 0, y = 26, className = '',
}: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Floating golden particles (CSS-only, transform/opacity) ---------- */
export const Particles = memo(function Particles({ count = 22 }: { count?: number }) {
  const items = useMemo(() => {
    // deterministic pseudo-random so layout is stable between renders
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rnd() * 100,
      size: 2 + rnd() * 4,
      dur: 9 + rnd() * 10,
      delay: -rnd() * 18,
      dx: (rnd() - 0.5) * 80,
      o: 0.35 + rnd() * 0.5,
    }))
  }, [count])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="particle absolute bottom-[-10px] rounded-full"
          style={{
            left: `${p.left}%`, width: p.size, height: p.size,
            background: 'radial-gradient(circle, #f3e3b8 0%, #b69a65 60%, transparent 72%)',
            boxShadow: '0 0 8px 2px rgba(214,185,120,.45)',
            animation: `drift ${p.dur}s linear ${p.delay}s infinite`,
            ['--dx' as string]: `${p.dx}px`, ['--o' as string]: p.o,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  )
})

/* ---------- Heart ornament ---------- */
export function HeartOrnament({ size = 40, delay = 0, beat = true }: { size?: number; delay?: number; beat?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      width={size} height={size} viewBox="0 0 48 48" aria-hidden fill="none"
      animate={beat && !reduce ? { scale: [1, 1.12, 1, 1.08, 1] } : undefined}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.4 }}
    >
      <motion.path
        d="M24 41C8 29 7 17 14 13.500c4.500-2.500 8.500-.5 10 3 1.500-3.500 5.500-5.500 10-3C41 17 40 29 24 41z"
        stroke="#b69a65" strokeWidth="1.5" strokeLinejoin="round"
        fill="#642b3a" fillOpacity=".92"
        initial={reduce ? false : { pathLength: 0, fillOpacity: 0 }}
        animate={{ pathLength: 1, fillOpacity: 0.92 }}
        transition={{ pathLength: { duration: 1.6, delay, ease: EASE }, fillOpacity: { duration: 1, delay: delay + 1.2 } }}
      />
      <path d="M17 18.500c1.500-1.800 3.500-2 5-1" stroke="#faf7f0" strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" />
    </motion.svg>
  )
}

/* ---------- Ornamental divider ---------- */
export function Divider({ className = '', tone = 'gold' }: { className?: string; tone?: 'gold' | 'light' }) {
  const c = tone === 'gold' ? '#b69a65' : '#e8d9bc'
  return (
    <svg viewBox="0 0 240 24" className={`mx-auto h-5 w-48 ${className}`} aria-hidden fill="none">
      <line x1="0" y1="12" x2="92" y2="12" stroke={c} strokeOpacity=".7" strokeWidth=".8" />
      <line x1="148" y1="12" x2="240" y2="12" stroke={c} strokeOpacity=".7" strokeWidth=".8" />
      <path d="M120 3l6 9-6 9-6-9z" stroke={c} strokeWidth="1" />
      <circle cx="104" cy="12" r="1.8" fill={c} />
      <circle cx="136" cy="12" r="1.8" fill={c} />
      <circle cx="96" cy="12" r="1" fill={c} />
      <circle cx="144" cy="12" r="1" fill={c} />
    </svg>
  )
}

/* ---------- Corner branches: above the background, always behind text and links ---------- */
export function CornerSprigs({ delay = 0.3 }: { delay?: number }) {
  const box = 'sway pointer-events-none absolute -z-10 w-[34vw] max-w-[230px] md:max-w-[300px]'
  return (
    <>
      <div className={`${box} -start-3 -top-2`} style={{ animation: 'sway 9s ease-in-out infinite', transformOrigin: '100% 0' }}>
        <FloralSprig delay={delay} className="w-full" />
      </div>
      <div className={`${box} -bottom-2 -end-3`} style={{ animation: 'sway 11s ease-in-out infinite', transformOrigin: '0 100%' }}>
        <FloralSprig delay={delay + 0.4} className="w-full rotate-180" />
      </div>
    </>
  )
}
