import { useSyncExternalStore } from 'react'
import { patternsBySlug } from '#/data'

/**
 * Collect tray store (localStorage). Items are "patternSlug/variantId" keys.
 * Stable API: useCollect(), collectKey().
 */
const KEY = 'design-lookup:collect'
type Listener = () => void
const listeners = new Set<Listener>()
let cache: string[] | null = null
const EMPTY: string[] = []

/** A key saved under a merged variant's old id points at the variant's current id. */
function current(key: string): string {
  const { patternSlug, variantId } = parseCollectKey(key)
  const variants = patternsBySlug[patternSlug]?.variants ?? []
  if (variants.some((v) => v.id === variantId)) return key
  const merged = variants.find((v) => v.idAliases?.includes(variantId))
  return merged ? collectKey(patternSlug, merged.id) : key
}

function parse(raw: string | null): string[] {
  try {
    const value = JSON.parse(raw ?? '[]')
    return Array.isArray(value) ? [...new Set(value.filter((v): v is string => typeof v === 'string').map(current))] : []
  } catch {
    return []
  }
}

function read(): string[] {
  if (typeof window === 'undefined') return EMPTY
  if (!cache) {
    const raw = localStorage.getItem(KEY)
    cache = parse(raw)
    // Save the rewritten ids now, quietly: read() runs during render, so it must not notify listeners.
    if (raw && JSON.stringify(cache) !== raw) {
      try {
        localStorage.setItem(KEY, JSON.stringify(cache))
      } catch {
        // storage blocked: the in-memory list is still correct
      }
    }
  }
  return cache
}

function write(next: string[]) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // storage full or blocked: keep the in-memory list for this tab
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return
    cache = parse(e.newValue)
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export const collectKey = (patternSlug: string, variantId: string) => `${patternSlug}/${variantId}`

export function parseCollectKey(key: string): { patternSlug: string; variantId: string } {
  const i = key.indexOf('/')
  return { patternSlug: key.slice(0, i), variantId: key.slice(i + 1) }
}

export function setCollected(keys: string[]) {
  write([...new Set(keys)])
}

export function useCollect() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY)
  return {
    items,
    has: (key: string) => items.includes(key),
    toggle: (key: string) => {
      const cur = read()
      write(cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key])
    },
    remove: (key: string) => write(read().filter((k) => k !== key)),
    clear: () => write([]),
  }
}
