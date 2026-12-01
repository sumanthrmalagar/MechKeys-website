import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'mechkeys-theme'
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
  // Light is the server and first-client default so prerendered markup
  // hydrates cleanly. The pre-paint script in index.html has already set
  // data-theme; the effect below adopts that choice without re-painting.
  const [theme, setTheme] = useState<Theme>('light')
  const transitionTimer = useRef<number | undefined>(undefined)
  const adoptedRef = useRef(false)

  useEffect(() => {
    if (!adoptedRef.current) {
      adoptedRef.current = true
      const current = document.documentElement.dataset.theme
      if ((current === 'light' || current === 'dark') && current !== theme) {
        setTheme(current)
        return
      }
    }

    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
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
