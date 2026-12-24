/**
 * Filters: the ui-sdk filter layouts behind every filters example. They share one state hook (applied filters, search,
 * sort) that narrows the rows and hands them to `results` (usually a DataTable). Each layout is its own export:
 * - FiltersBar: search, removable pills, Add filter, Clear all; with `views` it adds saved-view tabs, sort and Save as.
 * - FiltersPanel: facet groups in a column beside the results, optionally batched behind "Apply filters".
 * - FiltersConditions: "Where field operator value" rows joined by And or Or, with nested groups, in a popover.
 * - FiltersMenu: a type-ahead filter menu (Command) and pills that read as sentences with an editable operator.
 * - FiltersSheet: filter chips under search, and every facet in a modal bottom sheet.
 * Below 640px the panel becomes a drawer and popovers span the frame.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList, CommandPage } from '@ui-sdk/react/command'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Btn, I, INLINE, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import type { Row } from '../data-table/rows'
import { useExampleTable } from './useExampleTable'
import '../skins/_base.css'

export type Facet = {
  key: string
  label: string
  options: string[]
  icon?: IconName
  /** how the condition builder treats it */
  type?: 'select' | 'tags' | 'text' | 'number'
  /** for bucketed options such as "Under $100" */
  match?: (row: Row, option: string) => boolean
  /** shown as a one-tap chip in the sheet layout */
  quick?: boolean
}
/** facet key → chosen values; values in one facet are OR, facets are AND */
export type Applied = Record<string, string[]>
export type View = { name: string; applied: Applied }
export type Cond = { id: string; field: string; op: string; value: string }
export type CondGroup = { id: string; conj: 'and' | 'or'; items: (Cond | CondGroup)[] }

type Mode = 'wide' | 'medium' | 'compact'

export type FiltersProps = {
  skin: string
  rows: Row[]
  facets: Facet[]
  /** what the rows are, singular and plural: ['order', 'orders'] */
  noun: [string, string]
  results: (rows: Row[]) => ReactNode
  initial?: Applied
  /** Filtered (default), Unfiltered or Open (the main popover or sheet shown open) */
  state?: string
  search?: string
  /** saved-view tabs (bar) */
  views?: View[]
  /** sort options (bar with views): label and row key */
  sort?: { label: string; key: string; desc?: boolean }[]
  /** changes wait for an Apply button (panel, sheet) */
  apply?: boolean
  conditions?: CondGroup
  /** page heading above the filters */
  head?: ReactNode
  /** extra controls at the end of the menu layout's header */
  tools?: ReactNode
}

/* ── Matching ────────────────────────────────────────────────────────── */

const hit = (row: Row, f: Facet, option: string) =>
  f.match
    ? f.match(row, option)
    : String(row[f.key] ?? '')
        .split(', ')
        .includes(option)
const passes = (row: Row, facets: Facet[], applied: Applied, negated: string[] = []) =>
  facets.every((f) => {
    const vals = applied[f.key] ?? []
    if (!vals.length) return true
    const any = vals.some((v) => hit(row, f, v))
    return negated.includes(f.key) ? !any : any
  })
const searched = (row: Row, q: string) => !q || Object.values(row).some((v) => String(v).toLowerCase().includes(q.toLowerCase()))

const isGroup = (x: Cond | CondGroup): x is CondGroup => 'items' in x
const OPS: Record<NonNullable<Facet['type']>, string[]> = {
  select: ['is', 'is not'],
  tags: ['has any of', 'has none of'],
  text: ['contains', 'does not contain', 'is empty'],
  number: ['=', '>', '<'],
}
function testCond(row: Row, c: Cond) {
  const v = String(row[c.field] ?? '')
  const n = Number(v)
  switch (c.op) {
    case 'is':
      return v === c.value
    case 'is not':
      return v !== c.value
    case 'has any of':
      return v.split(', ').includes(c.value)
    case 'has none of':
      return !v.split(', ').includes(c.value)
    case 'contains':
      return v.toLowerCase().includes(c.value.toLowerCase())
    case 'does not contain':
      return !v.toLowerCase().includes(c.value.toLowerCase())
    case 'is empty':
      return !v
    case '=':
      return n === Number(c.value)
    case '>':
      return n > Number(c.value)
    case '<':
      return n < Number(c.value)
    default:
      return true
  }
}
const testGroup = (row: Row, g: CondGroup): boolean =>
  !g.items.length || (g.conj === 'and' ? g.items.every((x) => (isGroup(x) ? testGroup(row, x) : testCond(row, x))) : g.items.some((x) => (isGroup(x) ? testGroup(row, x) : testCond(row, x))))
const leafCount = (g: CondGroup): number => g.items.reduce((n, x) => n + (isGroup(x) ? leafCount(x) : 1), 0)
const fieldCount = (g: CondGroup): number => new Set(g.items.flatMap((x) => (isGroup(x) ? [`g${x.id}`] : [x.field]))).size

let uid = 0
const nextId = () => `c${++uid}`

/* ── Width ───────────────────────────────────────────────────────────── */

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1100)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(el.offsetWidth)
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const mode: Mode = w >= 900 ? 'wide' : w >= 640 ? 'medium' : 'compact'
  return [ref, mode] as const
}

/* ── Small parts ─────────────────────────────────────────────────────── */

function Count({ shown, total, noun }: { shown: number; total: number; noun: [string, string] }) {
  return (
    <p data-part="Result count" aria-live="polite" className="text-sm whitespace-nowrap text-(--ink-3)">
      {shown === total ? `${total} ${total === 1 ? noun[0] : noun[1]}` : `${shown} of ${total} ${noun[1]}`}
    </p>
  )
}

function SearchField({ label, value, onChange, part = 'Search field', className }: { label: string; value: string; onChange: (v: string) => void; part?: string; className?: string }) {
  return (
    <label data-part={part} className={cx('relative flex items-center', className)}>
      <I name="search" size={16} className="pointer-events-none absolute start-3 text-(--ink-3)" />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
        className="h-(--ft-control) w-full rounded-(--ft-field-radius) ps-9 text-sm"
      />
    </label>
  )
}

