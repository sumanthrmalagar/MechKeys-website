import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const LIGHT_THEME_COLOR = '#f4efe6'
const DARK_THEME_COLOR = '#17120e'

function applyThemeColor(theme: Theme) {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute(
      'content',
      theme === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR,
    )
  }
}

export function useTheme() {
  // Every load starts light. The toggle is session-only: no stored preference
  // can reopen the site in dark mode.
  const [theme, setTheme] = useState<Theme>('light')
  const transitionTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme === 'dark' ? 'dark' : 'only light'
    applyThemeColor(theme)
  }, [theme])

  useEffect(() => {
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current)
      document.documentElement.classList.remove('theme-transition')
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    const root = document.documentElement
    root.classList.add('theme-transition')
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current)
    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, 260)

    setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}
