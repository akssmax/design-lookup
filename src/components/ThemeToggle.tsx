import { useEffect, useState } from 'react'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { Tooltip } from './ui/Tooltip'

type ThemeMode = 'light' | 'dark' | 'auto'

function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto'
  const stored = window.localStorage.getItem('theme')
  return stored === 'light' || stored === 'dark' || stored === 'auto' ? stored : 'auto'
}

function applyThemeMode(mode: ThemeMode) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const resolved = mode === 'auto' ? (prefersDark ? 'dark' : 'light') : mode
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(resolved)
  if (mode === 'auto') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', mode)
  root.style.colorScheme = resolved
}

const NEXT: Record<ThemeMode, ThemeMode> = { light: 'dark', dark: 'auto', auto: 'light' }
const LABEL: Record<ThemeMode, string> = { light: 'Light theme', dark: 'Dark theme', auto: 'Theme follows your system' }

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>('auto')

  useEffect(() => {
    const initial = getInitialMode()
    setMode(initial)
    applyThemeMode(initial)
  }, [])

  useEffect(() => {
    if (mode !== 'auto') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyThemeMode('auto')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [mode])

  function cycle() {
    const next = NEXT[mode]
    setMode(next)
    applyThemeMode(next)
    window.localStorage.setItem('theme', next)
  }

  return (
    <Tooltip content={`${LABEL[mode]}. Switch to ${NEXT[mode] === 'auto' ? 'system' : NEXT[mode]}.`} type="description">
      <Button variant="ghost" icon onClick={cycle} aria-label={`Theme: ${mode === 'auto' ? 'system' : mode}`}>
        <Icon name={mode === 'light' ? 'sun' : mode === 'dark' ? 'moon' : 'auto'} />
      </Button>
    </Tooltip>
  )
}
