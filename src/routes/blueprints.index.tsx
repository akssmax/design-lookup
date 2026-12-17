import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { getBlueprintsIndex } from '#/lib/server-fns'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { IndexLayout, matchesQuery } from '#/components/ui/IndexLayout'

export const Route = createFileRoute('/blueprints/')({
  head: () => ({ meta: [{ title: 'Blueprints · Design Lookup' }] }),
  loader: () => getBlueprintsIndex(),
  component: BlueprintsIndex,
})

function BlueprintsIndex() {
  const [q, setQ] = useState('')
  const blueprints = Route.useLoaderData()
  const list = blueprints.filter((b) =>
    matchesQuery(q, b.name, b.description, b.domain, ...b.examples, ...b.entities, ...b.screens.map((s) => s.name)),
  )

  return (
    <IndexLayout
      title="Blueprints"
      lede="Whole products, taken apart screen by screen."
      filter={{ value: q, onChange: setQ, placeholder: 'Filter by product, like “Jira” or “CRM”', label: 'Filter blueprints' }}
      resultLabel={q ? `${list.length} of ${blueprints.length} blueprints` : `${blueprints.length} blueprints`}
      nav={{ label: 'Blueprints', items: list.map((b) => ({ id: b.slug, label: b.examples[0] ? `${shortName(b.name)}` : b.name, count: b.screens.length })) }}
    >
      {blueprints.length === 0 ? (
        <EmptyState title="Blueprints are on their way.">Work management, issue tracker, CRM and ERP teardowns are being written.</EmptyState>
      ) : list.length === 0 ? (
        <EmptyState
          title={`No blueprint matches “${q}”.`}
          action={
            <Button size="sm" onClick={() => setQ('')}>
              Clear filter
            </Button>
          }
        >
          Try a product you know, like “ClickUp”, “Salesforce” or “Zendesk”.
        </EmptyState>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-4 p-0 pt-4">
          {list.map((b) => {
            const screen = b.screens[0]
            return (
              <li key={b.slug} id={b.slug} className="index-section pt-0">
                <Link to="/blueprints/$slug" params={{ slug: b.slug }} className="card blueprint-card">
                  {screen?.layout ? (
                    <div className="blueprint-thumb">
                      <Wireframe node={screen.layout} size="md" frame="desktop" />
                    </div>
                  ) : null}
                  <div className="glance-body p-5">
                    <h2 className="glance-title m-0 text-lg">{shortName(b.name)}</h2>
                    <span className="glance-line">Like {b.examples.slice(0, 3).join(', ')}</span>
                    <span className="pill glance-meta">{b.screens.length} screens</span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </IndexLayout>
  )
}

function shortName(name: string) {
  return name.replace(/\s*\(.*\)\s*$/, '')
}
