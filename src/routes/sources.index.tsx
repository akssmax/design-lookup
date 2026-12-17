import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { products, systems } from '#/data/sources'
import { sourceCount } from '#/data/slim'
import type { Source } from '#/lib/types'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { hasLayouts } from '#/components/ui/liveSources'
import { IndexLayout, IndexSection, matchesQuery } from '#/components/ui/IndexLayout'

export const Route = createFileRoute('/sources/')({
  head: () => ({ meta: [{ title: 'Sources · Design Lookup' }] }),
  component: SourcesIndex,
})

function SourcesIndex() {
  const [q, setQ] = useState('')
  const withLayouts = (list: Source[]) => list.filter(hasLayouts)
  const sys = withLayouts(systems)
  const prod = withLayouts(products)
  const total = sys.length + prod.length
  const groups = [
    { id: 'systems', title: 'Design systems', items: sys },
    { id: 'products', title: 'Products', items: prod },
  ]
    .map((g) => ({ ...g, items: g.items.filter((s) => matchesQuery(q, s.name, s.org, s.blurb)) }))
    .filter((g) => g.items.length)
  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <IndexLayout
      title="Sources"
      lede="Design systems and products the layouts come from."
      filter={{ value: q, onChange: setQ, placeholder: `Filter ${total} sources`, label: 'Filter sources' }}
      resultLabel={q ? `${shown} of ${total} sources` : `${sys.length} design systems, ${prod.length} products`}
      nav={{ label: 'Kinds', items: groups.map((g) => ({ id: g.id, label: g.title, count: g.items.length })) }}
    >
      {groups.length === 0 ? (
        <EmptyState
          title={`No source matches “${q}”.`}
          action={
            <Button size="sm" onClick={() => setQ('')}>
              Clear filter
            </Button>
          }
        >
          Try a company name, like “Google” or “Atlassian”.
        </EmptyState>
      ) : (
        groups.map((g) => (
          <IndexSection key={g.id} id={g.id} title={g.title} count={g.items.length}>
            <SourceGrid items={g.items} />
          </IndexSection>
        ))
      )}
    </IndexLayout>
  )
}

function SourceGrid({ items }: { items: Source[] }) {
  return (
    <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((s) => {
        const n = sourceCount(s.id)
        return (
          <li key={s.id}>
            <Link to="/sources/$id" params={{ id: s.id }} className="card glance-card is-row">
              <span className="source-mark" aria-hidden="true">
                {s.name.slice(0, 1)}
                <span className="source-mark-dot" style={{ background: s.color }} />
              </span>
              <span className="glance-body">
                <span className="glance-title">{s.name}</span>
                <span className="glance-line">{s.org}</span>
                <span className="pill glance-meta">
                  {n} {n === 1 ? 'layout' : 'layouts'}
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
