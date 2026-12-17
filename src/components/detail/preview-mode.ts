import { useSyncExternalStore } from 'react'

export type PreviewMode = 'ui' | 'wireframe' | 'parts'

const KEY = 'design-lookup:preview-mode'
const MODES: PreviewMode[] = ['ui', 'wireframe', 'parts']
const listeners = new Set<() => void>()
let current: PreviewMode | null = null

function read(): PreviewMode {
  if (current) return current
  if (typeof window === 'undefined') return 'ui'
  const stored = window.localStorage.getItem(KEY) as PreviewMode | null
  current = stored && MODES.includes(stored) ? stored : 'ui'
  return current
}

function write(mode: PreviewMode) {
  current = mode
  try {
    window.localStorage.setItem(KEY, mode)
  } catch {
    // private mode: keep it for this page only
  }
  listeners.forEach((l) => l())
}

/** One preview mode for every example on the page, remembered per browser. */
export function usePreviewMode(): [PreviewMode, (m: PreviewMode) => void] {
  const mode = useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    read,
    () => 'ui' as PreviewMode,
  )
  return [mode, write]
}

export const PREVIEW_OPTIONS: { value: PreviewMode; label: string }[] = [
  { value: 'ui', label: 'UI' },
  { value: 'wireframe', label: 'Wireframe' },
  { value: 'parts', label: 'Parts' },
]
