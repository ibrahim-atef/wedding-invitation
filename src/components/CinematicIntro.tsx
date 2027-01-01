import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { config } from '../config'
import { CornerSprigs, EASE, HeartOrnament, Particles } from './DecorativeElements'

function Letters({ text, delay, k }: { text: string; delay: number; k: number }) {
  return (
    <span className="latin inline-flex" aria-hidden>
      {text.split('').map((ch, i) => (
        <span key={i} className="overflow-hidden pb-[.12em] -mb-[.12em]">
          <motion.span
            className="gold-text inline-block"
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.1 * k, delay: (delay + i * 0.09) * k, ease: EASE }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** First screen: one short invitation line, the names (once), the date. */
export default function CinematicIntro({ onSkip }: { onSkip: () => void }) {
  const reduce = useReducedMotion()
  const k = reduce ? 0 : 1
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: k ? 14 : 0 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1 * k, delay: delay * k, ease: EASE },
  })
  return (
    <section
      className="grain relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-16 text-center"
      style={{ background: 'radial-gradient(ellipse 80% 55% at 50% 42%, #fffdf7 0%, #faf7f0 45%, #f1e6d1 100%)' }}
    >
      <motion.div aria-hidden className="absolute left-1/2 top-[42%] -z-10 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(232,217,188,.7) 0%, rgba(234,213,210,.25) 45%, transparent 70%)' }}
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 3 * k, ease: EASE }} />
      <Particles />
      <CornerSprigs delay={0.3 * k} />

      <motion.p {...fade(0.5)} className="whitespace-nowrap font-calli text-[clamp(2.2rem,11.6vw,4rem)] leading-[1.9] text-burgundy">
        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </motion.p>
      <motion.p {...fade(1.1)} className="mt-[clamp(.75rem,2.6svh,1.5rem)] font-display text-xl font-bold text-cocoa sm:text-2xl">
        نتشرف بدعوتكم لحضور حفل زفافنا
      </motion.p>

      <h1 className="mt-[clamp(1rem,3.2svh,2rem)] flex flex-col items-center font-serif font-light uppercase leading-[.95]"
        style={{ fontSize: 'clamp(2.7rem, 13vw, 6.5rem)', letterSpacing: '.1em' }}>
        <span className="sr-only">{config.groom} & {config.bride}</span>
        <Letters text={config.groom.toUpperCase()} delay={1.7} k={k} />
        <motion.span aria-hidden className="my-3 flex items-center gap-4"
          initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 * k, delay: 2.5 * k, ease: EASE }}>
          <span className="h-px w-10 bg-gold/70 sm:w-20" />
          <HeartOrnament size={40} delay={2.7 * k} />
          <span className="h-px w-10 bg-gold/70 sm:w-20" />
        </motion.span>
        <Letters text={config.bride.toUpperCase()} delay={2.8} k={k} />
      </h1>

      <motion.p {...fade(4)} className="mt-[clamp(1rem,3.5svh,2rem)] font-text text-lg font-bold leading-[2] text-cocoa/90 sm:text-2xl">
        لفرحنا اليوم ندعوكم،<br />بالطيب والورد نلاقيكم،<br />وبالحب والخير نشكر تهانيكم
      </motion.p>
      <motion.p {...fade(4.4)} className="latin mt-4 text-lg font-medium tracking-[.35em] text-[#8a6d33] sm:text-2xl">
        {config.dateDisplay}
      </motion.p>

      <motion.a {...fade(4.6)} href="#date" onClick={() => onSkip()}
        aria-label="انزل لتفاصيل الدعوة"
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] grid min-h-12 min-w-12 place-items-center text-burgundy">
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={28} strokeWidth={1.3} />
        </motion.span>
      </motion.a>
    </section>
  )
}
