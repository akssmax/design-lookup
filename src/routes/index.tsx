import { useEffect, useRef, useState } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { patterns } from '#/data/slim'
import { sourcesById } from '#/data/sources'
import { withThumb, type SlimPattern, type SlimVariant } from '#/lib/slim'
import { getCategoryCovers, searchLibrary } from '#/lib/server-fns'
import { Thumb, thumbExampleKey } from '#/components/ui/Thumb'
import { liveSources } from '#/components/ui/liveSources'
import {
  CATEGORY_LABELS,
  RULE_CATEGORY_LABELS,
  type Category,
  type DesignRule,
  type PatternLevel,
  type SourceKind,
} from '#/lib/types'
import { SearchInput } from '#/components/ui/Input'
import { SegmentedControl } from '#/components/ui/SegmentedControl'
import { Tabs, TabsList, TabsPanel, TabsTab } from '#/components/ui/Tabs'
import { VariantCard } from '#/components/ui/VariantCard'
import { Icon } from '#/components/ui/Icon'
import { Button } from '#/components/ui/Button'
import { LEVELS, LEVEL_VALUES } from '#/components/ui/levels'
import { AppLink } from '#/components/ui/AppLink'
import { TYPE_ICON, TYPE_LABEL } from '#/components/ui/TypeTag'
import { RuleCard } from '#/components/ui/RuleCard'
import { clearRecent, useRecent } from '#/components/ui/recent'

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[]

interface HomeSearch {
  q?: string
  tab?: 'patterns' | 'rules'
  cat?: Category
  level?: PatternLevel
  kind?: SourceKind
}

export const Route = createFileRoute('/')({
  validateSearch: (s: Record<string, unknown>): HomeSearch => ({
    q: typeof s.q === 'string' && s.q ? s.q : undefined,
    tab: s.tab === 'rules' || s.tab === 'patterns' ? s.tab : undefined,
    cat: CATEGORIES.includes(s.cat as Category) ? (s.cat as Category) : undefined,
    level: LEVEL_VALUES.includes(s.level as PatternLevel) ? (s.level as PatternLevel) : undefined,
    kind: s.kind === 'system' || s.kind === 'product' ? s.kind : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q ?? '', cat: search.cat, kind: search.kind, level: search.level }),
  loader: async ({ deps }) => {
    if (!deps.q && !deps.cat && !deps.kind && !deps.level) return { results: undefined, covers: await getCategoryCovers() }
    return { results: await searchLibrary({ data: deps }), covers: undefined }
  },
  head: () => ({ meta: [{ title: 'Design Lookup: search UI patterns' }] }),
  component: Home,
})

