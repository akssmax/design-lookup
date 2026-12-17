import { useEffect, useState, type RefObject } from 'react'
import type { WireNode } from '#/lib/types'
import { getThumbLayouts, type RuleExample } from '#/lib/thumb-fns'

/** True while the element is within `margin` of the viewport. Always false on the server and on first paint. */
export function useNear(ref: RefObject<Element | null>, enabled = true, margin = '400px 0px') {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, enabled, margin])
  return near
}

type Kind = 'patterns' | 'rules'
type Value<K extends Kind> = K extends 'patterns' ? WireNode : RuleExample

// One request per tick for every card that came near; results are cached for the session.
const cache = { patterns: new Map<string, WireNode | null>(), rules: new Map<string, RuleExample | null>() }
const waiting = { patterns: new Map<string, (() => void)[]>(), rules: new Map<string, (() => void)[]>() }
let flushing = false

function flush() {
  flushing = false
  const patterns = [...waiting.patterns.keys()]
  const rules = [...waiting.rules.keys()]
  const calls = { patterns: new Map(waiting.patterns), rules: new Map(waiting.rules) }
  waiting.patterns.clear()
  waiting.rules.clear()
  const settle = (res?: { patterns: Record<string, WireNode>; rules: Record<string, RuleExample> }) => {
    for (const kind of ['patterns', 'rules'] as const) {
      for (const [slug, cbs] of calls[kind]) {
        ;(cache[kind] as Map<string, unknown>).set(slug, res?.[kind][slug] ?? null)
        cbs.forEach((cb) => cb())
      }
    }
  }
  getThumbLayouts({ data: { patterns, rules } }).then(settle, () => settle())
}

/** A card's wireframe, fetched once `enabled` turns true. `undefined` while loading, `null` when there is none. */
export function useLazyLayout<K extends Kind>(kind: K, slug: string | undefined, enabled: boolean): Value<K> | null | undefined {
  const map = cache[kind] as Map<string, Value<K> | null>
  const [, bump] = useState(0)
  const has = slug !== undefined && map.has(slug)
  useEffect(() => {
    if (!enabled || !slug || map.has(slug)) return
    const list = waiting[kind].get(slug) ?? []
    let live = true
    list.push(() => live && bump((n) => n + 1))
    waiting[kind].set(slug, list)
    if (!flushing) {
      flushing = true
      queueMicrotask(flush)
    }
    return () => {
      live = false
    }
  }, [kind, slug, enabled, map])
  return slug && has ? map.get(slug) : undefined
}
