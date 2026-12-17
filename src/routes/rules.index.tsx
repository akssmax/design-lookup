import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { getRuleCards } from '#/lib/thumb-fns'
import { RULE_CATEGORY_LABELS, type RuleCategory } from '#/lib/types'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { IndexLayout, IndexSection, matchesQuery } from '#/components/ui/IndexLayout'
import { RuleCard } from '#/components/ui/RuleCard'

export const Route = createFileRoute('/rules/')({
  head: () => ({ meta: [{ title: 'Design rules · Design Lookup' }] }),
  loader: () => getRuleCards(),
  component: RulesIndex,
})

const ORDER = Object.keys(RULE_CATEGORY_LABELS) as RuleCategory[]

function RulesIndex() {
  const [q, setQ] = useState('')
  const rules = Route.useLoaderData()
  const groups = ORDER.map((c) => ({
    c,
    items: rules.filter(
      (r) =>
        r.category === c &&
        matchesQuery(q, r.title, r.principle, RULE_CATEGORY_LABELS[c], r.slug.replace(/-/g, ' '), ...r.checks),
    ),
  })).filter((g) => g.items.length)
  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <IndexLayout
      title="Design rules"
      lede="Why layouts work, one principle at a time."
      filter={{ value: q, onChange: setQ, placeholder: `Filter ${rules.length} rules`, label: 'Filter rules' }}
      resultLabel={q ? `${shown} of ${rules.length} rules` : `${rules.length} rules in ${groups.length} groups`}
      nav={{
        label: 'Categories',
        items: groups.map(({ c, items }) => ({ id: c, label: RULE_CATEGORY_LABELS[c], count: items.length })),
      }}
    >
      {groups.length === 0 ? (
        <EmptyState
          title={`No rules match “${q}”.`}
          action={
            <Button size="sm" onClick={() => setQ('')}>
              Clear filter
            </Button>
          }
        >
          Try one plain word, like “contrast”, “spacing” or “feedback”.
        </EmptyState>
      ) : (
        groups.map(({ c, items }) => (
          <IndexSection key={c} id={c} title={RULE_CATEGORY_LABELS[c]} count={items.length}>
            <ul className="glance-grid m-0 list-none p-0">
              {items.map((r) => (
                <li key={r.slug}>
                  <RuleCard rule={r} />
                </li>
              ))}
            </ul>
          </IndexSection>
        ))
      )}
    </IndexLayout>
  )
}
