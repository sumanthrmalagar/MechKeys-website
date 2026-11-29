import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'mechkeys-theme'
const LIGHT_THEME_COLOR = '#f4efe6'
const DARK_THEME_COLOR = '#17120e'

function storedTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function initialTheme(): Theme {
  const attribute = document.documentElement.dataset.theme
  if (attribute === 'light' || attribute === 'dark') return attribute
  return storedTheme() ?? 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const transitionTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute(
        'content',
        theme === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR,
      )
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current)
      document.documentElement.classList.remove('theme-transition')
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* Private mode: the choice still applies for this visit. */
    }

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
