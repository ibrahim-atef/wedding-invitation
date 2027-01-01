import { useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '../config'
import { EASE, Particles } from './DecorativeElements'

/** Wax-sealed envelope: tap to open the invitation (a nod to the TikTok invitation trend). */
export default function EnvelopeGate({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false)
  const go = () => {
    if (open) return
    setOpen(true)
    window.setTimeout(onOpen, 1300)
    window.setTimeout(onDone, 2400)
  }
  return (
    <motion.div
      className="grain fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #fffdf7 0%, #faf7f0 50%, #efe2cb 100%)' }}
      initial={{ opacity: 1 }}
      animate={open ? { opacity: 0, scale: 1.08 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: open ? 1.3 : 0, ease: EASE }}
    >
      <Particles count={14} />
      <p className="mb-8 text-center font-display text-2xl font-bold text-burgundy">دعوة زفاف</p>

      <button
        onClick={go}
        aria-label="افتح الدعوة"
        className="relative aspect-[1.45] w-[min(86vw,440px)] [perspective:1200px] focus:outline-none"
      >
        {/* card inside */}
        <motion.div
          className="absolute inset-x-[7%] top-[6%] bottom-[6%] flex flex-col items-center justify-center rounded-md bg-ivory shadow-md"
          animate={open ? { y: '-55%', opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE, opacity: { duration: 0.55, delay: 0.7, ease: 'easeIn' } }}
        >
          <span className="latin text-[clamp(1.6rem,7vw,2.4rem)] font-light uppercase tracking-[.14em] text-burgundy">{config.groom}</span>
          <span className="latin text-2xl italic text-gold">&amp;</span>
          <span className="latin text-[clamp(1.6rem,7vw,2.4rem)] font-light uppercase tracking-[.14em] text-burgundy">{config.bride}</span>
        </motion.div>
        {/* envelope body */}
        <div className="absolute inset-0 overflow-hidden rounded-lg shadow-[0_30px_60px_-20px_rgba(100,43,58,.55)]"
          style={{ background: 'linear-gradient(160deg,#7a3547,#642b3a 60%,#4e1f2d)' }}>
          <div className="absolute inset-0" style={{ clipPath: 'polygon(0 100%,50% 40%,100% 100%)', background: 'linear-gradient(180deg,#722f41,#5a2433)' }} />
          <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0,50% 58%,0 100%)', background: '#6a2b3b' }} />
          <div className="absolute inset-0" style={{ clipPath: 'polygon(100% 0,50% 58%,100% 100%)', background: '#6a2b3b' }} />
        </div>
        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[58%] origin-top"
          style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)', background: 'linear-gradient(180deg,#8a3c50,#722f41)', backfaceVisibility: 'hidden' }}
          animate={open ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        {/* wax seal */}
        <motion.span
          className="absolute left-1/2 top-[58%] grid h-[27%] aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #e8d9bc 0%, #c9ad74 35%, #a38744 100%)',
            boxShadow: '0 6px 14px rgba(0,0,0,.35), inset 0 2px 3px rgba(255,255,255,.5), inset 0 -3px 5px rgba(80,55,15,.45)',
          }}
          animate={open ? { scale: 0.2, opacity: 0 } : { scale: [1, 1.07, 1] }}
          transition={open ? { duration: 0.4 } : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="latin text-[clamp(1rem,5vw,1.6rem)] font-medium italic text-burgundy">I&amp;H</span>
        </motion.span>
      </button>

      <motion.p
        className="mt-10 font-display text-xl font-bold text-burgundy"
        animate={open ? { opacity: 0 } : { opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.2, repeat: open ? 0 : Infinity }}
      >
        اضغط لفتح الدعوة
      </motion.p>
    </motion.div>
  )
}