function Home() {
  const search = Route.useSearch()
  const navigate = useNavigate({ from: '/' })
  const set = (patch: Partial<HomeSearch>, replace = false) =>
    navigate({
      search: (prev) => ({ ...prev, ...patch }),
      replace,
      resetScroll: false,
    })

  const [text, setText] = useState(search.q ?? '')
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if ((search.q ?? '') !== text.trim()) setText(search.q ?? '')
    // only sync when the URL changes from outside the input (back/forward, chip links)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.q])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(input|textarea|select)$/i.test((e.target as HTMLElement | null)?.tagName ?? '')
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const q = search.q ?? ''
  const loaded = Route.useLoaderData()
  const results = loaded.results ?? { patterns: [], rules: [] }

  const browsing = !q && !search.cat && !search.level && !search.kind
  const filtered = !!(search.cat || search.level || search.kind)
  const tab = search.tab ?? (!browsing && !results.patterns.length && results.rules.length ? 'rules' : 'patterns')

  return (
    <main className="page pb-8">
      <section className="hero">
        <h1 className="display m-0 measure-title">Find the layout. Learn its name.</h1>
        <p className="lede mt-4">Compare UI patterns across {liveSources.length} design systems and products.</p>
        <form
          role="search"
          className="mt-8 measure-hero"
          onSubmit={(e) => {
            e.preventDefault()
            set({ q: text.trim() || undefined })
          }}
        >
          <label htmlFor="hero-search" className="sr-only">
            Search patterns and rules
          </label>
          <SearchInput
            id="hero-search"
            ref={inputRef}
            scale="lg"
            autoFocus
            placeholder="Try “filters” or “sidebar”"
            value={text}
            onValueChange={(v: string) => {
              setText(v)
              set({ q: v.trim() || undefined }, true)
            }}
          />
        </form>
      </section>

      {browsing ? (
        <div className="mt-12">
          <Browse covers={loaded.covers} onPick={(cat) => set({ cat })} />
        </div>
      ) : (
        <>
          <Filters search={search} set={set} />

          <Tabs value={tab} onValueChange={(v) => set({ tab: v === 'rules' ? 'rules' : 'patterns' }, true)} className="mt-6">
            <TabsList aria-label="Result type">
              <TabsTab value="patterns">
                Patterns <span className="count">{results.patterns.length}</span>
              </TabsTab>
              <TabsTab value="rules">
                Rules <span className="count">{results.rules.length}</span>
              </TabsTab>
            </TabsList>

            <TabsPanel value="patterns" className="pt-6">
              {results.patterns.length === 0 ? (
                <Empty q={q} filtered={filtered} onReset={() => navigate({ search: {} })} />
              ) : (
                <div className="results-layout">
                  <ol className="m-0 flex min-w-0 list-none flex-col p-0">
                    {results.patterns.map((hit) => (
                      <PatternRow
                        key={hit.pattern.slug}
                        pattern={hit.pattern}
                        variants={hit.variants}
                        matchedName={hit.matchedName ? `${hit.matchedName.name} · ${hit.matchedName.sourceName}` : undefined}
                      />
                    ))}
                  </ol>
                  {results.rules.length > 0 ? (
                    <aside aria-labelledby="side-rules" className="side-rules">
                      <h2 id="side-rules" className="h-section m-0">
                        Rules behind it
                      </h2>
                      <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
                        {results.rules.slice(0, 6).map((h) => (
                          <li key={h.rule.slug}>
                            <RuleItem rule={h.rule} compact />
                          </li>
                        ))}
                      </ul>
                      {results.rules.length > 6 ? (
                        <Button variant="link" className="mt-2" onClick={() => set({ tab: 'rules' })}>
                          All {results.rules.length} matching rules
                        </Button>
                      ) : null}
                    </aside>
                  ) : null}
                </div>
              )}
            </TabsPanel>

            <TabsPanel value="rules" className="pt-6">
              {results.rules.length === 0 ? (
                <Empty q={q} filtered={filtered} onReset={() => navigate({ search: { tab: 'rules' } })} />
              ) : (
                <ul className="glance-grid m-0 list-none p-0">
                  {results.rules.map((h) => (
                    <li key={h.rule.slug}>
                      <RuleCard rule={h.rule} meta={RULE_CATEGORY_LABELS[h.rule.category]} />
                    </li>
                  ))}
                </ul>
              )}
            </TabsPanel>
          </Tabs>
        </>
      )}
    </main>
  )
}

