import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import { Pagination, PaginationItem, PaginationList, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Toggle } from '@ui-sdk/react/toggle'
import { Ava, Badge, Btn, I, ISSUES, IconBtn, PriorityIcon, STATUS, Tip, btn, cx, prevent } from './_kit'
import type { IconName, Tone } from './_kit'
import './skins/shopify.css'

/* ── shared sorting ───────────────────────────────────────────────────── */

type Dir = 'asc' | 'desc'
type Kind = 'text' | 'date' | 'number' | 'stage'

const compare = (a: unknown, b: unknown) =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))

function sortRows<T>(rows: readonly T[], rules: readonly { key: keyof T; dir: Dir }[]): T[] {
  return [...rows].sort((x, y) => {
    for (const r of rules) {
      const c = compare(x[r.key], y[r.key])
      if (c) return r.dir === 'asc' ? c : -c
    }
    return 0
  })
}

/** Text sorts A→Z first; dates and numbers are most useful newest or largest first. */
const naturalDir = (k: Kind): Dir => (k === 'text' || k === 'stage' ? 'asc' : 'desc')

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const shortDate = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number)
  return `${MON[m - 1]} ${d}`
}
const longDate = (iso: string) => `${shortDate(iso)}, ${iso.slice(0, 4)}`
const money = (n: number) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const moneyShort = (n: number) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const THEAD = 'sticky top-0 z-10 border-b border-line bg-surface text-xs font-medium text-ink-2'
const TROW = 'h-9 border-b border-line last:border-b-0 hover:bg-muted'

/* ── Variation: Sort menu ─────────────────────────────────────────────── */

type FileRow = { name: string; icon: IconName; folder: number; modified: string; created: string; size: number; owner: string }

const FILES: FileRow[] = [
  { name: 'Brand guidelines v3', icon: 'doc', folder: 0, modified: '2026-12-16', created: '2026-09-02', size: 4_812_000, owner: 'Maya Chen' },
  { name: 'Logo explorations', icon: 'folder', folder: 1, modified: '2026-12-11', created: '2026-08-20', size: 182_400_000, owner: 'Maya Chen' },
  { name: 'Launch campaign budget', icon: 'table', folder: 0, modified: '2026-12-15', created: '2026-10-14', size: 96_000, owner: 'Tomás Ortega' },
  { name: 'Customer interviews', icon: 'folder', folder: 1, modified: '2026-12-03', created: '2026-07-11', size: 2_340_000_000, owner: 'Aiko Tanaka' },
  { name: 'Homepage hero.png', icon: 'image', folder: 0, modified: '2026-12-17', created: '2026-12-10', size: 3_200_000, owner: 'Priya Raman' },
  { name: 'Type scale tokens', icon: 'code', folder: 0, modified: '2026-11-28', created: '2026-11-02', size: 18_000, owner: 'Lena Novak' },
  { name: 'Q1 roadmap review', icon: 'doc', folder: 0, modified: '2026-12-09', created: '2026-11-24', size: 310_000, owner: 'Jonas Weber' },
  { name: 'Photo shoot selects', icon: 'folder', folder: 1, modified: '2026-11-19', created: '2026-10-01', size: 860_000_000, owner: 'Sam Okafor' },
  { name: 'Packaging dielines.pdf', icon: 'file', folder: 0, modified: '2026-10-30', created: '2026-10-28', size: 12_400_000, owner: 'Dev Patel' },
  { name: 'Voice and tone', icon: 'doc', folder: 0, modified: '2026-12-12', created: '2026-06-15', size: 240_000, owner: 'Maya Chen' },
  { name: 'Social templates', icon: 'grid', folder: 0, modified: '2026-12-01', created: '2026-09-21', size: 46_000_000, owner: 'Priya Raman' },
  { name: 'Press kit', icon: 'archive', folder: 0, modified: '2026-11-06', created: '2026-05-30', size: 128_000_000, owner: 'Tomás Ortega' },
]

const bytes = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)} GB` : n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.round(n / 1e3)} KB`)

type FileKey = 'name' | 'modified' | 'created' | 'size' | 'owner'
const FILE_FIELDS: { value: FileKey; label: string; kind: Kind; words: [string, string] }[] = [
  { value: 'name', label: 'Name', kind: 'text', words: ['A to Z', 'Z to A'] },
  { value: 'modified', label: 'Last modified', kind: 'date', words: ['Oldest first', 'Newest first'] },
  { value: 'created', label: 'Date created', kind: 'date', words: ['Oldest first', 'Newest first'] },
  { value: 'size', label: 'Size', kind: 'number', words: ['Smallest first', 'Largest first'] },
  { value: 'owner', label: 'Owner', kind: 'text', words: ['A to Z', 'Z to A'] },
]

const fileMeta = (f: FileRow, key: FileKey) =>
  key === 'created' ? `Created ${shortDate(f.created)}` : key === 'size' ? bytes(f.size) : key === 'owner' ? f.owner : `Edited ${shortDate(f.modified)}`

