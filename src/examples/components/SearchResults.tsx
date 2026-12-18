/**
 * Search results: one ui-sdk component for ranked, grouped-by-type and faceted results pages.
 * Every result is a Hit; a page picks its parts by props: a scope picker, a type switcher (tabs or a side list),
 * facets (side panel, popover or a "Filter and sort" expander), menu chips, sort, numbered or next/previous pages,
 * a Top results view grouped by type, a search window with an AI entry, and an email subscription link.
 * Anatomy (data-part): Query bar, Scope selector, Type switcher, Result count, Refine panel, Sort menu, Result item,
 * Highlighted match, Result label, Result group, Top results, Document list, Pagination, Search window,
 * AI search entry, Email subscription.
 */
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { createColumnHelper, tableFeatures, useTable } from '@tanstack/react-table'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Btn, I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/_base.css'

export type Hit = {
  id: string
  /** key of a HitType */
  type: string
  title: string
  /** where it lives: a path, a channel and time, a repository */
  location?: string
  snippet?: string
  meta?: string
  /** a short tag such as "Most viewed" */
  label?: string
  icon?: IconName
  /** a person's name; shows initials */
  avatar?: string
  code?: (string | number)[][]
  /** record cells for a type with columns; the first cell is the link */
  cells?: string[]
  /** values for facets, chips and key:value qualifiers */
  fields?: Record<string, string>
  /** fixed boost, e.g. views */
  boost?: number
}
export type HitType = { key: string; label: string; icon?: IconName; columns?: string[] }
export type Facet = { key: string; label: string; options: string[]; /** facet writes `key:value` into the query */ qualifier?: boolean }
export type SortOpt = { value: string; label: string; by?: (a: Hit, b: Hit) => number }
type Mode = 'wide' | 'medium' | 'compact'

export type SearchResultsProps = {
  skin: string
  /** what is searched, for labels: "Search the help centre" */
  label: string
  query: string
  hits: Hit[]
  types?: HitType[]
  typeNav?: 'tabs' | 'side'
  /** first tab that groups every type; "Top results" also tags the view */
  all?: 'All' | 'Top results'
  groupMax?: number
  scopes?: boolean
  facets?: Facet[]
  facetPlace?: 'side' | 'expander'
  chips?: Facet[]
  sort?: SortOpt[]
  pageSize?: number
  pager?: 'numbered' | 'prevnext'
  /** a floating search window over the page, with an AI entry */
  window?: boolean
  subscribe?: string
  /** search runs on a button instead of while typing */
  submit?: string
  /** name for the result list part, e.g. "Document list" */
  listPart?: string
  state?: string
  emptyQuery?: string
  head?: ReactNode
  initialType?: string
  initialFacets?: Record<string, string[]>
}

