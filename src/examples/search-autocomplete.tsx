import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from '@ui-sdk/react/autocomplete'
import { Command, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Toggle } from '@ui-sdk/react/toggle'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Button } from '@ui-sdk/react/button'
import { Calendar, CalendarDay, CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarWeekday, CalendarWeekdays, CalendarWeeks } from '@ui-sdk/react/calendar'
import { Ava, Badge, Btn, I, ISSUES, IconBtn, Kbd, PEOPLE, PriorityIcon, STATUS, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, OrgMark } from './_shell'
import { useExampleTable } from './components/useExampleTable'

/* ── shared bits ──────────────────────────────────────────────────────── */

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
const has = (s: string, q: string) => fold(s).includes(fold(q.trim()))

/** Marks `q` inside `text`. `completion` flips it: the typed part stays plain, the rest is bold. */
function Hl({ text, q, completion }: { text: string; q: string; completion?: boolean }) {
  const t = q.trim()
  const i = t ? text.toLowerCase().indexOf(t.toLowerCase()) : -1
  if (i < 0) return <>{text}</>
  const [a, m, b] = [text.slice(0, i), text.slice(i, i + t.length), text.slice(i + t.length)]
  if (completion)
    return (
      <>
        <span className="font-semibold">{a}</span>
        <span className="text-ink-2">{m}</span>
        <span className="font-semibold">{b}</span>
      </>
    )
  return (
    <>
      {a}
      <mark className="rounded-sm bg-accent-soft text-ink">{m}</mark>
      {b}
    </>
  )
}

/** Suggestion text with ui-sdk's own match segments. */
function Match({ completion }: { completion?: boolean }) {
  return (
    <AutocompleteItemText className="min-w-0 flex-1 truncate">
      {(s) =>
        s.segments.map((g, i) =>
          completion ? (
            <span key={i} className={g.match ? 'text-ink-2' : 'font-semibold text-ink'}>
              {g.text}
            </span>
          ) : g.match ? (
            <mark key={i} className="rounded-sm bg-accent-soft text-ink">
              {g.text}
            </mark>
          ) : (
            g.text
          ),
        )
      }
    </AutocompleteItemText>
  )
}

/** Popup anchored to a wrapper box (field + icons), not only the bare input. */
function useBox<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  const [anchor] = useState(() => ({ getBoundingClientRect: () => ref.current?.getBoundingClientRect() ?? new DOMRect() }))
  return [ref, anchor] as const
}

type Det = { reason: string; cancel: () => void }

/**
 * Routes a chosen suggestion by its value prefix: `q:` searches that text, anything else is a jump.
 * The highlighted value tells which item was chosen, since the field receives the item's label.
 */
function useRoute(setText: (s: string) => void, run: (s: string) => void, go: (value: string) => void) {
  const hi = useRef<string | null>(null)
  return {
    onHighlight: (v: string | null) => {
      hi.current = v
    },
    onValueChange: (v: string, d: Det) => {
      const item = hi.current
      if (d.reason !== 'item-press' || !item) return setText(v)
      if (item.startsWith('q:')) {
        setText(v)
        run(v)
      } else {
        d.cancel()
        go(item)
      }
    },
  }
}

const POP = 'z-50 p-1 shadow-(--shadow-pop)'
const ITEM = 'min-h-9 gap-2.5 px-2 text-sm'
const GROUP_LABEL = 'px-2 pb-1 pt-2 text-xs font-medium text-ink-3'
const FIELD_INPUT = 'h-full min-w-0 flex-1 border-0 bg-transparent px-0 text-sm text-ink outline-none placeholder:text-ink-3 focus-visible:outline-none'
const CLEAR = 'grid size-6 shrink-0 place-items-center rounded-full text-ink-3 hover:bg-muted hover:text-ink'
const Section = ({ children }: { children: ReactNode }) => <p className="px-4 pb-1 pt-3 text-xs font-medium text-ink-3">{children}</p>

function ClearBtn({ label = 'Clear search' }: { label?: string }) {
  return (
    <AutocompleteClear aria-label={label} className={CLEAR}>
      <I name="x" size={14} />
    </AutocompleteClear>
  )
}

/* ── workspace data ───────────────────────────────────────────────────── */

type Hit = { value: string; kind: 'issue' | 'person' | 'project'; title: string; sub: string; icon: IconName }
const HITS: Hit[] = [
  ...ISSUES.map((i) => ({ value: `go:${i.key}`, kind: 'issue' as const, title: i.title, sub: i.key, icon: STATUS[i.status].icon })),
  ...PEOPLE.map((p) => ({ value: `go:${p.email}`, kind: 'person' as const, title: p.name, sub: p.role, icon: 'user' as IconName })),
  ...['Payments platform', 'Mobile app', 'Website relaunch', 'Data warehouse'].map((n) => ({ value: `go:${n}`, kind: 'project' as const, title: n, sub: 'Project', icon: 'layers' as IconName })),
]
const RECENT = ['checkout fails', 'assignee:priya', 'webhook retries']
const QUERIES = [
  'checkout fails with coupon',
  'checkout timeout on mobile',
  'coupon and gift card',
  'csv export for invoices',
  'invoice export',
  'sso login loop',
  'session expired',
  'slack digest time',
  'search archived projects',
  'dark mode contrast',
  'webhook retries',
  'rate limit per endpoint',
  'onboarding checklist mobile',
  'audit log export',
  'due date time zone',
]

function searchIssues(q: string) {
  const words = fold(q).split(/\s+/).filter(Boolean)
  return ISSUES.filter((i) => {
    const hay = fold(`${i.key} ${i.title} ${i.labels.join(' ')} ${i.status}`)
    return words.every((w) => {
      const [k, v] = w.split(':')
      if (v !== undefined) return k === 'assignee' ? fold(i.assignee).includes(v) : true
      return w.length < 3 ? true : hay.includes(w) || hay.includes(w.replace(/s$/, ''))
    })
  })
}

function IssueHits({ items, q }: { items: readonly (typeof ISSUES)[number][]; q: string }) {
  const word = q.split(/\s+/).find((w) => w.length > 2 && !w.includes(':')) ?? ''
  return (
    <ul className="divide-y divide-line">
      {items.map((i) => (
        <li key={i.key} className="flex h-9 min-w-0 items-center gap-2.5 px-4 text-sm">
          <PriorityIcon level={i.priority} />
          <span className="tabular-nums hidden w-14 shrink-0 text-xs text-ink-3 @sm:inline">{i.key}</span>
          <I name={STATUS[i.status].icon} size={14} className="text-ink-2" />
          <span className="min-w-0 flex-1 truncate">
            <Hl text={i.title} q={word} />
          </span>
          <span className="hidden text-xs text-ink-3 @md:inline">{i.status}</span>
          <Ava name={i.assignee} size="xs" />
        </li>
      ))}
    </ul>
  )
}

/* ── Variation: Dropdown suggestions ──────────────────────────────────── */

type View = { kind: 'home' } | { kind: 'search'; q: string } | { kind: 'open'; hit: Hit }

