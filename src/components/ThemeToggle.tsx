import type { Theme } from '../theme/useTheme'
import { MoonIcon, SunIcon } from './Icons'

export function ThemeToggle({
  theme,
  onToggle,
  showLabel = false,
}: {
  theme: Theme
  onToggle: () => void
  showLabel?: boolean
}) {
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? 'Switch to dark mode' : 'Switch to light mode'
  const Icon = next === 'dark' ? MoonIcon : SunIcon

  if (!showLabel) {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        title={label}
        className="inline-flex size-11 items-center justify-center border border-line-strong text-muted transition-colors duration-150 hover:border-ink hover:bg-ink/5 hover:text-ink"
      >
        <Icon className="size-4" />
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="inline-flex h-11 items-center gap-2 border border-line-strong px-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 hover:border-ink hover:bg-ink/5 hover:text-ink"
    >
      <Icon className="size-3.5" />
      {next === 'dark' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}