/* ── matching ─────────────────────────────────────────────────────────── */

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const words = (q: string) => q.trim().toLowerCase().split(/\s+/).filter((t) => t && !t.includes(':'))
const qualifiers = (q: string) => Object.fromEntries(q.trim().split(/\s+/).filter((t) => /^[a-z]+:\S+/i.test(t)).map((t) => [t.split(':')[0].toLowerCase(), t.slice(t.indexOf(':') + 1).toLowerCase()]))
const text = (h: Hit) => [h.title, h.location, h.snippet, ...(h.cells ?? []), ...(h.code ?? []).map((l) => String(l[1]))].join(' ').toLowerCase()
const score = (h: Hit, ws: string[]) => ws.reduce((s, t) => s + (h.title.toLowerCase().includes(t) ? 3 : 0) + (text(h).includes(t) ? 1 : 0), 0) + (h.boost ?? 0)
const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`

/** Marks each query word; weight carries the match as well as the tint. */
export function Hl({ text: t, q }: { text: string; q: string }) {
  const ws = words(q)
  if (!ws.length) return <>{t}</>
  const parts = t.split(new RegExp(`(${ws.map(esc).join('|')})`, 'gi'))
  return (
    <>
      {parts.map((p, i) =>
        ws.includes(p.toLowerCase()) ? (
          <mark key={i} data-part="Highlighted match" className="rounded-xs bg-(--sr-mark) font-semibold text-(--sr-mark-ink)">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/* ── one result ───────────────────────────────────────────────────────── */

function Result({ h, q, mode, icon }: { h: Hit; q: string; mode: Mode; icon?: IconName }) {
  const lead = h.avatar ? (
    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-(--radius-sm) bg-(--muted) text-xs font-semibold text-(--ink-2)">
      {initials(h.avatar)}
    </span>
  ) : h.icon || icon ? (
    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-(--radius-sm) bg-(--muted) text-(--ink-2)">
      <I name={h.icon ?? icon!} size={18} />
    </span>
  ) : null
  return (
    <li data-part="Result item" className="flex gap-3 py-3">
      {lead}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {h.location && <p className="truncate text-xs text-(--ink-3)">{h.location}</p>}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a href="#" onClick={(e) => e.preventDefault()} className={cx('min-w-0 font-semibold text-(--sr-link) text-(length:--sr-title) hover:underline focus-visible:underline', mode === 'compact' && 'inline-flex min-h-11 items-center')}>
            <Hl text={h.title} q={q} />
          </a>
          {h.label && (
            <span data-part="Result label" className="rounded-(--radius-sm) bg-(--muted) px-1.5 py-0.5 text-xs font-medium text-(--ink-2)">
              {h.label}
            </span>
          )}
        </div>
        {h.snippet && (
          <p className="line-clamp-2 text-sm text-(--ink-2)">
            <Hl text={h.snippet} q={q} />
          </p>
        )}
        {h.code && (
          <pre className="overflow-x-auto rounded-(--radius-sm) border border-(--line) bg-(--muted) py-1 text-xs leading-5">
            {h.code.map(([n, line]) => (
              <span key={n} className="flex">
                <span className="w-10 shrink-0 pe-3 text-end text-(--ink-3) select-none">{n}</span>
                <code className="pe-3 whitespace-pre">
                  <Hl text={String(line)} q={q} />
                </code>
              </span>
            ))}
          </pre>
        )}
        {h.meta && <p className="text-xs text-(--ink-3)">{h.meta}</p>}
      </div>
    </li>
  )
}

/** Record rows: TanStack builds one column per HitType column, reading the hit's cells. */
const recordFeatures = tableFeatures({})
const rc = createColumnHelper<typeof recordFeatures, Hit>()
const recordColumns = (names: string[]) => rc.columns(names.map((name, i) => rc.accessor((h) => h.cells?.[i] ?? '', { id: `c${i}`, header: name })))

function RecordTable({ t, hits, q, mode }: { t: HitType; hits: Hit[]; q: string; mode: Mode }) {
  const sig = t.columns!.join('|')
  const columns = useMemo(() => recordColumns(sig.split('|')), [sig])
  const table = useTable({ features: recordFeatures, columns, data: hits, getRowId: (h) => h.id })
  return (
    <div className="overflow-x-auto rounded-(--radius-sm) border border-(--line)">
      <table className="w-full min-w-lg text-sm">
        <thead className="bg-(--muted) text-start text-xs text-(--ink-2)">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} scope="col" className="h-9 px-3 text-start align-middle font-semibold">
                  <table.FlexRender header={h} />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} data-part="Result item" className="h-10 border-t border-(--line)">
              {row.getAllCells().map((cell, i) => (
                <td key={cell.id} className="px-3 align-middle">
                  {i === 0 ? (
                    <a href="#" onClick={(e) => e.preventDefault()} className={cx('font-medium text-(--sr-link) hover:underline', mode === 'compact' && 'inline-flex min-h-11 items-center')}>
                      <Hl text={String(cell.getValue())} q={q} />
                    </a>
                  ) : (
                    <Hl text={String(cell.getValue())} q={q} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── the page ─────────────────────────────────────────────────────────── */

export function SearchResults(p: SearchResultsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1100)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const mode: Mode = w >= 900 ? 'wide' : w >= 640 ? 'medium' : 'compact'

  const start = p.state === 'No results' ? (p.emptyQuery ?? 'zzqx') : p.query
  const firstType = p.initialType ?? (p.all ? 'all' : (p.types?.[0]?.key ?? 'all'))
  const [q, setQ] = useState(start)
  const [draft, setDraft] = useState(start)
  const [type, setType] = useState(firstType)
  const [sel, setSel] = useState<Record<string, string[]>>(p.initialFacets ?? {})
  const [chip, setChip] = useState<Record<string, string>>({})
  const [sortBy, setSortBy] = useState(p.sort?.[0]?.value ?? '')
  const [scope, setScope] = useState('all')
  const [page, setPage] = useState(1)
  const [expander, setExpander] = useState<boolean | null>(null)
  useEffect(() => {
    setQ(start)
    setDraft(start)
    setType(firstType)
    setSel(p.initialFacets ?? {})
    setChip({})
    setPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.state])
  useEffect(() => setPage(1), [q, type, sel, chip, sortBy, scope])

  const loading = p.state === 'Loading'
  const ws = words(q)
  const quals = qualifiers(q)
  const typeOf = (k: string) => p.types?.find((t) => t.key === k)

  /* matches before type and facets, for counts */
  const matched = useMemo(
    () =>
      p.hits.filter(
        (h) =>
          ws.length > 0 &&
          ws.every((t) => text(h).includes(t)) &&
          Object.entries(quals).every(([k, v]) => (h.fields?.[k] ?? '').toLowerCase() === v) &&
          Object.entries(chip).every(([k, v]) => !v || h.fields?.[k] === v) &&
          (scope === 'all' || h.type === scope),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [p.hits, q, chip, scope],
  )
  const faceted = matched.filter((h) => (p.facets ?? []).filter((f) => !f.qualifier).every((f) => !(sel[f.key] ?? []).length || (sel[f.key] ?? []).includes(h.fields?.[f.key] ?? '')))
  const count = (k: string) => faceted.filter((h) => h.type === k).length
  const sorter = p.sort?.find((s) => s.value === sortBy)?.by ?? ((a: Hit, b: Hit) => score(b, ws) - score(a, ws))
  const inType = (type === 'all' ? faceted : faceted.filter((h) => h.type === type)).slice().sort(sorter)
  const size = p.pageSize ?? 10
  const pages = Math.max(1, Math.ceil(inType.length / size))
  const shown = inType.slice((page - 1) * size, page * size)
  const total = type === 'all' ? faceted.length : inType.length

  const setQualifier = (key: string, value: string | null) => {
    const rest = q
      .trim()
      .split(/\s+/)
      .filter((t) => !t.toLowerCase().startsWith(`${key.toLowerCase()}:`))
    const next = [...rest, ...(value ? [`${key}:${value}`] : [])].join(' ')
    setQ(next)
    setDraft(next)
  }

  /* ── parts ── */

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setQ(draft)
  }
  const queryBar = (
    <form role="search" onSubmit={submit} data-part="Query bar" className={cx('flex items-center gap-2', p.window ? 'h-14 border-b border-(--line) px-3' : '')}>
      {p.scopes && p.types && (
        <span data-part="Scope selector" className="contents">
          <Select value={scope} onValueChange={(v: string | null) => v && setScope(v)}>
            <SelectTrigger aria-label="Search in" data-dt-target="" className="h-(--sr-control) w-36 shrink-0 gap-2 rounded-(--sr-field-radius) px-3 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {p.types.map((t) => (
                <SelectItem key={t.key} value={t.key}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </span>
      )}
      <label className="relative flex min-w-0 flex-1 items-center">
        <I name="search" size={16} className="pointer-events-none absolute start-3 text-(--ink-3)" />
        <Input
          type="search"
          aria-label={p.label}
          placeholder={p.label}
          value={p.submit ? draft : q}
          onChange={(e) => (p.submit ? setDraft(e.currentTarget.value) : (setQ(e.currentTarget.value), setDraft(e.currentTarget.value)))}
          className={cx('h-(--sr-control) w-full ps-10 text-sm', p.window ? 'border-0 bg-transparent text-base shadow-none' : 'rounded-(--sr-field-radius)')}
        />
      </label>
      {(p.submit ? draft : q) && !p.submit && (
        <IconBtn label="Clear search" icon="x" data-dt-target="" onClick={() => (setQ(''), setDraft(''))} />
      )}
      {p.submit && (
        <Btn type="submit" variant="primary" data-dt-target="" className="h-(--sr-control) shrink-0 rounded-(--sr-field-radius) bg-(--sr-submit)! px-4 text-(--sr-submit-ink)!">
          {p.submit}
        </Btn>
      )}
    </form>
  )

  const countLine = (
    <p data-part="Result count" role="status" className="text-sm text-(--ink-2)">
      {loading ? 'Searching…' : total ? `${plural(total, 'result')} for “${q}”` : `No results for “${q}”`}
    </p>
  )

  const sortMenu = p.sort && (
    <span data-part="Sort menu" className="flex shrink-0 items-center gap-2 text-sm text-(--ink-2)">
      {mode !== 'compact' && <span aria-hidden="true">Sort by</span>}
      <Select value={sortBy} onValueChange={(v: string | null) => v && setSortBy(v)}>
        <SelectTrigger aria-label="Sort by" data-dt-target="" className="h-(--sr-control) min-w-36 gap-2 rounded-(--sr-field-radius) px-3 text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {p.sort.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </span>
  )

  const typeList = p.types && [...(p.all ? [{ key: 'all', label: p.all } as HitType] : []), ...p.types]
  const side = p.typeNav === 'side' && mode !== 'compact'
  const typeSwitcher = typeList && (
    <Tabs value={type} onValueChange={(v: string | null) => v && setType(v)} orientation={side ? 'vertical' : 'horizontal'}>
      <TabsList
        data-part="Type switcher"
        aria-label="Result types"
        className={cx(side ? 'flex! w-full flex-col gap-0.5 border-0! bg-transparent! p-0! shadow-none!' : 'flex gap-1 overflow-x-auto border-b border-(--line)', !side && mode === 'compact' && '-mx-1 px-1')}
      >
        {typeList.map((t) => {
          const n = t.key === 'all' ? faceted.length : count(t.key)
          return (
            <TabsTab
              key={t.key}
              value={t.key}
              data-nav-plain=""
              className={cx(
                'group flex shrink-0 items-center gap-2 text-sm whitespace-nowrap text-(--ink-2) hover:text-(--ink)',
                side
                  ? 'h-9 justify-start! rounded-(--radius-sm) px-2 text-start hover:bg-(--muted) data-selected:bg-(--sr-tab-sel) data-selected:font-semibold data-selected:text-(--ink)'
                  : 'h-(--sr-tab) border-b-2 border-transparent px-2 data-selected:border-(--sr-tab-line) data-selected:font-semibold data-selected:text-(--ink)',
              )}
            >
              {t.icon && <I name={t.icon} size={16} />}
              <span className={side ? 'flex-1' : undefined}>{t.label}</span>
              {!loading && <span className="rounded-full bg-(--muted) px-1.5 text-xs text-(--ink-2) tabular-nums">{n}</span>}
            </TabsTab>
          )
        })}
      </TabsList>
    </Tabs>
  )

  const facetCounts = (f: Facet, o: string) => matched.filter((h) => h.fields?.[f.key] === o).length
  const facetBody = (p.facets ?? []).map((f) =>
    f.qualifier ? (
      <div key={f.key} className="flex flex-col gap-0.5">
        <h3 className="px-2 pb-1 text-xs font-semibold text-(--ink-3)">{f.label}</h3>
        {f.options.map((o) => {
          const on = quals[f.key.toLowerCase()] === o.toLowerCase()
          return (
            <Btn
              key={o}
              variant="ghost"
              size="sm"
              aria-pressed={on}
              data-dt-target=""
              onClick={() => setQualifier(f.key, on ? null : o)}
              className={cx('w-full justify-between! rounded-(--radius-sm) px-2 font-normal', on && 'bg-(--sr-tab-sel) font-semibold')}
            >
              <span>{o}</span>
              <span className="text-xs text-(--ink-3) tabular-nums">{p.hits.filter((h) => ws.every((t) => text(h).includes(t)) && h.fields?.[f.key] === o).length}</span>
            </Btn>
          )
        })}
      </div>
    ) : (
      <fieldset key={f.key} className="flex flex-col gap-0.5">
        <legend className="px-2 pb-1 text-sm font-semibold">{f.label}</legend>
        <CheckboxGroup aria-label={f.label} value={sel[f.key] ?? []} onValueChange={(v: string[]) => setSel((s) => ({ ...s, [f.key]: v }))} className="flex flex-col">
          {f.options.map((o) => (
            <label key={o} className="flex min-h-(--sr-option) cursor-pointer items-center gap-2.5 rounded-(--radius-sm) px-2 text-sm hover:bg-(--muted)">
              <Checkbox value={o} data-dt-check="">
                <CheckboxIndicator>
                  <I name="check" size={12} strokeWidth={2.5} />
                </CheckboxIndicator>
              </Checkbox>
              <span className="flex-1">{o}</span>
              <span className="text-xs text-(--ink-3) tabular-nums">{facetCounts(f, o)}</span>
            </label>
          ))}
        </CheckboxGroup>
      </fieldset>
    ),
  )
  const chosen = Object.values(sel).flat().length
  const facetPanel =
    p.facets &&
    (p.facetPlace === 'expander' ? (
      <Collapsible open={expander ?? mode !== 'compact'} onOpenChange={(o: boolean) => setExpander(o)} data-part="Refine panel" className="rounded-(--radius-sm) border border-(--line) bg-(--sr-panel)">
        <CollapsibleTrigger data-nav-plain="" className="flex! h-11! w-full items-center gap-2 px-3! text-sm font-semibold text-(--sr-link)">
          <I name="chevronDown" size={16} className="transition-transform duration-150 motion-reduce:transition-none [[data-panel-open]>&]:rotate-180" />
          Filter and sort
          {chosen > 0 && <span className="text-(--ink-2)">({chosen} selected)</span>}
        </CollapsibleTrigger>
        <CollapsiblePanel className="flex flex-col gap-4 border-t border-(--line) p-3">
          {sortMenu}
          {facetBody}
        </CollapsiblePanel>
      </Collapsible>
    ) : mode === 'compact' ? (
      <Popover>
        <span className="relative inline-flex">
          <PopoverTrigger data-part="Refine panel" data-nav-plain="" data-dt-target="" className="inline-flex! h-(--sr-control)! items-center gap-2 rounded-(--sr-field-radius) border border-(--line-strong) px-3! text-sm">
            <I name="filter" size={16} />
            Filters{chosen > 0 && ` (${chosen})`}
          </PopoverTrigger>
          <PopoverContent inline aria-label="Filters" className="absolute start-0 top-full z-30 mt-1 flex max-h-96 w-72 max-w-none flex-col gap-4 overflow-y-auto rounded-(--radius) border border-(--line) bg-(--surface) p-3 shadow-(--shadow-pop)">
            {facetBody}
          </PopoverContent>
        </span>
      </Popover>
    ) : null)
  const sidePanel =
    p.facets && p.facetPlace !== 'expander' && mode !== 'compact' ? (
      <aside data-part={p.typeNav === 'side' ? undefined : 'Refine panel'} aria-label="Refine results" className="flex w-56 shrink-0 flex-col gap-5">
        {p.typeNav === 'side' && typeSwitcher}
        <div data-part={p.typeNav === 'side' ? 'Refine panel' : undefined} className="flex flex-col gap-5">
          {facetBody}
        </div>
      </aside>
    ) : p.typeNav === 'side' && mode !== 'compact' ? (
      <aside aria-label="Result types" className="w-52 shrink-0">
        {typeSwitcher}
      </aside>
    ) : null

  const chipRow = p.chips && (
    <div data-part="Refine panel" className="flex flex-wrap items-center gap-2">
      {p.chips.map((c) => (
        <Menu key={c.key}>
          <MenuTrigger
            data-nav-plain=""
            data-dt-target=""
            aria-label={`${c.label}${chip[c.key] ? `: ${chip[c.key]}` : ''}`}
            className={cx('inline-flex! h-(--sr-chip)! items-center gap-1 rounded-(--sr-chip-radius) border px-3! text-sm', chip[c.key] ? 'border-(--sr-chip-on) bg-(--sr-chip-on-bg) text-(--ink)' : 'border-(--line-strong) text-(--ink-2) hover:bg-(--muted)')}
          >
            <span className="whitespace-nowrap">{chip[c.key] ? `${c.label}: ${chip[c.key]}` : c.label}</span>
            <I name="chevronDown" size={14} />
          </MenuTrigger>
          <MenuContent className="min-w-48">
            <MenuRadioGroup value={chip[c.key] ?? ''} onValueChange={(v: string | null) => setChip((s) => ({ ...s, [c.key]: v ?? '' }))}>
              {['', ...c.options].map((o) => (
                <MenuRadioItem key={o || 'any'} value={o}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  {o || `Any ${c.label.toLowerCase()}`}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      ))}
    </div>
  )

  const list = (hits: Hit[], part?: string) => (
    <ul data-part={part} data-wire="content" className="flex flex-col divide-y divide-(--line)">
      {hits.map((h) => (
        <Result key={h.id} h={h} q={q} mode={mode} icon={typeOf(h.type)?.icon} />
      ))}
    </ul>
  )

  const groups = type === 'all' && p.all && typeList && (
    <div data-part={p.all === 'Top results' ? 'Top results' : undefined} className="flex flex-col gap-6">
      {p.types!.map((t) => {
        const hs = faceted
          .filter((h) => h.type === t.key)
          .sort(sorter)
        if (!hs.length) return null
        return (
          <section key={t.key} data-part="Result group" aria-label={t.label} className="flex flex-col gap-2">
            <header className="flex items-center gap-2">
              {t.icon && <I name={t.icon} size={16} className="text-(--ink-3)" />}
              <h3 className="text-sm font-semibold">
                {t.label} <span className="font-normal text-(--ink-3)">({hs.length})</span>
              </h3>
              {hs.length > (p.groupMax ?? 3) && (
                <Btn variant="ghost" size="sm" data-dt-target="" className="ms-auto text-(--sr-link)" onClick={() => setType(t.key)}>
                  See all {hs.length}
                </Btn>
              )}
            </header>
            {t.columns ? <RecordTable t={t} hits={hs.slice(0, p.groupMax ?? 3)} q={q} mode={mode} /> : list(hs.slice(0, p.groupMax ?? 3))}
          </section>
        )
      })}
    </div>
  )

  const typeCols = typeOf(type)?.columns
  const body = loading ? (
    <ul aria-busy="true" aria-label="Loading results" className="flex flex-col divide-y divide-(--line)">
      {Array.from({ length: 5 }, (_, i) => (
        <li key={i} className="flex flex-col gap-2 py-3">
          <span className="h-3 w-1/4 rounded-full bg-(--muted) motion-safe:animate-pulse" />
          <span className="h-4 w-1/2 rounded-full bg-(--muted) motion-safe:animate-pulse" />
          <span className="h-3 w-4/5 rounded-full bg-(--muted) motion-safe:animate-pulse" />
        </li>
      ))}
    </ul>
  ) : total === 0 ? (
    <div className="flex flex-col items-start gap-2 py-8 text-sm text-(--ink-2)">
      <p className="text-base font-semibold text-(--ink)">No results for “{q}”</p>
      <p>Check the spelling, use fewer words, or clear a filter.</p>
      {(chosen > 0 || Object.values(chip).some(Boolean)) && (
        <Btn size="sm" variant="outline" onClick={() => (setSel({}), setChip({}))}>
          Clear filters
        </Btn>
      )}
    </div>
  ) : groups ? (
    groups
  ) : typeCols ? (
    <RecordTable t={typeOf(type)!} hits={shown} q={q} mode={mode} />
  ) : (
    list(shown, p.listPart)
  )

  const pager =
    p.pager && !loading && pages > 1 && !(type === 'all' && p.all) ? (
      <Pagination data-part="Pagination" aria-label="Result pages" total={inType.length} pageSize={size} page={page} onPageChange={(n) => setPage(n)}>
        {p.pager === 'prevnext' ? (
          <PaginationList className="flex flex-col gap-3 pt-2">
            {() => (
              <>
                {page > 1 && (
                  <PaginationItem>
                    <PaginationPrevious data-nav-plain="" className="inline-flex min-h-11 flex-col items-start text-(--sr-link)">
                      <span className="flex items-center gap-2 font-semibold underline">
                        <I name="arrowLeft" size={16} />
                        Previous page
                      </span>
                      <span className="ps-6 text-sm">
                        {page - 1} of {pages}
                      </span>
                    </PaginationPrevious>
                  </PaginationItem>
                )}
                {page < pages && (
                  <PaginationItem>
                    <PaginationNext data-nav-plain="" className="inline-flex min-h-11 flex-col items-start text-(--sr-link)">
                      <span className="flex items-center gap-2 font-semibold underline">
                        Next page
                        <I name="arrowRight" size={16} />
                      </span>
                      <span className="text-sm">
                        {page + 1} of {pages}
                      </span>
                    </PaginationNext>
                  </PaginationItem>
                )}
              </>
            )}
          </PaginationList>
        ) : (
          <PaginationList className="flex items-center gap-1 pt-2">
            {({ items }) => (
              <>
                <PaginationItem>
                  <PaginationPrevious data-nav-plain="" data-dt-target="" className="inline-flex h-9 min-w-9 items-center justify-center rounded-(--radius-sm) hover:bg-(--muted) data-disabled:opacity-40">
                    <I name="chevronLeft" size={16} />
                    <span className="sr-only">Previous</span>
                  </PaginationPrevious>
                </PaginationItem>
                {items.map((item) => (
                  <PaginationItem key={item}>
                    {typeof item === 'number' ? (
                      <PaginationLink page={item} data-nav-plain="" data-dt-target="" className="inline-grid h-9 min-w-9 place-items-center rounded-(--radius-sm) text-sm hover:bg-(--muted) aria-current:bg-(--sr-tab-sel) aria-current:font-semibold" />
                    ) : (
                      <PaginationEllipsis className="px-1 text-(--ink-3)">…</PaginationEllipsis>
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext data-nav-plain="" data-dt-target="" className="inline-flex h-9 min-w-9 items-center justify-center rounded-(--radius-sm) hover:bg-(--muted) data-disabled:opacity-40">
                    <I name="chevronRight" size={16} />
                    <span className="sr-only">Next</span>
                  </PaginationNext>
                </PaginationItem>
              </>
            )}
          </PaginationList>
        )}
      </Pagination>
    ) : null

  const subscribe = p.subscribe && (
    <a href="#" onClick={(e) => e.preventDefault()} data-part="Email subscription" className="inline-flex min-h-11 items-center gap-2 text-sm text-(--sr-link) underline">
      <I name="mail" size={16} />
      {p.subscribe}
    </a>
  )

  const resultsColumn = (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      {(p.typeNav !== 'side' || mode === 'compact') && typeSwitcher}
      {chipRow}
      {p.facetPlace === 'expander' && facetPanel}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {countLine}
        <span className="flex items-center gap-2">
          {mode === 'compact' && p.facetPlace !== 'expander' && facetPanel}
          {p.facetPlace !== 'expander' && sortMenu}
        </span>
      </div>
      {body}
      {pager}
      {subscribe}
    </div>
  )

  return (
    <div ref={ref} data-skin={p.skin} data-mode={mode} className="relative isolate flex h-full w-full flex-col overflow-hidden bg-(--sr-page) text-(--ink)">
      {p.window ? (
        <div className="relative flex min-h-0 flex-1 justify-center bg-(--sr-scrim) p-4">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-6 flex flex-col gap-3 opacity-60">
            {p.head}
          </div>
          <div data-part="Search window" role="dialog" aria-label="Search" className="relative z-10 flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-(--radius) border border-(--line) bg-(--surface) shadow-(--shadow-pop)">
            {queryBar}
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 py-3">
              <Btn data-part="AI search entry" variant="ghost" data-dt-target="" className="justify-start gap-2 rounded-(--radius-sm) px-2 text-sm">
                <I name="sparkle" size={16} className="text-(--accent)" />
                <span>
                  Ask AI about <span className="font-semibold">“{q}”</span>
                </span>
              </Btn>
              {resultsColumn}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {p.head}
          <div className={cx('flex flex-col gap-4', mode === 'compact' ? 'p-3' : 'p-5')}>
            {queryBar}
            <div className="flex gap-6">
              {sidePanel}
              {resultsColumn}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
