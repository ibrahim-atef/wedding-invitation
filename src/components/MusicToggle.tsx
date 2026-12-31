import { Music, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'
import { useMusic } from '../hooks/useMusic'

export default function MusicToggle() {
  const { playing, toggle, available } = useMusic()
  if (!available) return null // no audio file configured yet
  return (
    <motion.button
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'كتم الموسيقى' : 'تشغيل الموسيقى'}
      initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 0.8 }}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] start-4 z-50 grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-ivory/80 text-burgundy shadow-lg backdrop-blur transition hover:bg-champagne active:scale-95"
    >
      {playing ? <Music size={20} strokeWidth={1.5} /> : <VolumeX size={20} strokeWidth={1.5} />}
      {playing && <span className="ring pointer-events-none absolute inset-0 rounded-full border border-gold" style={{ animation: 'ring 2.4s ease-out infinite' }} />}
    </motion.button>
  )
}
