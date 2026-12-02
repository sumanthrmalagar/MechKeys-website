import { memo, useEffect, useRef } from 'react'
import type { SoundDemo as SoundDemoState } from '../audio/useSoundDemo'
import { featuredPacks } from '../data/packs'
import { Board, BoardToolbar } from './Board'
import { Container } from './Container'
import { NowCard } from './NowCard'
import { PackSelector } from './PackSelector'

const MemoPackSelector = memo(PackSelector)
const MemoNowCard = memo(NowCard)

export function SoundDemo({ demo }: { demo: SoundDemoState }) {
  const preload = demo.preload
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = sectionRef.current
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
    <section
      id="sound"
      ref={sectionRef}
      aria-labelledby="sound-heading"
      className="mt-[clamp(3.5rem,7vw,5.5rem)] pb-[clamp(3rem,5vw,4.5rem)]"
    >
      <Container>
        <h2 id="sound-heading" className="sr-only">
          Hear the sound packs
        </h2>

        <BoardToolbar demo={demo} label="Listen" />

        <div className="mt-6 grid gap-7 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-12">
          <MemoPackSelector
            featured={featuredPacks}
            activeId={demo.activePackId}
            onSelect={demo.selectPack}
            onPrefetch={demo.preloadPack}
          />

          <div className="mx-auto w-full max-w-[820px] min-w-0 lg:mx-0 lg:max-w-none">
            <Board demo={demo} />
          </div>
        </div>

        <MemoNowCard pack={demo.activePack} />
      </Container>
    </section>
  )
}
