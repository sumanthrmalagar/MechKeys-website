export function AudioMeter({ active }: { active: boolean }) {
  return (
    <span className={`meter ${active ? 'is-typing' : ''}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}
