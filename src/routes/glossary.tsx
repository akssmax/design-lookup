import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { patterns as slimPatterns } from '#/data/slim'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { IndexLayout, IndexSection, matchesQuery } from '#/components/ui/IndexLayout'
import { PatternCard, matchedPartName, matchedSourceName } from '#/components/ui/PatternCard'
import { LEVELS } from '#/components/ui/levels'

export const Route = createFileRoute('/glossary')({
  head: () => ({ meta: [{ title: "What's this called? · Design Lookup" }] }),
  component: Glossary,
})

function Glossary() {
  const [q, setQ] = useState('')
  const patterns = slimPatterns
  const groups = LEVELS.map((l) => ({
    ...l,
    items: patterns
      .filter(
        (p) =>
          p.level === l.value &&
          matchesQuery(q, p.name, ...p.aliases, p.description, p.beginner.what, ...p.beginner.parts.map((x) => x.name), ...(p.names ?? []).map((n) => n.name)),
      )
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((g) => g.items.length)
  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <IndexLayout
      title="What's this called?"
      lede="Find it by picture. Get its name."
      filter={{ value: q, onChange: setQ, placeholder: 'Filter by name or a part, like “chip”', label: 'Filter patterns by name or part' }}
      resultLabel={q ? `${shown} of ${patterns.length} patterns` : `${patterns.length} patterns, from a single control to a whole app`}
      nav={{ label: 'Size', items: groups.map((g) => ({ id: g.value, label: g.label, count: g.items.length })) }}
    >
      {groups.length === 0 ? (
        <EmptyState
          title={`Nothing here is called “${q}”.`}
          action={
            <Button size="sm" onClick={() => setQ('')}>
              Clear filter
            </Button>
          }
        >
          Try what it does or what is in it, like “popup”, “list” or “steps”.
        </EmptyState>
      ) : (
        groups.map((g) => (
          <IndexSection key={g.value} id={g.value} title={g.label} count={g.items.length} hint={g.what}>
            <ul className="glance-grid m-0 list-none p-0">
              {g.items.map((p) => (
                <li key={p.slug}>
                  <PatternCard pattern={p} matchedPart={matchedPartName(p, q)} matchedName={matchedSourceName(p, q)} />
                </li>
              ))}
            </ul>
          </IndexSection>
        ))
      )}
    </IndexLayout>
  )
}
