import type { ReactNode } from 'react'

type Tone = 'paper' | 'ink'

export function SectionLabel({
  number,
  children,
  tone = 'paper',
  flush = false,
  className = '',
}: {
  number?: string
  children: ReactNode
  tone?: Tone
  flush?: boolean
  className?: string
}) {
  const isInk = tone === 'ink'

  return (
    <p
      className={`${flush ? '' : 'mt-3.5'} flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
        isInk ? 'text-on-ink-muted' : 'text-muted'
      } ${className}`}
    >
      <span
        className={`h-px w-[22px] ${isInk ? 'bg-rust-soft' : 'bg-rust'}`}
        aria-hidden="true"
      />
      {number ? (
        <span className={isInk ? 'text-on-ink-warm' : 'text-rust'}>{number}</span>
      ) : null}
      <span>{children}</span>
    </p>
  )
}
