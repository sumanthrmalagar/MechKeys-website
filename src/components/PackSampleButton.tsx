import { useEffect, useRef } from 'react'
import type { SoundPack } from '../data/packs'
import { asset } from '../lib/asset'
import { PlayIcon } from './Icons'
import { buttonClass } from './buttons'

// A short three-key phrase gives the pack more character than one click.
const SAMPLE_CODES = ['KeyJ', 'KeyF', 'Space'] as const
const GAP_MS = 150

export function PackSampleButton({
  pack,
  className = '',
}: {
  pack: SoundPack
  className?: string
}) {
  const audioRef = useRef(new Map<string, HTMLAudioElement>())
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    const audio = audioRef.current
    const timers = timersRef.current

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      audio.forEach((element) => {
        element.pause()
        element.removeAttribute('src')
        element.load()
      })
      audio.clear()
    }
  }, [])

  function play() {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []

    SAMPLE_CODES.forEach((code, index) => {
      const timer = window.setTimeout(() => {
        let element = audioRef.current.get(code)
        if (!element) {
          element = new Audio()
          element.preload = 'none'
          element.volume = 0.7
          element.src = asset(`audio/${pack.id}/${code}.mp3`)
          audioRef.current.set(code, element)
        }
        element.currentTime = 0
        void element.play().catch(() => undefined)
      }, index * GAP_MS)
      timersRef.current.push(timer)
    })
  }

  return (
    <button
      type="button"
      className={buttonClass('outline', 'sm', className)}
      onClick={play}
      aria-label={`Play a sample from ${pack.name}`}
    >
      <PlayIcon className="size-3" />
      Sample
    </button>
  )
}
