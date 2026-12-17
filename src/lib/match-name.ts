import { sourcesById } from '#/data/sources'
import type { Pattern } from './types'

/** Retired source names that still find their successor, e.g. Polaris examples now live under Shopify admin. */
export const SOURCE_ALIASES: Record<string, string> = { polaris: 'shopify' }

export function normalize(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

const squash = (text: string) => normalize(text).replace(/[^a-z0-9]+/g, '')

/** The design-system name the query matched, when the pattern's own name and aliases didn't, e.g. "navlist" → NavList · Primer. */
export function matchedName(p: Pick<Pattern, 'name' | 'names'>, query: string): { source: string; sourceName: string; name: string } | undefined {
  const q = squash(query)
  if (q.length < 3 || !p.names?.length) return undefined
  // Only the pattern's own name hides the label: an alias like "snackbar" still deserves "Snackbar · Material 3".
  if (squash(p.name).includes(q)) return undefined
  // Prefer a name that holds the whole query ("ActionMenu" for "action menu") over one the query merely contains ("Menu").
  const hit = p.names.find((n) => squash(n.name).includes(q)) ?? p.names.find((n) => squash(n.name).length >= 4 && q.includes(squash(n.name)))
  return hit ? { source: hit.source, sourceName: sourcesById[hit.source]?.name ?? hit.source, name: hit.name } : undefined
}