/** Variation: Dropdown suggestions. Recents on focus; completions and jump-to results while typing. */
export function DropdownSuggestions() {
  const [q, setQ] = useState('')
  const [scope, setScope] = useState('all')
  const [view, setView] = useState<View>({ kind: 'home' })
  const [box, anchor] = useBox()
  const t = q.trim()
  const run = (s: string) => s.trim() && setView({ kind: 'search', q: s.trim() })
  const route = useRoute(setQ, run, (v) => {
    const hit = HITS.find((h) => h.value === v)
    if (hit) setView({ kind: 'open', hit })
  })
  const completions = t ? QUERIES.filter((x) => has(x, t) && fold(x) !== fold(t)).slice(0, 4) : []
  const pool = HITS.filter((h) => scope === 'all' || h.kind === scope)
  const jumps = t ? pool.filter((h) => has(h.title, t) || has(h.sub, t)).slice(0, 5) : pool.filter((h) => ['go:NW-482', 'go:NW-476', 'go:Payments platform'].includes(h.value))
  const results = view.kind === 'search' ? searchIssues(view.q) : []

  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-paper px-3">
        <span className="hidden items-center gap-2 @md:flex">
          <OrgMark name="Northwind" />
          <span className="text-sm font-semibold">Northwind</span>
        </span>
        <form role="search" onSubmit={(e: FormEvent) => e.preventDefault()} className="mx-auto w-full max-w-xl min-w-0">
          <Autocomplete value={q} onValueChange={route.onValueChange} onHighlight={route.onHighlight} onSubmit={run} filter={false} openOnFocus>
            <div
              ref={box}
              data-part="Search field"
              className="flex h-8 items-center gap-1.5 rounded-(--radius-sm) border border-line-strong bg-surface pe-1 ps-2 focus-within:border-ink"
            >
              <I name="search" size={15} className="text-ink-3" />
              <AutocompleteInput aria-label="Search Northwind" placeholder="Search issues, people, projects" className={FIELD_INPUT} />
              <ClearBtn />
              <Select value={scope} onValueChange={(v) => v && setScope(v as string)}>
                <SelectTrigger data-part="Search options" aria-label="Search in" className="h-6 shrink-0 gap-1 rounded-(--radius-sm) border-0 bg-muted px-2 text-xs text-ink-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={cx(POP, 'min-w-36')}>
                  {[
                    ['all', 'Everything'],
                    ['issue', 'Issues'],
                    ['person', 'People'],
                    ['project', 'Projects'],
                  ].map(([v, l]) => (
                    <SelectItem key={v} value={v} className={ITEM}>
                      <span className="flex-1">{l}</span>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <AutocompleteContent anchor={anchor} sideOffset={6} data-part="Suggestion list" className={cx(POP, 'w-(--anchor-width)')}>
              <AutocompleteList>
                {!t && (
                  <AutocompleteGroup data-part="Recent searches">
                    <AutocompleteGroupLabel className={GROUP_LABEL}>Recent searches</AutocompleteGroupLabel>
                    {RECENT.map((r) => (
                      <AutocompleteItem key={r} value={`q:${r}`} label={r} className={ITEM}>
                        <I name="clock" size={15} className="text-ink-3" />
                        <span className="flex-1 truncate">{r}</span>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                )}
                {t && (
                  <AutocompleteGroup data-part="Query completion">
                    <AutocompleteGroupLabel className={GROUP_LABEL}>Search for</AutocompleteGroupLabel>
                    <AutocompleteItem value={`q:${t}`} label={t} className={ITEM}>
                      <I name="search" size={15} className="text-ink-3" />
                      <span className="min-w-0 flex-1 truncate font-semibold">{t}</span>
                      <span className="text-xs text-ink-3">Search</span>
                    </AutocompleteItem>
                    {completions.map((c) => (
                      <AutocompleteItem key={c} value={`q:${c}`} label={c} className={ITEM}>
                        <I name="search" size={15} className="text-ink-3" />
                        <Match completion />
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                )}
                {jumps.length > 0 && (
                  <AutocompleteGroup data-part="Jump-to result" className="mt-1 border-t border-line pt-1">
                    <AutocompleteGroupLabel className={GROUP_LABEL}>{t ? 'Jump to' : 'Recently viewed'}</AutocompleteGroupLabel>
                    {jumps.map((h) => (
                      <AutocompleteItem key={h.value} value={h.value} label={h.title} className={ITEM}>
                        {h.kind === 'person' ? <Ava name={h.title} size="xs" /> : <I name={h.icon} size={15} className="text-ink-2" />}
                        <Match />
                        <span className={cx('shrink-0 text-xs text-ink-3', h.kind === 'issue' && 'tabular-nums')}>{h.sub}</span>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                )}
              </AutocompleteList>
              <div className="mt-1 hidden items-center gap-3 border-t border-line px-2 pb-1 pt-2 text-xs text-ink-3 @sm:flex">
                <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> move</span>
                <span className="flex items-center gap-1"><Kbd>↵</Kbd> open</span>
                <span className="flex items-center gap-1"><Kbd>esc</Kbd> close</span>
              </div>
            </AutocompleteContent>
          </Autocomplete>
        </form>
        <Ava name="Maya Chen" size="sm" className="hidden @sm:inline-flex" />
      </header>
      <main className="min-h-0 flex-1 overflow-auto">
        {view.kind === 'home' && (
          <>
            <Section>My issues</Section>
            <IssueRows count={9} />
          </>
        )}
        {view.kind === 'search' && (
          <>
            <div className="flex items-center gap-2 px-4 pb-1 pt-3 text-xs text-ink-3">
              <span data-part="Result count" className="flex-1">
                {results.length} {results.length === 1 ? 'issue' : 'issues'} for “<span className="text-ink">{view.q}</span>”
              </span>
              <a href="#" className="text-ink-2 underline" onClick={(e) => (prevent(e), setView({ kind: 'home' }), setQ(''))}>
                Clear
              </a>
            </div>
            {results.length ? <IssueHits items={results} q={view.q} /> : <p className="px-4 py-6 text-sm text-ink-2">No issues match. Try fewer words, or pick a suggestion.</p>}
          </>
        )}
        {view.kind === 'open' && (
          <div className="flex flex-col gap-3 p-4">
            <a href="#" className="flex items-center gap-1 text-xs text-ink-2" onClick={(e) => (prevent(e), setView({ kind: 'home' }))}>
              <I name="arrowLeft" size={12} /> Back
            </a>
            <div className="flex items-center gap-2 text-xs text-ink-3">
              <I name={view.hit.icon} size={14} />
              <span className="tabular-nums">{view.hit.sub}</span>
            </div>
            <h2 className="text-xl font-semibold">{view.hit.title}</h2>
            <p className="max-w-prose text-sm text-ink-2">Opened straight from the suggestions, without a results page in between.</p>
          </div>
        )}
      </main>
    </div>
  )
}

/* ── Full-screen search view (mobile) ─────────────────────────────────── */

type VItem = { value: string; label: string; sub?: string; icon?: IconName; person?: string; fill?: boolean }
type VGroup = { label: string; part: string; items: VItem[] }

/** A full-screen search view: Command in an inline dialog over the whole frame. */
function SearchView({
  open,
  onOpenChange,
  placeholder,
  groups,
  onRun,
  initial = '',
  m3,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  placeholder: string
  groups: (q: string) => VGroup[]
  onRun: (item: VItem) => void
  initial?: string
  m3?: boolean
}) {
  return (
    <DialogContent
      inline
      data-part={m3 ? 'Search view' : undefined}
      // design-lint-ignore the view covers the example frame
      className="absolute inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none flex-col gap-0 rounded-none border-0 bg-surface p-0 transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"
      initialFocus={(() => document.querySelector<HTMLElement>('[data-search-view-input]')) as () => HTMLElement}
    >
      {open && <ViewBody placeholder={placeholder} groups={groups} onRun={onRun} initial={initial} m3={m3} onClose={() => onOpenChange(false)} />}
    </DialogContent>
  )
}

function ViewBody({ placeholder, groups, onRun, initial, m3, onClose }: { placeholder: string; groups: (q: string) => VGroup[]; onRun: (i: VItem) => void; initial: string; m3?: boolean; onClose: () => void }) {
  const [q, setQ] = useState(initial)
  const [hi, setHi] = useState<string | null>(null)
  const list = groups(q)
  const all = list.flatMap((g) => g.items)
  const fill = (label: string) => setQ(label + ' ')
  return (
    <Command
      query={q}
      onQueryChange={setQ}
      filter={false}
      autoHighlight
      onValueChange={setHi}
      onAction={(v) => {
        const item = all.find((x) => x.value === v)
        if (item) onRun(item)
        onClose()
      }}
      className="min-h-0 w-full max-w-none flex-1 rounded-none border-0"
    >
      <DialogTitle className="sr-only">Search</DialogTitle>
      <div data-part={m3 ? 'Search field' : 'Search field'} className={cx('flex h-14 shrink-0 items-center gap-1 px-1', m3 ? 'bg-muted' : 'border-b border-line')}>
        <DialogClose aria-label="Back" className="grid size-11 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-muted">
          <I name="arrowLeft" size={20} />
        </DialogClose>
        <CommandInput
          data-search-view-input=""
          aria-label={placeholder}
          placeholder={placeholder}
          onKeyDown={(e) => {
            const el = e.currentTarget
            const item = all.find((x) => x.value === hi)
            if (e.key === 'ArrowRight' && item?.fill && el.selectionStart === el.value.length) {
              e.preventDefault()
              fill(item.label)
            }
          }}
          className="h-full flex-1 border-0 px-1 text-base"
        />
        {q && (
          <Button aria-label="Clear search" onClick={() => setQ('')} className="grid size-11 shrink-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-2 hover:bg-muted">
            <I name="x" size={18} />
          </Button>
        )}
      </div>
      <CommandList data-part="Suggestion list" className={cx('max-h-none min-h-0 flex-1 overflow-auto p-0', m3 ? 'flex flex-col gap-2 py-2' : 'py-1')}>
        {list.map((g) =>
          g.items.length ? (
            <CommandGroup key={g.label} data-part={g.part} className={m3 ? 'border-b border-line pb-2 last:border-0' : ''}>
              <CommandGroupLabel className="px-4 pb-1 pt-2 text-xs font-medium text-ink-3">{g.label}</CommandGroupLabel>
              {g.items.map((it) => (
                <CommandItem key={it.value} value={it.value} className="mx-1 min-h-12 gap-3 rounded-(--radius-sm) px-3 text-base data-highlighted:bg-muted">
                  {it.person ? <Ava name={it.person} size="md" /> : <I name={it.icon ?? 'search'} size={18} className="text-ink-3" />}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">
                      <Hl text={it.label} q={q} completion={it.fill} />
                    </span>
                    {it.sub && <span className="block truncate text-xs text-ink-3">{it.sub}</span>}
                  </span>
                  {it.fill && (
                    <span
                      aria-hidden="true"
                      title="Fill in"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        fill(it.label)
                      }}
                      className="grid size-9 place-items-center rounded-full text-ink-3 hover:bg-line"
                    >
                      <I name="arrowUp" size={16} className="-rotate-45" />
                    </span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ) : null,
        )}
      </CommandList>
    </Command>
  )
}

const FILES: VItem[] = [
  { value: 'go:deck', label: 'Q4 board deck.pdf', sub: 'Edited Dec 15 · Tomás Ortega', icon: 'file' },
  { value: 'go:budget', label: 'Budget 2027.xlsx', sub: 'Edited Dec 14 · Aiko Tanaka', icon: 'table' },
  { value: 'go:brand', label: 'Brand guidelines 2026.pdf', sub: 'Edited Dec 9 · Maya Chen', icon: 'file' },
  { value: 'go:invoice', label: 'Invoice 4821 – Acme Labs.pdf', sub: 'Added Dec 3 · Jonas Weber', icon: 'file' },
  { value: 'go:offsite', label: 'Offsite photos', sub: 'Folder · 214 items', icon: 'folder' },
  { value: 'go:onboarding', label: 'Onboarding checklist', sub: 'Edited Nov 28 · Sam Okafor', icon: 'doc' },
  { value: 'go:research', label: 'Checkout flow research', sub: 'Edited Nov 21 · Priya Raman', icon: 'doc' },
  { value: 'go:contract', label: 'Contract – Hanover Foods.pdf', sub: 'Added Nov 18 · Dev Patel', icon: 'file' },
]
const FILE_QUERIES = ['budget 2027', 'budget review', 'board deck', 'brand guidelines', 'invoice acme labs', 'invoice december', 'offsite photos', 'onboarding checklist', 'contract hanover']
const FILE_RECENT = ['budget', 'invoice acme', 'brand guidelines']

/** Variation: Full-screen search view. Tapping the bar opens a view that fills the screen. */
export function FullScreenSearchView() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [opened, setOpened] = useState<VItem | null>(null)
  const groups = (q: string): VGroup[] => {
    const t = q.trim()
    if (!t)
      return [
        { label: 'Recent searches', part: 'Recent searches', items: FILE_RECENT.map((r) => ({ value: `q:${r}`, label: r, icon: 'clock' as IconName })) },
        { label: 'Suggested', part: 'Jump-to result', items: FILES.slice(0, 3) },
      ]
    return [
      { label: 'Suggestions', part: 'Query completion', items: [t, ...FILE_QUERIES.filter((x) => has(x, t) && fold(x) !== fold(t)).slice(0, 3)].map((x) => ({ value: `q:${x}`, label: x, icon: 'search' as IconName })) },
      { label: 'Files', part: 'Jump-to result', items: FILES.filter((f) => has(f.label, t)).slice(0, 4) },
    ]
  }
  const shown = query ? FILES.filter((f) => query.split(/\s+/).some((w) => w.length > 2 && has(f.label, w))) : FILES
  return (
    <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
      <div className="relative flex h-full flex-col bg-surface">
        <header className="flex shrink-0 flex-col gap-3 px-4 pb-3 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Files</h2>
            <Ava name="Maya Chen" size="md" />
          </div>
          <DialogTrigger data-part="Search field" className="flex h-12 w-full items-center gap-3 rounded-full border-0 bg-muted px-4 text-start text-base text-ink-3">
            <I name="search" size={18} />
            <span className={cx('flex-1 truncate', query && 'text-ink')}>{query || 'Search in Files'}</span>
          </DialogTrigger>
        </header>
        <div className="min-h-0 flex-1 overflow-auto">
          {opened ? (
            <div className="flex flex-col gap-3 p-4">
              <a href="#" className="flex items-center gap-1 text-sm text-ink-2" onClick={(e) => (prevent(e), setOpened(null))}>
                <I name="arrowLeft" size={14} /> All files
              </a>
              <div className="grid h-40 place-items-center rounded-(--radius) border border-line bg-muted text-ink-3">
                <I name={opened.icon ?? 'file'} size={32} />
              </div>
              <p className="text-base font-semibold">{opened.label}</p>
              <p className="text-sm text-ink-2">{opened.sub}</p>
            </div>
          ) : (
            <>
              {query ? (
                <div className="flex items-center gap-2 px-4 pb-1">
                  <span className="flex-1 text-sm text-ink-2">
                    {shown.length} results for “<span className="text-ink">{query}</span>”
                  </span>
                  <Btn variant="ghost" size="sm" onClick={() => setQuery('')}>
                    Clear
                  </Btn>
                </div>
              ) : (
                <Section>Recent files</Section>
              )}
              <ul>
                {shown.map((f) => (
                  <li key={f.value} className="flex min-h-14 items-center gap-3 px-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
                      <I name={f.icon ?? 'file'} size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{f.label}</span>
                      <span className="block truncate text-xs text-ink-3">{f.sub}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <SearchView
          open={open}
          onOpenChange={setOpen}
          placeholder="Search in Files"
          initial={query}
          groups={groups}
          onRun={(it) => {
            if (it.value.startsWith('q:')) {
              setQuery(it.label)
              setOpened(null)
            } else setOpened(it)
          }}
        />
      </div>
    </Dialog>
  )
}

/* ── Destinations ─────────────────────────────────────────────────────── */

type Place = { id: string; name: string; region: string; kind: 'city' | 'area' | 'landmark' }
const PLACES: Place[] = [
  { id: 'porto', name: 'Porto', region: 'Portugal', kind: 'city' },
  { id: 'ribeira', name: 'Ribeira', region: 'Porto, Portugal', kind: 'area' },
  { id: 'portland-or', name: 'Portland', region: 'Oregon, United States', kind: 'city' },
  { id: 'portland-me', name: 'Portland', region: 'Maine, United States', kind: 'city' },
  { id: 'portofino', name: 'Portofino', region: 'Liguria, Italy', kind: 'city' },
  { id: 'porto-vecchio', name: 'Porto-Vecchio', region: 'Corsica, France', kind: 'city' },
  { id: 'lisbon', name: 'Lisbon', region: 'Portugal', kind: 'city' },
  { id: 'alfama', name: 'Alfama', region: 'Lisbon, Portugal', kind: 'area' },
  { id: 'belem', name: 'Belém Tower', region: 'Lisbon, Portugal', kind: 'landmark' },
  { id: 'kyoto', name: 'Kyoto', region: 'Japan', kind: 'city' },
  { id: 'gion', name: 'Gion', region: 'Kyoto, Japan', kind: 'area' },
  { id: 'fushimi', name: 'Fushimi Inari Shrine', region: 'Kyoto, Japan', kind: 'landmark' },
  { id: 'paris', name: 'Paris', region: 'France', kind: 'city' },
  { id: 'paris-tx', name: 'Paris', region: 'Texas, United States', kind: 'city' },
  { id: 'montmartre', name: 'Montmartre', region: 'Paris, France', kind: 'area' },
  { id: 'barcelona', name: 'Barcelona', region: 'Catalonia, Spain', kind: 'city' },
  { id: 'sagrada', name: 'Sagrada Família', region: 'Barcelona, Spain', kind: 'landmark' },
  { id: 'cape-town', name: 'Cape Town', region: 'Western Cape, South Africa', kind: 'city' },
]
const PLACE_ICON: Record<Place['kind'], IconName> = { city: 'map', area: 'pin', landmark: 'flag' }
const KIND: Record<Place['kind'], string> = { city: 'City', area: 'Neighbourhood', landmark: 'Landmark' }
const placeLabel = (p: Place) => `${p.name}, ${p.region.split(',')[0]}`
const matchPlaces = (t: string) => PLACES.filter((p) => has(p.name, t) || has(p.region, t)).slice(0, 6)
const ambiguous = (p: Place) => PLACES.filter((x) => x.name === p.name).length > 1
const stays = (p: Place) => 96 + ((p.id.length * 37 + p.name.charCodeAt(0) * 5) % 300)

function PlaceItems({ t, tiles }: { t: string; tiles?: boolean }) {
  const list = matchPlaces(t)
  return (
    <AutocompleteGroup data-part="Jump-to result">
      <AutocompleteGroupLabel className={GROUP_LABEL}>Places</AutocompleteGroupLabel>
      {list.map((p) => (
        <AutocompleteItem key={p.id} value={`go:${p.id}`} label={placeLabel(p)} className={cx(ITEM, tiles && 'min-h-14')}>
          <span className={cx('grid shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-2', tiles ? 'size-10' : 'size-7')}>
            <I name={PLACE_ICON[p.kind]} size={tiles ? 18 : 15} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate">
              <Hl text={p.name} q={t} />
            </span>
            <span className={cx('block truncate text-xs', ambiguous(p) ? 'font-medium text-ink-2' : 'text-ink-3')}>{p.region}</span>
          </span>
          <span className="hidden shrink-0 text-xs text-ink-3 @sm:inline">{KIND[p.kind]}</span>
        </AutocompleteItem>
      ))}
    </AutocompleteGroup>
  )
}

function StayCards({ place, when, guests }: { place: Place; when: string; guests: number }) {
  const names = ['Riverside loft', 'Tiled townhouse', 'Studio with terrace', 'Garden flat']
  return (
    <div className="flex flex-col gap-2 p-4">
      <p data-part="Result count" className="text-sm text-ink-2">
        <span className="font-semibold text-ink">{stays(place)} stays</span> in {placeLabel(place)} · {when} · {guests} {guests === 1 ? 'guest' : 'guests'}
      </p>
      <div className="grid grid-cols-2 gap-3 @lg:grid-cols-4">
        {names.map((n, i) => (
          <div key={n} className="flex flex-col gap-1">
            <div className="grid h-20 place-items-center rounded-(--radius) bg-muted text-ink-3">
              <I name="image" size={20} />
            </div>
            <p className="truncate text-sm font-medium">{n}</p>
            <p className="text-xs text-ink-3">
              {place.name} · ★ 4.{9 - i} · <span className="text-ink">€{110 + i * 23}</span> night
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Sample destinations under an empty search, so the page isn't blank before the first search. */
function PopularStays() {
  return (
    <>
      <h3 className="text-sm font-semibold">Popular this winter</h3>
      <div className="grid grid-cols-2 gap-3 @lg:grid-cols-4">
        {[
          ['Lisbon', 'Portugal', '€96'],
          ['Kyoto', 'Japan', '€142'],
          ['Porto', 'Portugal', '€84'],
          ['Paris', 'France', '€158'],
        ].map(([n, r, p]) => (
          <div key={n} className="flex flex-col gap-1">
            <div className="grid h-20 place-items-center rounded-(--radius) bg-muted text-ink-3">
              <I name="image" size={20} />
            </div>
            <p className="truncate text-sm font-medium">{n}</p>
            <p className="text-xs text-ink-3">
              {r} · from <span className="text-ink">{p}</span> night
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

const PRESETS = [
  ['This weekend', 'Dec 18 – 20'],
  ['Christmas week', 'Dec 21 – 28'],
  ['New Year', 'Dec 30 – Jan 2'],
  ['January, flexible', 'Any week in Jan'],
] as const

/** Variation: Destination picker. Suggests places with their region; a pick moves you on to dates. */
export function DestinationPicker() {
  const [text, setText] = useState('')
  const [place, setPlace] = useState<Place | null>(null)
  const [datesOpen, setDatesOpen] = useState(false)
  const [dates, setDates] = useState<string | null>(null)
  const [guests, setGuests] = useState('2')
  const [done, setDone] = useState<{ place: Place; when: string; guests: number } | null>(null)
  const guestsRef = useRef<HTMLButtonElement>(null)
  const [box, anchor] = useBox()
  const t = text.trim()
  const route = useRoute(setText, () => undefined, (v) => {
    const p = PLACES.find((x) => `go:${x.id}` === v)
    if (!p) return
    setPlace(p)
    setText(placeLabel(p))
    setDatesOpen(true)
  })
  const when = PRESETS.find((p) => p[0] === dates)?.[1]
  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex flex-col gap-3 p-4">
        <h2 className="text-lg font-semibold">Find a place to stay</h2>
        <div className="flex flex-col gap-2 rounded-(--radius) border border-line bg-surface p-2 @md:flex-row @md:items-end">
          <Autocomplete
            value={text}
            onValueChange={(v, d) => {
              route.onValueChange(v, d)
              if (d.reason === 'input-change') setPlace(null)
            }}
            onHighlight={route.onHighlight}
            filter={false}
            openOnFocus
            autoHighlight
          >
            <div className="flex min-w-0 flex-col gap-1 @md:grow-2 @md:basis-0">
              <AutocompleteLabel className="px-1 text-xs font-medium text-ink-2">Destination</AutocompleteLabel>
              <div ref={box} data-part="Search field" className="flex h-10 items-center gap-2 rounded-(--radius-sm) border border-line-strong px-2.5 focus-within:border-ink">
                <I name="map" size={16} className="text-ink-3" />
                <AutocompleteInput placeholder="City, neighbourhood or landmark" className={FIELD_INPUT} />
                <ClearBtn label="Clear destination" />
              </div>
            </div>
            <AutocompleteContent anchor={anchor} sideOffset={6} data-part="Suggestion list" className={cx(POP, 'w-(--anchor-width) min-w-72')}>
              <AutocompleteList>
                {t ? (
                  <PlaceItems t={t} />
                ) : (
                  <>
                    <AutocompleteGroup data-part="Recent searches">
                      <AutocompleteGroupLabel className={GROUP_LABEL}>Recent searches</AutocompleteGroupLabel>
                      {['lisbon', 'kyoto'].map((id) => {
                        const p = PLACES.find((x) => x.id === id) as Place
                        return (
                          <AutocompleteItem key={id} value={`go:${id}`} label={placeLabel(p)} className={ITEM}>
                            <I name="clock" size={15} className="text-ink-3" />
                            <span className="flex-1 truncate">{placeLabel(p)}</span>
                            <span className="text-xs text-ink-3">{id === 'lisbon' ? 'Dec 27 – Jan 3' : 'Mar 2027'}</span>
                          </AutocompleteItem>
                        )
                      })}
                    </AutocompleteGroup>
                    <AutocompleteGroup>
                      <AutocompleteGroupLabel className={GROUP_LABEL}>Popular this month</AutocompleteGroupLabel>
                      {['porto', 'barcelona', 'cape-town'].map((id) => {
                        const p = PLACES.find((x) => x.id === id) as Place
                        return (
                          <AutocompleteItem key={id} value={`go:${id}`} label={placeLabel(p)} className={ITEM}>
                            <I name="map" size={15} className="text-ink-3" />
                            <span className="flex-1 truncate">{p.name}</span>
                            <span className="text-xs text-ink-3">{p.region}</span>
                          </AutocompleteItem>
                        )
                      })}
                    </AutocompleteGroup>
                  </>
                )}
                {t && matchPlaces(t).length === 0 && <p className="px-2 py-3 text-sm text-ink-3">No places match “{t}”.</p>}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
          <div className="flex gap-2 @md:contents">
            <Popover open={datesOpen} onOpenChange={setDatesOpen}>
              <div className="flex min-w-0 flex-1 flex-col gap-1 @md:basis-0">
                <span className="px-1 text-xs font-medium text-ink-2">Dates</span>
                <PopoverTrigger
                  data-active={datesOpen ? '' : undefined}
                  className="flex h-10 items-center gap-2 rounded-(--radius-sm) border border-line-strong bg-surface px-2.5 text-start text-sm data-active:border-ink data-active:ring-2 data-active:ring-(--accent)"
                >
                  <I name="calendar" size={16} className="text-ink-3" />
                  <span className={cx('truncate', !when && 'text-ink-3')}>{when ?? 'Add dates'}</span>
                </PopoverTrigger>
              </div>
              <PopoverContent sideOffset={6} finalFocus={() => guestsRef.current} className="z-50 w-72 gap-2 p-3 shadow-(--shadow-pop)">
                <PopoverTitle className="text-sm">{place ? `When are you going to ${place.name}?` : 'When are you going?'}</PopoverTitle>
                <div className="grid grid-cols-2 gap-2">
                  {PRESETS.map(([l, d]) => (
                    <Button
                      key={l}
                      aria-pressed={dates === l}
                      onClick={() => {
                        setDates(l)
                        setDatesOpen(false)
                      }}
                      className="flex flex-col items-start gap-0.5 rounded-(--radius-sm) border border-line-strong bg-surface p-2 text-start hover:bg-muted aria-pressed:border-ink aria-pressed:bg-muted"
                    >
                      <span className="text-sm font-medium">{l}</span>
                      <span className="text-xs text-ink-3">{d}</span>
                    </Button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            <div className="flex w-28 shrink-0 flex-col gap-1 @md:w-32">
              <span className="px-1 text-xs font-medium text-ink-2">Guests</span>
              <Select value={guests} onValueChange={(v) => v && setGuests(v as string)}>
                <SelectTrigger ref={guestsRef} aria-label="Guests" className="h-10 w-full px-2.5 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={cx(POP, 'min-w-32')}>
                  {['1', '2', '3', '4', '5', '6'].map((g) => (
                    <SelectItem key={g} value={g} className={ITEM}>
                      <span className="flex-1">
                        {g} {g === '1' ? 'guest' : 'guests'}
                      </span>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Btn variant="primary" icon="search" className="h-10 @md:px-4" onClick={() => place && setDone({ place, when: when ?? 'Any dates', guests: Number(guests) })} disabled={!place}>
            Search
          </Btn>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto border-t border-line bg-surface">
        {done ? (
          <StayCards {...done} />
        ) : (
          <div className="flex flex-col gap-3 p-4">
            <p className="text-sm text-ink-3">{place ? `Pick dates for ${placeLabel(place)}, then search.` : 'Try “port”: three places share the name, so each shows its region.'}</p>
            <PopularStays />
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const REPOS = [
  { id: 'northwind/web', desc: 'Customer web app' },
  { id: 'northwind/api', desc: 'Public REST and webhook API' },
  { id: 'northwind/design-system', desc: 'Tokens and React components' },
  { id: 'northwind/infra', desc: 'Terraform and deploy scripts' },
]
const CODE = [
  { path: 'src/checkout/applyCoupon.ts', line: 42, code: 'export function applyCoupon(cart: Cart, code: string) {' },
  { path: 'src/checkout/applyGiftCard.ts', line: 18, code: 'if (cart.coupon && card.balance > 0) return combine(cart, card)' },
  { path: 'src/checkout/CouponForm.tsx', line: 77, code: 'const result = applyCoupon(cart, value.trim())' },
  { path: 'src/webhooks/retry.ts', line: 9, code: 'const MAX_RETRIES = 5 // per endpoint, backoff doubles' },
  { path: 'src/webhooks/deliver.ts', line: 61, code: 'await retry(() => post(endpoint, payload), { limit: MAX_RETRIES })' },
  { path: 'src/auth/session.ts', line: 23, code: 'if (session.expiresAt < now) return redirect("/login")' },
  { path: 'docs/webhooks.md', line: 4, code: 'Failed deliveries retry five times with exponential backoff.' },
]
const QUALIFIERS = ['is:open', 'is:closed', 'is:pr', 'is:issue', 'author:@me', 'label:bug', 'language:typescript', 'path:src/', 'in:title']
const SAVED = [
  { name: 'My open pull requests', q: 'is:pr is:open author:@me' },
  { name: 'Needs triage', q: 'is:issue is:open no:label' },
]

/** Pattern as seen in GitHub: scoped header search with recents, repos, saved queries and qualifier completion. */
export function GithubSearchSuggestions() {
  const [q, setQ] = useState('')
  const [scoped, setScoped] = useState(true)
  const [view, setView] = useState<{ kind: 'home' } | { kind: 'search'; q: string; all: boolean } | { kind: 'file'; path: string } | { kind: 'repo'; id: string }>({ kind: 'home' })
  const [open, setOpen] = useState(false)
  const keep = useRef(false)
  const [box, anchor] = useBox()
  const t = q.trim()
  const last = q.endsWith(' ') ? '' : (q.split(' ').pop() ?? '')
  const quals = last ? QUALIFIERS.filter((x) => x.startsWith(last.toLowerCase()) && x !== last) : []
  const head = q.slice(0, q.length - last.length)
  const repos = (t ? REPOS.filter((r) => has(r.id, t)) : REPOS.slice(0, 3)).slice(0, 3)
  const files = t ? CODE.filter((c) => has(c.path, t)).slice(0, 3) : []
  const run = (s: string, all = !scoped) => s.trim() && setView({ kind: 'search', q: s.trim(), all })
  const hi = useRef<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key !== '/' || el.closest('input, textarea, [contenteditable]')) return
      e.preventDefault()
      box.current?.querySelector('input')?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [box])

  const onValueChange = (v: string, d: Det) => {
    const item = hi.current
    if (d.reason !== 'item-press' || !item) return setQ(v)
    d.cancel()
    const [kind, rest] = [item.slice(0, item.indexOf(':')), item.slice(item.indexOf(':') + 1)]
    if (kind === 'qual') {
      keep.current = true
      setQ(head + rest + (rest.endsWith(':') || rest.endsWith('/') ? '' : ' '))
      return
    }
    if (kind === 'q') return setQ(rest), run(rest)
    if (kind === 'scope') return run(q, rest === 'all')
    if (kind === 'repo') return setView({ kind: 'repo', id: rest })
    if (kind === 'file') return setView({ kind: 'file', path: rest })
  }
  const results = view.kind === 'search' ? CODE.filter((c) => fold(view.q).split(/\s+/).filter((w) => !w.includes(':')).every((w) => fold(c.path + c.code).includes(w))) : []
  const word = view.kind === 'search' ? view.q.split(/\s+/).find((w) => !w.includes(':')) ?? '' : ''
  const repoName = view.kind === 'repo' ? view.id : 'northwind/web'

  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-paper px-3">
        <span className="hidden min-w-0 items-center gap-2 text-sm @md:flex">
          <OrgMark name="Northwind" />
          <span className="truncate text-ink-2">northwind /</span>
          <span className="truncate font-semibold">{repoName.split('/')[1]}</span>
        </span>
        <Autocomplete
          value={q}
          onValueChange={onValueChange}
          onHighlight={(v) => {
            hi.current = v
          }}
          onSubmit={(s) => run(s)}
          open={open}
          onOpenChange={(o, d) => {
            if (!o && keep.current) {
              keep.current = false
              d.cancel()
              return
            }
            setOpen(o)
          }}
          filter={false}
          openOnFocus
        >
          <div
            ref={box}
            data-part="Search field"
            className="ms-auto flex h-8 w-full max-w-lg min-w-0 items-center gap-1.5 rounded-(--radius-sm) border border-line-strong bg-surface px-2 focus-within:border-ink"
          >
            <I name="search" size={15} className="text-ink-3" />
            {scoped && (
              <span data-part="Search options" /* design-lint-ignore code, query syntax or log output */ className="inline-flex h-6 shrink-0 items-center gap-0.5 rounded-(--radius-sm) bg-muted ps-1.5 font-mono text-xs text-ink-2">
                repo:{repoName}
                <Button aria-label="Remove repository scope" onClick={() => setScoped(false)} className="grid size-5 min-h-0 min-w-0 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:text-ink">
                  <I name="x" size={12} />
                </Button>
              </span>
            )}
            <AutocompleteInput
              aria-label="Search code, repositories and issues"
              placeholder={scoped ? 'Search this repository' : 'Type / to search'}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !e.currentTarget.value && scoped) setScoped(false)
              }}
              /* design-lint-ignore code, query syntax or log output */ className={cx(FIELD_INPUT, 'font-mono text-xs')}
            />
            <ClearBtn />
            {!q && <Kbd className="@max-sm:hidden">/</Kbd>}
          </div>
          <AutocompleteContent anchor={anchor} sideOffset={6} data-part="Suggestion list" className={cx(POP, 'w-(--anchor-width)')}>
            <AutocompleteList>
              {t && (
                <AutocompleteGroup data-part="Search options">
                  {scoped && (
                    <AutocompleteItem value="scope:repo" label={q} className={ITEM}>
                      <I name="search" size={15} className="text-ink-3" />
                      <span /* design-lint-ignore code, query syntax or log output */ className="min-w-0 flex-1 truncate font-mono text-xs">{t}</span>
                      <span className="shrink-0 text-xs text-ink-3">Search in this repository</span>
                    </AutocompleteItem>
                  )}
                  <AutocompleteItem value="scope:all" label={q} className={ITEM}>
                    <I name="search" size={15} className="text-ink-3" />
                    <span /* design-lint-ignore code, query syntax or log output */ className="min-w-0 flex-1 truncate font-mono text-xs">{t}</span>
                    <span className="shrink-0 text-xs text-ink-3">Search all of Northwind</span>
                  </AutocompleteItem>
                </AutocompleteGroup>
              )}
              {quals.length > 0 && (
                <AutocompleteGroup data-part="Query completion" className="mt-1 border-t border-line pt-1">
                  <AutocompleteGroupLabel className={GROUP_LABEL}>Qualifiers</AutocompleteGroupLabel>
                  {quals.slice(0, 4).map((x) => (
                    <AutocompleteItem key={x} value={`qual:${x}`} label={x} className={ITEM}>
                      <I name="filter" size={15} className="text-ink-3" />
                      <span /* design-lint-ignore code, query syntax or log output */ className="flex-1 font-mono text-xs">
                        <span className="text-ink-3">{last}</span>
                        <span className="font-semibold">{x.slice(last.length)}</span>
                      </span>
                    </AutocompleteItem>
                  ))}
                </AutocompleteGroup>
              )}
              {!t && (
                <AutocompleteGroup data-part="Recent searches">
                  <AutocompleteGroupLabel className={GROUP_LABEL}>Recent</AutocompleteGroupLabel>
                  {['applyCoupon', 'is:pr is:open review-requested:@me', 'webhook retry'].map((r) => (
                    <AutocompleteItem key={r} value={`q:${r}`} label={r} className={ITEM}>
                      <I name="clock" size={15} className="text-ink-3" />
                      <span /* design-lint-ignore code, query syntax or log output */ className="flex-1 truncate font-mono text-xs">{r}</span>
                    </AutocompleteItem>
                  ))}
                </AutocompleteGroup>
              )}
              {(repos.length > 0 || files.length > 0) && (
                <AutocompleteGroup data-part="Jump-to result" className="mt-1 border-t border-line pt-1">
                  <AutocompleteGroupLabel className={GROUP_LABEL}>{t ? 'Jump to' : 'Repositories'}</AutocompleteGroupLabel>
                  {repos.map((r) => (
                    <AutocompleteItem key={r.id} value={`repo:${r.id}`} label={r.id} className={ITEM}>
                      <I name="box" size={15} className="text-ink-2" />
                      <span className="min-w-0 flex-1 truncate">
                        <Hl text={r.id} q={t} />
                      </span>
                      <span className="hidden shrink-0 text-xs text-ink-3 @md:inline">{r.desc}</span>
                    </AutocompleteItem>
                  ))}
                  {files.map((f) => (
                    <AutocompleteItem key={f.path} value={`file:${f.path}`} label={f.path} className={ITEM}>
                      <I name="code" size={15} className="text-ink-2" />
                      <span /* design-lint-ignore code, query syntax or log output */ className="min-w-0 flex-1 truncate font-mono text-xs">
                        <Hl text={f.path} q={t} />
                      </span>
                      <span className="shrink-0 text-xs text-ink-3">File</span>
                    </AutocompleteItem>
                  ))}
                </AutocompleteGroup>
              )}
              {!t && (
                <AutocompleteGroup className="mt-1 border-t border-line pt-1">
                  <AutocompleteGroupLabel className={GROUP_LABEL}>Saved queries</AutocompleteGroupLabel>
                  {SAVED.map((s) => (
                    <AutocompleteItem key={s.name} value={`q:${s.q}`} label={s.q} className={ITEM}>
                      <I name="bookmark" size={15} className="text-ink-3" />
                      <span className="shrink-0">{s.name}</span>
                      <span /* design-lint-ignore code, query syntax or log output */ className="min-w-0 flex-1 truncate text-end font-mono text-xs text-ink-3">{s.q}</span>
                    </AutocompleteItem>
                  ))}
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <Ava name="Lena Novak" size="sm" className="hidden @sm:inline-flex" />
      </header>
      <main className="min-h-0 flex-1 overflow-auto">
        {view.kind === 'search' ? (
          <>
            <p data-part="Result count" className="px-4 pb-1 pt-3 text-xs text-ink-3">
              {results.length} code {results.length === 1 ? 'result' : 'results'} for <span /* design-lint-ignore code, query syntax or log output */ className="font-mono text-ink">{view.q}</span> in {view.all ? 'Northwind' : repoName}
            </p>
            <ul className="flex flex-col gap-2 px-4 pb-4">
              {results.map((c) => (
                <li key={c.path} className="overflow-hidden rounded-(--radius-sm) border border-line">
                  <p /* design-lint-ignore code, query syntax or log output */ className="truncate border-b border-line bg-paper px-3 py-1.5 font-mono text-xs text-ink-2">{c.path}</p>
                  <p /* design-lint-ignore code, query syntax or log output */ className="flex gap-3 truncate px-3 py-1.5 font-mono text-xs">
                    <span className="text-ink-3">{c.line}</span>
                    <span className="truncate">
                      <Hl text={c.code} q={word} />
                    </span>
                  </p>
                </li>
              ))}
              {!results.length && <li className="py-4 text-sm text-ink-2">No code matches. Try removing a qualifier.</li>}
            </ul>
          </>
        ) : view.kind === 'file' ? (
          <div className="p-4">
            <p /* design-lint-ignore code, query syntax or log output */ className="mb-2 font-mono text-xs text-ink-2">{view.path}</p>
            <pre className="overflow-hidden rounded-(--radius-sm) border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-ink-2">
              {CODE.filter((c) => c.path === view.path).map((c) => `${c.line - 1}  \n${c.line}  ${c.code}\n${c.line + 1}    // …`)}
            </pre>
          </div>
        ) : (
          <RepoFiles caption={`${repoName} · ${view.kind === 'repo' ? REPOS.find((r) => r.id === view.id)?.desc : 'Customer web app'}`} />
        )}
      </main>
    </div>
  )
}

/** Repository root listing: rows and columns come from the shared TanStack engine. */
const REPO_FILES = [
  ['folder', '.github', 'Run checks on merge queue', '3 days ago'],
  ['folder', 'docs', 'Document webhook retry limits', 'last week'],
  ['folder', 'src', 'Fix coupon and gift card combination', '2 hours ago'],
  ['folder', 'tests', 'Add checkout regression cases', 'yesterday'],
  ['file', 'package.json', 'Bump design system to 4.2', '2 days ago'],
  ['file', 'README.md', 'Explain local setup with Docker', 'last month'],
  ['file', 'tsconfig.json', 'Enable strict null checks', '3 months ago'],
  ['file', 'vite.config.ts', 'Split vendor chunk for checkout', '3 weeks ago'],
  ['file', 'CHANGELOG.md', 'Release 4.12: gift card fixes', '4 days ago'],
  ['file', 'LICENSE', 'Initial commit', '2 years ago'],
].map(([icon, name, msg, when]) => ({ id: name, icon, name, msg, when }))
const REPO_COLUMNS = [{ key: 'icon' }, { key: 'name' }, { key: 'msg' }, { key: 'when' }]
const REPO_CLS: Record<string, string> = {
  icon: 'w-11 ps-4 pe-2 text-ink-3',
  name: 'whitespace-nowrap pe-4',
  msg: 'hidden w-full truncate text-ink-3 @md:table-cell',
  when: 'whitespace-nowrap pe-4 text-end text-xs text-ink-3',
}

function RepoFiles({ caption }: { caption: string }) {
  const { table } = useExampleTable(REPO_FILES, { columns: REPO_COLUMNS })
  return (
    <table className="w-full text-sm">
      <caption className="px-4 pb-1 pt-3 text-start text-xs text-ink-3">{caption}</caption>
      <tbody className="divide-y divide-line">
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className="h-9">
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className={cx('align-middle', REPO_CLS[cell.column.id])}>
                {cell.column.id === 'icon' ? <I name={cell.getValue() as IconName} size={15} /> : String(cell.getValue())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* Gmail-like mail search */

const MAIL = [
  { id: 'm1', from: 'Jonas Weber', email: 'jonas@northwind.io', subject: 'December invoice for Acme Labs', snippet: 'Attached is the invoice for the December retainer, due Jan 15.', date: 'Dec 16', label: 'Receipts', attach: true, unread: true, age: 1 },
  { id: 'm2', from: 'Maya Chen', email: 'maya@northwind.io', subject: 'Design review notes: checkout', snippet: 'Here are the notes from today, plus the two open questions.', date: 'Dec 15', label: 'Work', attach: false, unread: true, age: 2 },
  { id: 'm3', from: 'Lisbon Air', email: 'trips@lisbonair.example', subject: 'Flight confirmation: LIS to AMS, Dec 27', snippet: 'Your booking reference is K7Q2PX. Check-in opens 24 hours before.', date: 'Dec 14', label: 'Travel', attach: true, unread: false, age: 3 },
  { id: 'm4', from: 'Priya Raman', email: 'priya@northwind.io', subject: 'Contract draft v3', snippet: 'Legal signed off on clause 4. Can you check the payment terms?', date: 'Dec 11', label: 'Work', attach: true, unread: false, age: 6 },
  { id: 'm5', from: 'Sam Okafor', email: 'sam@northwind.io', subject: 'Invoice question from a customer', snippet: 'Hanover Foods asks why the December invoice shows two seats.', date: 'Dec 8', label: 'Support', attach: false, unread: false, age: 9 },
  { id: 'm6', from: 'Acme Labs billing', email: 'billing@acme.example', subject: 'Your receipt no. 4821', snippet: 'Thanks for your payment of €1,240.00.', date: 'Dec 3', label: 'Receipts', attach: true, unread: false, age: 14 },
  { id: 'm7', from: 'Dev Patel', email: 'dev@northwind.io', subject: 'Renewal call notes: Hanover Foods', snippet: 'They want annual billing and a second workspace.', date: 'Nov 27', label: 'Work', attach: false, unread: false, age: 20 },
  { id: 'm8', from: 'Tomás Ortega', email: 'tomas@northwind.io', subject: 'Q1 planning doc', snippet: 'First draft of the Q1 plan is in the shared folder.', date: 'Nov 17', label: 'Work', attach: true, unread: false, age: 30 },
]
type MailQ = { words: string; from: string; label: string; attach: boolean; unread: boolean; time: string }
const EMPTY_Q: MailQ = { words: '', from: '', label: '', attach: false, unread: false, time: 'any' }
const compose = (s: MailQ) => [s.from && `from:${s.from.split('@')[0]}`, s.label && `label:${s.label.toLowerCase()}`, s.attach && 'has:attachment', s.unread && 'is:unread', s.words].filter(Boolean).join(' ')
function parse(text: string): MailQ {
  const s = { ...EMPTY_Q }
  const words: string[] = []
  for (const w of text.trim().split(/\s+/).filter(Boolean)) {
    const [k, v] = w.split(':')
    if (k === 'from' && v) s.from = PEOPLE.find((p) => has(p.email, v))?.email ?? MAIL.find((m) => has(m.email, v))?.email ?? v
    else if (k === 'label' && v) s.label = v[0].toUpperCase() + v.slice(1)
    else if (w === 'has:attachment') s.attach = true
    else if (w === 'is:unread') s.unread = true
    else words.push(w)
  }
  s.words = words.join(' ')
  return s
}
const matchMail = (s: MailQ) =>
  MAIL.filter(
    (m) =>
      (!s.from || m.email === s.from) &&
      (!s.label || m.label === s.label) &&
      (!s.attach || m.attach) &&
      (!s.unread || m.unread) &&
      (s.time === 'any' || m.age <= Number(s.time)) &&
      s.words.split(/\s+/).filter(Boolean).every((w) => has(`${m.subject} ${m.snippet} ${m.from}`, w)),
  )
const MAIL_QUERIES = ['invoice december', 'invoice acme labs', 'invoice question', 'flight confirmation', 'contract draft', 'design review notes', 'receipt', 'renewal call notes']
const LABELS = ['Receipts', 'Travel', 'Work', 'Support']

function Chip({ pressed, onPressedChange, children }: { pressed: boolean; onPressedChange: (p: boolean) => void; children: ReactNode }) {
  return (
    <Toggle
      pressed={pressed}
      onPressedChange={onPressedChange}
      className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-line-strong bg-surface px-3 text-xs text-ink-2 hover:bg-muted data-pressed:border-transparent data-pressed:bg-accent-soft data-pressed:text-ink"
    >
      {pressed && <I name="check" size={12} />}
      {children}
    </Toggle>
  )
}

function ChipMenu({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  const current = options.find((o) => o[0] === value)
  const on = value !== options[0][0]
  return (
    <Menu>
      <MenuTrigger
        data-active={on ? '' : undefined}
        className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-line-strong bg-surface px-3 text-xs text-ink-2 hover:bg-muted data-active:border-transparent data-active:bg-accent-soft data-active:text-ink"
      >
        {on ? current?.[1] : label}
        <I name="chevronDown" size={12} />
      </MenuTrigger>
      <MenuContent className={cx(POP, 'min-w-44')}>
        <MenuRadioGroup value={value} onValueChange={(v) => onChange(v as string)}>
          {options.map(([v, l]) => (
            <MenuRadioItem key={v} value={v} closeOnSelect className={ITEM}>
              <span className="flex-1">{l}</span>
              <MenuItemIndicator />
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

/** Pattern as seen in Gmail: suggestions mix contacts, labels and messages; options open advanced fields; chips refine. */
export function GoogleWorkspaceGmailSearch() {
  const [text, setText] = useState('')
  const [s, setS] = useState<MailQ | null>(null)
  const [openMsg, setOpenMsg] = useState<string | null>(null)
  const [adv, setAdv] = useState(false)
  const [form, setForm] = useState({ from: '', subject: '', words: '', attach: false })
  const [box, anchor] = useBox()
  const t = text.trim()
  const apply = (next: MailQ) => {
    setS(next)
    setText(compose(next))
    setOpenMsg(null)
  }
  const route = useRoute(setText, (v) => apply(parse(v)), (v) => {
    const [k, rest] = [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)]
    if (k === 'from') apply({ ...EMPTY_Q, from: rest })
    else if (k === 'label') apply({ ...EMPTY_Q, label: rest })
    else if (k === 'go') {
      setOpenMsg(rest)
      setText('')
    }
  })
  const list = s ? matchMail(s) : MAIL
  const msg = MAIL.find((m) => m.id === openMsg)
  const senders: [string, string][] = [['', 'From anyone'], ...[...new Set(MAIL.map((m) => m.email))].slice(0, 6).map((e): [string, string] => [e, MAIL.find((m) => m.email === e)?.from ?? e])]
  const tq = t.split(/\s+/).pop() ?? ''

  return (
    <div className="flex h-full bg-paper">
      <nav aria-label="Mailboxes" className="hidden w-44 shrink-0 flex-col gap-0.5 p-2 @lg:flex">
        <Btn variant="outline" icon="edit" className="mb-2 h-10 justify-start rounded-(--radius)">
          Compose
        </Btn>
        {(
          [
            ['inbox', 'Inbox', 2],
            ['star', 'Starred'],
            ['send', 'Sent'],
            ['file', 'Drafts', 1],
          ] as [IconName, string, number?][]
        ).map(([icon, l, c]) => (
          <a key={l} href="#" onClick={prevent} aria-current={l === 'Inbox' ? 'page' : undefined} data-active={l === 'Inbox' ? '' : undefined} className="flex h-8 items-center gap-3 rounded-full px-3 text-sm text-ink-2 hover:bg-muted data-active:bg-accent-soft data-active:font-semibold data-active:text-ink">
            <I name={icon} size={16} />
            <span className="flex-1">{l}</span>
            {c && <span className="text-xs">{c}</span>}
          </a>
        ))}
        <p className="px-3 pb-1 pt-3 text-xs font-medium text-ink-3">Labels</p>
        {LABELS.map((l) => (
          <a key={l} href="#" onClick={(e) => (prevent(e), apply({ ...EMPTY_Q, label: l }))} className="flex h-8 items-center gap-3 rounded-full px-3 text-sm text-ink-2 hover:bg-muted">
            <I name="tag" size={16} />
            {l}
          </a>
        ))}
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 px-3">
          <Autocomplete value={text} onValueChange={route.onValueChange} onHighlight={route.onHighlight} onSubmit={(v) => apply(parse(v))} filter={false} openOnFocus>
            <form role="search" onSubmit={(e: FormEvent) => e.preventDefault()} className="min-w-0 flex-1">
              <div ref={box} data-part="Search field" className="flex h-10 max-w-2xl items-center gap-2 rounded-full bg-muted pe-1 ps-3 focus-within:bg-surface focus-within:ring-1 focus-within:ring-(--line-strong)">
                <I name="search" size={18} className="text-ink-2" />
                <AutocompleteInput aria-label="Search mail" placeholder="Search mail" className={FIELD_INPUT} />
                <ClearBtn />
                <Popover
                  open={adv}
                  onOpenChange={(o) => {
                    if (o) {
                      const cur = parse(text)
                      setForm({ from: cur.from, subject: '', words: cur.words, attach: cur.attach })
                    }
                    setAdv(o)
                  }}
                >
                  <PopoverTrigger data-part="Search options" aria-label="Show search options" className="grid size-8 shrink-0 place-items-center rounded-full border-0 bg-transparent text-ink-2 hover:bg-line">
                    <I name="sliders" size={18} />
                  </PopoverTrigger>
                  <PopoverContent align="end" sideOffset={10} className="z-50 w-80 max-w-none gap-3 p-4 shadow-(--shadow-pop)">
                    <PopoverTitle className="text-sm">Search options</PopoverTitle>
                    {(
                      [
                        ['from', 'From', 'name or email'],
                        ['subject', 'Subject', 'words in the subject'],
                        ['words', 'Has the words', 'anywhere in the message'],
                      ] as const
                    ).map(([k, l, ph]) => (
                      <Field key={k} className="grid grid-cols-3 items-center gap-2">
                        <FieldLabel className="text-xs text-ink-2">{l}</FieldLabel>
                        <Input value={form[k]} onValueChange={(v) => setForm({ ...form, [k]: v })} placeholder={ph} className="col-span-2 h-8 text-sm" />
                      </Field>
                    ))}
                    <label className="text-sm">
                      <Checkbox checked={form.attach} onCheckedChange={(c) => setForm({ ...form, attach: c === true })}>
                        <CheckboxIndicator />
                      </Checkbox>
                      Has attachment
                    </label>
                    <div className="flex justify-end gap-2">
                      <Btn variant="ghost" onClick={() => setAdv(false)}>
                        Cancel
                      </Btn>
                      <Btn
                        variant="primary"
                        onClick={() => {
                          const from = form.from.trim() ? parse(`from:${form.from.trim().split(/\s+/)[0]}`).from : ''
                          apply({ ...EMPTY_Q, from, words: [form.subject, form.words].join(' ').trim(), attach: form.attach })
                          setAdv(false)
                        }}
                      >
                        Search
                      </Btn>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </form>
            <AutocompleteContent anchor={anchor} sideOffset={4} data-part="Suggestion list" className={cx(POP, 'w-(--anchor-width) py-2')}>
              <AutocompleteList>
                {!t && (
                  <AutocompleteGroup data-part="Recent searches">
                    {['from:jonas invoice', 'has:attachment contract', 'flight confirmation'].map((r) => (
                      <AutocompleteItem key={r} value={`q:${r}`} label={r} className={ITEM}>
                        <I name="clock" size={16} className="text-ink-3" />
                        <span className="flex-1 truncate">{r}</span>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                )}
                {t && (
                  <AutocompleteGroup data-part="Query completion">
                    {MAIL_QUERIES.filter((x) => has(x, tq) && fold(x) !== fold(t))
                      .slice(0, 3)
                      .map((c) => (
                        <AutocompleteItem key={c} value={`q:${c}`} label={c} className={ITEM}>
                          <I name="search" size={16} className="text-ink-3" />
                          <Match completion />
                        </AutocompleteItem>
                      ))}
                    {PEOPLE.filter((p) => has(p.name, tq) || has(p.email, tq))
                      .slice(0, 2)
                      .map((p) => (
                        <AutocompleteItem key={p.email} value={`from:${p.email}`} label={p.name} className={ITEM}>
                          <Ava name={p.name} size="xs" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={p.name} q={tq} /> <span className="text-xs text-ink-3">{p.email}</span>
                          </span>
                          <span className="text-xs text-ink-3">Mail from</span>
                        </AutocompleteItem>
                      ))}
                    {LABELS.filter((l) => has(l, tq)).map((l) => (
                      <AutocompleteItem key={l} value={`label:${l}`} label={l} className={ITEM}>
                        <I name="tag" size={16} className="text-ink-3" />
                        <span className="flex-1">
                          <Hl text={l} q={tq} />
                        </span>
                        <span className="text-xs text-ink-3">Label</span>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                )}
                {t && (
                  <AutocompleteGroup data-part="Jump-to result" className="mt-1 border-t border-line pt-1">
                    {MAIL.filter((m) => has(m.subject, tq) || has(m.from, tq))
                      .slice(0, 3)
                      .map((m) => (
                        <AutocompleteItem key={m.id} value={`go:${m.id}`} label={m.subject} className={ITEM}>
                          <I name="mail" size={16} className="text-ink-3" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={m.subject} q={tq} />
                            <span className="ms-2 text-xs text-ink-3">{m.from}</span>
                          </span>
                          <span className="text-xs text-ink-3">{m.date}</span>
                        </AutocompleteItem>
                      ))}
                  </AutocompleteGroup>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
          <Ava name="Dev Patel" size="md" className="hidden @sm:inline-flex" />
        </header>
        <main className="mx-2 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-(--radius) bg-surface">
          {s && !msg && (
            <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-line px-3 py-2">
              <ChipMenu label="From" value={s.from} options={senders} onChange={(from) => apply({ ...s, from })} />
              <ChipMenu
                label="Any time"
                value={s.time}
                options={[
                  ['any', 'Any time'],
                  ['7', 'Last 7 days'],
                  ['30', 'Last 30 days'],
                ]}
                onChange={(time) => apply({ ...s, time })}
              />
              <Chip pressed={s.attach} onPressedChange={(attach) => apply({ ...s, attach })}>
                Has attachment
              </Chip>
              <Chip pressed={s.unread} onPressedChange={(unread) => apply({ ...s, unread })}>
                Is unread
              </Chip>
              <Btn variant="ghost" size="sm" className="ms-auto" onClick={() => (setS(null), setText(''))}>
                Clear
              </Btn>
            </div>
          )}
          {msg ? (
            <div className="flex flex-col gap-2 overflow-auto p-4">
              <a href="#" onClick={(e) => (prevent(e), setOpenMsg(null))} className="flex items-center gap-1 text-xs text-ink-2">
                <I name="arrowLeft" size={12} /> Back
              </a>
              <h2 className="text-lg font-semibold">{msg.subject}</h2>
              <div className="flex items-center gap-2 text-sm">
                <Ava name={msg.from} size="md" />
                <span className="font-medium">{msg.from}</span>
                <span className="text-xs text-ink-3">&lt;{msg.email}&gt;</span>
                <span className="ms-auto text-xs text-ink-3">{msg.date}</span>
              </div>
              <p className="text-sm text-ink-2">{msg.snippet}</p>
            </div>
          ) : (
            <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
              {list.map((m) => (
                <li key={m.id} className={cx('flex h-10 min-w-0 items-center gap-3 px-3 text-sm', !m.unread && 'text-ink-2')}>
                  <span className={cx('w-24 shrink-0 truncate @md:w-36', m.unread && 'font-semibold text-ink')}>{m.from}</span>
                  <span className="min-w-0 flex-1 truncate">
                    <span className={cx(m.unread && 'font-semibold text-ink')}>{m.subject}</span>
                    <span className="hidden text-ink-3 @md:inline"> · {m.snippet}</span>
                  </span>
                  {m.attach && <I name="paperclip" size={14} className="text-ink-3" />}
                  <Badge tone="outline" className="@max-xl:hidden">
                    {m.label}
                  </Badge>
                  <span className="w-12 shrink-0 text-end text-xs text-ink-3">{m.date}</span>
                </li>
              ))}
              {!list.length && <li className="p-4 text-sm text-ink-2">No messages match. Remove a chip to widen the search.</li>}
            </ul>
          )}
        </main>
      </div>
    </div>
  )
}

/** Pattern as seen in Material 3: a pill search bar that opens a full-screen search view with grouped suggestions. */
export function MaterialSearchView() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [opened, setOpened] = useState<string | null>(null)
  const groups = (q: string): VGroup[] => {
    const t = q.trim()
    if (!t)
      return [
        { label: 'Recent', part: 'Recent searches', items: ['flight confirmation', 'invoice acme', 'contract draft'].map((r) => ({ value: `q:${r}`, label: r, icon: 'clock' as IconName, fill: true })) },
        { label: 'Contacts', part: 'Jump-to result', items: PEOPLE.slice(0, 3).map((p) => ({ value: `p:${p.name}`, label: p.name, sub: p.email, person: p.name })) },
      ]
    const word = t.split(/\s+/).pop() ?? t
    return [
      { label: 'Suggestions', part: 'Query completion', items: MAIL_QUERIES.filter((x) => has(x, word) && fold(x) !== fold(t)).slice(0, 3).map((x) => ({ value: `q:${x}`, label: x, icon: 'search' as IconName, fill: true })) },
      { label: 'Messages', part: 'Jump-to result', items: MAIL.filter((m) => has(m.subject, word) || has(m.from, word)).slice(0, 3).map((m) => ({ value: `go:${m.id}`, label: m.subject, sub: `${m.from} · ${m.date}`, person: m.from })) },
      { label: 'Contacts', part: 'Jump-to result', items: PEOPLE.filter((p) => has(p.name, word)).slice(0, 2).map((p) => ({ value: `p:${p.name}`, label: p.name, sub: p.email, person: p.name })) },
    ]
  }
  const msg = MAIL.find((m) => m.id === opened)
  const list = query ? matchMail(parse(query)) : MAIL
  return (
    <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
      <div className="relative flex h-full flex-col bg-surface">
        <div className="shrink-0 p-3">
          <div data-part="Search field" className="flex h-14 items-center gap-1 rounded-full bg-muted pe-2 ps-1">
            <IconBtn label="Open navigation" icon="menu" className="size-11 rounded-full" />
            <DialogTrigger className="flex h-full min-w-0 flex-1 items-center border-0 bg-transparent px-1 text-start text-base text-ink-3">
              <span className={cx('truncate', query && 'text-ink')}>{query || 'Search mail'}</span>
            </DialogTrigger>
            {query ? (
              <IconBtn label="Clear search" icon="x" className="size-11 rounded-full" onClick={() => setQuery('')} />
            ) : (
              <Ava name="Dev Patel" size="md" />
            )}
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          {msg ? (
            <div className="flex flex-col gap-3 px-4 py-2">
              <a href="#" onClick={(e) => (prevent(e), setOpened(null))} className="flex items-center gap-1 text-sm text-ink-2">
                <I name="arrowLeft" size={14} /> Inbox
              </a>
              <p className="text-xl">{msg.subject}</p>
              <div className="flex items-center gap-3">
                <Ava name={msg.from} size="lg" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{msg.from}</span>
                  <span className="block text-xs text-ink-3">{msg.date}</span>
                </span>
              </div>
              <p className="text-sm text-ink-2">{msg.snippet}</p>
            </div>
          ) : (
            <>
              <Section>{query ? `${list.length} results` : 'Inbox'}</Section>
              <ul>
                {list.map((m) => (
                  <li key={m.id} className="flex min-h-18 items-start gap-3 px-4 py-2.5">
                    <Ava name={m.from} size="lg" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-2">
                        <span className={cx('min-w-0 flex-1 truncate text-sm', m.unread && 'font-semibold')}>{m.from}</span>
                        <span className="text-xs text-ink-3">{m.date}</span>
                      </span>
                      <span className={cx('block truncate text-sm', m.unread ? 'font-semibold' : 'text-ink-2')}>{m.subject}</span>
                      <span className="block truncate text-xs text-ink-3">{m.snippet}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <SearchView
          m3
          open={open}
          onOpenChange={setOpen}
          placeholder="Search mail"
          initial={query}
          groups={groups}
          onRun={(it) => {
            if (it.value.startsWith('go:')) setOpened(it.value.slice(3))
            else {
              setOpened(null)
              setQuery(it.value.startsWith('p:') ? `from:${PEOPLE.find((p) => p.name === it.label)?.email.split('@')[0]}` : it.label)
            }
          }}
        />
      </div>
    </Dialog>
  )
}

/** Pattern as seen in Airbnb: a segmented pill bar; picking a destination moves straight on to dates. */
export function AirbnbDestinationSearch() {
  const [text, setText] = useState('')
  const [place, setPlace] = useState<Place | null>(null)
  const [active, setActive] = useState<'where' | 'dates' | 'who' | null>(null)
  const [range, setRange] = useState<[string, string] | null>(null)
  const [guests, setGuests] = useState({ adults: 2, children: 0 })
  const [done, setDone] = useState<{ place: Place; when: string; guests: number } | null>(null)
  const [bar, anchor] = useBox()
  const t = text.trim()
  const route = useRoute(setText, () => undefined, (v) => {
    const p = PLACES.find((x) => `go:${x.id}` === v)
    if (!p) return
    setPlace(p)
    setText(placeLabel(p))
    setActive('dates')
  })
  const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  const total = guests.adults + guests.children
  const seg = 'flex h-full min-w-0 flex-col justify-center rounded-full px-5 text-start hover:bg-muted data-active:bg-surface data-active:shadow-(--shadow-pop)'
  const segLabel = 'text-xs font-semibold text-ink'
  const segValue = 'truncate text-sm text-ink-3'
  const search = () => {
    if (!place) return setActive('where')
    setDone({ place, when: range ? `${fmt(range[0])} – ${fmt(range[1])}` : 'Any week', guests: total })
    setActive(null)
  }
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex flex-col items-center gap-4 border-b border-line px-3 pb-5 pt-4">
        <Tabs defaultValue="stays">
          <TabsList aria-label="Search for" className="flex gap-5 text-sm">
            {[['stays', 'Stays'], ['experiences', 'Experiences']].map(([v, l]) => (
              <TabsTab key={v} value={v} className="h-auto border-0 border-b-2 border-transparent bg-transparent px-0 pb-1 text-sm text-ink-3 hover:text-ink data-selected:border-ink data-selected:font-semibold data-selected:text-ink">
                {l}
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
        <div
          ref={bar}
          className={cx('flex h-16 w-full max-w-3xl items-center rounded-full border border-line shadow-(--shadow-pop)', active ? 'bg-muted' : 'bg-surface')}
        >
          <Autocomplete
            value={text}
            onValueChange={(v, d) => {
              route.onValueChange(v, d)
              if (d.reason === 'input-change') setPlace(null)
            }}
            onHighlight={route.onHighlight}
            filter={false}
            openOnFocus
            autoHighlight
          >
            <label data-active={active === 'where' ? '' : undefined} className={cx(seg, 'grow-3 basis-0 cursor-text')}>
              <span className={segLabel}>Where</span>
              <AutocompleteInput
                data-part="Search field"
                placeholder="Search destinations"
                onFocus={() => setActive('where')}
                className={cx(FIELD_INPUT, 'h-6 text-ink')}
              />
            </label>
            <AutocompleteContent anchor={anchor} align="start" sideOffset={10} data-part="Suggestion list" className={cx(POP, 'w-96 max-w-full rounded-(--radius) p-2')}>
              <AutocompleteList>
                {t ? (
                  <PlaceItems t={t} tiles />
                ) : (
                  <AutocompleteGroup data-part="Recent searches">
                    <AutocompleteGroupLabel className={GROUP_LABEL}>Suggested destinations</AutocompleteGroupLabel>
                    {(
                      [
                        ['lisbon', 'clock', 'Recent · Dec 27 – Jan 3'],
                        ['porto', 'map', 'For its riverside food scene'],
                        ['kyoto', 'map', 'Popular for temples in winter'],
                        ['cape-town', 'map', 'Summer beaches, south of the equator'],
                      ] as [string, IconName, string][]
                    ).map(([id, icon, why]) => {
                      const p = PLACES.find((x) => x.id === id) as Place
                      return (
                        <AutocompleteItem key={id} value={`go:${id}`} label={placeLabel(p)} className={cx(ITEM, 'min-h-14')}>
                          <span className="grid size-10 shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
                            <I name={icon} size={18} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate">{placeLabel(p)}</span>
                            <span className="block truncate text-xs text-ink-3">{why}</span>
                          </span>
                        </AutocompleteItem>
                      )
                    })}
                  </AutocompleteGroup>
                )}
                {t && matchPlaces(t).length === 0 && <p className="px-2 py-3 text-sm text-ink-3">No places match “{t}”.</p>}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
          <span aria-hidden="true" className="h-8 w-px bg-line" />
          <Popover open={active === 'dates'} onOpenChange={(o) => setActive(o ? 'dates' : null)}>
            <PopoverTrigger data-active={active === 'dates' ? '' : undefined} className={cx(seg, 'flex-1 border-0 bg-transparent')}>
              <span className={segLabel}>Dates</span>
              <span className={cx(segValue, range && 'text-ink')}>{range ? `${fmt(range[0])} – ${fmt(range[1])}` : 'Add dates'}</span>
            </PopoverTrigger>
            <PopoverContent anchor={anchor} sideOffset={10} className="z-50 w-80 max-w-none gap-2 rounded-(--radius) p-4 shadow-(--shadow-pop)">
              <PopoverTitle className="text-sm">{place ? `Dates in ${place.name}` : 'When are you going?'}</PopoverTitle>
              <Calendar
                mode="range"
                today="2026-12-17"
                min="2026-12-17"
                defaultMonth="2026-12"
                value={range}
                onValueChange={(v) => {
                  if (Array.isArray(v) && v.length === 2) {
                    setRange([v[0], v[1]])
                    setActive('who')
                  }
                }}
                className="w-full"
              >
                <div className="flex items-center justify-between">
                  <CalendarPrevious aria-label="Previous month" className="border-0">
                    <I name="chevronLeft" size={16} />
                  </CalendarPrevious>
                  <CalendarHeading className="text-sm font-semibold" />
                  <CalendarNext aria-label="Next month" className="border-0">
                    <I name="chevronRight" size={16} />
                  </CalendarNext>
                </div>
                <CalendarGrid className="w-full">
                  <CalendarWeekdays>{(i) => <CalendarWeekday index={i} className="text-xs text-ink-3" />}</CalendarWeekdays>
                  <CalendarWeeks>{(cell) => <CalendarDay value={cell.date} className="text-sm" />}</CalendarWeeks>
                </CalendarGrid>
              </Calendar>
            </PopoverContent>
          </Popover>
          <span aria-hidden="true" className="hidden h-8 w-px bg-line @sm:block" />
          <Popover open={active === 'who'} onOpenChange={(o) => setActive(o ? 'who' : null)}>
            <PopoverTrigger data-active={active === 'who' ? '' : undefined} className={cx(seg, 'hidden flex-1 border-0 bg-transparent @sm:flex')}>
              <span className={segLabel}>Who</span>
              <span className={cx(segValue, total > 0 && 'text-ink')}>{total} {total === 1 ? 'guest' : 'guests'}</span>
            </PopoverTrigger>
            <PopoverContent anchor={anchor} align="end" sideOffset={10} className="z-50 w-72 max-w-none gap-1 rounded-(--radius) p-4 shadow-(--shadow-pop)">
              <PopoverTitle className="sr-only">Guests</PopoverTitle>
              {(
                [
                  ['adults', 'Adults', 'Ages 13 or above', 1],
                  ['children', 'Children', 'Ages 2 to 12', 0],
                ] as const
              ).map(([k, l, d, min]) => (
                <div key={k} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{l}</span>
                    <span className="block text-xs text-ink-3">{d}</span>
                  </span>
                  <IconBtn label={`Fewer ${l.toLowerCase()}`} icon="minus" className="rounded-full border-line-strong" disabled={guests[k] <= min} onClick={() => setGuests({ ...guests, [k]: guests[k] - 1 })} />
                  <span aria-live="polite" className="w-5 text-center text-sm tabular-nums">
                    {guests[k]}
                  </span>
                  <IconBtn label={`More ${l.toLowerCase()}`} icon="plus" className="rounded-full border-line-strong" onClick={() => setGuests({ ...guests, [k]: guests[k] + 1 })} />
                </div>
              ))}
            </PopoverContent>
          </Popover>
          <Btn variant="primary" aria-label="Search" onClick={search} className="me-2 size-12 rounded-full p-0 @lg:w-auto @lg:px-4">
            <I name="search" size={18} />
            <span className="hidden @lg:inline">Search</span>
          </Btn>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        {done ? (
          <StayCards {...done} />
        ) : (
          <div className="flex flex-col gap-3 p-4">
            <p className="text-sm text-ink-3">{place ? `${placeLabel(place)} picked. Choose dates next.` : 'Type “paris”: two places share the name, so each shows its region.'}</p>
            <PopularStays />
          </div>
        )}
      </div>
    </div>
  )
}
