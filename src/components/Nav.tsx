import { useEffect, useRef, useState } from 'react'
import { latestReleaseUrl } from '../data/links'
import type { Theme } from '../theme/useTheme'
import {
  ArrowUpRightIcon,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  MenuIcon,
} from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { ThemeToggle } from './ThemeToggle'
import { buttonClass } from './buttons'

const links = [
  { href: '#sound', label: 'Listen' },
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#packs', label: 'Packs' },
  { href: '#app', label: 'The app' },
  { href: '#privacy', label: 'Privacy' },
]

const github = 'https://github.com/sumanthrmalagar/MechKeys'

export function Nav({
  theme,
  onToggleTheme,
}: {
  theme: Theme
  onToggleTheme: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current) return
      const target = event.target
      if (target instanceof Node && !headerRef.current.contains(target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="relative z-30 border-b border-line">
      <Container className="flex h-[76px] items-center gap-8 lg:h-[84px]">
        <a
          className="inline-flex flex-none items-center gap-2.5"
          href="#top"
          aria-label="MechKeys home"
        >
          <KeycapMark />
          <span className="hidden font-serif text-[25px] leading-none tracking-[-0.01em] min-[400px]:inline">
            MechKeys
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="nav-link inline-flex items-center gap-1.5"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ArrowUpRightIcon className="size-3" />
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            className={buttonClass('ink', 'sm')}
            href={latestReleaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            <DownloadIcon className="size-3.5" />
            Download
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <a
            className={buttonClass('ink', 'sm')}
            href={latestReleaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            <DownloadIcon className="size-3.5" />
            Download
          </a>
          <button
            ref={triggerRef}
            type="button"
            className="inline-flex size-11 items-center justify-center border border-line-strong text-ink transition-colors duration-150 hover:border-ink hover:bg-ink/5"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <CloseIcon className="size-4" />
            ) : (
              <MenuIcon className="size-4" />
            )}
          </button>
        </div>
      </Container>

      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!menuOpen}
        className="menu-panel absolute inset-x-0 top-full z-40 border-b border-line-strong bg-paper shadow-[0_24px_40px_-30px_rgba(0,0,0,0.5)] lg:hidden"
      >
        <Container className="py-2">
          <p className="py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
            Navigate
          </p>
          <ul>
            {links.map((link, index) => (
              <li className="border-t border-line" key={link.href}>
                <a
                  className="flex items-baseline justify-between gap-4 py-3"
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="font-serif text-[22px] leading-none">
                    {link.label}
                  </span>
                  <span className="font-mono text-[9.5px] tracking-[0.1em] text-faint">
                    {String(index).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
            <li className="border-t border-line">
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="font-serif text-[22px] leading-none">
                  Theme
                </span>
                <ThemeToggle
                  theme={theme}
                  onToggle={onToggleTheme}
                  showLabel
                />
              </div>
            </li>
            <li className="border-t border-line">
              <a
                className="flex items-baseline justify-between gap-4 py-3"
                href={github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                <span className="inline-flex items-center gap-2 font-serif text-[22px] leading-none">
                  <GitHubIcon className="size-4" />
                  GitHub
                </span>
                <ArrowUpRightIcon className="size-3.5 text-faint" />
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </header>
  )
}