/** Checkbox list for one facet, with how many rows each option would show. */
function Checks({ facet, value, onChange, counts }: { facet: Facet; value: string[]; onChange: (v: string[]) => void; counts?: (o: string) => number }) {
  return (
    <CheckboxGroup aria-label={facet.label} value={value} onValueChange={(v: string[]) => onChange(v)} className="flex flex-col">
      {facet.options.map((o) => (
        <label key={o} className="flex min-h-(--ft-option) cursor-pointer items-center gap-2.5 rounded-(--radius-sm) px-2 text-sm hover:bg-(--ft-hover)">
          <Checkbox value={o} data-dt-check="">
            <CheckboxIndicator>
              <I name="check" size={12} strokeWidth={2.5} />
            </CheckboxIndicator>
          </Checkbox>
          <span className="flex-1">{o}</span>
          {counts && <span className="text-xs text-(--ink-3) tabular-nums">{counts(o)}</span>}
        </label>
      ))}
    </CheckboxGroup>
  )
}

/** Applied filter as a pill: "Label: value" edits its values in a popover; the square × removes it. */
function Pill({
  facet,
  values,
  onChange,
  onRemove,
  open,
  onOpenChange,
}: {
  facet: Facet
  values: string[]
  onChange: (v: string[]) => void
  onRemove: () => void
  open?: boolean
  onOpenChange?: (o: boolean) => void
}) {
  const text = values.length ? values.join(', ') : 'any'
  return (
    <span
      data-part="Applied filter pills"
      className="relative inline-flex h-(--ft-control) max-w-full min-w-0 items-stretch rounded-(--ft-pill-radius) border border-(--ft-pill-line) bg-(--ft-pill-bg) text-sm text-(--ft-pill-ink)"
    >
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger
          data-nav-plain=""
          title={`${facet.label}: ${text}`}
          className="flex! h-full! min-w-0 items-center gap-1 rounded-s-(--ft-pill-radius) ps-3! pe-1.5! hover:bg-(--ft-hover)"
        >
          <span className="shrink-0 font-medium">{facet.label}:</span>
          <span className="max-w-48 min-w-0 truncate">{text}</span>
        </PopoverTrigger>
        <PopoverContent inline className="absolute start-0 top-full z-30 mt-1 w-60 rounded-(--radius) border border-(--line) bg-(--surface) p-2 shadow-(--shadow-pop)">
          <p className="px-2 pt-1 pb-2 text-xs font-medium text-(--ink-3)">{facet.label}</p>
          <Checks facet={facet} value={values} onChange={onChange} />
        </PopoverContent>
      </Popover>
      <button type="button"
        data-nav-plain=""
        data-dt-target=""
        aria-label={`Remove ${facet.label} filter`}
        onClick={onRemove}
        className="grid! aspect-square h-full! shrink-0 place-items-center rounded-e-(--ft-pill-radius) hover:bg-(--ft-hover)"
      >
        <I name="x" size={14} />
      </button>
    </span>
  )
}

/** What the results area shows when nothing matches: say so, and offer the one fix. */
function NoMatch({ noun, onClear }: { noun: [string, string]; onClear: () => void }) {
  return (
    <div data-part="Empty results" className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
      <I name="search" size={24} className="text-(--ink-3)" />
      <p className="text-sm font-medium text-(--ink)">No {noun[1]} match these filters</p>
      <p className="-mt-2 text-sm text-(--ink-3)">Remove a filter or change the search.</p>
      <Btn size="sm" onClick={onClear}>
        Clear all filters
      </Btn>
    </div>
  )
}

/* ── Shared state ────────────────────────────────────────────────────── */

/** State every layout shares: applied filters, a draft for Apply-style layouts, search, sort and the main popover or sheet. */
function useFilters(p: FiltersProps, match?: (row: Row) => boolean) {
  const { facets, rows, state } = p
  const [ref, mode] = useWidth()
  const start = state === 'Unfiltered' ? {} : (p.initial ?? {})
  const [applied, setApplied] = useState<Applied>(start)
  const [draft, setDraft] = useState<Applied>(start)
  const [negated, setNegated] = useState<string[]>([])
  const [main, setMain] = useState(state === 'Open')
  const [sortBy, setSortByState] = useState(p.sort?.[0]?.label ?? '')
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const s = state === 'Unfiltered' ? {} : (p.initial ?? {})
    setApplied(s)
    setDraft(s)
    setMain(state === 'Open')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  // TanStack Table (useExampleTable) runs the search, the sort and the facet or condition match.
  const where = useCallback((r: Row) => (match ? match(r) : passes(r, facets, applied, negated)), [match, facets, applied, negated])
  const sortOf = (label: string) => {
    const d = p.sort?.find((x) => x.label === label)
    return d ? ({ key: d.key, dir: d.desc ? 'descending' : 'ascending' } as const) : null
  }
  const t = useExampleTable(rows, { where, sort: sortOf(sortBy) })
  const { query, setQuery, shown } = t
  const setSortBy = (label: string) => {
    setSortByState(label)
    t.setSort(sortOf(label))
  }
  const countFor = (source: Applied) => (f: Facet) => (o: string) => rows.filter((r) => searched(r, query) && passes(r, facets, { ...source, [f.key]: [o] })).length
  const active = facets.filter((f) => (applied[f.key] ?? []).length)
  const setFacet = (key: string, v: string[]) => setApplied((a) => ({ ...a, [key]: v }))
  const remove = (key: string) => {
    setApplied(({ [key]: _gone, ...rest }) => rest)
    setNegated((n) => n.filter((k) => k !== key))
  }
  const clearAll = () => {
    setApplied({})
    setDraft({})
    setNegated([])
    setQuery('')
  }
  /** the results, or a clear empty state when nothing matches */
  const results = shown.length || !rows.length ? p.results(shown) : <NoMatch noun={p.noun} onClear={clearAll} />
  const total = Object.values(applied).reduce((n, v) => n + v.length, 0)
  const draftTotal = Object.values(draft).reduce((n, v) => n + v.length, 0)
  const draftShown = rows.filter((r) => searched(r, query) && passes(r, facets, draft)).length

  return {
    ref,
    mode,
    applied,
    setApplied,
    draft,
    setDraft,
    negated,
    setNegated,
    query,
    setQuery,
    main,
    setMain,
    sortBy,
    setSortBy,
    opener,
    shown,
    countFor,
    active,
    setFacet,
    remove,
    clearAll,
    results,
    total,
    draftTotal,
    draftShown,
  }
}
type FiltersState = ReturnType<typeof useFilters>

