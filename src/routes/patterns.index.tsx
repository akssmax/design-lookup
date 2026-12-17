import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { patterns as slimPatterns } from '#/data/slim'
import { CATEGORY_LABELS, type Category } from '#/lib/types'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { IndexLayout, IndexSection, matchesQuery } from '#/components/ui/IndexLayout'
import { PatternCard, matchedPartName, matchedSourceName } from '#/components/ui/PatternCard'

export const Route = createFileRoute('/patterns/')({
  head: () => ({ meta: [{ title: 'All patterns · Design Lookup' }] }),
  component: PatternsIndex,
})

const ORDER = Object.keys(CATEGORY_LABELS) as Category[]

function PatternsIndex() {
  const [q, setQ] = useState('')
  const patterns = slimPatterns
  const groups = ORDER.map((c) => ({
    c,
    items: patterns
      .filter(
        (p) =>
          p.category === c &&
          matchesQuery(q, p.name, ...p.aliases, p.description, CATEGORY_LABELS[c], ...p.beginner.parts.map((x) => x.name), ...(p.names ?? []).map((n) => n.name)),
      )
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((g) => g.items.length)
  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <IndexLayout
      title="Patterns"
      filter={{ value: q, onChange: setQ, placeholder: `Filter ${patterns.length} patterns`, label: 'Filter patterns' }}
      resultLabel={q ? `${shown} of ${patterns.length} patterns` : `${patterns.length} patterns in ${groups.length} categories`}
      nav={{ label: 'Categories', items: groups.map(({ c, items }) => ({ id: c, label: CATEGORY_LABELS[c], count: items.length })) }}
    >
      {groups.length === 0 ? (
        <EmptyState
          title={`No patterns match “${q}”.`}
          action={
            <Button size="sm" onClick={() => setQ('')}>
              Clear filter
            </Button>
          }
        >
          Try a plainer word, or{' '}
          <Link to="/glossary" className="link">
            find it by picture
          </Link>
          .
        </EmptyState>
      ) : (
        groups.map(({ c, items }) => (
          <IndexSection key={c} id={c} title={CATEGORY_LABELS[c]} count={items.length}>
            <ul className="glance-grid m-0 list-none p-0">
              {items.map((p) => (
                <li key={p.slug}>
                  <PatternCard pattern={p} detail="level" matchedPart={matchedPartName(p, q)} matchedName={matchedSourceName(p, q)} />
                </li>
              ))}
            </ul>
          </IndexSection>
        ))
      )}
    </IndexLayout>
  )
}
