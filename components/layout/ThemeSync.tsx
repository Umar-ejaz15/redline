'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { useThemeStore } from '@/store/themeStore'

const subscribeNoop = () => () => {}
const getTrue = () => true
const getFalse = () => false
function useIsClient() {
  return useSyncExternalStore(subscribeNoop, getTrue, getFalse)
}

export function ThemeSync() {
  const theme = useThemeStore((s) => s.theme)
  const mounted = useIsClient()

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-theme', theme)
    }
  }, [theme, mounted])

  return null
}

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const mounted = useIsClient()

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-lg transition-fast hover:scale-105 text-fg-dim hover:text-red"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {!mounted ? (
        <span className="block w-[18px] h-[18px]" />
      ) : theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      )}
    </button>
  )
}