/** Variation: Sort menu. A button opens sort fields and plain-word directions for a card grid of files. */
export function SortMenu() {
  const [key, setKey] = useState<FileKey>('modified')
  const [dir, setDir] = useState<Dir>('desc')
  const [foldersFirst, setFoldersFirst] = useState(true)
  const field = FILE_FIELDS.find((f) => f.value === key)!
  const words = field.words[dir === 'asc' ? 0 : 1]
  const rows = sortRows(FILES, [...(foldersFirst ? [{ key: 'folder' as const, dir: 'desc' as Dir }] : []), { key, dir }])

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
        <I name="folder" size={16} className="text-ink-3" />
        <span className="hidden text-sm text-ink-3 @md:inline">Shared drive /</span>
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Brand refresh</h2>
        <Menu>
          <MenuTrigger data-part="Sort trigger" aria-label={`Sort: ${field.label}, ${words}`} className={btn('outline', 'sm', 'min-w-0')}>
            <I name="sort" size={14} />
            <span data-part="Sort indicator" className="truncate">
              {field.label}
              <span className="hidden @sm:inline"> · {words}</span>
            </span>
            <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent align="end" className="min-w-56">
            <MenuRadioGroup
              data-part="Sort field"
              value={key}
              onValueChange={(v) => {
                const f = FILE_FIELDS.find((x) => x.value === v)!
                setKey(f.value)
                setDir(naturalDir(f.kind))
              }}
            >
              <MenuGroupLabel>Sort by</MenuGroupLabel>
              {FILE_FIELDS.map((f) => (
                <MenuRadioItem key={f.value} value={f.value} className="gap-2">
                  <span className="flex-1">{f.label}</span>
                  <MenuItemIndicator />
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuRadioGroup data-part="Direction toggle" value={dir} onValueChange={(v) => setDir(v as Dir)}>
              <MenuGroupLabel>Order</MenuGroupLabel>
              {(['asc', 'desc'] as const).map((d, i) => (
                <MenuRadioItem key={d} value={d} className="gap-2">
                  <I name={d === 'asc' ? 'arrowUp' : 'arrowDown'} size={14} className="text-ink-3" />
                  <span className="flex-1">{field.words[i]}</span>
                  <MenuItemIndicator />
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuCheckboxItem value="folders" data-part="Secondary sort" checked={foldersFirst} onCheckedChange={setFoldersFirst} className="gap-2">
              <span className="flex-1">Keep folders on top</span>
              <MenuItemIndicator />
            </MenuCheckboxItem>
          </MenuContent>
        </Menu>
      </div>
      <ul aria-label={`Files, sorted by ${field.label.toLowerCase()}, ${words.toLowerCase()}`} className="grid min-h-0 flex-1 auto-rows-min grid-cols-1 gap-2 overflow-auto p-4 @sm:grid-cols-2 @lg:grid-cols-3 @xl:grid-cols-4">
        {rows.map((f) => (
          <li key={f.name}>
            <a href="#" onClick={prevent} className="flex flex-col overflow-hidden rounded-(--radius) border border-line bg-surface text-ink no-underline hover:bg-muted">
              <span aria-hidden="true" className={cx('grid h-14 place-items-center border-b border-line', f.folder ? 'bg-paper text-ink' : 'bg-muted text-ink-3')}>
                <I name={f.icon} size={20} />
              </span>
              <span className="flex items-center gap-3 p-3">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{f.name}</span>
                  <span className="block truncate text-xs text-ink-3">{fileMeta(f, key)}</span>
                </span>
                <Ava name={f.owner} size="xs" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Column header sort (variation, Carbon, Ant) ──────────────────────── */

type Invoice = { id: string; customer: string; status: string; issued: string; amount: number }
type InvKey = keyof Invoice

const INVOICES: Invoice[] = [
  { id: 'INV-2048', customer: 'Fernway Outfitters', status: 'Paid', issued: '2026-12-14', amount: 4280 },
  { id: 'INV-2047', customer: 'Harbor & Pine', status: 'Open', issued: '2026-12-12', amount: 1150.5 },
  { id: 'INV-2046', customer: 'Kestrel Analytics', status: 'Overdue', issued: '2026-11-18', amount: 12900 },
  { id: 'INV-2045', customer: 'Alder Studio', status: 'Paid', issued: '2026-12-09', amount: 640 },
  { id: 'INV-2044', customer: 'Bluefin Logistics', status: 'Draft', issued: '2026-12-16', amount: 8725 },
  { id: 'INV-2043', customer: 'Copperleaf Dental', status: 'Open', issued: '2026-12-02', amount: 2310 },
  { id: 'INV-2042', customer: 'Quill & Ledger', status: 'Overdue', issued: '2026-11-07', amount: 5480.75 },
  { id: 'INV-2041', customer: 'Meridian Health', status: 'Paid', issued: '2026-11-29', amount: 19400 },
  { id: 'INV-2040', customer: 'Oakline Builders', status: 'Paid', issued: '2026-11-21', amount: 3075 },
  { id: 'INV-2039', customer: 'Northwind Traders', status: 'Open', issued: '2026-11-14', amount: 990 },
  { id: 'INV-2038', customer: 'Sable Coffee Co.', status: 'Paid', issued: '2026-11-03', amount: 1820 },
]

const INV_STATUS: Record<string, { icon: IconName; tone: Tone }> = {
  Paid: { icon: 'checkCircle', tone: 'neutral' },
  Open: { icon: 'circle', tone: 'outline' },
  Overdue: { icon: 'alert', tone: 'accent' },
  Draft: { icon: 'circleDashed', tone: 'subtle' },
}

const INV_COLS: { key: InvKey; label: string; kind: Kind; cls?: string; right?: boolean }[] = [
  { key: 'id', label: 'Invoice', kind: 'text' },
  { key: 'customer', label: 'Customer', kind: 'text' },
  { key: 'status', label: 'Status', kind: 'text', cls: 'hidden @sm:table-cell' },
  { key: 'issued', label: 'Issued', kind: 'date', cls: 'hidden @md:table-cell' },
  { key: 'amount', label: 'Amount', kind: 'number', right: true },
]

const WORDS: Record<Kind, [string, string]> = {
  text: ['A to Z', 'Z to A'],
  date: ['oldest first', 'newest first'],
  number: ['lowest first', 'highest first'],
  stage: ['first to last', 'last to first'],
}

type Mode = 'toggle' | 'tri' | 'multi'
type InvRule = { key: InvKey; dir: Dir }
/** Ant-style fixed priorities: a lower index wins when several columns are sorted. */
const MULTI_PRIORITY: InvKey[] = ['status', 'amount', 'issued', 'customer', 'id']

const describe = (rules: InvRule[]) =>
  rules.length
    ? 'Sorted by ' +
      rules
        .map((r) => {
          const c = INV_COLS.find((x) => x.key === r.key)!
          return `${c.label.toLowerCase()}, ${WORDS[c.kind][r.dir === 'asc' ? 0 : 1]}`
        })
        .join(', then ')
    : 'Not sorted'

function nextRules(mode: Mode, rules: InvRule[], col: (typeof INV_COLS)[number]): InvRule[] {
  const cur = rules.find((r) => r.key === col.key)
  if (mode === 'toggle') return [{ key: col.key, dir: cur ? (cur.dir === 'asc' ? 'desc' : 'asc') : naturalDir(col.kind) }]
  const next: Dir | null = !cur ? 'asc' : cur.dir === 'asc' ? 'desc' : null
  if (mode === 'tri') return next ? [{ key: col.key, dir: next }] : []
  const rest = rules.filter((r) => r.key !== col.key)
  const all = next ? [...rest, { key: col.key, dir: next }] : rest
  return all.sort((a, b) => MULTI_PRIORITY.indexOf(a.key) - MULTI_PRIORITY.indexOf(b.key))
}

function SortGlyph({ mode, dir, priority }: { mode: Mode; dir?: Dir; priority?: number }) {
  if (mode === 'multi')
    return (
      <span data-part="Sort indicator" className="inline-flex items-center gap-0.5">
        <span aria-hidden="true" className="flex flex-col -space-y-1.5">
          <I name="chevronUp" size={12} className={dir === 'asc' ? 'text-ink' : 'text-line-strong'} strokeWidth={2.5} />
          <I name="chevronDown" size={12} className={dir === 'desc' ? 'text-ink' : 'text-line-strong'} strokeWidth={2.5} />
        </span>
        {priority !== undefined && (
          <span data-part="Secondary sort" className="grid size-4 place-items-center rounded-full bg-muted text-xs leading-none text-ink-2">
            {priority}
          </span>
        )}
      </span>
    )
  if (dir) return <I data-part="Sort indicator" name={dir === 'asc' ? 'arrowUp' : 'arrowDown'} size={14} className="text-ink" />
  if (mode === 'tri')
    return <I name="arrowUp" size={14} className="text-ink-3 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" />
  return <I name="chevronsUpDown" size={12} className="text-ink-3" />
}

function InvoiceTable({ mode, initial, carbon }: { mode: Mode; initial: InvRule[]; carbon?: boolean }) {
  const [rules, setRules] = useState<InvRule[]>(initial)
  const [q, setQ] = useState('')
  const rows = useMemo(() => {
    const hit = INVOICES.filter((r) => `${r.id} ${r.customer}`.toLowerCase().includes(q.trim().toLowerCase()))
    return sortRows(hit, rules)
  }, [rules, q])
  const total = rows.reduce((s, r) => s + r.amount, 0)

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {carbon ? (
        <div data-part="Table toolbar" className="shrink-0">
          <div className="px-4 pt-3">
            <h2 className="text-base font-semibold">Invoices</h2>
            <p className="text-xs text-ink-3">Billing · December 2026</p>
          </div>
          <div className="mt-2 flex h-10 items-center gap-1 border-y border-line bg-muted pe-1">
            <InputGroup className="h-10 min-w-0 flex-1 rounded-none border-0 bg-transparent ps-4">
              <I name="search" size={16} />
              <Input value={q} onValueChange={setQ} aria-label="Search invoices" placeholder="Search by customer or number" className="text-sm" />
              <InputClear aria-label="Clear search" />
            </InputGroup>
            <IconBtn label="Table settings" icon="settings" />
            <Btn variant="primary" size="sm" icon="plus" className="h-8">
              New invoice
            </Btn>
          </div>
        </div>
      ) : (
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Invoices</h2>
          <span className="text-xs text-ink-3">{mode === 'multi' ? 'Click headers to add sorts' : 'Click a header to sort'}</span>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Invoices. {describe(rules)}.</caption>
          <thead className={cx(THEAD, carbon && 'bg-muted')} data-part="Column headers">
            <tr className={carbon ? 'h-10' : 'h-9'}>
              {INV_COLS.map((c, i) => {
                const idx = rules.findIndex((r) => r.key === c.key)
                const dir = idx >= 0 ? rules[idx].dir : undefined
                const nextDir = mode === 'multi' || mode === 'tri' ? (!dir ? 'ascending' : dir === 'asc' ? 'descending' : null) : null
                const hint = nextDir ? `Click to sort ${nextDir}` : 'Click to cancel sorting'
                const button = (
                  <Button
                    onClick={() => setRules(nextRules(mode, rules, c))}
                    className={cx(
                      'group inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1 font-medium text-inherit hover:text-ink',
                      c.right && 'flex-row-reverse',
                      dir && 'text-ink',
                    )}
                  >
                    {c.label}
                    <SortGlyph mode={mode} dir={dir} priority={mode === 'multi' && rules.length > 1 && idx >= 0 ? idx + 1 : undefined} />
                  </Button>
                )
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}
                    className={cx('px-2 font-medium', i === 0 && 'ps-3', c.right ? 'pe-3 text-right' : 'text-left', c.cls)}
                  >
                    {mode === 'multi' ? (
                      <Tip label={hint}>
                        <span data-part="Sort tooltip" className="inline-flex h-auto min-h-0 rounded-(--radius-sm) border-0 bg-transparent p-0">
                          {button}
                        </span>
                      </Tip>
                    ) : (
                      button
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const s = INV_STATUS[r.status]
              return (
                <tr key={r.id} className={cx(TROW, carbon && 'h-10')}>
                  <td /* design-lint-ignore identifier set in mono, like code */ className="px-2 ps-4 font-mono text-xs text-ink-2">{r.id}</td>
                  <td className="max-w-0 truncate px-2 @md:max-w-none">{r.customer}</td>
                  <td className="hidden px-2 @sm:table-cell">
                    <Badge tone={s.tone} icon={s.icon}>
                      {r.status}
                    </Badge>
                  </td>
                  <td className="hidden px-2 text-ink-2 @md:table-cell">{longDate(r.issued)}</td>
                  <td className="px-2 pe-4 text-right tabular-nums">{money(r.amount)}</td>
                </tr>
              )
            })}
            {!rows.length && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-ink-3">
                  No invoices match “{q}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex h-9 shrink-0 items-center gap-3 border-t border-line px-4 text-xs text-ink-3">
        <span aria-live="polite" className="min-w-0 flex-1 truncate">
          {describe(rules)}
        </span>
        <span className="tabular-nums">
          {rows.length} invoices · {moneyShort(total)}
        </span>
      </div>
    </div>
  )
}

/** Variation: Column header sort. Click a header to order by it; click again to reverse. */
export function ColumnHeaderSort() {
  return <InvoiceTable mode="toggle" initial={[{ key: 'amount', dir: 'desc' }]} />
}

/** Pattern as seen in Carbon: headers cycle ascending, descending, unsorted; idle arrows show on hover. */
export function CarbonHeaderSort() {
  return <InvoiceTable mode="tri" carbon initial={[{ key: 'issued', dir: 'asc' }]} />
}

/** Pattern as seen in Ant Design: stacked carets, a tooltip naming the next step, and fixed multi-sort priority. */
export function AntTableSorter() {
  return (
    <InvoiceTable
      mode="multi"
      initial={[
        { key: 'status', dir: 'asc' },
        { key: 'amount', dir: 'desc' },
      ]}
    />
  )
}

/* ── Multi-level sort (variation, Airtable) ───────────────────────────── */

const STAGES: { label: string; icon: IconName }[] = [
  { label: 'Lead', icon: 'circleDashed' },
  { label: 'Qualified', icon: 'circle' },
  { label: 'Proposal', icon: 'circleHalf' },
  { label: 'Negotiation', icon: 'circleDot' },
  { label: 'Won', icon: 'checkCircle' },
]

type Deal = { deal: string; owner: string; stage: number; close: string; value: number }
type DealKey = keyof Deal

const DEALS: Deal[] = [
  { deal: 'Fernway annual plan', owner: 'Dev Patel', stage: 3, close: '2026-12-22', value: 48000 },
  { deal: 'Kestrel data add-on', owner: 'Sam Okafor', stage: 2, close: '2027-01-15', value: 12500 },
  { deal: 'Meridian rollout, phase 2', owner: 'Dev Patel', stage: 2, close: '2027-02-03', value: 96000 },
  { deal: 'Harbor & Pine renewal', owner: 'Tomás Ortega', stage: 4, close: '2026-12-10', value: 22000 },
  { deal: 'Bluefin fleet pilot', owner: 'Aiko Tanaka', stage: 1, close: '2027-03-01', value: 18000 },
  { deal: 'Oakline 40 seats', owner: 'Sam Okafor', stage: 3, close: '2026-12-30', value: 31200 },
  { deal: 'Copperleaf multi-site', owner: 'Tomás Ortega', stage: 0, close: '2027-03-20', value: 54000 },
  { deal: 'Quill & Ledger upgrade', owner: 'Aiko Tanaka', stage: 2, close: '2027-01-08', value: 9600 },
  { deal: 'Sable Coffee loyalty', owner: 'Dev Patel', stage: 1, close: '2027-02-14', value: 7400 },
  { deal: 'Alder Studio team plan', owner: 'Sam Okafor', stage: 4, close: '2026-12-04', value: 5800 },
  { deal: 'Northwind EU expansion', owner: 'Tomás Ortega', stage: 3, close: '2027-01-22', value: 120000 },
  { deal: 'Lumen Labs trial', owner: 'Aiko Tanaka', stage: 0, close: '2027-04-02', value: 15000 },
]

const DEAL_FIELDS: { value: DealKey; label: string; kind: Kind; icon: IconName }[] = [
  { value: 'stage', label: 'Stage', kind: 'stage', icon: 'circleHalf' },
  { value: 'value', label: 'Deal value', kind: 'number', icon: 'hash' },
  { value: 'owner', label: 'Owner', kind: 'text', icon: 'user' },
  { value: 'close', label: 'Close date', kind: 'date', icon: 'calendar' },
  { value: 'deal', label: 'Deal name', kind: 'text', icon: 'doc' },
]

/** Orders that fit the field type. */
const RULE_WORDS: Record<Kind, [string, string]> = {
  text: ['A → Z', 'Z → A'],
  number: ['1 → 9', '9 → 1'],
  date: ['Old → new', 'New → old'],
  stage: ['First → last', 'Last → first'],
}

type DealRule = { key: DealKey; dir: Dir }
const dealField = (k: DealKey) => DEAL_FIELDS.find((f) => f.value === k)!

function RuleEditor({ rules, onChange, drag }: { rules: DealRule[]; onChange: (r: DealRule[]) => void; drag?: boolean }) {
  const [dragging, setDragging] = useState<number | null>(null)
  const unused = DEAL_FIELDS.filter((f) => !rules.some((r) => r.key === f.value))
  const set = (i: number, patch: Partial<DealRule>) => onChange(rules.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const move = (from: number, to: number) => {
    if (to < 0 || to >= rules.length || from === to) return
    const next = [...rules]
    const [r] = next.splice(from, 1)
    next.splice(to, 0, r)
    onChange(next)
  }

  return (
    <div className="flex flex-col gap-2">
      <ol className="flex flex-col gap-2">
        {rules.map((r, i) => {
          const f = dealField(r.key)
          const words = RULE_WORDS[f.kind]
          return (
            <li
              key={r.key}
              data-part={drag ? 'Sort rule' : i ? 'Secondary sort' : 'Sort field'}
              data-part-also={drag && i ? 'Secondary sort' : undefined}
              onDragOver={drag ? (e) => e.preventDefault() : undefined}
              onDrop={
                drag
                  ? () => {
                      if (dragging !== null) move(dragging, i)
                      setDragging(null)
                    }
                  : undefined
              }
              className={cx('flex flex-wrap items-center gap-2 rounded-(--radius-sm)', dragging === i && 'opacity-50')}
            >
              {drag ? (
                <Tip label="Drag, or use arrow keys, to change priority">
                  <Button
                    data-part="Drag handle"
                    draggable
                    onDragStart={() => setDragging(i)}
                    onDragEnd={() => setDragging(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                        e.preventDefault()
                        move(i, i + (e.key === 'ArrowUp' ? -1 : 1))
                      }
                    }}
                    aria-label={`Priority ${i + 1}: ${f.label}. Press up or down arrow to move`}
                    className="grid size-7 shrink-0 cursor-grab place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink"
                  >
                    <I name="drag" size={14} />
                  </Button>
                </Tip>
              ) : (
                <span className="w-12 shrink-0 text-xs text-ink-3">{i ? 'then by' : 'Sort by'}</span>
              )}
              <Select
                items={DEAL_FIELDS.map((x) => ({ value: x.value, label: x.label, disabled: x.value !== r.key && rules.some((o) => o.key === x.value) }))}
                value={r.key}
                onValueChange={(v) => v && set(i, { key: v as DealKey, dir: naturalDir(dealField(v as DealKey).kind) })}
              >
                <SelectTrigger aria-label={`Sort field ${i + 1}`} className="h-8 w-36 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DEAL_FIELDS.map((x) => (
                    <SelectItem key={x.value} value={x.value} disabled={x.value !== r.key && rules.some((o) => o.key === x.value)} className="gap-2 text-sm">
                      <I name={x.icon} size={14} className="text-ink-3" />
                      <span className="flex-1">{x.label}</span>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <SegmentedControl
                data-part={drag ? undefined : 'Direction toggle'}
                aria-label={`${f.label} order`}
                value={r.dir}
                onValueChange={(v) => v && set(i, { dir: v as Dir })}
              >
                <SegmentedControlIndicator />
                <SegmentedControlItem value="asc" className="h-7 px-2 text-xs">
                  {words[0]}
                </SegmentedControlItem>
                <SegmentedControlItem value="desc" className="h-7 px-2 text-xs">
                  {words[1]}
                </SegmentedControlItem>
              </SegmentedControl>
              <span className="flex-1" />
              {!drag && (
                <>
                  <IconBtn size="sm" label={`Move ${f.label} up`} icon="arrowUp" disabled={i === 0} onClick={() => move(i, i - 1)} />
                  <IconBtn size="sm" label={`Move ${f.label} down`} icon="arrowDown" disabled={i === rules.length - 1} onClick={() => move(i, i + 1)} />
                </>
              )}
              <IconBtn size="sm" label={`Remove ${f.label} sort`} icon="x" onClick={() => onChange(rules.filter((_, j) => j !== i))} />
            </li>
          )
        })}
      </ol>
      {!rules.length && <p className="text-xs text-ink-3">No sorts yet. Rows keep the order they were added in.</p>}
      <Menu>
        <MenuTrigger data-part={drag ? 'Add another sort' : undefined} disabled={!unused.length} className={btn('ghost', 'sm', 'self-start w-max')}>
          <I name="plus" size={14} />
          {rules.length ? 'Add another sort' : 'Add a sort'}
        </MenuTrigger>
        <MenuContent className="min-w-44">
          {unused.map((f) => (
            <MenuItem key={f.value} onSelect={() => onChange([...rules, { key: f.value, dir: naturalDir(f.kind) }])} className="gap-2">
              <I name={f.icon} size={14} className="text-ink-3" />
              {f.label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  )
}

function DealsTable({ rows, dense }: { rows: Deal[]; dense?: boolean }) {
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">Deals</caption>
      <thead className={THEAD}>
        <tr className="h-8">
          {dense && (
            <th scope="col" className="w-10 border-e border-line px-2 text-center font-medium text-ink-3">
              #
            </th>
          )}
          {(['deal', 'stage', 'owner', 'close', 'value'] as DealKey[]).map((k) => {
            const f = dealField(k)
            return (
              <th
                key={k}
                scope="col"
                className={cx(
                  'px-3 text-left font-medium',
                  k === 'value' && 'text-right',
                  k === 'owner' && 'hidden @md:table-cell',
                  k === 'close' && 'hidden @sm:table-cell',
                  dense && 'border-e border-line last:border-e-0',
                )}
              >
                <span className={cx('inline-flex items-center gap-1.5', k === 'value' && 'flex-row-reverse')}>
                  {dense && <I name={f.icon} size={12} className="text-ink-3" />}
                  {f.label}
                </span>
              </th>
            )
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map((d, i) => (
          <tr key={d.deal} className={cx(TROW, dense && 'h-8')}>
            {dense && <td className="border-e border-line px-2 text-center text-xs tabular-nums text-ink-3">{i + 1}</td>}
            <td className={cx('max-w-0 truncate px-3 @lg:max-w-none', dense && 'border-e border-line')}>{d.deal}</td>
            <td className={cx('px-3', dense && 'border-e border-line')}>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-ink-2">
                <I name={STAGES[d.stage].icon} size={14} />
                {STAGES[d.stage].label}
              </span>
            </td>
            <td className={cx('hidden px-3 @md:table-cell', dense && 'border-e border-line')}>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <Ava name={d.owner} size="xs" />
                {d.owner}
              </span>
            </td>
            <td className={cx('hidden whitespace-nowrap px-3 text-ink-2 @sm:table-cell', dense && 'border-e border-line')}>{longDate(d.close)}</td>
            <td className="px-3 text-right tabular-nums">{moneyShort(d.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const ruleSummary = (rules: DealRule[]) => rules.map((r) => dealField(r.key).label).join(', then ')

/** Variation: Multi-level sort. A stack of rules, applied in priority order, edited in a panel above the list. */
export function MultiLevelSort() {
  const [rules, setRules] = useState<DealRule[]>([
    { key: 'stage', dir: 'desc' },
    { key: 'value', dir: 'desc' },
  ])
  const rows = sortRows(DEALS, rules)
  return (
    <Collapsible defaultOpen className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">
          Pipeline <span className="font-normal text-ink-3">· {DEALS.length} deals</span>
        </h2>
        <CollapsibleTrigger data-part="Sort trigger" className={btn('outline', 'sm', 'data-open:bg-muted w-max')}>
          <I name="sort" size={14} />
          Sort
          {rules.length > 0 && (
            <span data-part="Sort indicator" className="grid size-5 place-items-center rounded-full bg-ink text-xs text-paper">
              {rules.length}
            </span>
          )}
        </CollapsibleTrigger>
      </div>
      <CollapsiblePanel className="shrink-0 border-b border-line bg-paper px-4 py-3">
        <RuleEditor rules={rules} onChange={setRules} />
      </CollapsiblePanel>
      <div className="min-h-0 flex-1 overflow-auto">
        <DealsTable rows={rows} />
      </div>
      <div aria-live="polite" className="flex h-8 shrink-0 items-center border-t border-line px-4 text-xs text-ink-3">
        <span className="truncate">{rules.length ? `Sorted by ${ruleSummary(rules)}` : 'Not sorted'}</span>
      </div>
    </Collapsible>
  )
}

const VIEW_SORTS: { name: string; rules: DealRule[] }[] = [
  { name: 'Closing soon', rules: [{ key: 'close', dir: 'asc' }] },
  { name: 'By owner', rules: [{ key: 'owner', dir: 'asc' }, { key: 'stage', dir: 'desc' }] },
  { name: 'Biggest deals', rules: [{ key: 'value', dir: 'desc' }] },
]

/** Pattern as seen in Airtable: a Sort popover of stacked field rules with drag handles, type-aware orders and copy from a view. */
export function AirtableMultiSort() {
  const [rules, setRules] = useState<DealRule[]>([
    { key: 'owner', dir: 'asc' },
    { key: 'close', dir: 'asc' },
  ])
  const rows = sortRows(DEALS, rules)
  const toolbarBtn = 'inline-flex h-7 items-center gap-1.5 rounded-(--radius-sm) border-0 px-2 text-sm text-ink-2 hover:bg-muted hover:text-ink'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-3">
        <span className="inline-flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold">
          <I name="table" size={16} className="text-ink-3" />
          <span className="truncate">Grid view</span>
        </span>
        <Btn variant="ghost" size="sm" icon="eye" className="@max-md:hidden">
          Hide fields
        </Btn>
        <Btn variant="ghost" size="sm" icon="filter" className="@max-md:hidden">
          Filter
        </Btn>
        <Popover>
          <PopoverTrigger data-part="Sort trigger" className={cx(toolbarBtn, rules.length > 0 ? 'bg-accent-soft text-ink hover:bg-accent-soft' : 'bg-transparent')}>
            <I name="sort" size={14} />
            {rules.length ? `Sorted by ${rules.length} field${rules.length > 1 ? 's' : ''}` : 'Sort'}
          </PopoverTrigger>
          <PopoverContent data-part="Sort popover" align="end" className="w-96 max-w-full gap-3 p-3">
            <div className="flex items-center gap-2 border-b border-line pb-2">
              <PopoverTitle className="flex-1 text-sm font-medium text-ink-2">Sort by</PopoverTitle>
              <Menu>
                <MenuTrigger data-part="Copy from a view" className={btn('ghost', 'sm', 'w-max')}>
                  <I name="copy" size={14} />
                  Copy from a view
                </MenuTrigger>
                <MenuContent align="end" className="min-w-44">
                  {VIEW_SORTS.map((v) => (
                    <MenuItem key={v.name} onSelect={() => setRules(v.rules)}>
                      {v.name}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            </div>
            <RuleEditor rules={rules} onChange={setRules} drag />
          </PopoverContent>
        </Popover>
        <Btn variant="ghost" size="sm" icon="layers" className="@max-lg:hidden">
          Group
        </Btn>
      </div>
      <div data-part="Results grid" className="min-h-0 flex-1 overflow-auto">
        <DealsTable rows={rows} dense />
      </div>
    </div>
  )
}

/* ── Pattern as seen in the Shopify admin ───────────────────────────────────────── */

type Product = { title: string; status: 'Active' | 'Draft' | 'Archived'; inventory: number; type: string; vendor: string; created: string; updated: string }
type ProdKey = 'title' | 'created' | 'updated' | 'inventory' | 'type' | 'vendor'

const PRODUCTS: Product[] = [
  { title: 'Linen camp shirt', status: 'Active', inventory: 42, type: 'Shirts', vendor: 'Fernway', created: '2026-03-12', updated: '2026-12-15' },
  { title: 'Waxed canvas tote', status: 'Active', inventory: 18, type: 'Bags', vendor: 'Alder & Co', created: '2026-05-02', updated: '2026-12-11' },
  { title: 'Merino crew sweater', status: 'Active', inventory: 0, type: 'Knitwear', vendor: 'Fernway', created: '2026-09-18', updated: '2026-12-16' },
  { title: 'Selvedge denim, slim', status: 'Draft', inventory: 64, type: 'Trousers', vendor: 'Harbor Mills', created: '2026-11-30', updated: '2026-12-14' },
  { title: 'Leather card holder', status: 'Active', inventory: 120, type: 'Accessories', vendor: 'Alder & Co', created: '2025-11-04', updated: '2026-10-02' },
  { title: 'Cotton rib beanie', status: 'Active', inventory: 7, type: 'Accessories', vendor: 'Harbor Mills', created: '2026-10-21', updated: '2026-12-09' },
  { title: 'Oxford button-down', status: 'Archived', inventory: 3, type: 'Shirts', vendor: 'Fernway', created: '2025-02-14', updated: '2026-06-30' },
  { title: 'Quilted field vest', status: 'Active', inventory: 25, type: 'Outerwear', vendor: 'Northwind Goods', created: '2026-08-08', updated: '2026-12-03' },
  { title: 'Wool overshirt', status: 'Draft', inventory: 0, type: 'Outerwear', vendor: 'Northwind Goods', created: '2026-12-01', updated: '2026-12-16' },
  { title: 'Canvas sneaker, low', status: 'Active', inventory: 88, type: 'Footwear', vendor: 'Harbor Mills', created: '2026-04-19', updated: '2026-11-27' },
  { title: 'Heavyweight pocket tee', status: 'Active', inventory: 210, type: 'Shirts', vendor: 'Fernway', created: '2026-01-07', updated: '2026-12-12' },
  { title: 'Rain shell jacket', status: 'Active', inventory: 14, type: 'Outerwear', vendor: 'Northwind Goods', created: '2026-07-23', updated: '2026-11-18' },
  { title: 'Corduroy work pant', status: 'Archived', inventory: 0, type: 'Trousers', vendor: 'Harbor Mills', created: '2025-09-30', updated: '2026-04-11' },
  { title: 'Alpaca blend scarf', status: 'Active', inventory: 31, type: 'Accessories', vendor: 'Alder & Co', created: '2026-10-05', updated: '2026-12-08' },
]

const PROD_FIELDS: { value: ProdKey; label: string; words: [string, string] }[] = [
  { value: 'title', label: 'Product title', words: ['A–Z', 'Z–A'] },
  { value: 'created', label: 'Created', words: ['Oldest first', 'Newest first'] },
  { value: 'updated', label: 'Updated', words: ['Oldest first', 'Newest first'] },
  { value: 'inventory', label: 'Inventory', words: ['Lowest first', 'Highest first'] },
  { value: 'type', label: 'Product type', words: ['A–Z', 'Z–A'] },
  { value: 'vendor', label: 'Vendor', words: ['A–Z', 'Z–A'] },
]

const PROD_STATUS: Record<Product['status'], { icon: IconName; tone: Tone }> = {
  Active: { icon: 'checkCircle', tone: 'soft' },
  Draft: { icon: 'circleDashed', tone: 'neutral' },
  Archived: { icon: 'archive', tone: 'outline' },
}

const PAGE = 6

/** Pattern as seen in the Shopify admin: an icon button in the filter bar opens a popover of sort keys with worded directions. */
export function ShopifyAdminSortPopover() {
  const [key, setKey] = useState<ProdKey>('title')
  const [dir, setDir] = useState<Dir>('asc')
  const [page, setPage] = useState(1)
  const field = PROD_FIELDS.find((f) => f.value === key)!
  const sorted = sortRows(PRODUCTS, [{ key, dir }])
  const rows = sorted.slice((page - 1) * PAGE, page * PAGE)
  const label = `${field.label}, ${field.words[dir === 'asc' ? 0 : 1]}`

  return (
    <div data-skin="shopify" className="flex h-full min-h-0 flex-col bg-paper p-3 @md:p-4">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface">
        <div className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2">
          <nav aria-label="Product views" className="flex min-w-0 flex-1 items-center gap-1">
            {['All', 'Active', 'Draft'].map((v, i) => (
              <a
                key={v}
                href="#"
                onClick={prevent}
                aria-current={i === 0 ? 'page' : undefined}
                data-active={i === 0 ? '' : undefined}
                className="rounded-(--radius-sm) px-2.5 py-1 text-sm text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
              >
                {v}
              </a>
            ))}
          </nav>
          <IconBtn label="Search and filter" icon="search" />
          <Popover>
            <Tip label={`Sort: ${label}`}>
              <PopoverTrigger data-part="Sort trigger" aria-label={`Sort: ${label}`} className="grid size-8 place-items-center rounded-(--radius-sm) border border-line-strong bg-surface p-0 text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted">
                <I name="sort" size={16} />
              </PopoverTrigger>
            </Tip>
            <PopoverContent data-part="Sort popover" align="end" className="w-60 gap-0 p-0">
              <PopoverTitle className="px-3 pb-1 pt-3 text-xs font-medium text-ink-3">Sort by</PopoverTitle>
              <RadioGroup
                data-part="Sort field"
                aria-label="Sort by"
                value={key}
                onValueChange={(v) => {
                  const f = PROD_FIELDS.find((x) => x.value === v)!
                  setKey(f.value)
                  setDir(f.value === 'created' || f.value === 'updated' ? 'desc' : 'asc')
                  setPage(1)
                }}
                className="gap-0 px-1 pb-2"
              >
                {PROD_FIELDS.map((f) => (
                  <label key={f.value} className="flex h-8 cursor-pointer items-center gap-2 rounded-(--radius-sm) px-2 text-sm hover:bg-muted">
                    <Radio value={f.value}>
                      <RadioIndicator />
                    </Radio>
                    {f.label}
                  </label>
                ))}
              </RadioGroup>
              <div className="border-t border-line p-2">
                <SegmentedControl
                  data-part="Direction toggle"
                  orientation="vertical"
                  aria-label="Direction"
                  value={dir}
                  onValueChange={(v) => {
                    if (!v) return
                    setDir(v as Dir)
                    setPage(1)
                  }}
                  className="flex w-full"
                >
                  <SegmentedControlIndicator />
                  {(['asc', 'desc'] as const).map((d, i) => (
                    <SegmentedControlItem key={d} value={d} className="h-8 justify-start gap-2 text-sm">
                      <I name={d === 'asc' ? 'arrowUp' : 'arrowDown'} size={14} />
                      {field.words[i]}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div data-part="Results table" className="min-h-0 flex-1 overflow-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">Products, sorted by {label}</caption>
            <thead className={THEAD}>
              <tr className="h-9 bg-paper">
                <th scope="col" className="px-3 text-left font-medium">
                  Product
                </th>
                <th scope="col" className="hidden px-3 text-left font-medium @sm:table-cell">
                  Status
                </th>
                <th scope="col" className="px-3 text-left font-medium">
                  Inventory
                </th>
                <th scope="col" className="hidden px-3 text-left font-medium @lg:table-cell">
                  Type
                </th>
                <th scope="col" className="hidden px-3 text-left font-medium @md:table-cell">
                  Vendor
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const s = PROD_STATUS[p.status]
                return (
                  <tr key={p.title} className={cx(TROW, 'h-11')}>
                    <td className="max-w-0 px-3 @md:max-w-none">
                      <a href="#" onClick={prevent} className="flex min-w-0 items-center gap-2.5 font-medium text-ink no-underline hover:underline">
                        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) border border-line bg-muted text-ink-3">
                          <I name="image" size={14} />
                        </span>
                        <span className="truncate">{p.title}</span>
                      </a>
                    </td>
                    <td className="hidden px-3 @sm:table-cell">
                      <Badge tone={s.tone} icon={s.icon}>
                        {p.status}
                      </Badge>
                    </td>
                    <td className={cx('whitespace-nowrap px-3 tabular-nums', p.inventory ? 'text-ink-2' : 'font-medium text-ink')}>
                      {p.inventory ? `${p.inventory} in stock` : 'Out of stock'}
                    </td>
                    <td className="hidden px-3 text-ink-2 @lg:table-cell">{p.type}</td>
                    <td className="hidden px-3 text-ink-2 @md:table-cell">{p.vendor}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-t border-line bg-paper px-3 text-xs text-ink-3">
          <span aria-live="polite" className="tabular-nums">
            {(page - 1) * PAGE + 1}–{Math.min(page * PAGE, PRODUCTS.length)} of {PRODUCTS.length} products
          </span>
          <Pagination aria-label="Product pages" total={PRODUCTS.length} pageSize={PAGE} page={page} onPageChange={setPage}>
            <PaginationList className="gap-1">
              <PaginationItem>
                <PaginationPrevious aria-label="Previous page" className={btn('outline', 'sm', 'size-7 min-h-0 min-w-0 px-0 data-disabled:opacity-40')}>
                  <I name="chevronLeft" size={14} />
                </PaginationPrevious>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext aria-label="Next page" className={btn('outline', 'sm', 'size-7 min-h-0 min-w-0 px-0 data-disabled:opacity-40')}>
                  <I name="chevronRight" size={14} />
                </PaginationNext>
              </PaginationItem>
            </PaginationList>
          </Pagination>
        </div>
      </div>
    </div>
  )
}

/* ── Pattern as seen in Linear ────────────────────────────────────────── */

type Issue = (typeof ISSUES)[number]
type Grouping = 'status' | 'assignee' | 'priority' | 'none'
type Ordering = 'priority' | 'due' | 'created' | 'title'
type Display = { grouping: Grouping; ordering: Ordering; reverse: boolean }

const PRIO_RANK: Record<string, number> = { Urgent: 0, High: 1, Medium: 2, Low: 3 }
const STATUS_ORDER = ['In progress', 'In review', 'Todo', 'Backlog', 'Done']
const dueRank = (d: string) => {
  const [m, day] = d.split(' ')
  return (m === 'Jan' ? 13 : MON.indexOf(m) + 1) * 100 + Number(day)
}
const ORDER_KEY: Record<Ordering, (i: Issue) => number | string> = {
  priority: (i) => PRIO_RANK[i.priority],
  due: (i) => dueRank(i.due),
  created: (i) => -Number(i.key.slice(3)),
  title: (i) => i.title,
}
const ORDER_WORDS: Record<Ordering, [string, string]> = {
  priority: ['Urgent first', 'Low first'],
  due: ['Soonest first', 'Latest first'],
  created: ['Newest first', 'Oldest first'],
  title: ['A to Z', 'Z to A'],
}
const GROUPINGS: { value: Grouping; label: string }[] = [
  { value: 'status', label: 'Status' },
  { value: 'assignee', label: 'Assignee' },
  { value: 'priority', label: 'Priority' },
  { value: 'none', label: 'No grouping' },
]
const ORDERINGS: { value: Ordering; label: string }[] = [
  { value: 'priority', label: 'Priority' },
  { value: 'due', label: 'Due date' },
  { value: 'created', label: 'Created' },
  { value: 'title', label: 'Title' },
]

const groupOf = (i: Issue, g: Grouping) => (g === 'status' ? i.status : g === 'assignee' ? i.assignee : g === 'priority' ? i.priority : 'All issues')
const groupRank = (name: string, g: Grouping) =>
  g === 'status' ? STATUS_ORDER.indexOf(name) : g === 'priority' ? PRIO_RANK[name] : name

function DisplayRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex-1 text-sm text-ink-2">{label}</span>
      {children}
    </div>
  )
}

/** Pattern as seen in Linear: a Display options popover holds grouping, ordering, a reverse toggle and a workspace default. */
export function LinearDisplayOrdering() {
  const [defaults, setDefaults] = useState<Display>({ grouping: 'status', ordering: 'priority', reverse: false })
  const [view, setView] = useState<Display>(defaults)
  const custom = view.grouping !== defaults.grouping || view.ordering !== defaults.ordering || view.reverse !== defaults.reverse
  const patch = (p: Partial<Display>) => setView({ ...view, ...p })

  const groups = useMemo(() => {
    const key = ORDER_KEY[view.ordering]
    const ordered = [...ISSUES].sort((a, b) => compare(key(a), key(b)) * (view.reverse ? -1 : 1))
    const names = [...new Set(ordered.map((i) => groupOf(i, view.grouping)))].sort((a, b) => compare(groupRank(a, view.grouping), groupRank(b, view.grouping)))
    return names.map((n) => ({ name: n, items: ordered.filter((i) => groupOf(i, view.grouping) === n) }))
  }, [view])

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Active issues</h2>
        <span className="hidden truncate text-xs text-ink-3 @md:inline">
          {ORDERINGS.find((o) => o.value === view.ordering)!.label}, {ORDER_WORDS[view.ordering][view.reverse ? 1 : 0].toLowerCase()}
        </span>
        <Popover>
          <PopoverTrigger data-part="Sort trigger" className={btn('outline', 'sm', 'data-open:bg-muted w-max')}>
            <I name="sliders" size={14} />
            Display
            {custom && <span aria-label="changed from default" className="size-1.5 rounded-full bg-accent" />}
          </PopoverTrigger>
          <PopoverContent data-part="Display options" align="end" className="w-80 max-w-full gap-3 p-3">
            <PopoverTitle className="sr-only">Display options</PopoverTitle>
            <div data-part="Grouping">
              <DisplayRow label="Grouping">
                <Select items={GROUPINGS} value={view.grouping} onValueChange={(v) => v && patch({ grouping: v as Grouping })}>
                  <SelectTrigger aria-label="Grouping" className="h-8 w-36 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {GROUPINGS.map((g) => (
                      <SelectItem key={g.value} value={g.value} className="text-sm">
                        <span className="flex-1">{g.label}</span>
                        <SelectItemIndicator />
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </DisplayRow>
            </div>
            <DisplayRow label="Ordering">
              <Select items={ORDERINGS} value={view.ordering} onValueChange={(v) => v && patch({ ordering: v as Ordering })}>
                <SelectTrigger data-part="Sort field" aria-label="Ordering" className="h-8 w-28 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDERINGS.map((o) => (
                    <SelectItem key={o.value} value={o.value} className="text-sm">
                      <span className="flex-1">{o.label}</span>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Tip label={ORDER_WORDS[view.ordering][view.reverse ? 1 : 0]}>
                <Toggle
                  data-part="Direction toggle"
                  aria-label="Reverse order"
                  pressed={view.reverse}
                  onPressedChange={(p) => patch({ reverse: p })}
                  className="grid size-8 place-items-center rounded-(--radius-sm) border border-line-strong bg-surface p-0 text-ink-2 hover:bg-muted data-pressed:bg-muted data-pressed:text-ink"
                >
                  <I name={view.reverse ? 'arrowUp' : 'arrowDown'} size={14} />
                </Toggle>
              </Tip>
            </DisplayRow>
            <p className="text-xs text-ink-3">{custom ? 'Only you see this order until you set it as the default.' : 'Showing the team default.'}</p>
            <div className="flex items-center justify-end gap-2 border-t border-line pt-3">
              <Btn variant="ghost" size="sm" disabled={!custom} onClick={() => setView(defaults)}>
                Reset to default
              </Btn>
              <Btn data-part="Set as default" variant="outline" size="sm" disabled={!custom} onClick={() => setDefaults(view)}>
                Set as default
              </Btn>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        {groups.map((g) => (
          <section key={g.name} aria-label={g.name}>
            {view.grouping !== 'none' && (
              <h3 className="sticky top-0 z-10 flex h-8 items-center gap-2 border-b border-line bg-paper px-4 text-xs font-semibold text-ink-2">
                {view.grouping === 'status' && <I name={STATUS[g.name].icon} size={14} />}
                {view.grouping === 'priority' && <PriorityIcon level={g.name} />}
                {view.grouping === 'assignee' && <Ava name={g.name} size="xs" />}
                {g.name}
                <span className="font-normal text-ink-3">{g.items.length}</span>
              </h3>
            )}
            <ul>
              {g.items.map((i) => (
                <li key={i.key} className="flex h-9 items-center gap-2.5 border-b border-line px-4 text-sm last:border-b-0">
                  <PriorityIcon level={i.priority} />
                  <span /* design-lint-ignore identifier set in mono, like code */ className="hidden w-14 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{i.key}</span>
                  <I name={STATUS[i.status].icon} size={14} className="text-ink-2" />
                  <span className="min-w-0 flex-1 truncate">{i.title}</span>
                  <span className="hidden w-12 text-right text-xs text-ink-3 @md:inline">{i.due}</span>
                  <Ava name={i.assignee} size="xs" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