/** The outer frame: skin, width mode and a size container for the popovers. */
function Frame({ f, skin, children }: { f: FiltersState; skin: string; children: ReactNode }) {
  return (
    <div ref={f.ref} data-skin={skin} data-mode={f.mode} className="relative isolate flex h-full w-full flex-col overflow-hidden bg-(--ft-page) text-(--ink) [container-type:size]">
      {children}
    </div>
  )
}

function ClearAll({ show, onClear }: { show: boolean; onClear: () => void }) {
  if (!show) return null
  return (
    <button type="button"
      data-part="Clear all"
      data-nav-plain=""
      onClick={onClear}
      className="inline-flex! h-(--ft-control)! items-center rounded-(--radius-sm) px-2! text-sm font-medium text-(--ft-link) hover:underline"
    >
      Clear all
    </button>
  )
}

/* ── Layouts ─────────────────────────────────────────────────────────── */

/** Bar: search, removable pills, Add filter and Clear all; with `views`, saved-view tabs, sort and Save as. */
export function FiltersBar(p: FiltersProps) {
  const { facets, rows, noun } = p
  const f = useFilters(p)
  const { mode, applied, setApplied, query, setQuery, sortBy, setSortBy, shown, setFacet, remove, clearAll, total } = f
  const [openPill, setOpenPill] = useState<string | null>(null)
  const [views, setViews] = useState(p.views)
  const [view, setView] = useState(p.views?.[0]?.name ?? '')
  // Save as and + both add a view tab; Save as keeps the current filters, + starts from none.
  const addView = (name: string, from: Applied) => {
    setViews((v) => [...(v ?? []), { name, applied: from }])
    setView(name)
    setApplied(from)
    setFiltering(true)
  }
  const nextName = (base: string) => {
    let n = 1
    while (views?.some((v) => v.name === `${base} ${n}`)) n++
    return `${base} ${n}`
  }
  const [filtering, setFiltering] = useState(p.state !== 'Unfiltered')
  useEffect(() => setFiltering(p.state !== 'Unfiltered'), [p.state])
  const addFilter = (label = 'Add filter') => (
    <Menu
      onAction={(key) => {
        setApplied((a) => ({ ...a, [String(key)]: a[String(key)] ?? [] }))
        setOpenPill(String(key))
      }}
    >
      <MenuTrigger
        data-part="Add filter"
        data-nav-plain=""
        className="inline-flex! h-(--ft-control)! items-center gap-1.5 rounded-(--ft-pill-radius) border border-dashed border-(--ft-pill-line) px-3! text-sm text-(--ink-2) hover:bg-(--ft-hover) hover:text-(--ink)"
      >
        {label}
        <I name="plus" size={14} />
      </MenuTrigger>
      <MenuContent className="min-w-48">
        {facets
          .filter((f) => !(f.key in applied))
          .map((f) => (
            <MenuItem key={f.key} value={f.key}>
              {f.icon && <I name={f.icon} size={16} />}
              {f.label}
            </MenuItem>
          ))}
      </MenuContent>
    </Menu>
  )
  const pills = Object.keys(applied).map((key) => {
    const f = facets.find((x) => x.key === key)!
    return (
      <Pill
        key={key}
        facet={f}
        values={applied[key]}
        onChange={(v) => setFacet(key, v)}
        onRemove={() => remove(key)}
        open={openPill === key}
        onOpenChange={(o) => {
          setOpenPill(o ? key : null)
          if (!o && !(applied[key] ?? []).length) remove(key)
        }}
      />
    )
  })
  const clearBtn = <ClearAll show={total > 0 || !!query} onClear={clearAll} />
  const changed = views && JSON.stringify(applied) !== JSON.stringify(views.find((v) => v.name === view)?.applied ?? {})
  return (
    <Frame f={f} skin={p.skin}>
      <>
        {p.views && (
          <div className="flex h-(--ft-tabs) shrink-0 items-center gap-1 border-b border-(--line) bg-(--ft-bar-bg) px-3">
            <Tabs
              value={view}
              onValueChange={(v: string | null) => {
                if (!v) return
                setView(v)
                setApplied(views!.find((x) => x.name === v)?.applied ?? {})
              }}
              className="min-w-0 flex-1"
            >
              <TabsList data-part="Saved view tabs" aria-label="Saved views" className="flex h-(--ft-tabs) items-center gap-1 overflow-x-auto">
                {views!.map((v) => (
                  <TabsTab
                    key={v.name}
                    value={v.name}
                    data-nav-plain=""
                    className="h-(--ft-control)! shrink-0 rounded-(--radius-sm) px-3! text-sm font-medium whitespace-nowrap text-(--ink-2) hover:bg-(--ft-hover) data-selected:bg-(--ft-tab-sel) data-selected:text-(--ink)"
                  >
                    {v.name}
                  </TabsTab>
                ))}
              </TabsList>
            </Tabs>
            <IconBtn label="Create view" icon="plus" data-dt-target="" onClick={() => addView(nextName('View'), {})} />
            <IconBtn
              label={filtering ? 'Hide search and filters' : 'Search and filter'}
              icon="filter"
              aria-pressed={filtering}
              shortcut="F"
              data-dt-target=""
              onClick={() => setFiltering((f) => !f)}
              className="border-(--line)!"
            />
            {p.sort && (
              <Menu>
                <MenuTrigger
                  data-part="Sort button"
                  data-dt-target=""
                  aria-label={`Sort, by ${sortBy}`}
                  data-nav-plain=""
                  className="grid size-8! place-items-center rounded-(--radius-sm) text-(--ink-2) hover:bg-(--ft-hover)"
                >
                  <I name="sort" size={16} />
                </MenuTrigger>
                <MenuContent className="min-w-48">
                  <MenuRadioGroup name="sort" value={sortBy} onValueChange={(v: string | null) => v && setSortBy(v)}>
                    {p.sort.map((s) => (
                      <MenuRadioItem key={s.label} value={s.label}>
                        <MenuItemIndicator keepMounted>
                          <I name="check" size={14} />
                        </MenuItemIndicator>
                        {s.label}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>
            )}
          </div>
        )}
        {(filtering || !p.views) && (
          <div className="flex shrink-0 flex-col gap-2 border-b border-(--line) bg-(--ft-bar-bg) px-3 py-2.5">
            <div className="flex items-center gap-2">
              <SearchField label={p.search ?? `Search ${noun[1]}`} value={query} onChange={setQuery} className={cx('min-w-0', p.views || mode !== 'wide' ? 'flex-1' : 'w-72')} />
              {!p.views && mode === 'wide' && (
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  {pills}
                  {addFilter()}
                  {clearBtn}
                </div>
              )}
              {!p.views && <Count shown={shown.length} total={rows.length} noun={noun} />}
              {p.views && (
                <>
                  <Btn
                    size="sm"
                    variant="ghost"
                    className="h-(--ft-control)!"
                    onClick={() => {
                      setApplied(views!.find((v) => v.name === view)?.applied ?? {})
                      setQuery('')
                      setFiltering(false)
                    }}
                  >
                    Cancel
                  </Btn>
                  <Btn size="sm" disabled={!changed} onClick={() => addView(nextName('Custom view'), applied)} className="h-(--ft-control)!">
                    Save as
                  </Btn>
                </>
              )}
            </div>
            {(p.views || mode !== 'wide') && (
              <div className="flex flex-wrap items-center gap-2">
                {pills}
                {addFilter()}
                {clearBtn}
                {p.views && (
                  <span className="ms-auto">
                    <Count shown={shown.length} total={rows.length} noun={noun} />
                  </span>
                )}
              </div>
            )}
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col">{f.results}</div>
      </>
    </Frame>
  )
}

/** Panel: facet groups beside the results, optionally batched behind Apply; a drawer below 640px. */
export function FiltersPanel(p: FiltersProps) {
  const { facets, rows, noun } = p
  const f = useFilters(p)
  const { ref, mode, applied, setApplied, draft, setDraft, query, setQuery, main, setMain, opener, shown, countFor, setFacet, clearAll, total, draftTotal, draftShown } = f
  const [panel, setPanel] = useState(true)
  const source = p.apply ? draft : applied
  const set = (key: string, v: string[]) => (p.apply ? setDraft((d) => ({ ...d, [key]: v })) : setFacet(key, v))
  // In the phone drawer, Apply and Reset also close it.
  const act = (inDrawer: boolean, props: Record<string, unknown>, label: string) =>
    inDrawer ? (
      <DialogClose render={<button type="button" />} {...props}>
        {label}
      </DialogClose>
    ) : (
      <button type="button" {...props}>{label}</button>
    )
  const facetsEl = (inDrawer: boolean) => (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-12 shrink-0 items-center justify-between px-4">
        <h2 className="text-sm font-semibold">Filters</h2>
        {(p.apply ? draftTotal : total) > 0 && (
          <button type="button" data-part="Clear all" data-nav-plain="" onClick={clearAll} className="inline-flex! h-8! items-center px-1! text-sm text-(--ft-link) hover:underline">
            Clear all
          </button>
        )}
      </div>
      <div data-part="Facet groups" className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {facets.map((f, i) => (
          <Collapsible key={f.key} defaultOpen={i < 3} className="border-t border-(--line) first:border-t-0">
            <CollapsibleTrigger data-nav-plain="" className="flex! h-11! w-full items-center justify-between rounded-(--radius-sm) px-2! text-sm font-semibold hover:bg-(--ft-hover)">
              <span>
                {f.label}
                {(source[f.key] ?? []).length > 0 && (
                  <span className="ms-2 rounded-full bg-(--ft-badge) px-1.5 text-xs font-medium text-(--ft-badge-ink)">
                    {source[f.key].length}
                    <span className="sr-only"> chosen</span>
                  </span>
                )}
              </span>
              <I name="chevronDown" size={16} className="text-(--ink-3) transition-transform duration-150 [[data-panel-open]>&]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsiblePanel className="pb-2">
              <Checks facet={f} value={source[f.key] ?? []} onChange={(v) => set(f.key, v)} counts={countFor(source)(f)} />
            </CollapsiblePanel>
          </Collapsible>
        ))}
      </div>
      {p.apply && (
        <div className="flex shrink-0 border-t border-(--line)">
          {act(
            inDrawer,
            { 'data-nav-plain': '', onClick: () => setDraft(applied), className: 'h-12! flex-1 whitespace-nowrap bg-(--ft-secondary) px-4! text-start text-sm text-(--ft-secondary-ink) hover:brightness-95' },
            'Reset',
          )}
          {act(
            inDrawer,
            {
              'data-part': 'Apply button',
              'data-nav-plain': '',
              onClick: () => setApplied(draft),
              className: 'h-12! flex-auto whitespace-nowrap bg-(--accent) px-4! text-start text-sm text-(--accent-ink) hover:brightness-95',
            },
            `Show ${draftShown} ${draftShown === 1 ? noun[0] : noun[1]}`,
          )}
        </div>
      )}
    </div>
  )
  const indicator = (
    <button type="button"
      data-part="Filter indicator"
      data-nav-plain=""
      data-ft-opener=""
      aria-expanded={mode === 'compact' ? main : panel}
      aria-haspopup={mode === 'compact' ? 'dialog' : undefined}
      aria-label={`Filters${total ? `, ${total} applied` : ''}`}
      onClick={(e) => {
        opener.current = e.currentTarget
        if (mode === 'compact') setMain(true)
        else setPanel((v) => !v)
      }}
      className="relative grid size-(--ft-control)! shrink-0 place-content-center place-items-center rounded-(--radius-sm) border-0! bg-transparent p-0! text-(--ink-2) hover:bg-(--ft-hover)"
    >
      <I name="filter" size={16} />
      {total > 0 && (
        <span aria-hidden="true" className="absolute end-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-(--ft-badge) px-1 text-[0.625rem] font-semibold text-(--ft-badge-ink)">
          {total}
        </span>
      )}
    </button>
  )
  return (
    <Frame f={f} skin={p.skin}>
      <div className="flex min-h-0 flex-1">
        {mode !== 'compact' && panel && (
          <aside aria-label="Filters" className="flex w-(--ft-panel-w) shrink-0 flex-col border-e border-(--line) bg-(--ft-panel-bg)">
            {facetsEl(false)}
          </aside>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          {p.head}
          <div className="flex shrink-0 items-center gap-2 border-b border-(--line) bg-(--ft-bar-bg) px-3 py-2">
            {indicator}
            <SearchField label={p.search ?? `Search ${noun[1]}`} value={query} onChange={setQuery} className="min-w-0 flex-1" />
            <Count shown={shown.length} total={rows.length} noun={noun} />
          </div>
          <div className="flex min-h-0 flex-1 flex-col">{f.results}</div>
        </div>
        {mode === 'compact' && (
          <Dialog open={main} onOpenChange={setMain} modal="trap-focus">
            <DialogBackdrop className={INLINE.backdrop} />
            <DialogContent
              inline
              finalFocus={() => opener.current ?? ref.current?.querySelector<HTMLElement>('[data-ft-opener]') ?? null}
              className={cx(INLINE.left, 'flex flex-col bg-(--ft-panel-bg)')}
            >
              <DialogTitle className="sr-only">Filters</DialogTitle>
              {facetsEl(true)}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </Frame>
  )
}

/** Conditions: "Where field operator value" rows joined by and/or, with nested groups, in a popover. */
export function FiltersConditions(p: FiltersProps) {
  const { facets, rows, noun } = p
  const empty: CondGroup = { id: 'root', conj: 'and', items: [] }
  const [cond, setCond] = useState<CondGroup>(p.state === 'Unfiltered' ? empty : (p.conditions ?? empty))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setCond(p.state === 'Unfiltered' ? empty : (p.conditions ?? empty)), [p.state])
  const match = useCallback((r: Row) => testGroup(r, cond), [cond])
  const f = useFilters(p, match)
  const { mode, main, setMain, shown } = f
  const n = leafCount(cond)
  const fields = fieldCount(cond)
  const update = (g: CondGroup, id: string, fn: (x: Cond | CondGroup) => Cond | CondGroup | null): CondGroup => ({
    ...g,
    items: g.items.flatMap((x) => {
      if (x.id === id) {
        const r = fn(x)
        return r ? [r] : []
      }
      return isGroup(x) ? [update(x, id, fn)] : [x]
    }),
  })
  const blank = (): Cond => ({ id: nextId(), field: facets[0].key, op: OPS[facets[0].type ?? 'select'][0], value: facets[0].options[0] ?? '' })
  const groupEl = (g: CondGroup, depth: number): ReactNode => (
    <div className="flex flex-col gap-2">
      {g.items.map((x, i) => {
        const lead =
          i === 0 ? (
            <span className="w-20 shrink-0 px-2 text-sm text-(--ink-2)">Where</span>
          ) : i === 1 ? (
            <Select value={g.conj} onValueChange={(v: 'and' | 'or' | null) => v && setCond((c) => (g.id === 'root' ? { ...c, conj: v } : update(c, g.id, (y) => ({ ...(y as CondGroup), conj: v }))))}>
              <SelectTrigger data-part="Conjunction" aria-label="Match" className="h-8 w-20 shrink-0 rounded-(--radius-sm) px-2 text-sm whitespace-nowrap">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="and">and</SelectItem>
                <SelectItem value="or">or</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <span data-part="Conjunction" className="w-20 shrink-0 px-2 text-sm text-(--ink-3)">
              {g.conj}
            </span>
          )
        if (isGroup(x))
          return (
            <div key={x.id} className="flex items-start gap-2">
              {lead}
              <div data-part="Condition group" className="flex min-w-0 flex-1 flex-col gap-2 rounded-(--radius) border border-(--line) bg-(--ft-group) p-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-(--ink-3)">{x.conj === 'and' ? 'All of the following are true…' : 'Any of the following are true…'}</span>
                  <IconBtn size="sm" data-dt-target="" label="Delete condition group" icon="trash" onClick={() => setCond((c) => update(c, x.id, () => null))} />
                </div>
                {groupEl(x, depth + 1)}
              </div>
            </div>
          )
        const f = facets.find((y) => y.key === x.field) ?? facets[0]
        const ops = OPS[f.type ?? 'select']
        const set = (patch: Partial<Cond>) => setCond((c) => update(c, x.id, (y) => ({ ...(y as Cond), ...patch })))
        return (
          <div key={x.id} data-part="Condition rows" className="flex flex-wrap items-center gap-2">
            {lead}
            <div className={cx('flex min-w-0 flex-1 items-center', mode === 'compact' && 'flex-wrap gap-1')}>
              <Select
                value={x.field}
                onValueChange={(v: string | null) => {
                  if (!v) return
                  const nf = facets.find((y) => y.key === v)!
                  set({ field: v, op: OPS[nf.type ?? 'select'][0], value: nf.options[0] ?? '' })
                }}
              >
                <SelectTrigger data-dt-target="" aria-label="Field" className="h-8 min-w-0 flex-1 rounded-none rounded-s-(--radius-sm) px-2 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {facets.map((y) => (
                    <SelectItem key={y.key} value={y.key}>
                      {y.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={x.op} onValueChange={(v: string | null) => v && set({ op: v })}>
                <SelectTrigger data-dt-target="" aria-label="Operator" className="-ms-px h-8 w-32 shrink-0 rounded-none px-2 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ops.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {x.op === 'is empty' ? (
                <span className="-ms-px h-8 flex-1 rounded-e-(--radius-sm) border border-(--line-strong) bg-(--muted)" />
              ) : f.type === 'text' || f.type === 'number' ? (
                <Input
                  data-dt-target=""
                  aria-label="Value"
                  inputMode={f.type === 'number' ? 'numeric' : undefined}
                  value={x.value}
                  onChange={(e) => set({ value: e.currentTarget.value })}
                  className="-ms-px h-8 min-w-0 flex-1 rounded-none rounded-e-(--radius-sm) px-2 text-sm"
                />
              ) : (
                <Select value={x.value} onValueChange={(v: string | null) => v && set({ value: v })}>
                  <SelectTrigger data-dt-target="" aria-label="Value" className="-ms-px h-8 min-w-0 flex-1 rounded-none rounded-e-(--radius-sm) px-2 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {f.options.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <IconBtn data-dt-target="" label={`Delete condition: ${f.label} ${x.op} ${x.value}`} icon="trash" onClick={() => setCond((c) => update(c, x.id, () => null))} />
          </div>
        )
      })}
      <div className="flex flex-wrap items-center gap-1">
        <Btn
          size="sm"
          variant="ghost"
          icon="plus"
          data-part="Add condition"
          onClick={() => setCond((c) => (g.id === 'root' ? { ...c, items: [...c.items, blank()] } : update(c, g.id, (y) => ({ ...(y as CondGroup), items: [...(y as CondGroup).items, blank()] }))))}
        >
          Add condition
        </Btn>
        {depth < 2 && (
          <Btn
            size="sm"
            variant="ghost"
            icon="plus"
            onClick={() =>
              setCond((c) => {
                const ng: CondGroup = { id: nextId(), conj: 'or', items: [blank()] }
                return g.id === 'root' ? { ...c, items: [...c.items, ng] } : update(c, g.id, (y) => ({ ...(y as CondGroup), items: [...(y as CondGroup).items, ng] }))
              })
            }
          >
            Add condition group
          </Btn>
        )}
      </div>
    </div>
  )
  return (
    <Frame f={f} skin={p.skin}>
      <>
        {p.head}
        <div className="relative flex shrink-0 flex-wrap items-center gap-1 border-b border-(--line) bg-(--ft-bar-bg) px-2 py-1.5">
          <Popover
            open={main}
            onOpenChange={(next, details) => {
              // Opening or picking from a condition's select moves focus out for a moment; only an outside press or Escape closes it.
              if (!next && details.reason === 'focus-out') return details.cancel()
              setMain(next)
            }}
          >
            <PopoverTrigger
              data-part="Filter button"
              data-nav-plain=""
              className={cx('inline-flex! h-8! items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', n ? 'bg-(--ft-active) text-(--ft-active-ink)' : 'text-(--ink-2) hover:bg-(--ft-hover)')}
            >
              <I name="filter" size={16} />
              {n ? `Filtered by ${fields} field${fields > 1 ? 's' : ''}` : 'Filter'}
            </PopoverTrigger>
            <PopoverContent
              inline
              aria-label="Filter conditions"
              className={cx(
                'absolute top-full z-30 mt-1 flex max-h-[min(28rem,80cqh)] flex-col gap-3 overflow-y-auto rounded-(--radius) border border-(--line) bg-(--surface) p-3 shadow-(--shadow-pop)',
                mode === 'compact' ? 'inset-x-2 max-w-none' : 'start-2 w-[min(40rem,calc(100%-1rem))] max-w-none',
              )}
            >
              <p className="text-sm text-(--ink-3)">{n ? 'In this view, show records' : 'No filter conditions are applied to this view'}</p>
              {groupEl(cond, 0)}
            </PopoverContent>
          </Popover>
          {p.tools}
          <span className="ms-auto pe-2">
            <Count shown={shown.length} total={rows.length} noun={noun} />
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{f.results}</div>
      </>
    </Frame>
  )
}

/** Menu: a type-ahead filter menu, and pills that read as sentences with a switchable operator. */
export function FiltersMenu(p: FiltersProps) {
  const { facets, rows, noun } = p
  const f = useFilters(p)
  const { mode, applied, setApplied, negated, setNegated, query, setQuery, main, setMain, shown, active, setFacet, remove, clearAll } = f
  const [q, setQ] = [query, setQuery]
  return (
    <Frame f={f} skin={p.skin}>
      <>
        <div className="relative flex h-12 shrink-0 items-center gap-2 border-b border-(--line) bg-(--ft-bar-bg) px-3">
          {p.head}
          <MenuFilter
            facets={facets}
            applied={applied}
            open={main}
            onOpenChange={setMain}
            mode={mode}
            onPick={(key, v) => setApplied((a) => ({ ...a, [key]: (a[key] ?? []).includes(v) ? a[key] : [...(a[key] ?? []), v] }))}
          />
          <span className="ms-auto flex items-center gap-1">{p.tools}</span>
        </div>
        {active.length > 0 && (
          <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-(--line) bg-(--ft-bar-bg) px-3 py-2">
            {active.map((f) => {
              const vals = applied[f.key]
              const neg = negated.includes(f.key)
              const op = neg ? (vals.length > 1 ? 'is neither of' : 'is not') : vals.length > 1 ? 'is either of' : 'is'
              return (
                <span
                  key={f.key}
                  data-part="Applied filter pills"
                  className="inline-flex h-(--ft-pill) items-stretch overflow-hidden rounded-(--ft-pill-radius) border border-(--ft-pill-line) bg-(--ft-pill-bg) text-sm"
                >
                  <span className="flex items-center gap-1.5 px-2 text-(--ink-2)">
                    {f.icon && <I name={f.icon} size={14} />}
                    {f.label}
                  </span>
                  <button
                    type="button"
                    data-part="Operator"
                    data-nav-plain=""
                    data-dt-target=""
                    aria-label={`Operator: ${op}. Switch to ${neg ? 'is' : 'is not'}`}
                    onClick={() => setNegated((n) => (n.includes(f.key) ? n.filter((k) => k !== f.key) : [...n, f.key]))}
                    className="border-x border-(--ft-pill-line) px-2! text-(--ink-3) hover:bg-(--ft-hover) hover:text-(--ink)"
                  >
                    {op}
                  </button>
                  <Popover>
                    <PopoverTrigger data-nav-plain="" className="px-2! font-medium text-(--ink) hover:bg-(--ft-hover)">
                      {vals.length > 2 ? `${vals.length} ${f.label.toLowerCase()}` : vals.join(', ')}
                    </PopoverTrigger>
                    <PopoverContent inline className="absolute start-0 top-full z-30 mt-1 w-56 rounded-(--radius) border border-(--line) bg-(--surface) p-1.5 shadow-(--shadow-pop)">
                      <Checks facet={f} value={vals} onChange={(v) => (v.length ? setFacet(f.key, v) : remove(f.key))} />
                    </PopoverContent>
                  </Popover>
                  <button
                    type="button"
                    data-nav-plain=""
                    data-dt-target=""
                    aria-label={`Remove ${f.label} filter`}
                    onClick={() => remove(f.key)}
                    className="grid aspect-square shrink-0 place-items-center border-s border-(--ft-pill-line) text-(--ink-3) hover:bg-(--ft-hover) hover:text-(--ink)"
                  >
                    <I name="x" size={14} />
                  </button>
                </span>
              )
            })}
            <button
              type="button"
              data-part="Clear all"
              data-nav-plain=""
              onClick={clearAll}
              className="inline-flex! h-(--ft-pill)! items-center rounded-(--radius-sm) px-2! text-sm text-(--ink-3) hover:text-(--ink)"
            >
              Clear
            </button>
            <span className="ms-auto">
              <Count shown={shown.length} total={rows.length} noun={noun} />
            </span>
          </div>
        )}
        {mode === 'compact' && (
          <div className="shrink-0 border-b border-(--line) px-3 py-2">
            <SearchField label={p.search ?? `Search ${noun[1]}`} value={q} onChange={setQ} />
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col">{f.results}</div>
      </>
    </Frame>
  )
}

/** Sheet: chips under the search, and every facet in a modal bottom sheet. */
export function FiltersSheet(p: FiltersProps) {
  const { facets, rows, noun } = p
  const f = useFilters(p)
  const { ref, applied, setApplied, draft, setDraft, query, setQuery, main, setMain, opener, shown, countFor, clearAll, total, draftTotal, draftShown } = f
  const clearBtn = <ClearAll show={total > 0 || !!query} onClear={clearAll} />
  const quick = facets.filter((f) => f.quick)
  const toggleQuick = (f: Facet) => {
    const v = f.options[0]
    setApplied((a) => {
      const next = { ...a, [f.key]: (a[f.key] ?? []).includes(v) ? [] : [v] }
      setDraft(next)
      return next
    })
  }
  const openSheet = (e: { currentTarget: HTMLElement }) => {
    opener.current = e.currentTarget
    setDraft(applied)
    setMain(true)
  }
  return (
    <Frame f={f} skin={p.skin}>
      <>
        {p.head}
        <div className="shrink-0 px-4 pt-2 pb-1">
          <SearchField part="Search bar" label={p.search ?? `Search ${noun[1]}`} value={query} onChange={setQuery} />
        </div>
        <div data-part="Filter chips" role="group" aria-label="Filters" className="flex shrink-0 gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
          <button
            type="button"
            data-nav-plain=""
            data-ft-opener=""
            aria-haspopup="dialog"
            aria-expanded={main}
            onClick={openSheet}
            className={cx(
              'inline-flex! h-(--ft-chip)! shrink-0 items-center gap-1.5 rounded-(--ft-chip-radius) border px-3! text-sm font-medium',
              total ? 'border-transparent bg-(--ft-chip-sel) text-(--ft-chip-sel-ink)' : 'border-(--ft-chip-line) text-(--ink-2)',
            )}
          >
            <I name="sliders" size={16} />
            Filters{total ? ` (${total})` : ''}
          </button>
          {quick.map((f) => {
            const on = (applied[f.key] ?? []).includes(f.options[0])
            return (
              <button
                key={f.key}
                type="button"
                data-nav-plain=""
                aria-pressed={on}
                onClick={() => toggleQuick(f)}
                className={cx(
                  'inline-flex! h-(--ft-chip)! shrink-0 items-center gap-1.5 rounded-(--ft-chip-radius) border px-3! text-sm font-medium',
                  on ? 'border-transparent bg-(--ft-chip-sel) text-(--ft-chip-sel-ink)' : 'border-(--ft-chip-line) text-(--ink-2)',
                )}
              >
                {on && <I name="check" size={16} />}
                {f.options[0]}
              </button>
            )
          })}
          {facets
            .filter((f) => !f.quick)
            .slice(0, 2)
            .map((f) => {
              const n = (applied[f.key] ?? []).length
              return (
                <button
                  key={f.key}
                  type="button"
                  data-nav-plain=""
                  aria-haspopup="dialog"
                  onClick={openSheet}
                  className={cx(
                    'inline-flex! h-(--ft-chip)! shrink-0 items-center gap-1 rounded-(--ft-chip-radius) border px-3! text-sm font-medium',
                    n ? 'border-transparent bg-(--ft-chip-sel) text-(--ft-chip-sel-ink)' : 'border-(--ft-chip-line) text-(--ink-2)',
                  )}
                >
                  {n ? `${f.label} · ${n}` : f.label}
                  <I name="chevronDown" size={16} />
                </button>
              )
            })}
        </div>
        <div className="flex shrink-0 items-center justify-between px-4 py-1">
          <Count shown={shown.length} total={rows.length} noun={noun} />
          {clearBtn}
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{f.results}</div>
        <Dialog open={main} onOpenChange={setMain} modal="trap-focus">
          <DialogBackdrop className={INLINE.backdrop} />
          <DialogContent
            inline
            data-part="Modal bottom sheet"
            finalFocus={() => (opener.current?.isConnected ? opener.current : (ref.current?.querySelector<HTMLElement>('[data-ft-opener]') ?? null))}
            className={cx(INLINE.bottom, 'flex max-h-[min(85%,36rem)]! flex-col rounded-t-(--ft-sheet-radius) bg-(--ft-sheet-bg)')}
          >
            <div data-part="Drag handle" aria-hidden="true" className="flex h-6 shrink-0 items-end justify-center">
              <span className="h-1 w-8 rounded-full bg-(--ink-3) opacity-50" />
            </div>
            <div className="flex h-12 shrink-0 items-center justify-between px-4">
              <DialogTitle className="text-lg font-medium">Filters</DialogTitle>
              <DialogClose render={<IconBtn label="Close filters" icon="x" className="size-11!" />} />
            </div>
            <div data-part="Facet groups" className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
              {facets.map((f) => (
                <fieldset key={f.key} className="border-t border-(--line) py-3 first:border-t-0">
                  <legend className="float-left mb-2 w-full text-sm font-medium">{f.label}</legend>
                  <div className="clear-both flex flex-wrap gap-2">
                    {f.options.map((o) => {
                      const on = (draft[f.key] ?? []).includes(o)
                      const n = countFor(draft)(f)(o)
                      return (
                        <button
                          key={o}
                          type="button"
                          data-nav-plain=""
                          aria-pressed={on}
                          onClick={() => setDraft((d) => ({ ...d, [f.key]: on ? (d[f.key] ?? []).filter((x) => x !== o) : [...(d[f.key] ?? []), o] }))}
                          className={cx(
                            'inline-flex! h-(--ft-chip)! items-center gap-1.5 rounded-(--ft-chip-radius) border px-3! text-sm font-medium',
                            on ? 'border-transparent bg-(--ft-chip-sel) text-(--ft-chip-sel-ink)' : 'border-(--ft-chip-line) text-(--ink-2)',
                          )}
                        >
                          {on && <I name="check" size={16} />}
                          {o}
                          <span className="text-xs font-normal opacity-70 tabular-nums">{n}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-3 border-t border-(--line) px-4 py-3">
              <button
                type="button"
                data-nav-plain=""
                onClick={() => setDraft({})}
                disabled={!draftTotal}
                className="inline-flex! h-11! items-center rounded-full px-4! text-sm font-medium text-(--ft-link) disabled:opacity-40"
              >
                Clear all
              </button>
              <DialogClose
                render={<button type="button" />}
                data-part="Apply button"
                data-nav-plain=""
                onClick={() => setApplied(draft)}
                className="ms-auto inline-flex! h-11! items-center whitespace-nowrap rounded-(--ft-chip-radius) bg-(--accent) px-6! text-sm font-medium text-(--accent-ink) hover:brightness-95"
              >
                Show {draftShown} {draftShown === 1 ? noun[0] : noun[1]}
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </>
    </Frame>
  )
}

/** Linear-style type-ahead menu: fields open a page of values; typing a value finds it across every field. */
function MenuFilter({
  facets,
  applied,
  open,
  onOpenChange,
  onPick,
  mode,
}: {
  facets: Facet[]
  applied: Applied
  open: boolean
  onOpenChange: (o: boolean) => void
  onPick: (key: string, value: string) => void
  mode: Mode
}) {
  const [pages, setPages] = useState<string[]>([])
  const [q, setQ] = useState('')
  const page = pages[pages.length - 1]
  const pick = (value: string) => {
    const [key, v] = value.split('::')
    onPick(key, v)
    onOpenChange(false)
    setPages([])
    setQ('')
  }
  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o)
        if (!o) setPages([])
      }}
    >
      <PopoverTrigger
        data-part="Add filter"
        data-nav-plain=""
        aria-keyshortcuts="F"
        className="inline-flex! h-8! items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm text-(--ink-2) hover:bg-(--ft-hover) hover:text-(--ink)"
      >
        <I name="filter" size={16} />
        Filter
      </PopoverTrigger>
      <PopoverContent
        inline
        data-part="Field menu"
        aria-label="Filter"
        className={cx(
          'absolute top-full z-30 mt-1 overflow-hidden rounded-(--radius) border border-(--line) bg-(--surface) shadow-(--shadow-pop)',
          mode === 'compact' ? 'inset-x-2 max-w-none' : 'start-2 w-72',
        )}
      >
        <Command pages={pages} onPagesChange={setPages} query={q} onQueryChange={setQ} onAction={(v) => (v.includes('::') ? pick(v) : undefined)} filter="contains" autoHighlight loop>
          <div className="flex h-10 items-center gap-2 border-b border-(--line) px-3">
            {page && <span className="rounded-(--radius-sm) bg-(--muted) px-1.5 text-xs text-(--ink-2)">{facets.find((f) => f.key === page)?.label}</span>}
            <CommandInput aria-label="Filter by" placeholder={page ? 'Search values…' : 'Filter…'} className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm outline-none" />
          </div>
          <CommandEmpty className="px-3 py-4 text-sm text-(--ink-3)">No filters match</CommandEmpty>
          <CommandList className="max-h-72 overflow-y-auto p-1">
            <CommandPage>
              <CommandGroup>
                {facets.map((f) => (
                  <CommandItem
                    key={f.key}
                    value={f.key}
                    label={f.label}
                    page={f.key}
                    className="flex h-9 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-(--ft-hover)"
                  >
                    {f.icon && <I name={f.icon} size={16} className="text-(--ink-3)" />}
                    {f.label}
                    <I name="chevronRight" size={14} className="ms-auto text-(--ink-3)" />
                  </CommandItem>
                ))}
              </CommandGroup>
              {q && (
                <CommandGroup>
                  <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs text-(--ink-3)">Values</CommandGroupLabel>
                  {facets.flatMap((f) =>
                    f.options.map((o) => (
                      <CommandItem
                        key={`${f.key}::${o}`}
                        value={`${f.key}::${o}`}
                        label={o}
                        className="flex h-9 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-(--ft-hover)"
                      >
                        <span className="text-(--ink-3)">{f.label}</span>
                        <I name="chevronRight" size={12} className="text-(--ink-3)" />
                        {o}
                      </CommandItem>
                    )),
                  )}
                </CommandGroup>
              )}
            </CommandPage>
            {facets.map((f) => (
              <CommandPage key={f.key} value={f.key}>
                {f.options.map((o) => (
                  <CommandItem key={o} value={`${f.key}::${o}`} label={o} className="flex h-9 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-(--ft-hover)">
                    <span
                      aria-hidden="true"
                      className={cx(
                        'grid size-4 place-items-center rounded-[3px] border',
                        (applied[f.key] ?? []).includes(o) ? 'border-(--accent) bg-(--accent) text-(--accent-ink)' : 'border-(--line-strong)',
                      )}
                    >
                      {(applied[f.key] ?? []).includes(o) && <I name="check" size={10} strokeWidth={3} />}
                    </span>
                    {o}
                  </CommandItem>
                ))}
              </CommandPage>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
