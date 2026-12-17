import { useEffect, useSyncExternalStore } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { sourcesById } from '#/data/sources'
import { loadSlim } from '#/data/use-slim'
import type { ItemType } from './TypeTag'

export interface RecentItem {
  href: string
  label: string
  type: ItemType
}

const KEY = 'design-lookup:recent'
const MAX = 8
const EMPTY: RecentItem[] = []
const listeners = new Set<() => void>()
let cache: RecentItem[] | null = null

function read(): RecentItem[] {
  if (typeof window === 'undefined') return EMPTY
  if (!cache) {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? '[]')
      cache = Array.isArray(v) ? v.filter((x) => x && typeof x.href === 'string') : []
    } catch {
      cache = []
    }
  }
  return cache!
}

function write(next: RecentItem[]) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // ignore: storage blocked
  }
  listeners.forEach((l) => l())
}

export function clearRecent() {
  write([])
}

export function useRecent() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    read,
    () => EMPTY,
  )
}

async function describe(pathname: string): Promise<RecentItem | null> {
  const [, kind, slug] = pathname.split('/')
  if (!slug) return null
  const s = decodeURIComponent(slug)
  if (kind === 'sources') return sourcesById[s] ? { href: pathname, label: sourcesById[s].name, type: 'source' } : null
  const { patternsBySlug, rulesBySlug, blueprintsBySlug } = await loadSlim()
  if (kind === 'patterns' && patternsBySlug[s]) return { href: pathname, label: patternsBySlug[s].name, type: 'pattern' }
  if (kind === 'rules' && rulesBySlug[s]) return { href: pathname, label: rulesBySlug[s].title, type: 'rule' }
  if (kind === 'blueprints' && blueprintsBySlug[s]) return { href: pathname, label: blueprintsBySlug[s].name, type: 'blueprint' }
  return null
}

/** Mounted once in __root: records each detail page the user opens. */
export function RecentTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => {
    describe(pathname).then((item) => {
      if (item) write([item, ...read().filter((r) => r.href !== item.href)].slice(0, MAX))
    })
  }, [pathname])
  return null
}
