import { SpeakerOffIcon, SpeakerOnIcon } from './Icons'

export function SoundToggle({
  muted,
  onToggle,
}: {
  muted: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!muted}
      className="inline-flex h-8 items-center gap-2 rounded-[2px] border border-line-strong px-2.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
    >
      {muted ? (
        <SpeakerOffIcon className="size-3.5" />
      ) : (
        <SpeakerOnIcon className="size-3.5" />
      )}
      <span>{muted ? 'Sound off' : 'Sound on'}</span>
    </button>
  )
}
