import { Link } from '@tanstack/react-router'
import type { SlimPattern } from '#/lib/slim'
import { Thumb, thumbExampleKey } from './Thumb'
import { matchedName } from '#/lib/match-name'

/** Glanceable pattern card: example thumbnail, name, and one line only for a search match or other names. */
export function PatternCard({ pattern, detail = 'category', matchedPart, matchedName }: { pattern: SlimPattern; detail?: 'category' | 'level'; matchedPart?: string; matchedName?: string }) {
  const first = pattern.variants[0]
  // The picture carries the index; words appear only for a search match, or as other names in the glossary.
  const line =
    matchedName ??
    (matchedPart ? `Has a part called “${matchedPart}”` : detail === 'category' && pattern.aliases.length ? `aka ${pattern.aliases.slice(0, 2).join(', ')}` : undefined)
  return (
    <Link to="/patterns/$slug" params={{ slug: pattern.slug }} className="card glance-card">
      <Thumb variant={first} exampleKey={thumbExampleKey(pattern, first)} layoutFor={pattern.slug} className="glossary-thumb" />
      <div className="glance-body">
        <span className="glance-title">{pattern.name}</span>
        {line ? <span className="glance-line">{line}</span> : null}
      </div>
    </Link>
  )
}

export function matchedPartName(p: SlimPattern, q: string) {
  const t = q.trim().toLowerCase()
  if (!t) return undefined
  const inMain = [p.name, ...p.aliases].join(' ').toLowerCase().includes(t)
  if (inMain) return undefined
  return p.beginner.parts.find((x) => x.name.toLowerCase().includes(t))?.name
}

/** What a design system calls this pattern when the query matched it, e.g. "NavList · Primer". The rule lives in search.ts. */
export function matchedSourceName(p: SlimPattern, q: string) {
  const hit = matchedName(p, q)
  return hit ? `${hit.name} · ${hit.sourceName}` : undefined
}
