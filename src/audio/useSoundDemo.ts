import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { defaultPackId, getPack, packs } from '../data/packs'
import type { SoundPack } from '../data/packs'
import {
  ALL_KEY_CODES,
  KEY_CODE_SET,
  NAV_CODES,
  NAV_PREVENT_CODES,
} from '../data/keyboard'
import { asset } from '../lib/asset'

const STORAGE_KEY = 'mechkeys-website-pack'
const MASTER_VOLUME = 0.55
const PRESS_VISUAL_MS = 220
const TYPING_PULSE_MS = 280
const FIRST_LOAD_IDLE_MS = 1200

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number
  cancelIdleCallback?: (handle: number) => void
}

function readStoredPack(): string | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored && packs.some((pack) => pack.id === stored) ? stored : null
  } catch {
    return null
  }
}

function storePack(id: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, id)
  } catch {
    /* Private mode or blocked storage: the demo still works. */
  }
}

function unload(audio: HTMLAudioElement) {
  try {
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  } catch {
    /* Ignore media teardown errors. */
  }
}

export interface SoundDemo {
  activePack: SoundPack
  activePackId: string
  selectPack: (id: string) => void
  audition: () => void
  muted: boolean
  toggleMute: () => void
  armed: boolean
  arm: () => void
  pressed: ReadonlySet<string>
  pressKey: (code: string, arm?: boolean) => void
  releaseKey: (code: string) => void
  isTyping: boolean
}

