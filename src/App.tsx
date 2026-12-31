import { lazy, Suspense, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CinematicIntro from './components/CinematicIntro'
import EnvelopeGate from './components/EnvelopeGate'
import DateCard from './components/DateCard'
import MusicToggle from './components/MusicToggle'

const LocationSection = lazy(() => import('./components/LocationSection'))

const skipToDetails = () => document.getElementById('date')?.scrollIntoView({ behavior: 'smooth' })

export default function App() {
  const [opened, setOpened] = useState(false)
  const [gone, setGone] = useState(false)

  // the intro starts as the envelope fades; page scroll is locked until then
  useEffect(() => {
    document.documentElement.style.overflow = gone ? '' : 'hidden'
  }, [gone])

  return (
    <MotionConfig reducedMotion="user">
      <main>
        {opened ? <CinematicIntro onSkip={skipToDetails} /> : <section className="min-h-[100svh]" />}
        <DateCard />
        <Suspense fallback={<div className="min-h-[50svh]" />}>
          <LocationSection />
        </Suspense>
      </main>
      <MusicToggle />
      {/* fixed card-style border around the viewport */}
      <div aria-hidden className="pointer-events-none fixed inset-2 z-40 rounded-[22px] border border-gold/50 md:inset-4" />
      {!gone && <EnvelopeGate onOpen={() => setOpened(true)} onDone={() => setGone(true)} />}
    </MotionConfig>
  )
}
