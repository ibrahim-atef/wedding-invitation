import { useCallback, useEffect, useRef, useState } from 'react'
import { config } from '../config'

/** Plays config.musicSrc (looped) only after an explicit user tap. Never autoplays. */
export function useMusic() {
  const [playing, setPlaying] = useState(false)
  const audio = useRef<HTMLAudioElement | null>(null)
  useEffect(() => () => audio.current?.pause(), [])

  const toggle = useCallback(async () => {
    if (!config.musicSrc) return
    audio.current ??= Object.assign(new Audio(config.musicSrc), { loop: true, volume: 0.6 })
    if (playing) { audio.current.pause(); setPlaying(false); return }
    try { await audio.current.play(); setPlaying(true) } catch { setPlaying(false) }
  }, [playing])

  return { playing, toggle, available: Boolean(config.musicSrc) }
}