export function useSoundDemo(): SoundDemo {
  // Default state on both server and first client render so the prerendered
  // markup hydrates cleanly. The stored pack is applied after mount.
  const [activePackId, setActivePackId] = useState<string>(defaultPackId)
  const [ready, setReady] = useState(false)
  const [muted, setMuted] = useState(false)
  const [armed, setArmed] = useState(false)
  const [pressed, setPressed] = useState<Set<string>>(() => new Set())
  const [isTyping, setIsTyping] = useState(false)

  const playersRef = useRef<Map<string, HTMLAudioElement>>(new Map())
  const warmRef = useRef<(() => void) | null>(null)
  const mutedRef = useRef(muted)
  const armedRef = useRef(false)
  const previewOnLoadRef = useRef(false)
  const initialLoadRef = useRef(true)
  const typingTimerRef = useRef<number | undefined>(undefined)
  const pressTimersRef = useRef<Map<string, number>>(new Map())

  const activePack = useMemo(() => getPack(activePackId), [activePackId])

  useEffect(() => {
    mutedRef.current = muted
  }, [muted])

  useEffect(() => {
    const stored = readStoredPack()
    if (stored) setActivePackId(stored)
    setReady(true)
  }, [])

  const playCode = useCallback((code: string) => {
    if (mutedRef.current) return
    const audio = playersRef.current.get(code)
    if (!audio) return

    try {
      audio.pause()
    } catch {
      /* Not yet loaded. */
    }

    try {
      audio.currentTime = 0
    } catch {
      /* Not seekable yet. */
    }

    try {
      audio.volume = MASTER_VOLUME * (0.9 + Math.random() * 0.18)
      audio.playbackRate = 1 + (Math.random() - 0.5) * 0.04
      const promise = audio.play()
      if (promise) void promise.catch(() => undefined)
    } catch {
      /* Autoplay policy or decode failure. */
    }
  }, [])

  const releaseKey = useCallback((code: string) => {
    const timer = pressTimersRef.current.get(code)
    if (timer) window.clearTimeout(timer)
    pressTimersRef.current.delete(code)
    setPressed((current) => {
      if (!current.has(code)) return current
      const next = new Set(current)
      next.delete(code)
      return next
    })
  }, [])

  const pressKey = useCallback(
    (code: string, armBoard = false) => {
      if (!KEY_CODE_SET.has(code)) return
      if (armBoard) {
        armedRef.current = true
        setArmed(true)
      }

      if (playersRef.current.size === 0) warmRef.current?.()

      setPressed((current) => {
        if (current.has(code)) return current
        const next = new Set(current)
        next.add(code)
        return next
      })

      const previousTimer = pressTimersRef.current.get(code)
      if (previousTimer) window.clearTimeout(previousTimer)
      pressTimersRef.current.set(
        code,
        window.setTimeout(() => releaseKey(code), PRESS_VISUAL_MS),
      )

      playCode(code)

      setIsTyping(true)
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
      typingTimerRef.current = window.setTimeout(
        () => setIsTyping(false),
        TYPING_PULSE_MS,
      )
    },
    [playCode, releaseKey],
  )

  const audition = useCallback(() => {
    pressKey('KeyJ')
  }, [pressKey])

  const arm = useCallback(() => {
    if (armedRef.current) return
    armedRef.current = true
    setArmed(true)
  }, [])

  const disarm = useCallback(() => {
    if (!armedRef.current) return
    armedRef.current = false
    setArmed(false)
  }, [])

  const selectPack = useCallback(
    (id: string) => {
      if (!packs.some((pack) => pack.id === id)) return
      if (id === activePackId) {
        audition()
        return
      }
      storePack(id)
      previewOnLoadRef.current = true
      setActivePackId(id)
    },
    [activePackId, audition],
  )

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)
    if (!next) {
      window.setTimeout(() => pressKey('KeyJ'), 40)
    }
  }, [pressKey])

  // Build the active pack's players once, and cache their preload in the
  // browser. The first build waits for idle so it never competes with the
  // page's fonts, styles, and hydration; later pack changes build at once.
  useEffect(() => {
    if (!ready) return

    let cancelled = false
    let built = false
    let previewTimer: number | undefined
    let cancelIdle: (() => void) | undefined
    let map: Map<string, HTMLAudioElement> | undefined

    const build = () => {
      if (cancelled || built) return
      built = true

      const next = new Map<string, HTMLAudioElement>()
      for (const code of ALL_KEY_CODES) {
        const audio = new Audio(asset(`audio/${activePackId}/${code}.mp3`))
        audio.preload = 'auto'
        audio.volume = MASTER_VOLUME
        audio.load()
        next.set(code, audio)
      }
      playersRef.current = next
      map = next

      if (previewOnLoadRef.current) {
        previewOnLoadRef.current = false
        previewTimer = window.setTimeout(() => pressKey('KeyJ'), 80)
      }
    }

    warmRef.current = build

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection
    if (connection?.saveData) {
      previewOnLoadRef.current = false
      return () => {
        warmRef.current = null
        map?.forEach(unload)
      }
    }

    if (initialLoadRef.current) {
      initialLoadRef.current = false
      const idleWindow = window as IdleWindow
      if (idleWindow.requestIdleCallback) {
        const handle = idleWindow.requestIdleCallback(build, {
          timeout: FIRST_LOAD_IDLE_MS,
        })
        cancelIdle = () => idleWindow.cancelIdleCallback?.(handle)
      } else {
        const handle = window.setTimeout(build, 600)
        cancelIdle = () => window.clearTimeout(handle)
      }
    } else {
      build()
    }

    return () => {
      cancelled = true
      warmRef.current = null
      cancelIdle?.()
      if (previewTimer) window.clearTimeout(previewTimer)
      map?.forEach(unload)
    }
  }, [activePackId, pressKey, ready])

  // Global typing: letters anywhere; navigation keys only after the board is
  // armed by pointer, focus, or the focusable board itself.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat) return
      const code = event.code

      const target = event.target
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return
      }

      if (code === 'Escape' && armedRef.current) {
        event.preventDefault()
        disarm()
        return
      }

      if (!KEY_CODE_SET.has(code)) return

      const inBoard =
        target instanceof Element && Boolean(target.closest('.mk-board'))
      const onControl =
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="button"]'))

      if (onControl && !inBoard && NAV_PREVENT_CODES.has(code)) {
        return
      }

      if (!armedRef.current && code === 'Backspace') {
        event.preventDefault()
        return
      }

      if (!armedRef.current && NAV_CODES.has(code)) return

      if (armedRef.current && NAV_PREVENT_CODES.has(code)) {
        event.preventDefault()
      }

      pressKey(code)
    }

    function onKeyUp(event: KeyboardEvent) {
      if (!KEY_CODE_SET.has(event.code)) return
      releaseKey(event.code)
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target
      if (target instanceof Element && target.closest('.mk-board')) {
        arm()
        return
      }
      disarm()
    }

    function clearPressed() {
      pressTimersRef.current.forEach((timer) => window.clearTimeout(timer))
      pressTimersRef.current.clear()
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
      setPressed(new Set())
      setIsTyping(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('blur', clearPressed)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('blur', clearPressed)
    }
  }, [arm, disarm, pressKey, releaseKey])

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
      pressTimersRef.current.forEach((timer) => window.clearTimeout(timer))
      pressTimersRef.current.clear()
    }
  }, [])

  return {
    activePack,
    activePackId,
    selectPack,
    audition,
    muted,
    toggleMute,
    armed,
    arm,
    pressed,
    pressKey,
    releaseKey,
    isTyping,
  }
}
