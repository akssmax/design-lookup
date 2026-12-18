import { useRef, useState } from 'react'
import { columnFilteringFeature, createColumnHelper, createFilteredRowModel, globalFilteringFeature, tableFeatures, useTable } from '@tanstack/react-table'
import type { FilterFn } from '@tanstack/react-table'
import type { KeyboardEvent, ReactNode } from 'react'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Button } from '@ui-sdk/react/button'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, I, ISSUES, IconBtn, Kbd, PEOPLE, STATUS, cx } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const terms = (q: string) => q.trim().toLowerCase().split(/\s+/).filter((t) => t && !t.includes(':'))
const matches = (q: string, ...fields: string[]) => {
  const hay = fields.join(' ').toLowerCase()
  return terms(q).every((t) => hay.includes(t))
}

/** Marks every query term inside `text`. */
function Hl({ text, q }: { text: string; q: string }) {
  const t = terms(q)
  if (!t.length) return <>{text}</>
  const re = new RegExp(`(${t.map(escRe).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((s, i) =>
        i % 2 ? (
          <mark key={i} className="rounded-sm bg-accent-soft font-semibold text-ink">
            {s}
          </mark>
        ) : (
          s
        ),
      )}
    </>
  )
}

/** A search box: icon, field, clear button. Esc clears. */
function SearchBox({
  value,
  onChange,
  label,
  placeholder,
  className,
  autoFocus,
  onKeyDown,
  children,
}: {
  value: string
  onChange: (v: string) => void
  label: string
  placeholder: string
  className?: string
  autoFocus?: boolean
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void
  children?: ReactNode
}) {
  return (
    <InputGroup data-part="Search field" className={cx('h-8 gap-1.5 rounded-(--radius-sm) border-line-strong bg-surface ps-2.5 text-sm', className)}>
      <I name="search" size={15} className="text-ink-3" />
      {children}
      <Input
        data-part="Placeholder hint"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        autoFocus={autoFocus}
        onValueChange={(v) => onChange(v)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.stopPropagation()
            onChange('')
          }
          onKeyDown?.(e)
        }}
        className="min-w-0 text-sm"
      />
      <InputClear data-part="Clear button" aria-label="Clear search" className="size-6" />
    </InputGroup>
  )
}

const panelBox =
  // design-lint-ignore the panel is capped by the example frame
  'absolute inset-x-3 top-2 z-50 mx-auto flex max-h-[calc(100%-1.5rem)] max-w-xl flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop)'
const cmdRoot = 'flex min-h-0 w-full max-w-none flex-1 flex-col rounded-none border-0 bg-transparent text-sm'
const cmdList = 'max-h-none min-h-0 flex-1 overflow-auto p-1.5'
const groupLabel = 'px-2 pb-1 pt-2 text-xs font-medium text-ink-3'
const itemCls = 'flex min-h-9 cursor-default items-center gap-2.5 rounded-(--radius-sm) px-2 py-1 text-sm text-ink outline-none data-highlighted:bg-muted data-highlighted:outline-none'

function Scrim({ onClose }: { onClose: () => void }) {
  return <div aria-hidden="true" className="absolute inset-0 z-40 bg-(--scrim)" onClick={onClose} />
}

/** Open state for an in-frame search panel: starts open without stealing focus. */
function usePanel(initial = true) {
  const [open, setOpen] = useState(initial)
  const [focusOnOpen, setFocusOnOpen] = useState(false)
  const trigger = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLDivElement>(null)
  return {
    open,
    focusOnOpen,
    trigger,
    input,
    show: () => {
      setFocusOnOpen(true)
      setOpen(true)
    },
    close: () => {
      setOpen(false)
      requestAnimationFrame(() => trigger.current?.querySelector('button')?.focus())
    },
    focusInput: () => input.current?.querySelector('input')?.focus(),
  }
}

/* ── data ─────────────────────────────────────────────────────────────── */

const CUSTOMERS = [
  { name: 'Ines Duarte', company: 'Lumen Bakery', email: 'ines@lumenbakery.pt', plan: 'Growth', mrr: 249, country: 'Portugal' },
  { name: 'Kofi Mensah', company: 'Accra Freight', email: 'kofi@accrafreight.com', plan: 'Scale', mrr: 1290, country: 'Ghana' },
  { name: 'Hana Sato', company: 'Sato Ceramics', email: 'hana@satoceramics.jp', plan: 'Starter', mrr: 49, country: 'Japan' },
  { name: 'Lucas Meyer', company: 'Meyer & Söhne', email: 'lucas@meyer-soehne.de', plan: 'Growth', mrr: 249, country: 'Germany' },
  { name: 'Amara Obi', company: 'Brightpath Tutors', email: 'amara@brightpath.ng', plan: 'Growth', mrr: 249, country: 'Nigeria' },
  { name: 'Chloé Martin', company: 'Atelier Martin', email: 'chloe@ateliermartin.fr', plan: 'Starter', mrr: 49, country: 'France' },
  { name: 'Diego Alvarez', company: 'Cumbre Outdoor', email: 'diego@cumbre.mx', plan: 'Scale', mrr: 1290, country: 'Mexico' },
  { name: 'Freya Lindqvist', company: 'Nordljus Studio', email: 'freya@nordljus.se', plan: 'Growth', mrr: 249, country: 'Sweden' },
  { name: 'Rohan Iyer', company: 'Monsoon Labs', email: 'rohan@monsoonlabs.in', plan: 'Enterprise', mrr: 4800, country: 'India' },
  { name: 'Grace Kim', company: 'Harbor Dental', email: 'grace@harbordental.com', plan: 'Starter', mrr: 49, country: 'Canada' },
  { name: 'Omar Haddad', company: 'Cedar Logistics', email: 'omar@cedarlog.ae', plan: 'Scale', mrr: 1290, country: 'UAE' },
  { name: 'Sofia Rossi', company: 'Trattoria Rossi', email: 'sofia@trattoriarossi.it', plan: 'Starter', mrr: 49, country: 'Italy' },
  { name: 'Liam Byrne', company: 'Byrne Builders', email: 'liam@byrnebuild.ie', plan: 'Growth', mrr: 249, country: 'Ireland' },
  { name: 'Mei Wong', company: 'Jade Garden Group', email: 'mei@jadegarden.hk', plan: 'Enterprise', mrr: 3600, country: 'Hong Kong' },
]

const DOCS = [
  { title: 'Refund policy', path: 'Handbook / Billing' },
  { title: 'On-call guide', path: 'Engineering / Handbook' },
  { title: 'Release checklist', path: 'Engineering / Process' },
  { title: 'Webhook retries runbook', path: 'Engineering / Runbooks' },
  { title: 'Brand voice guide', path: 'Marketing / Brand' },
  { title: 'Checkout redesign spec', path: 'Product / Payments' },
  { title: 'SSO setup for admins', path: 'Help center / Security' },
]

const CHANNELS = [
  { name: 'design-crit', members: 18 },
  { name: 'eng-payments', members: 42 },
  { name: 'launch-q1', members: 27 },
  { name: 'support-escalations', members: 15 },
  { name: 'general', members: 186 },
]

const MESSAGES = [
  { who: 'Priya Raman', ch: 'eng-payments', text: 'Coupon + gift card combo still fails on checkout, repro steps in the issue', when: '10:42' },
  { who: 'Maya Chen', ch: 'design-crit', text: 'New status badge contrast passes in dark mode now', when: '10:15' },
  { who: 'Jonas Weber', ch: 'eng-payments', text: 'SSO loop is back for expired sessions, rolling back the auth deploy', when: '09:58' },
  { who: 'Tomás Ortega', ch: 'launch-q1', text: 'Launch brief is ready for review, comments by Friday please', when: '09:30' },
  { who: 'Sam Okafor', ch: 'support-escalations', text: 'Three tickets today about invoice export missing December', when: 'Yesterday' },
  { who: 'Dev Patel', ch: 'general', text: 'Slack digest at 9am local time ships next week', when: 'Yesterday' },
]

/* ── Variations ───────────────────────────────────────────────────────── */

type Customer = (typeof CUSTOMERS)[number]
const custFeatures = tableFeatures({ columnFilteringFeature, globalFilteringFeature, filteredRowModel: createFilteredRowModel() })
/** Every query word must appear somewhere in the row: name, company, email or country. */
const custSearch: FilterFn<typeof custFeatures, Customer> = (row, _id, q: string) => matches(q, row.original.name, row.original.company, row.original.email, row.original.country)
const cc = createColumnHelper<typeof custFeatures, Customer>()
const CUST_COLUMNS = cc.columns([
  cc.accessor('name', { header: 'Customer' }),
  cc.accessor('email', { header: 'Email' }),
  cc.accessor('country', { header: 'Country' }),
  cc.accessor('plan', { header: 'Plan' }),
  cc.accessor('mrr', { header: 'MRR' }),
])
/** Per-column classes, shared by header and cells so they line up. */
const CUST_CLS: Record<string, string> = {
  name: 'px-4 text-start',
  email: 'hidden truncate px-2 text-start @md:table-cell',
  country: 'hidden px-2 text-start @lg:table-cell',
  plan: 'px-2 text-start',
  mrr: 'px-4 text-end tabular-nums',
}
const CUST_CELL: Record<string, (c: Customer, q: string) => ReactNode> = {
  name: (c, q) => (
    <>
      <span className="block truncate font-medium">
        <Hl text={c.name} q={q} />
      </span>
      <span className="block truncate text-xs text-ink-3 @md:hidden">
        <Hl text={c.company} q={q} />
      </span>
    </>
  ),
  email: (c, q) => <Hl text={c.email} q={q} />,
  country: (c, q) => <Hl text={c.country} q={q} />,
  plan: (c) => <Badge tone={c.plan === 'Enterprise' ? 'strong' : 'neutral'}>{c.plan}</Badge>,
  mrr: (c) => `$${c.mrr.toLocaleString('en-US')}`,
}

/** Variation: Inline field. A search box in the table toolbar filters the rows as you type. */
export function InlineField() {
  const [q, setQ] = useState('')
  const table = useTable({ features: custFeatures, columns: CUST_COLUMNS, data: CUSTOMERS, getRowId: (c) => c.email, globalFilterFn: custSearch, state: { globalFilter: q } })
  const rows = table.getRowModel().rows
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex shrink-0 items-baseline gap-2 px-4 pb-2 pt-4">
        <h2 className="text-lg font-semibold">Customers</h2>
        <span className="text-sm text-ink-3">{CUSTOMERS.length} accounts</span>
      </div>
      <div data-part="Table toolbar" role="search" className="flex shrink-0 items-center gap-2 border-y border-line bg-paper px-4 py-2">
        <SearchBox value={q} onChange={setQ} label="Search customers" placeholder="Search by name, company, email or country" className="max-w-sm flex-1" />
        <span aria-live="polite" className="hidden text-xs text-ink-3 @md:inline">
          {q ? `${rows.length} of ${CUSTOMERS.length}` : ''}
        </span>
        <div className="flex-1" />
        <IconBtn label="Export" icon="download" />
        <Btn variant="primary" icon="plus" className="@max-sm:hidden">
          Add customer
        </Btn>
      </div>
      <div data-part="Results table" className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-surface text-xs text-ink-3">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-line">
                {hg.headers.map((h) => (
                  <th key={h.id} scope="col" className={cx('h-8 align-middle font-medium', CUST_CLS[h.column.id].replace('truncate ', ''))}>
                    <table.FlexRender header={h} />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line hover:bg-muted">
                {row.getAllCells().map((cell) => (
                  <td key={cell.id} className={cx('h-9 align-middle', CUST_CLS[cell.column.id], cell.column.id === 'email' || cell.column.id === 'country' ? 'text-ink-2' : '')}>
                    {CUST_CELL[cell.column.id](row.original, q)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-4 py-10 text-center text-sm text-ink-2">
            <I name="search" size={20} className="text-ink-3" />
            <p>No customers match “{q}”.</p>
            <Btn size="sm" onClick={() => setQ('')}>
              Clear search
            </Btn>
          </div>
        )}
      </div>
    </div>
  )
}

type Scope = 'all' | 'issues' | 'docs' | 'people'
const RECENT = ['checkout coupon', 'SSO login', 'invoice export']

/** Variation: Global search overlay. The header field opens a large panel over the app. */
export function GlobalSearchOverlay() {
  const p = usePanel()
  const [q, setQ] = useState('')
  const [scope, setScope] = useState<Scope>('all')
  const [page, setPage] = useState('My issues')
  const issues = scope === 'all' || scope === 'issues' ? ISSUES.filter((i) => matches(q, i.key, i.title)) : []
  const docs = scope === 'all' || scope === 'docs' ? DOCS.filter((d) => matches(q, d.title, d.path)) : []
  const people = scope === 'all' || scope === 'people' ? PEOPLE.filter((x) => matches(q, x.name, x.role)) : []
  const cap = scope === 'all' ? 4 : 10
  const open = (v: string) => {
    if (v.startsWith('r:')) return setQ(v.slice(2))
    setPage(v.slice(v.indexOf(':') + 1))
    setQ('')
    p.close()
  }
  return (
    <div
      className="relative flex h-full min-h-0 flex-col bg-surface"
      onKeyDown={(e) => {
        if (e.key === '/' && !p.open && !(e.target instanceof HTMLInputElement)) {
          e.preventDefault()
          p.show()
        }
      }}
    >
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-paper px-3">
        <OrgMark name="Northwind" />
        <span className="hidden text-sm font-semibold @lg:inline">Northwind</span>
        <div ref={p.trigger} className="mx-auto w-full max-w-md">
          <Btn data-part="Search field" aria-haspopup="dialog" onClick={p.show} className="w-full justify-start font-normal text-ink-3">
            <I name="search" size={15} />
            <span className="min-w-0 flex-1 truncate text-start">Search issues, docs and people</span>
            <Kbd>/</Kbd>
          </Btn>
        </div>
        <IconBtn label="Notifications" icon="bell" />
        <Ava name="Maya Chen" />
      </header>
      <div className="flex h-11 shrink-0 items-center border-b border-line px-4 text-sm font-semibold">{page}</div>
      <div className="min-h-0 flex-1 overflow-auto">
        <IssueRows />
      </div>
      {p.open && (
        <>
          <Scrim onClose={p.close} />
          <div
            role="dialog"
            aria-label="Search Northwind"
            className={panelBox}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && !q) p.close()
            }}
          >
            <Command query={q} onQueryChange={(v) => setQ(v)} filter={false} autoHighlight onAction={open} className={cmdRoot}>
              <div ref={p.input} className="h-12">
                <I name="search" />
                <CommandInput data-part="Search field" autoFocus={p.focusOnOpen} aria-label="Search Northwind" placeholder="Search issues, docs and people" className="h-12" />
                <Kbd>Esc</Kbd>
              </div>
              <div data-part="Scope selector" className="flex items-center gap-2 border-b border-line px-3 py-2">
                <SegmentedControl aria-label="Search in" value={scope} onValueChange={(v) => v && setScope(v as Scope)} className="text-xs">
                  <SegmentedControlIndicator />
                  {(['all', 'issues', 'docs', 'people'] as const).map((s) => (
                    <SegmentedControlItem key={s} value={s} className="h-7 px-2.5 text-xs capitalize">
                      {s}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <CommandList className={cmdList}>
                {!q && (
                  <CommandGroup data-part="Recent searches">
                    <CommandGroupLabel className={groupLabel}>Recent searches</CommandGroupLabel>
                    {RECENT.map((r) => (
                      <CommandItem key={r} value={`r:${r}`} className={itemCls}>
                        <I name="clock" size={15} className="text-ink-3" />
                        {r}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
                <div data-part="Suggestions">
                  {issues.length > 0 && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>{q ? 'Issues' : 'Recently viewed'}</CommandGroupLabel>
                      {issues.slice(0, cap).map((i) => (
                        <CommandItem key={i.key} value={`issue:${i.key} ${i.title}`} className={itemCls}>
                          <I name={STATUS[i.status].icon} size={15} className="text-ink-2" />
                          <span className="tabular-nums w-14 shrink-0 text-xs text-ink-3">{i.key}</span>
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={i.title} q={q} />
                          </span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  {q && docs.length > 0 && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>Docs</CommandGroupLabel>
                      {docs.slice(0, cap).map((d) => (
                        <CommandItem key={d.title} value={`doc:${d.title}`} className={itemCls}>
                          <I name="doc" size={15} className="text-ink-3" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={d.title} q={q} />
                          </span>
                          <span className="hidden truncate text-xs text-ink-3 @md:inline">{d.path}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  {q && people.length > 0 && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>People</CommandGroupLabel>
                      {people.slice(0, cap).map((x) => (
                        <CommandItem key={x.email} value={`person:${x.name}`} className={itemCls}>
                          <Ava name={x.name} size="xs" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={x.name} q={q} />
                          </span>
                          <span className="truncate text-xs text-ink-3">{x.role}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </div>
              </CommandList>
              <CommandEmpty className="px-4 py-8 text-center text-sm text-ink-2">
                Nothing in {scope === 'all' ? 'Northwind' : scope} matches “{q}”.
              </CommandEmpty>
              <div className="flex h-9 shrink-0 items-center gap-3 border-t border-line px-3 text-xs text-ink-3">
                <span className="flex items-center gap-1">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd> to move
                </span>
                <span className="flex items-center gap-1">
                  <Kbd>↵</Kbd> to open
                </span>
              </div>
            </Command>
          </div>
        </>
      )}
    </div>
  )
}

const FILES: { name: string; icon: IconName; meta: string }[] = [
  { name: 'Q1 launch brief.docx', icon: 'doc', meta: 'Edited Dec 16 · 84 KB' },
  { name: 'Invoice 2026-118.pdf', icon: 'file', meta: 'Dec 15 · 212 KB' },
  { name: 'Brand refresh moodboard.png', icon: 'image', meta: 'Dec 14 · 3.1 MB' },
  { name: 'Hiring plan 2027.xlsx', icon: 'table', meta: 'Dec 12 · 46 KB' },
  { name: 'Onboarding video script.docx', icon: 'doc', meta: 'Dec 10 · 31 KB' },
  { name: 'Invoice 2026-117.pdf', icon: 'file', meta: 'Dec 8 · 208 KB' },
  { name: 'Office floor plan.pdf', icon: 'map', meta: 'Dec 3 · 1.2 MB' },
  { name: 'Team offsite photos', icon: 'folder', meta: 'Nov 28 · 64 items' },
  { name: 'Budget review Q4.xlsx', icon: 'table', meta: 'Nov 21 · 58 KB' },
]

/** Variation: Expanding search. A search icon in the app bar grows into a full search view. */
export function ExpandingSearch() {
  const [searching, setSearching] = useState(false)
  const [q, setQ] = useState('')
  const [recent, setRecent] = useState(['invoice', 'launch brief', 'floor plan'])
  const hits = FILES.filter((f) => matches(q, f.name))
  const exit = () => {
    setSearching(false)
    setQ('')
  }
  const row = 'flex min-h-12 w-full items-center gap-3 px-4 text-start text-sm hover:bg-muted'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {searching ? (
        <div data-part="Search field" role="search" className="flex h-14 shrink-0 items-center gap-1 border-b border-line px-1">
          <IconBtn label="Close search" icon="arrowLeft" onClick={exit} className="size-11" />
          <InputGroup className="h-11 flex-1 border-0 bg-transparent p-0">
            <Input
              autoFocus
              data-part="Placeholder hint"
              aria-label="Search files"
              placeholder="Search files and folders"
              value={q}
              onValueChange={(v) => setQ(v)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') exit()
                if (e.key === 'Enter' && q.trim()) setRecent((r) => [q.trim(), ...r.filter((x) => x !== q.trim())].slice(0, 4))
              }}
              className="text-base"
            />
            <InputClear data-part="Clear button" aria-label="Clear search" className="size-11" />
          </InputGroup>
        </div>
      ) : (
        <header className="flex h-14 shrink-0 items-center gap-1 border-b border-line px-1">
          <IconBtn label="Menu" icon="menu" className="size-11" />
          <h2 className="flex-1 px-1 text-lg font-semibold">Files</h2>
          <IconBtn label="Search files" icon="search" onClick={() => setSearching(true)} className="size-11" />
          <IconBtn label="More options" icon="moreV" className="size-11" />
        </header>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        {searching && !q && (
          <div data-part="Recent searches">
            <p className="px-4 pb-1 pt-3 text-xs font-medium text-ink-3">Recent searches</p>
            {recent.map((r) => (
              <div key={r} className="flex items-center">
                <Button className={cx(row, 'flex-1 border-0 bg-transparent')} onClick={() => setQ(r)}>
                  <I name="clock" size={18} className="text-ink-3" />
                  <span className="flex-1">{r}</span>
                </Button>
                <IconBtn label={`Remove ${r}`} icon="x" className="me-1 size-11" onClick={() => setRecent((x) => x.filter((y) => y !== r))} />
              </div>
            ))}
          </div>
        )}
        {searching && q && (
          <ul data-part="Suggestions" aria-label="Matching files">
            {hits.map((f) => (
              <li key={f.name} className={row}>
                <I name={f.icon} size={18} className="text-ink-3" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">
                    <Hl text={f.name} q={q} />
                  </span>
                  <span className="block text-xs text-ink-3">{f.meta}</span>
                </span>
              </li>
            ))}
            {hits.length === 0 && <li className="px-4 py-10 text-center text-sm text-ink-2">No files match “{q}”.</li>}
          </ul>
        )}
        {!searching && (
          <ul aria-label="Files">
            {FILES.map((f) => (
              <li key={f.name} className={cx(row, 'border-b border-line')}>
                <I name={f.icon} size={18} className="text-ink-3" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{f.name}</span>
                  <span className="block text-xs text-ink-3">{f.meta}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const REPOS = ['northwind/web', 'northwind/api', 'northwind/design-tokens', 'northwind/mobile']
const QUALIFIERS = [
  { q: 'is:open', hint: 'Open issues and pull requests' },
  { q: 'is:pr', hint: 'Pull requests only' },
  { q: 'label:bug', hint: 'Has the bug label' },
  { q: 'author:@me', hint: 'Written by you' },
  { q: 'language:TypeScript', hint: 'Code in TypeScript' },
  { q: 'path:src/checkout', hint: 'Files under a folder' },
]
const SAVED = [
  { name: 'My open pull requests', q: 'is:pr is:open author:@me' },
  { name: 'Needs my review', q: 'is:pr review-requested:@me' },
  { name: 'Payment bugs', q: 'is:issue label:bug label:payments' },
]

/** Pattern as seen in GitHub: a header bar with a removable repo scope, recents, repos and saved queries. */
export function GithubSearchBar() {
  const p = usePanel()
  const [q, setQ] = useState('')
  const [scope, setScope] = useState<string | null>('northwind/web')
  const [searched, setSearched] = useState<string | null>(null)
  const last = q.split(' ').pop() ?? ''
  const quals = last ? QUALIFIERS.filter((x) => x.q.startsWith(last.toLowerCase()) && x.q !== last) : []
  const repos = q ? REPOS.filter((r) => matches(q, r)) : REPOS.slice(0, 3)
  const act = (v: string) => {
    const [kind, rest] = [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)]
    if (kind === 'qual') return setQ(q.slice(0, q.length - last.length) + rest + ' ')
    if (kind === 'recent' || kind === 'saved') return setQ(rest)
    setSearched(kind === 'repo' ? `Opened ${rest}` : `Results for “${q.trim()}”${scope ? ` in ${scope}` : ''}`)
    p.close()
  }
  return (
    <div
      className="relative flex h-full min-h-0 flex-col bg-surface"
      onKeyDown={(e) => {
        if (e.key === '/' && !p.open && !(e.target instanceof HTMLInputElement)) {
          e.preventDefault()
          p.show()
        }
      }}
    >
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
        <OrgMark name="Northwind" />
        <span className="min-w-0 truncate text-sm">
          <span className="text-ink-2">northwind</span> / <span className="font-semibold">web</span>
        </span>
        <div ref={p.trigger} className="ms-auto w-full max-w-xs">
          <Btn data-part="Search field" aria-haspopup="dialog" onClick={p.show} className="w-full justify-start font-normal text-ink-3">
            <I name="search" size={15} />
            <span className="min-w-0 flex-1 truncate text-start">
              Type <Kbd>/</Kbd> to search
            </span>
          </Btn>
        </div>
        <Ava name="Lena Novak" />
      </header>
      <Tabs defaultValue="issues" className="shrink-0">
        <TabsList aria-label="Repository" className="flex h-10 items-stretch gap-4 border-b border-line px-4 text-sm">
          {(
            [
              ['code', 'Code', null],
              ['issues', 'Issues', 128],
              ['pulls', 'Pull requests', 14],
              ['actions', 'Actions', null],
            ] as const
          ).map(([v, l, n]) => (
            <TabsTab key={v} value={v} className="flex h-full items-center gap-1.5 border-0 border-b-2 border-transparent bg-transparent px-0 text-sm text-ink-2 hover:text-ink data-selected:border-ink data-selected:font-semibold data-selected:text-ink">
              {l}
              {n !== null && <Badge tone="neutral">{n}</Badge>}
            </TabsTab>
          ))}
        </TabsList>
      </Tabs>
      {searched && <p className="border-b border-line bg-paper px-4 py-2 text-sm">{searched}</p>}
      <div className="min-h-0 flex-1 overflow-auto">
        <IssueRows />
      </div>
      {p.open && (
        <>
          <Scrim onClose={p.close} />
          <div role="dialog" aria-label="Search code, repositories and issues" className={panelBox} onKeyDown={(e) => e.key === 'Escape' && !q && p.close()}>
            <Command query={q} onQueryChange={(v) => setQ(v)} filter={false} autoHighlight onAction={act} className={cmdRoot}>
              <div ref={p.input} className="h-12">
                <I name="search" />
                {scope && (
                  <span data-part="Scope selector" /* design-lint-ignore code, query syntax or log output */ className="inline-flex h-6 shrink-0 items-center gap-1 rounded-(--radius-sm) bg-muted ps-2 font-mono text-xs text-ink">
                    repo:{scope}
                    <IconBtn size="sm" label="Remove repository scope" icon="x" className="size-6" onClick={() => setScope(null)} />
                  </span>
                )}
                <CommandInput
                  autoFocus={p.focusOnOpen}
                  aria-label="Search"
                  placeholder={scope ? 'Search this repository' : 'Search all of Northwind'}
                  className="h-12"
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !q && scope) setScope(null)
                  }}
                />
              </div>
              <CommandList className={cmdList}>
                {q.trim() && (
                  <CommandGroup>
                    <CommandItem value={`search:${q}`} className={itemCls}>
                      <I name="search" size={15} className="text-ink-3" />
                      <span className="min-w-0 flex-1 truncate">{q.trim()}</span>
                      <span className="shrink-0 text-xs text-ink-3">{scope ? 'Search in this repository' : 'Search all repositories'}</span>
                    </CommandItem>
                  </CommandGroup>
                )}
                {quals.length > 0 && (
                  <CommandGroup data-part="Suggestions">
                    <CommandGroupLabel className={groupLabel}>Qualifiers</CommandGroupLabel>
                    {quals.map((x) => (
                      <CommandItem key={x.q} value={`qual:${x.q}`} className={itemCls}>
                        <I name="filter" size={15} className="text-ink-3" />
                        <span /* design-lint-ignore code, query syntax or log output */ className="font-mono text-xs">{x.q}</span>
                        <span className="truncate text-xs text-ink-3">{x.hint}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
                {!q && (
                  <CommandGroup data-part="Recent searches">
                    <CommandGroupLabel className={groupLabel}>Recent</CommandGroupLabel>
                    {['checkout coupon is:open', 'useDebounce language:TypeScript'].map((r) => (
                      <CommandItem key={r} value={`recent:${r}`} className={itemCls}>
                        <I name="clock" size={15} className="text-ink-3" />
                        <span className="truncate">{r}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
                {repos.length > 0 && (
                  <CommandGroup data-part="Suggestions">
                    <CommandGroupLabel className={groupLabel}>Repositories</CommandGroupLabel>
                    {repos.map((r) => (
                      <CommandItem key={r} value={`repo:${r}`} className={itemCls}>
                        <I name="box" size={15} className="text-ink-3" />
                        <span className="min-w-0 flex-1 truncate">
                          <Hl text={r} q={q} />
                        </span>
                        <span className="text-xs text-ink-3">Jump to</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
                {!q && (
                  <CommandGroup data-part="Saved queries">
                    <CommandGroupLabel className={groupLabel}>Saved queries</CommandGroupLabel>
                    {SAVED.map((s) => (
                      <CommandItem key={s.name} value={`saved:${s.q}`} className={itemCls}>
                        <I name="bookmark" size={15} className="text-ink-3" />
                        <span className="shrink-0">{s.name}</span>
                        <span /* design-lint-ignore code, query syntax or log output */ className="min-w-0 truncate font-mono text-xs text-ink-3">{s.q}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </CommandList>
              <div className="flex h-9 shrink-0 items-center gap-1 border-t border-line px-3 text-xs text-ink-3">
                Try qualifiers like <span /* design-lint-ignore code, query syntax or log output */ className="font-mono text-ink-2">is:</span>, <span className="font-mono text-ink-2">label:</span> or{' '}
                <span /* design-lint-ignore code, query syntax or log output */ className="font-mono text-ink-2">path:</span>
              </div>
            </Command>
          </div>
        </>
      )}
    </div>
  )
}

const DURING = ['today', 'yesterday', 'this week', 'December']
const MODS: [string, string][] = [
  ['from:', 'From a person'],
  ['in:', 'In a channel'],
  ['during:', 'During a time'],
  ['has:link', 'Has a link'],
]

/** Pattern as seen in Slack: modifier chips (from:, in:, during:) narrow the search before Enter. */
export function SlackSearchModifiers() {
  const p = usePanel()
  const [q, setQ] = useState('')
  const [submitted, setSubmitted] = useState<string | null>(null)
  const last = q.split(' ').pop() ?? ''
  const head = q.slice(0, q.length - last.length)
  const mod = /^(from|in|during):(.*)$/.exec(last)
  const plain = mod ? '' : q
  const complete = (v: string) => setQ(head + v + ' ')
  const people = mod?.[1] === 'from' ? PEOPLE.filter((x) => matches(mod[2], x.name)) : !mod && plain ? PEOPLE.filter((x) => matches(plain, x.name)) : []
  const channels = mod?.[1] === 'in' ? CHANNELS.filter((c) => matches(mod[2], c.name)) : !mod && plain ? CHANNELS.filter((c) => matches(plain, c.name)) : []
  const act = (v: string) => {
    const [kind, rest] = [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)]
    if (kind === 'recent') return setQ(rest)
    if (kind === 'from') return mod ? complete(`from:@${rest}`) : (setSubmitted(`Opened a conversation with ${rest}`), p.close())
    if (kind === 'in') return mod ? complete(`in:#${rest}`) : (setSubmitted(`Opened #${rest}`), p.close())
    if (kind === 'during') return complete(`during:${rest.replace(' ', '-')}`)
    setSubmitted(`Searched “${q.trim()}”`)
    p.close()
  }
  const addMod = (m: string) => {
    setQ((x) => (x && !x.endsWith(' ') ? x + ' ' : x) + m + (m.endsWith(':') ? '' : ' '))
    p.focusInput()
  }
  const shown = submitted?.startsWith('Searched') ? MESSAGES.filter((m) => matches(q, m.text, m.who, m.ch)) : MESSAGES
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
        <div ref={p.trigger} className="mx-auto w-full max-w-lg">
          <Btn data-part="Search field" aria-haspopup="dialog" onClick={p.show} className="w-full justify-start font-normal text-ink-3">
            <I name="search" size={15} />
            <span className="min-w-0 flex-1 truncate text-start">{q.trim() || 'Search Northwind'}</span>
          </Btn>
        </div>
      </header>
      <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-4 text-sm font-semibold">
        <I name="hash" size={14} />
        {submitted ?? 'eng-payments'}
      </div>
      <ul className="min-h-0 flex-1 overflow-auto py-1">
        {shown.map((m) => (
          <li key={m.text} className="flex gap-2.5 px-4 py-2 text-sm">
            <Ava name={m.who} size="md" />
            <span className="min-w-0">
              <span className="font-semibold">{m.who}</span> <span className="text-xs text-ink-3">#{m.ch} · {m.when}</span>
              <span className="block text-ink-2">{m.text}</span>
            </span>
          </li>
        ))}
      </ul>
      {p.open && (
        <>
          <Scrim onClose={p.close} />
          <div role="dialog" aria-label="Search Northwind" className={panelBox} onKeyDown={(e) => e.key === 'Escape' && !q && p.close()}>
            <Command query={q} onQueryChange={(v) => setQ(v)} filter={false} autoHighlight onAction={act} className={cmdRoot}>
              <div ref={p.input} className="h-12">
                <I name="search" />
                <CommandInput data-part="Search field" autoFocus={p.focusOnOpen} aria-label="Search messages, people and channels" placeholder="Search messages, people and channels" className="h-12" />
              </div>
              <div data-part="Modifiers" role="group" aria-label="Narrow your search" className="flex flex-wrap items-center gap-1.5 border-b border-line px-3 py-2">
                <span className="me-1 text-xs text-ink-3">I'm looking for</span>
                {MODS.map(([m, label]) => (
                  <Btn key={m} size="sm" onClick={() => addMod(m)} aria-label={`${label}: add ${m}`} /* design-lint-ignore code, query syntax or log output */ className="rounded-full font-mono">
                    {m}
                  </Btn>
                ))}
              </div>
              <CommandList className={cmdList}>
                {plain.trim() && (
                  <CommandGroup>
                    <CommandItem value={`search:${q}`} className={itemCls}>
                      <I name="search" size={15} className="text-ink-3" />
                      <span className="min-w-0 flex-1 truncate">{q.trim()}</span>
                      <Kbd>↵</Kbd>
                    </CommandItem>
                  </CommandGroup>
                )}
                {!q && (
                  <CommandGroup data-part="Recent searches">
                    <CommandGroupLabel className={groupLabel}>Recent searches</CommandGroupLabel>
                    {['coupon in:#eng-payments', 'from:@Maya Chen dark mode', 'launch brief'].map((r) => (
                      <CommandItem key={r} value={`recent:${r}`} className={itemCls}>
                        <I name="clock" size={15} className="text-ink-3" />
                        <span className="truncate">{r}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
                <div data-part="Suggestions">
                  {mod?.[1] === 'during' && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>During</CommandGroupLabel>
                      {DURING.filter((d) => d.startsWith(mod[2].toLowerCase()) || !mod[2]).map((d) => (
                        <CommandItem key={d} value={`during:${d}`} className={itemCls}>
                          <I name="calendar" size={15} className="text-ink-3" />
                          {d}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  {(people.length > 0 || (!q && !mod)) && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>People</CommandGroupLabel>
                      {(q ? people : PEOPLE.slice(0, 3)).slice(0, 4).map((x) => (
                        <CommandItem key={x.email} value={`from:${x.name}`} className={itemCls}>
                          <Ava name={x.name} size="xs" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={x.name} q={mod ? mod[2] : plain} />
                          </span>
                          <span className="truncate text-xs text-ink-3">{x.role}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  {(channels.length > 0 || (!q && !mod)) && (
                    <CommandGroup>
                      <CommandGroupLabel className={groupLabel}>Channels</CommandGroupLabel>
                      {(q ? channels : CHANNELS.slice(0, 2)).slice(0, 4).map((c) => (
                        <CommandItem key={c.name} value={`in:${c.name}`} className={itemCls}>
                          <I name="hash" size={15} className="text-ink-3" />
                          <span className="min-w-0 flex-1 truncate">
                            <Hl text={c.name} q={mod ? mod[2] : plain} />
                          </span>
                          <span className="text-xs text-ink-3">{c.members} members</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </div>
              </CommandList>
            </Command>
          </div>
        </>
      )}
    </div>
  )
}

const MAIL = [
  { from: 'Maya Chen', subject: 'Status badge contrast fixes', preview: 'Dark mode passes now, sending screenshots…', box: 'inbox', when: '10:15' },
  { from: 'Kofi Mensah', subject: 'Freight invoice for December', preview: 'Attached is invoice 2026-118 for the…', box: 'inbox', when: '09:02' },
  { from: 'Tomás Ortega', subject: 'Q1 launch brief: review by Friday', preview: 'Could you leave comments on the pricing…', box: 'inbox', when: 'Yesterday' },
  { from: 'Maya Chen', subject: 'Offsite photos', preview: 'Uploaded everything to the shared folder…', box: 'archive', when: 'Mon' },
  { from: 'Sam Okafor', subject: 'Invoice export missing December', preview: 'Three customers reported the same issue…', box: 'inbox', when: 'Mon' },
  { from: 'Hana Sato', subject: 'Ceramics order confirmation', preview: 'Thanks for your order, it ships on…', box: 'archive', when: 'Dec 11' },
  { from: 'Dev Patel', subject: 'Renewal call with Harbor Dental', preview: 'Moved to Thursday at 3pm, agenda…', box: 'inbox', when: 'Dec 10' },
  { from: 'Maya Chen', subject: 'Design crit notes', preview: 'Main takeaways: simplify the filter bar…', box: 'archive', when: 'Dec 9' },
]

type MailToken = { kind: 'From' | 'Subject'; value: string }

/** Pattern as seen in Apple HIG: a search field with a scope bar, and suggested tokens that narrow results. */
export function AppleSearchScopeTokens() {
  const [active, setActive] = useState(false)
  const [q, setQ] = useState('')
  const [tokens, setTokens] = useState<MailToken[]>([])
  const [scope, setScope] = useState('all')
  const box = useRef<HTMLDivElement>(null)
  const senders = [...new Set(MAIL.map((m) => m.from))].filter((s) => q && matches(q, s) && !tokens.some((t) => t.value === s))
  const results = MAIL.filter(
    (m) =>
      (scope === 'all' || m.box === 'inbox') &&
      tokens.every((t) => (t.kind === 'From' ? m.from === t.value : matches(t.value, m.subject))) &&
      matches(q, m.from, m.subject, m.preview),
  )
  const add = (t: MailToken) => {
    setTokens((x) => [...x, t])
    setQ('')
    box.current?.querySelector('input')?.focus()
  }
  const cancel = () => {
    setActive(false)
    setQ('')
    setTokens([])
  }
  const row = 'flex min-h-11 w-full items-center gap-3 border-0 bg-transparent px-4 text-start text-sm hover:bg-muted'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {!active && <h2 className="px-4 pb-1 pt-4 text-3xl font-bold">Inbox</h2>}
      <div className="flex shrink-0 items-center gap-2 px-4 py-2">
        <div ref={box} data-part="Search field" role="search" className="flex h-10 min-w-0 flex-1 flex-wrap items-center gap-1 rounded-(--radius) bg-muted px-2.5">
          <I name="search" size={16} className="text-ink-3" />
          {tokens.map((t) => (
            <span key={t.kind + t.value} data-part="Tokens" className="inline-flex h-6 items-center gap-1 rounded-(--radius-sm) bg-ink ps-2 text-xs font-medium text-paper">
              {t.kind}: {t.value}
              <Button aria-label={`Remove ${t.kind} ${t.value}`} onClick={() => setTokens((x) => x.filter((y) => y !== t))} className="grid size-6 place-items-center border-0 bg-transparent p-0 text-paper">
                <I name="x" size={12} />
              </Button>
            </span>
          ))}
          <Input
            aria-label="Search mail"
            placeholder={tokens.length ? '' : 'Search'}
            value={q}
            onFocus={() => setActive(true)}
            onValueChange={(v) => setQ(v)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !q && tokens.length) setTokens((x) => x.slice(0, -1))
              if (e.key === 'Escape') cancel()
            }}
            className="h-8 min-w-16 flex-1 border-0 bg-transparent p-0 text-base"
          />
        </div>
        {active && (
          <Btn variant="ghost" onClick={cancel} className="h-11 px-1 text-base text-ink">
            Cancel
          </Btn>
        )}
      </div>
      {active && (
        <div className="px-4 pb-2">
          <SegmentedControl data-part="Scope bar" aria-label="Search scope" value={scope} onValueChange={(v) => v && setScope(v)} className="w-full">
            <SegmentedControlIndicator />
            <SegmentedControlItem value="all" className="h-8 flex-1 text-sm">
              All Mailboxes
            </SegmentedControlItem>
            <SegmentedControlItem value="inbox" className="h-8 flex-1 text-sm">
              Inbox
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        {active && q && (
          <div data-part="Suggestions" className="border-b border-line pb-1">
            <p className="px-4 pb-1 pt-2 text-xs font-medium text-ink-3">Suggestions</p>
            {senders.map((s) => (
              <Button key={s} className={row} onClick={() => add({ kind: 'From', value: s })}>
                <Ava name={s} size="sm" />
                <span className="flex-1">
                  From: <Hl text={s} q={q} />
                </span>
              </Button>
            ))}
            <Button className={row} onClick={() => add({ kind: 'Subject', value: q.trim() })}>
              <span className="grid size-6 place-items-center text-ink-3">
                <I name="doc" size={16} />
              </span>
              <span className="flex-1">Subject contains “{q.trim()}”</span>
            </Button>
          </div>
        )}
        <ul data-part="Results list" aria-label={active ? `${results.length} results` : 'Messages'}>
          {active && <li className="px-4 pb-1 pt-2 text-xs font-medium text-ink-3">{results.length === MAIL.length ? 'Recent' : `${results.length} results`}</li>}
          {results.map((m) => (
            <li key={m.subject} className="border-b border-line px-4 py-2.5 text-sm">
              <span className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 truncate font-semibold">
                  <Hl text={m.from} q={q} />
                </span>
                <span className="text-xs text-ink-3">{m.when}</span>
              </span>
              <span className="block truncate">
                <Hl text={m.subject} q={q} />
              </span>
              <span className="block truncate text-ink-3">{m.preview}</span>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-10 text-center text-sm text-ink-2">No messages match.</li>}
        </ul>
      </div>
    </div>
  )
}
