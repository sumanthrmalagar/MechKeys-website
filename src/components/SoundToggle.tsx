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
      aria-label={
        muted ? 'Sound is off. Turn sound on' : 'Sound is on. Turn sound off'
      }
      className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-line-strong px-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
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
