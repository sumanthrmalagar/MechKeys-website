import { useEffect, useRef } from 'react'
import type { SoundDemo as SoundDemoState } from '../audio/useSoundDemo'
import { AudioMeter } from './AudioMeter'
import { Keyboard } from './Keyboard'
import { SectionLabel } from './SectionLabel'
import { SoundToggle } from './SoundToggle'

export function BoardToolbar({
  demo,
  label,
}: {
  demo: SoundDemoState
  label: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line-strong pt-3.5">
      <SectionLabel flush>{label}</SectionLabel>
      <p className="order-3 w-full text-[12.5px] italic text-muted sm:order-none sm:ml-auto sm:w-auto sm:text-[13px]">
        {demo.armed
          ? 'Keys armed — type anywhere. Tap outside or press Esc to release.'
          : 'Click or Tab to the board, then type anywhere.'}
      </p>
      <AudioMeter active={demo.isTyping} />
      <SoundToggle muted={demo.muted} onToggle={demo.toggleMute} />
    </div>
  )
}

export function Board({ demo }: { demo: SoundDemoState }) {
  const pack = demo.activePack
  const boardRef = useRef<HTMLDivElement | null>(null)
  const preload = demo.preload

  // The idle warm-up only decodes the starter keys. Upgrade to the full pack
  // once the board is within 400px of the viewport. This lives on the board so
  // both the homepage and pack pages get the same behaviour.
  useEffect(() => {
    const node = boardRef.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      preload()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preload()
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [preload])

  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
          65% layout
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">
          <i className="inline-block size-1.5 rounded-full bg-rust" />
          {pack.name} · {pack.typeLabel}
        </span>
      </div>

      <div ref={boardRef} className="keyboard-mat mt-3">
        <div className="keyboard-case">
          <div className="flex items-center justify-between gap-3 px-1 pb-2.5 pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.13em] text-case-label-muted">
            <span>
              <b className="font-medium text-case-label-strong">MechKeys</b> · 65%
            </span>
            <span>48 voices</span>
            <span>Raw Input / evdev</span>
          </div>

          <div className="keyboard-scroll">
            <Keyboard
              pressed={demo.pressed}
              onPress={demo.pressKey}
              onRelease={demo.releaseKey}
              onArm={demo.arm}
              onPreload={demo.preload}
            />
          </div>

          <div className="flex items-center justify-between gap-3 px-1 pt-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-case-label">
            <span>No typed text</span>
            <span className="text-case-accent">Per-key routing</span>
            <span title="Estimated input-to-output latency from the browser demo">
              p50 {demo.latency ? `${demo.latency.p50}` : '—'} · p95{' '}
              {demo.latency ? `${demo.latency.p95}` : '—'} ms
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1 font-mono text-[9.5px] uppercase tracking-[0.07em] text-faint sm:flex-row sm:justify-between">
        <span>Real pack audio · 10 MIT, 1 CC0</span>
        <span className="hidden sm:inline">
          Click or Tab to the board, then type anywhere.
        </span>
        <span className="sm:hidden">Swipe the board →</span>
      </div>
    </>
  )
}
