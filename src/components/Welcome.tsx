import { useCallback, useEffect, useState } from 'react'

type Phase = 'loading' | 'ready' | 'leaving' | 'done'

const MIN_VISIBLE_MS = 900
const READY_HOLD_MS = 280
const EXIT_MS = 520
const MAX_FONT_WAIT_MS = 1600

const REDUCED_MIN_MS = 450
const REDUCED_READY_HOLD_MS = 90
const REDUCED_EXIT_MS = 120
const REDUCED_FONT_WAIT_MS = 700

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Welcome() {
  const [phase, setPhase] = useState<Phase>('loading')
  const active = phase !== 'done'

  const skip = useCallback(() => {
    setPhase((current) =>
      current === 'loading' || current === 'ready' ? 'leaving' : current,
    )
  }, [])

  // Hold the page still while the title card is on screen. The gutter keeps
  // the layout from jumping when the scrollbar comes back.
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.add('welcome-open')
    return () => root.classList.remove('welcome-open')
  }, [active])

  // The card is the first gesture surface. Swallow page input while it is up
  // so a key used to skip cannot also play a sample behind the paper.
  useEffect(() => {
    if (!active) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        event.stopImmediatePropagation()
        return
      }
      event.preventDefault()
      event.stopImmediatePropagation()
      skip()
    }

    function onPointerDown(event: PointerEvent) {
      event.stopImmediatePropagation()
      skip()
    }

    function onWheel(event: WheelEvent) {
      event.preventDefault()
    }

    function onTouchMove(event: TouchEvent) {
      event.preventDefault()
    }

    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('pointerdown', onPointerDown, true)
    window.addEventListener('wheel', onWheel, { capture: true, passive: false })
    window.addEventListener('touchmove', onTouchMove, {
      capture: true,
      passive: false,
    })

    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('pointerdown', onPointerDown, true)
      window.removeEventListener('wheel', onWheel, true)
      window.removeEventListener('touchmove', onTouchMove, true)
    }
  }, [active, skip])

  // Wait for the actual reading fonts, then hold the card long enough to be
  // read. The timeout keeps a slow or failed font request from trapping the
  // visitor on the title card.
  useEffect(() => {
    if (phase !== 'loading') return

    const reduce = prefersReducedMotion()
    const minVisible = reduce ? REDUCED_MIN_MS : MIN_VISIBLE_MS
    const maxWait = reduce ? REDUCED_FONT_WAIT_MS : MAX_FONT_WAIT_MS

    let cancelled = false
    let settled = false
    let minTimer: number | undefined
    let maxTimer: number | undefined

    const settle = () => {
      if (cancelled || settled) return
      settled = true
      if (maxTimer) window.clearTimeout(maxTimer)

      // performance.now() is measured from navigation, so a slow bundle does
      // not add a fresh 900ms hold on top of the time the card was visible.
      const wait = Math.max(0, minVisible - performance.now())
      minTimer = window.setTimeout(() => {
        if (cancelled) return
        setPhase((current) => (current === 'loading' ? 'ready' : current))
      }, wait)
    }

    maxTimer = window.setTimeout(
      settle,
      Math.max(0, maxWait - performance.now()),
    )

    if (document.fonts?.ready) {
      void document.fonts.ready.then(settle, settle)
    } else {
      settle()
    }

    return () => {
      cancelled = true
      if (minTimer) window.clearTimeout(minTimer)
      if (maxTimer) window.clearTimeout(maxTimer)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'ready') return
    const hold = prefersReducedMotion()
      ? REDUCED_READY_HOLD_MS
      : READY_HOLD_MS
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === 'ready' ? 'leaving' : current))
    }, hold)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'leaving') return
    const exit = prefersReducedMotion() ? REDUCED_EXIT_MS : EXIT_MS
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === 'leaving' ? 'done' : current))
    }, exit)
    return () => window.clearTimeout(timer)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div className="mk-welcome" data-phase={phase}>
      <div className="mk-welcome-stage">
        <div className="mk-welcome-key" aria-hidden="true">
          <span>M</span>
        </div>

        <p className="mk-welcome-wordmark">MechKeys</p>
        <p className="mk-welcome-promise">Every key, in its own voice.</p>

        <p className="mk-welcome-status">
          <span role="status" aria-live="polite">
            <span className="sr-only">Welcome to MechKeys. </span>
            {phase === 'loading' ? 'Warming the desk' : 'Ready'}
          </span>
        </p>

        <div className="mk-welcome-progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="mk-welcome-foot">
        <span>Windows + Linux</span>
        <span>Tap or press any key to enter</span>
      </div>
    </div>
  )
}
