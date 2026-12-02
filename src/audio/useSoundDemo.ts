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
const IDLE_PRELOAD_TIMEOUT_MS = 800
const DECODE_CONCURRENCY = 6
const MAX_VOICES = 48
const MAX_CACHED_PACKS = 4

// Home-row keys first so a key press is very likely to have a decoded sample
// even if the full pack is still arriving.
const PRIORITY_CODES = [
  'KeyJ',
  'KeyF',
  'KeyD',
  'KeyK',
  'KeyS',
  'KeyA',
  'KeyL',
  'Space',
  'Enter',
  'Backspace',
  'KeyG',
  'KeyH',
  'KeyE',
  'KeyR',
  'KeyT',
  'KeyY',
  'KeyU',
  'KeyI',
  'KeyO',
  'KeyP',
  'KeyW',
  'KeyQ',
  'KeyZ',
  'KeyX',
  'KeyC',
  'KeyV',
  'KeyB',
  'KeyN',
  'KeyM',
]
const PRIORITY_CODE_SET = new Set(PRIORITY_CODES)
const LOAD_ORDER = [
  ...PRIORITY_CODES,
  ...ALL_KEY_CODES.filter((code) => !PRIORITY_CODE_SET.has(code)),
]

// The idle warm-up fetches only these keys. It covers the home row, common
// letters, and the controls, so a visitor who types while the board is still
// below the fold hears common keys without 62 requests competing with the fonts
// and images. The full pack loads when the demo is near the viewport or
// hovered/focused.
const STARTER_CODES = [
  'KeyJ',
  'KeyF',
  'KeyD',
  'KeyK',
  'KeyS',
  'KeyA',
  'KeyL',
  'Space',
  'Enter',
  'Backspace',
  'KeyG',
  'KeyH',
  'KeyE',
  'KeyR',
  'KeyT',
  'KeyY',
  'KeyU',
  'KeyI',
]

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number
  cancelIdleCallback?: (handle: number) => void
}

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext
}

type ConnectionNavigator = Navigator & {
  connection?: { saveData?: boolean }
}

export interface LatencyStats {
  p50: number
  p95: number
  samples: number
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

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null
  return (
    window.AudioContext ??
    (window as WebkitAudioWindow).webkitAudioContext ??
    null
  )
}

function eventAge(startedAt?: number): number {
  if (typeof startedAt !== 'number' || !Number.isFinite(startedAt)) return 0

  const now = performance.now()
  const age = now - startedAt
  if (age >= 0 && age < 1000) return age

  // Older Safari stamped events on the epoch clock instead of the time origin.
  const epochAge = now + performance.timeOrigin - startedAt
  return epochAge >= 0 && epochAge < 1000 ? epochAge : 0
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
  pressKey: (code: string, arm?: boolean, startedAt?: number) => void
  releaseKey: (code: string) => void
  isTyping: boolean
  preload: () => void
  preloadPack: (id: string) => void
  latency: LatencyStats | null
}

export interface SoundDemoOptions {
  // Pack pages lock the board to one pack and ignore the stored selection.
  fixedPackId?: string
}