function Filters({ search, set }: { search: HomeSearch; set: (p: Partial<HomeSearch>, replace?: boolean) => void }) {
  // Size and source are rarely needed: they stay folded away unless one is in use (Hick's law).
  const [more, setMore] = useState(!!(search.level || search.kind))
  return (
    <div className="filters mt-8 flex flex-col gap-3">
      <div className="filter-row">
        <span className="filter-label" id="f-cat">
          Category
        </span>
        <ToggleGroup
          aria-labelledby="f-cat"
          className="chip-scroll"
          value={search.cat ? [search.cat] : []}
          onValueChange={(v) => set({ cat: (v[0] as Category | undefined) ?? undefined }, true)}
        >
          {CATEGORIES.map((c) => (
            <Toggle key={c} value={c} className="chip">
              {CATEGORY_LABELS[c]}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      {!more ? (
        <Button variant="link" className="self-start" aria-expanded={false} onClick={() => setMore(true)}>
          More filters
        </Button>
      ) : (
        <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
          <div className="filter-row">
            <span className="filter-label" id="f-level">
              Size
            </span>
            <ToggleGroup
              aria-labelledby="f-level"
              className="chip-scroll"
              value={search.level ? [search.level] : []}
              onValueChange={(v) => set({ level: (v[0] as PatternLevel | undefined) ?? undefined }, true)}
            >
              {LEVELS.map((l) => (
                <Toggle key={l.value} value={l.value} className="chip">
                  {l.label}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>
          <div className="filter-row">
            <span className="filter-label" id="f-kind">
              Examples from
            </span>
            <SegmentedControl
              label="Examples from"
              value={search.kind ?? 'all'}
              onValueChange={(v) => set({ kind: v === 'all' ? undefined : v }, true)}
              options={[
                { value: 'all', label: 'All' },
                { value: 'system', label: 'Design systems' },
                { value: 'product', label: 'Products' },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function PatternRow({ pattern, variants, matchedName }: { pattern: SlimPattern; variants: SlimVariant[]; matchedName?: string }) {
  return (
    <li className="result-row">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="m-0 text-xl font-semibold title-tight">
          <Link to="/patterns/$slug" params={{ slug: pattern.slug }} className="row-title">
            {pattern.name}
          </Link>
        </h2>
        {matchedName ? <span className="text-sm text-ink-2">{matchedName}</span> : null}
        <SourceDots ids={variants.map((v) => v.source)} />
      </div>
      <div className="strip mt-2" role="list" aria-label={`${pattern.name} layouts`}>
        {variants.map((v) => (
          <div role="listitem" key={v.id}>
            <VariantCard pattern={pattern} variant={v} />
          </div>
        ))}
      </div>
    </li>
  )
}

function RuleItem({ rule }: { rule: Pick<DesignRule, 'slug' | 'title' | 'category'>; compact?: boolean }) {
  return (
    <Link to="/rules/$slug" params={{ slug: rule.slug }} className="card rule-item is-compact">
      <span className="font-semibold text-ink">{rule.title}</span>
      <span className="text-xs text-ink-3">{RULE_CATEGORY_LABELS[rule.category]}</span>
    </Link>
  )
}

function CatThumb({ pattern }: { pattern: SlimPattern }) {
  const v = pattern.variants[0]
  return <Thumb variant={v} exampleKey={thumbExampleKey(pattern, v)} className="cat-thumb" />
}

function Browse({ covers, onPick }: { covers?: Awaited<ReturnType<typeof getCategoryCovers>>; onPick: (c: Category) => void }) {
  const cats = CATEGORIES.map((c) => ({
    c,
    items: patterns.filter((p) => p.category === c),
  })).filter((x) => x.items.length)
  return (
    <div className="flex flex-col gap-12">
      <RecentlyViewed />
      <section aria-labelledby="browse-cats">
        <h2 id="browse-cats" className="h-section m-0">
          Browse by category
        </h2>
        <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-4">
          {cats.map(({ c, items }) => (
            <li key={c}>
              <Button className="card cat-card" onClick={() => onPick(c)}>
                <CatThumb pattern={((p) => withThumb(p, covers?.thumbs[p.slug]))(items.find((p) => p.slug === covers?.covers[c]) ?? items[0])} />
                <span className="cat-card-body">
                  <span className="font-semibold text-ink">{CATEGORY_LABELS[c]}</span>
                  <span className="text-xs tabular-nums text-ink-3">{items.length}</span>
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Empty({ q, filtered, onReset }: { q: string; filtered: boolean; onReset: () => void }) {
  return (
    <div className="card flex flex-col items-start gap-3 p-6">
      <p className="m-0 font-semibold">
        {q && filtered ? `Nothing matches “${q}” with these filters.` : q ? `Nothing matches “${q}”.` : 'Nothing matches these filters.'}
      </p>
      <p className="m-0 text-ink-2">
        Try a plainer word, like “list”, “popup” or “menu”, or find it by picture in the{' '}
        <Link to="/glossary" className="link">
          glossary
        </Link>
        .
      </p>
      <Button onClick={onReset}>{filtered ? 'Clear search and filters' : 'Clear search'}</Button>
    </div>
  )
}

function RecentlyViewed() {
  const recent = useRecent()
  if (!recent.length) return null
  return (
    <section aria-labelledby="recent-h">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="recent-h" className="h-section m-0">
          Recently viewed
        </h2>
        <Button variant="link" onClick={clearRecent}>
          Clear
        </Button>
      </div>
      <ul className="recent-chips m-0 mt-2 list-none p-0">
        {recent.slice(0, 4).map((r) => (
          <li key={r.href} className="min-w-0">
            <AppLink href={r.href} className="recent-chip" title={r.label}>
              <Icon name={TYPE_ICON[r.type]} />
              <span className="sr-only">{TYPE_LABEL[r.type]}: </span>
              <span className="truncate">{r.label}</span>
            </AppLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

function SourceDots({ ids }: { ids: string[] }) {
  const unique = [...new Set(ids)]
  const names = unique.map((id) => sourcesById[id]?.name ?? id)
  return (
    <span className="source-dots" title={names.join(', ')}>
      <span className="sr-only">From {names.join(', ')}</span>
      {unique.slice(0, 8).map((id) => (
        <span key={id} className="dot" style={{ background: sourcesById[id]?.color ?? 'var(--ink-3)' }} aria-hidden="true" />
      ))}
      {unique.length > 8 ? (
        <span className="text-xs text-ink-3" aria-hidden="true">
          +{unique.length - 8}
        </span>
      ) : null}
    </span>
  )
}
