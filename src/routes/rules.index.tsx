import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { getRuleCards } from '#/lib/thumb-fns'
import { RULE_CATEGORY_LABELS, type RuleCategory } from '#/lib/types'
import { Button } from '#/components/ui/Button'
import { EmptyState } from '#/components/ui/EmptyState'
import { IndexLayout, IndexSection, matchesQuery } from '#/components/ui/IndexLayout'
import { RuleCard } from '#/components/ui/RuleCard'
import { RulePeek } from '#/components/ui/RulePeek'
import { SegmentedControl } from '#/components/ui/SegmentedControl'

type Show = 'both' | 'do' | 'avoid'
interface RulesSearch {
  cat?: RuleCategory
  rule?: string
  show?: Show
}

const ORDER = Object.keys(RULE_CATEGORY_LABELS) as RuleCategory[]

export const Route = createFileRoute('/rules/')({
  head: () => ({ meta: [{ title: 'Design rules · Design Lookup' }] }),
  validateSearch: (s: Record<string, unknown>): RulesSearch => ({
    cat: ORDER.includes(s.cat as RuleCategory) ? (s.cat as RuleCategory) : undefined,
    rule: typeof s.rule === 'string' && s.rule ? s.rule : undefined,
    show: s.show === 'do' || s.show === 'avoid' ? s.show : undefined,
  }),
  loader: () => getRuleCards(),
  component: RulesIndex,
})

function RulesIndex() {
  const [q, setQ] = useState('')
  const rules = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const set = (patch: Partial<RulesSearch>, replace = true) => navigate({ to: '/rules', search: (s) => ({ ...s, ...patch }), replace, resetScroll: false })
  const show = search.show ?? 'both'

  const matching = rules.filter((r) => matchesQuery(q, r.title, r.principle, RULE_CATEGORY_LABELS[r.category], r.slug.replace(/-/g, ' '), ...r.checks))
  const counts = Object.fromEntries(ORDER.map((c) => [c, matching.filter((r) => r.category === c).length]))
  const groups = ORDER.filter((c) => !search.cat || c === search.cat)
    .map((c) => ({ c, items: matching.filter((r) => r.category === c) }))
    .filter((g) => g.items.length)
  const shown = groups.reduce((n, g) => n + g.items.length, 0)
  const order = groups.flatMap((g) => g.items.map((r) => r.slug))
  const titles = Object.fromEntries(rules.map((r) => [r.slug, r.title]))
  const filtering = !!q.trim() || !!search.cat

  return (
    <IndexLayout
      title="Design rules"
      lede="Why layouts work, one principle at a time. Open any rule to see it in place."
      filter={{ value: q, onChange: setQ, placeholder: `Filter ${rules.length} rules`, label: 'Filter rules' }}
      resultLabel={`${shown} of ${rules.length} rules`}
      nav={{
        label: 'Categories',
        items: groups.map(({ c, items }) => ({ id: c, label: RULE_CATEGORY_LABELS[c], count: items.length })),
      }}
    >
      <div className="rules-tools">
        <ToggleGroup
          aria-label="Category"
          className="chip-scroll"
          value={search.cat ? [search.cat] : []}
          onValueChange={(v) => set({ cat: (v[0] as RuleCategory | undefined) ?? undefined })}
        >
          {ORDER.map((c) => (
            <Toggle key={c} value={c} className="chip" disabled={!counts[c]}>
              {RULE_CATEGORY_LABELS[c]}
              <span className="count">{counts[c]}</span>
            </Toggle>
          ))}
        </ToggleGroup>
        <div className="filter-row">
          <span className="filter-label" id="rules-show">
            Examples
          </span>
          <SegmentedControl
            label="Examples"
            value={show}
            onValueChange={(v) => set({ show: v === 'both' ? undefined : v })}
            options={[
              { value: 'both', label: 'Do + Avoid' },
              { value: 'do', label: 'Do' },
              { value: 'avoid', label: 'Avoid' },
            ]}
          />
        </div>
      </div>
      {groups.length === 0 ? (
        <EmptyState
          title={q ? `No rules match “${q}”.` : 'No rules here.'}
          action={
            <Button
              size="sm"
              onClick={() => {
                setQ('')
                set({ cat: undefined })
              }}
            >
              Clear filters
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
                  <RuleCard rule={r} show={show} onOpen={(slug) => set({ rule: slug }, false)} />
                </li>
              ))}
            </ul>
          </IndexSection>
        ))
      )}
      {filtering && groups.length > 0 ? (
        <p className="index-count m-0" aria-live="polite">
          Showing {shown} of {rules.length}.{' '}
          <Button
            variant="link"
            onClick={() => {
              setQ('')
              set({ cat: undefined })
            }}
          >
            Show all
          </Button>
        </p>
      ) : null}
      <RulePeek slug={search.rule} order={order} titles={titles} onOpen={(slug) => set({ rule: slug })} onClose={() => set({ rule: undefined })} />
    </IndexLayout>
  )
}
