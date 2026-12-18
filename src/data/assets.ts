import type { SlimIndex } from '#/lib/slim'
import { setData, patterns, type Dataset } from './live'
import { setSlim, slimLoaded } from './slim'

/*
 * Server only. The library's data ships as static JSON under /data/ (emitted by the `data-assets` plugin in
 * vite.config.ts), not in the Worker bundle, so it doesn't count against the Worker size limit. Files are read
 * through the ASSETS binding and parsed once per isolate. In dev the binding reaches Vite, which serves the same
 * files from the current sources, so nothing is cached there.
 */

const cache = new Map<string, Promise<unknown>>()

async function fetchJSON<T>(path: string): Promise<T | null> {
  const { env } = await import('cloudflare:workers')
  const assets = (env as unknown as { ASSETS: { fetch: (url: string) => Promise<Response> } }).ASSETS
  // the host is ignored in production; in dev the binding reaches Vite, whose host check allows localhost
  const res = await assets.fetch(`http://localhost${path}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`data asset ${path}: ${res.status}`)
  return (await res.json()) as T
}

/** One file under /data/, e.g. `readData('patterns/tabs')`; null when it doesn't exist. */
export function readData<T>(name: string): Promise<T | null> {
  if (!/^[\w-]+(\/[\w-]+)?$/.test(name)) return Promise.resolve(null)
  const path = `/data/${name}.json`
  if (import.meta.env.DEV) return fetchJSON<T>(path)
  let hit = cache.get(path) as Promise<T | null> | undefined
  if (!hit) {
    hit = fetchJSON<T>(path)
    cache.set(path, hit)
    // a failed read is retried on the next request; a missing file stays missing
    hit.catch(() => cache.delete(path))
  }
  return hit
}

let level: 'search' | 'full' | undefined

/**
 * Fills `#/data/live`. `search` has each variant's layout only where a card shows it; `full` has every layout,
 * for the API, MCP and llms routes. A full load also serves search.
 */
export async function ensureData(need: 'search' | 'full') {
  if (!import.meta.env.DEV && patterns.length && (level === 'full' || level === need)) return
  const d = await readData<Dataset>(need === 'full' ? 'all' : 'search')
  if (!d) throw new Error(`data asset missing: ${need}`)
  setData(d)
  level = need
}

/** Fills `#/data/slim`, which pages read while they render on the server. */
export async function ensureSlim() {
  if (slimLoaded() && !import.meta.env.DEV) return
  const index = await readData<SlimIndex>('slim')
  if (!index) throw new Error('data asset missing: slim')
  setSlim(index)
}