export function useSoundDemo(options: SoundDemoOptions = {}): SoundDemo {
  const fixedPackId = options.fixedPackId

  // Default state on both server and first client render so the prerendered
  // markup hydrates cleanly. The stored pack is applied after mount.
  const [activePackId, setActivePackId] = useState<string>(
    fixedPackId ?? defaultPackId,
  )
  const [ready, setReady] = useState(false)
  const [muted, setMuted] = useState(false)
  const [armed, setArmed] = useState(false)
  const [pressed, setPressed] = useState<Set<string>>(() => new Set())
  const [isTyping, setIsTyping] = useState(false)
  const [latency, setLatency] = useState<LatencyStats | null>(null)

  const contextRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const voicesRef = useRef<Set<AudioBufferSourceNode>>(new Set())
  const buffersByPackRef = useRef<Map<string, Map<string, AudioBuffer>>>(new Map())
  const partialBuffersRef = useRef<Map<string, Map<string, AudioBuffer>>>(
    new Map(),
  )
  const inflightRef = useRef<
    Map<string, Promise<Map<string, AudioBuffer> | null>>
  >(new Map())
  const starterInflightRef = useRef<Map<string, Promise<void>>>(new Map())
  const activeBuffersRef = useRef<Map<string, AudioBuffer> | null>(null)
  const activeBufferPackRef = useRef<string | null>(null)
  const activePackIdRef = useRef(activePackId)
  const saveDataRef = useRef(
    typeof navigator !== 'undefined' &&
      Boolean((navigator as ConnectionNavigator).connection?.saveData),
  )
  const mutedRef = useRef(muted)
  const armedRef = useRef(false)
  const previewOnLoadRef = useRef(false)
  const previewTimerRef = useRef<number | undefined>(undefined)
  const prefetchTimerRef = useRef<number | undefined>(undefined)
  const pendingPrefetchRef = useRef<string | null>(null)
  const typingTimerRef = useRef<number | undefined>(undefined)
  const pressTimersRef = useRef<Map<string, number>>(new Map())
  const latencySamplesRef = useRef<number[]>([])
  const latencyUpdateRef = useRef(0)

  const activePack = useMemo(() => getPack(activePackId), [activePackId])

  useEffect(() => {
    mutedRef.current = muted
  }, [muted])

  useEffect(() => {
    if (fixedPackId) {
      activePackIdRef.current = fixedPackId
      setActivePackId(fixedPackId)
      setReady(true)
      return
    }

    const stored = readStoredPack()
    if (stored) {
      activePackIdRef.current = stored
      setActivePackId(stored)
    }
    setReady(true)
  }, [fixedPackId])

  useEffect(() => {
    activePackIdRef.current = activePackId
  }, [activePackId])

  const ensureContext = useCallback((): AudioContext | null => {
    const current = contextRef.current
    if (current && current.state !== 'closed') return current

    const Ctor = getAudioContextCtor()
    if (!Ctor) return null

    try {
      const context = new Ctor({ latencyHint: 'interactive' })
      const master = context.createGain()
      master.gain.value = mutedRef.current ? 0 : MASTER_VOLUME

      const compressor = context.createDynamicsCompressor()
      compressor.threshold.value = -18
      compressor.knee.value = 20
      compressor.ratio.value = 6
      compressor.attack.value = 0.003
      compressor.release.value = 0.2

      master.connect(compressor)
      compressor.connect(context.destination)

      contextRef.current = context
      masterRef.current = master
      return context
    } catch {
      return null
    }
  }, [])

  const unlockAudio = useCallback((): AudioContext | null => {
    const context = ensureContext()
    if (context && context.state !== 'running' && context.state !== 'closed') {
      void context.resume().catch(() => undefined)
    }
    return context
  }, [ensureContext])

  const decodeInto = useCallback(
    async (
      context: AudioContext,
      id: string,
      buffers: Map<string, AudioBuffer>,
      codes: readonly string[],
    ) => {
      let cursor = 0

      const worker = async () => {
        while (cursor < codes.length) {
          const code = codes[cursor]
          cursor += 1
          if (buffers.has(code)) continue

          try {
            const response = await fetch(asset(`audio/${id}/${code}.mp3`))
            if (!response.ok) continue
            const data = await response.arrayBuffer()
            const buffer = await context.decodeAudioData(data)
            buffers.set(code, buffer)

            // Make each decoded key playable as it lands while this pack is
            // active. Switching packs keeps the previous full pack until the
            // new one is complete, so a half-loaded pack never replaces a full
            // one.
            if (
              activePackIdRef.current === id &&
              (activeBuffersRef.current === null ||
                activeBufferPackRef.current === id)
            ) {
              activeBuffersRef.current = buffers
              activeBufferPackRef.current = id
            }
          } catch {
            /* One missing sample should not take down the whole pack. */
          }
        }
      }

      await Promise.all(
        Array.from(
          { length: Math.min(DECODE_CONCURRENCY, codes.length) },
          worker,
        ),
      )
    },
    [],
  )

  const loadPack = useCallback(
    (id: string): Promise<Map<string, AudioBuffer> | null> => {
      const cached = buffersByPackRef.current.get(id)
      if (cached) {
        // Keep recently used packs at the end of the insertion order.
        buffersByPackRef.current.delete(id)
        buffersByPackRef.current.set(id, cached)
        if (activePackIdRef.current === id) {
          activeBuffersRef.current = cached
          activeBufferPackRef.current = id
        }
        return Promise.resolve(cached)
      }

      const pending = inflightRef.current.get(id)
      if (pending) return pending

      const context = ensureContext()
      if (!context) return Promise.resolve(null)

      const promise = (async () => {
        // Reuse the idle starter buffers so those keys are not fetched twice.
        const buffers =
          partialBuffersRef.current.get(id) ?? new Map<string, AudioBuffer>()

        await decodeInto(context, id, buffers, LOAD_ORDER)

        if (buffers.size === 0) return null

        partialBuffersRef.current.delete(id)
        buffersByPackRef.current.set(id, buffers)
        if (activePackIdRef.current === id) {
          activeBuffersRef.current = buffers
          activeBufferPackRef.current = id
        }

        const cache = buffersByPackRef.current
        if (cache.size > MAX_CACHED_PACKS) {
          for (const key of cache.keys()) {
            if (
              key !== id &&
              key !== activePackIdRef.current &&
              key !== activeBufferPackRef.current
            ) {
              cache.delete(key)
              break
            }
          }
        }

        return buffers
      })().catch(() => null)

      inflightRef.current.set(id, promise)
      void promise.finally(() => {
        if (inflightRef.current.get(id) === promise) {
          inflightRef.current.delete(id)
        }
      })
      return promise
    },
    [decodeInto, ensureContext],
  )

  const loadStarter = useCallback(
    (id: string) => {
      if (buffersByPackRef.current.has(id) || inflightRef.current.has(id)) return
      if (starterInflightRef.current.has(id)) return

      const context = ensureContext()
      if (!context) return

      const promise = (async () => {
        const buffers =
          partialBuffersRef.current.get(id) ?? new Map<string, AudioBuffer>()
        partialBuffersRef.current.set(id, buffers)
        await decodeInto(context, id, buffers, STARTER_CODES)
        if (buffers.size === 0) partialBuffersRef.current.delete(id)
      })().catch(() => undefined)

      starterInflightRef.current.set(id, promise)
      void promise.finally(() => {
        if (starterInflightRef.current.get(id) === promise) {
          starterInflightRef.current.delete(id)
        }
      })
    },
    [decodeInto, ensureContext],
  )

  const cancelPrefetch = useCallback(() => {
    if (prefetchTimerRef.current) {
      window.clearTimeout(prefetchTimerRef.current)
      prefetchTimerRef.current = undefined
    }
    pendingPrefetchRef.current = null
  }, [])

  const preloadPack = useCallback(
    (id: string) => {
      if (saveDataRef.current) return
      if (!packs.some((pack) => pack.id === id)) return

      // Tabbing or sweeping across rows should preload the pack under the
      // pointer, not every pack it passes over.
      pendingPrefetchRef.current = id
      if (prefetchTimerRef.current) {
        window.clearTimeout(prefetchTimerRef.current)
      }
      prefetchTimerRef.current = window.setTimeout(() => {
        prefetchTimerRef.current = undefined
        const target = pendingPrefetchRef.current
        pendingPrefetchRef.current = null
        if (target && !saveDataRef.current) {
          void loadPack(target)
        }
      }, 120)
    },
    [loadPack],
  )

  const preload = useCallback(() => {
    if (saveDataRef.current) return
    cancelPrefetch()
    void loadPack(activePackIdRef.current)
  }, [cancelPrefetch, loadPack])

  const recordLatency = useCallback((milliseconds: number) => {
    const samples = latencySamplesRef.current
    samples.push(Math.max(0, Math.min(500, milliseconds)))
    if (samples.length > 64) samples.shift()

    const now = performance.now()
    if (samples.length > 3 && now - latencyUpdateRef.current < 250) return
    latencyUpdateRef.current = now

    const sorted = [...samples].sort((a, b) => a - b)
    const percentile = (value: number) => {
      const index = Math.min(
        sorted.length - 1,
        Math.max(0, Math.round((sorted.length - 1) * value)),
      )
      return sorted[index]
    }

    setLatency({
      p50: Math.round(percentile(0.5)),
      p95: Math.round(percentile(0.95)),
      samples: samples.length,
    })
  }, [])

  const playCode = useCallback(
    (code: string, startedAt?: number) => {
      if (mutedRef.current) return

      // Any press can be the gesture that unlocks audio, even if this key's
      // sample has not decoded yet.
      const context = unlockAudio()
      if (!context || context.state === 'closed') return

      const buffer = activeBuffersRef.current?.get(code)
      if (!buffer) {
        void loadPack(activePackIdRef.current)
        return
      }

      const master = masterRef.current
      if (!master) return

      const begin = () => {
        if (mutedRef.current || context.state === 'closed') return

        try {
          const source = context.createBufferSource()
          source.buffer = buffer
          source.playbackRate.value = 1 + (Math.random() - 0.5) * 0.04

          const voiceGain = context.createGain()
          voiceGain.gain.value = 0.9 + Math.random() * 0.18
          source.connect(voiceGain)
          voiceGain.connect(master)

          source.onended = () => {
            voicesRef.current.delete(source)
            try {
              source.disconnect()
              voiceGain.disconnect()
            } catch {
              /* Already disconnected. */
            }
          }

          voicesRef.current.add(source)
          if (voicesRef.current.size > MAX_VOICES) {
            const oldest = voicesRef.current.values().next().value
            if (oldest) {
              voicesRef.current.delete(oldest)
              try {
                oldest.stop()
              } catch {
                /* Already stopped. */
              }
            }
          }

          source.start()

          const outputDelay =
            ((context.baseLatency || 0) + (context.outputLatency || 0)) * 1000
          recordLatency(eventAge(startedAt) + outputDelay)
        } catch {
          /* The input should never break because audio node creation failed. */
        }
      }

      if (context.state === 'running') {
        begin()
      } else {
        // The first press of a session is also the gesture that unlocks audio.
        void context.resume().then(begin, begin).catch(() => undefined)
      }
    },
    [loadPack, recordLatency, unlockAudio],
  )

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
    (code: string, armBoard = false, startedAt?: number) => {
      if (!KEY_CODE_SET.has(code)) return
      if (armBoard) {
        armedRef.current = true
        setArmed(true)
      }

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

      playCode(code, startedAt)

      setIsTyping(true)
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
      typingTimerRef.current = window.setTimeout(
        () => setIsTyping(false),
        TYPING_PULSE_MS,
      )
    },
    [playCode, releaseKey],
  )

  const arm = useCallback(() => {
    if (!armedRef.current) {
      armedRef.current = true
      setArmed(true)
    }

    cancelPrefetch()
    unlockAudio()
    if (!saveDataRef.current) {
      void loadPack(activePackIdRef.current)
    }
  }, [cancelPrefetch, loadPack, unlockAudio])

  const disarm = useCallback(() => {
    if (!armedRef.current) return
    armedRef.current = false
    setArmed(false)
  }, [])

  const queuePreview = useCallback(
    (id: string) => {
      previewOnLoadRef.current = true
      void loadPack(id).then((buffers) => {
        if (activePackIdRef.current !== id) return
        if (!buffers) {
          previewOnLoadRef.current = false
          return
        }
        activeBuffersRef.current = buffers
        activeBufferPackRef.current = id
        if (!previewOnLoadRef.current) return
        previewOnLoadRef.current = false

        if (previewTimerRef.current) {
          window.clearTimeout(previewTimerRef.current)
        }
        previewTimerRef.current = window.setTimeout(() => {
          previewTimerRef.current = undefined
          if (activePackIdRef.current === id) pressKey('KeyJ')
        }, 30)
      })
    },
    [loadPack, pressKey],
  )

  const audition = useCallback(() => {
    cancelPrefetch()
    unlockAudio()
    if (activePackIdRef.current !== activeBufferPackRef.current) {
      queuePreview(activePackIdRef.current)
      return
    }
    if (previewTimerRef.current) {
      window.clearTimeout(previewTimerRef.current)
      previewTimerRef.current = undefined
    }
    previewOnLoadRef.current = false
    pressKey('KeyJ')
  }, [cancelPrefetch, pressKey, queuePreview, unlockAudio])

  const selectPack = useCallback(
    (id: string) => {
      if (fixedPackId) return
      if (!packs.some((pack) => pack.id === id)) return
      cancelPrefetch()
      unlockAudio()

      if (id === activePackIdRef.current) {
        if (activeBuffersRef.current && activeBufferPackRef.current === id) {
          audition()
        } else {
          queuePreview(id)
        }
        return
      }

      storePack(id)
      activePackIdRef.current = id
      setActivePackId(id)
      queuePreview(id)
    },
    [audition, cancelPrefetch, fixedPackId, queuePreview, unlockAudio],
  )

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)

    const context = contextRef.current
    const master = masterRef.current
    if (context && master && context.state !== 'closed') {
      master.gain.setTargetAtTime(
        next ? 0 : MASTER_VOLUME,
        context.currentTime,
        0.008,
      )
    }

    if (!next) {
      // Unmuting is an explicit request for audio: unlock in the click and
      // load the active pack even on Save-Data connections.
      unlockAudio()
      void loadPack(activePackIdRef.current)
      if (previewTimerRef.current) {
        window.clearTimeout(previewTimerRef.current)
      }
      previewTimerRef.current = window.setTimeout(() => {
        previewTimerRef.current = undefined
        pressKey('KeyJ')
      }, 40)
    }
  }, [loadPack, pressKey, unlockAudio])

  // Warm the most useful keys after the page settles. The full pack still loads
  // as soon as the demo is near the viewport or hovered/focused. Save-Data
  // connections wait for an explicit press or pack selection.
  useEffect(() => {
    if (!ready || saveDataRef.current) return

    let cancel: (() => void) | undefined
    const run = () => {
      loadStarter(activePackIdRef.current)
    }

    const idleWindow = window as IdleWindow
    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(run, {
        timeout: IDLE_PRELOAD_TIMEOUT_MS,
      })
      cancel = () => idleWindow.cancelIdleCallback?.(handle)
    } else {
      const handle = window.setTimeout(run, 250)
      cancel = () => window.clearTimeout(handle)
    }

    return () => cancel?.()
  }, [ready, loadStarter])

  // Global typing: letters anywhere; navigation keys only after the board is
  // armed by pointer, focus, or the focusable board itself.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat) return
      const code = event.code

      const target = event.target
      if (
        target instanceof Element &&
        target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
        )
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

      pressKey(code, false, event.timeStamp)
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
      if (previewTimerRef.current) {
        window.clearTimeout(previewTimerRef.current)
        previewTimerRef.current = undefined
      }
      previewOnLoadRef.current = false
      setPressed(new Set())
      setIsTyping(false)
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') clearPressed()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('blur', clearPressed)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('blur', clearPressed)
    }
  }, [arm, disarm, pressKey, releaseKey])

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
      if (previewTimerRef.current) window.clearTimeout(previewTimerRef.current)
      if (prefetchTimerRef.current) window.clearTimeout(prefetchTimerRef.current)
      pendingPrefetchRef.current = null
      pressTimersRef.current.forEach((timer) => window.clearTimeout(timer))
      pressTimersRef.current.clear()

      voicesRef.current.forEach((source) => {
        try {
          source.stop()
        } catch {
          /* Already stopped. */
        }
      })
      voicesRef.current.clear()

      const context = contextRef.current
      contextRef.current = null
      masterRef.current = null
      if (context && context.state !== 'closed') {
        void context.close().catch(() => undefined)
      }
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
    preload,
    preloadPack,
    latency,
  }
}
