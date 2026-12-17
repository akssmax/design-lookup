import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Button } from '@ui-sdk/react/button'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Badge, Btn, I, IconBtn, btn, cx } from './_kit'

/* ── Source data: purchase-order spend, FY2026 ────────────────────────── */

type Dim = 'region' | 'category' | 'quarter'
type Measure = 'spend' | 'count' | 'avg'
type Row = Record<Dim, string> & { spend: number; count: number }

const DIMS: Record<Dim, { label: string; values: string[] }> = {
  region: { label: 'Region', values: ['EMEA', 'Americas', 'APAC'] },
  category: { label: 'Category', values: ['Software', 'Logistics', 'Facilities', 'Professional services', 'Hardware'] },
  quarter: { label: 'Quarter', values: ['Q1', 'Q2', 'Q3', 'Q4'] },
}
const MEASURES: Record<Measure, string> = { spend: 'Sum of spend', count: 'Count of POs', avg: 'Average PO value' }

const BASE: Record<string, [number, number]> = {
  Software: [412000, 9200],
  Logistics: [655000, 14800],
  Facilities: [288000, 3600],
  'Professional services': [370000, 21500],
  Hardware: [198000, 2700],
}
const REGION_F: Record<string, number> = { EMEA: 1, Americas: 1.34, APAC: 0.58 }
const Q_F: Record<string, number> = { Q1: 0.86, Q2: 0.97, Q3: 1.02, Q4: 1.18 }

const DATA: Row[] = DIMS.region.values.flatMap((region, ri) =>
  DIMS.category.values.flatMap((category, ci) =>
    DIMS.quarter.values.map((quarter, qi) => {
      const [b, avg] = BASE[category]
      const spend = Math.round(b * REGION_F[region] * Q_F[quarter] * (1 + (((ri + 2) * (ci + 3) * (qi + 5)) % 11) / 40))
      return { region, category, quarter, spend, count: Math.max(1, Math.round(spend / avg)) }
    }),
  ),
)

const k = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}k`)
const fmt = (m: Measure, spend: number, count: number) =>
  m === 'count' ? count.toLocaleString('en-US') : m === 'avg' ? `$${Math.round(spend / Math.max(count, 1)).toLocaleString('en-US')}` : k(spend)

const agg = (rows: Row[]) => rows.reduce((a, r) => ({ spend: a.spend + r.spend, count: a.count + r.count }), { spend: 0, count: 0 })

/* ── Pivot grid, shared ───────────────────────────────────────────────── */

function PivotGrid({
  rows,
  col,
  measure,
  data,
  subtotals = true,
  grandTotal = true,
  counts,
  sheet,
}: {
  rows: Dim[]
  col: Dim | null
  measure: Measure
  data: Row[]
  subtotals?: boolean
  grandTotal?: boolean
  counts?: boolean
  sheet?: boolean
}) {
  const cols = col ? DIMS[col].values : []
  const cell = (subset: Row[]) => {
    const a = agg(subset)
    return fmt(measure, a.spend, a.count)
  }
  const th = cx('h-8 whitespace-nowrap px-3 text-right text-xs font-medium', sheet ? 'border border-line bg-muted text-ink' : 'border-b border-line text-ink-3')
  const td = cx('h-8 whitespace-nowrap px-3 text-right tabular-nums', sheet && 'border border-line')
  const rh = cx('h-8 whitespace-nowrap px-3 text-left', sheet && 'border border-line')
  const valueCells = (subset: Row[], strong?: boolean) => (
    <>
      {cols.map((c) => (
        <td key={c} data-part="Value cells" className={cx(td, strong && 'font-semibold')}>{cell(subset.filter((r) => col && r[col] === c))}</td>
      ))}
      <td data-part={strong ? 'Grand total' : 'Value cells'} className={cx(td, 'font-semibold', !sheet && 'bg-paper')}>{cell(subset)}</td>
    </>
  )
  // Sheet mode: row numbers and column letters live in the same table, so they line up with the cells.
  let rowNo = 1
  const num = () => (sheet ? <td aria-hidden="true" className="tabular-nums w-8 border border-line bg-muted px-1 text-center text-ink-3">{++rowNo}</td> : null)
  const letterCount = Math.max(rows.length, 1) + cols.length + 1
  const first = rows[0]
  const second = rows[1]
  const firstValues = first ? DIMS[first].values.filter((v) => data.some((r) => r[first] === v)) : []
  return (
    <table className={cx('w-full border-collapse text-sm', sheet && 'text-xs')}>
      <thead data-part="Column headers" className="sticky top-0 z-10 bg-surface">
        {sheet && (
          <tr aria-hidden="true" className="tabular-nums h-6 text-ink-3">
            <td className="w-8 border border-line bg-muted" />
            {Array.from({ length: letterCount }, (_, i) => (
              <td key={i} className="border border-line bg-muted text-center font-normal">{String.fromCharCode(65 + i)}</td>
            ))}
          </tr>
        )}
        <tr>
          {sheet && <td aria-hidden="true" className="tabular-nums w-8 border border-line bg-muted px-1 text-center text-ink-3">1</td>}
          {rows.map((d) => (
            <th key={d} scope="col" className={th.replace('text-right', 'text-left')}>{DIMS[d].label}</th>
          ))}
          {!rows.length && <th className={th} />}
          {cols.map((c) => (
            <th key={c} scope="col" className={th}>{c}</th>
          ))}
          <th scope="col" className={cx(th, !sheet && 'bg-paper')}>{col ? 'Total' : MEASURES[measure]}</th>
        </tr>
      </thead>
      <tbody className={cx(!sheet && 'divide-y divide-line')}>
        {!rows.length && (
          <tr>
            {num()}
            <th scope="row" className={cx(rh, 'font-medium')}>{MEASURES[measure]}</th>
            {valueCells(data)}
          </tr>
        )}
        {firstValues.map((v) => {
          const subset = data.filter((r) => r[first] === v)
          if (!second)
            return (
              <tr key={v}>
                {num()}
                <th scope="row" data-part="Row headers" className={cx(rh, 'font-medium')}>
                  {v}
                  {counts && <span className="ms-1.5 text-xs font-normal text-ink-3">({agg(subset).count})</span>}
                </th>
                {valueCells(subset)}
              </tr>
            )
          const inner = DIMS[second].values.filter((w) => subset.some((r) => r[second] === w))
          return (
            <Fragment key={v}>
              {inner.map((w, i) => (
                <tr key={w}>
                  {num()}
                  {i === 0 ? (
                    <th scope="rowgroup" rowSpan={inner.length + (subtotals ? 1 : 0)} data-part="Row headers" className={cx(rh, 'align-top font-medium', !sheet && 'border-e border-line pt-2')}>
                      {v}
                      {counts && <span className="ms-1.5 text-xs font-normal text-ink-3">({agg(subset).count})</span>}
                    </th>
                  ) : null}
                  <th scope="row" data-part="Row headers" className={cx(rh, 'font-normal text-ink-2')}>{w}</th>
                  {valueCells(subset.filter((r) => r[second] === w))}
                </tr>
              ))}
              {subtotals && (
                <tr data-part="Subtotals" className={cx(!sheet && 'bg-paper')}>
                  {num()}
                  <th scope="row" className={cx(rh, 'font-semibold')}>{v} total</th>
                  {valueCells(subset, true)}
                </tr>
              )}
            </Fragment>
          )
        })}
      </tbody>
      {grandTotal && rows.length > 0 && (
        <tfoot className="sticky bottom-0 bg-surface">
          <tr data-part="Grand total" className={cx(!sheet && 'border-t-2 border-line-strong')}>
            {num()}
            <th scope="row" colSpan={rows.length} className={cx(rh, 'font-semibold')}>Grand total</th>
            {valueCells(data, true)}
          </tr>
        </tfoot>
      )}
    </table>
  )
}

function Check({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox checked={checked} onCheckedChange={(v) => onChange(v === true)}>
        <CheckboxIndicator><I name="check" size={12} /></CheckboxIndicator>
      </Checkbox>
      {label}
    </label>
  )
}

const SEL_TRIGGER = 'h-7 min-w-0 w-full px-2 text-sm'

function MeasureSelect({ value, onChange, label }: { value: Measure; onChange: (m: Measure) => void; label: string }) {
  return (
    <Select value={value} onValueChange={(v) => v && onChange(v as Measure)}>
      <SelectTrigger aria-label={label} className={SEL_TRIGGER}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(Object.keys(MEASURES) as Measure[]).map((m) => (
          <SelectItem key={m} value={m}>{MEASURES[m]}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/* ── Variation: Drag-to-configure pivot ───────────────────────────────── */

type Layout = { rows: Dim[]; col: Dim | null }

function FieldChip({ dim, where, layout, setLayout }: { dim: Dim; where: 'rows' | 'col'; layout: Layout; setLayout: (l: Layout) => void }) {
  const without = { rows: layout.rows.filter((d) => d !== dim), col: layout.col === dim ? null : layout.col }
  return (
    <Menu>
      <MenuTrigger className="flex h-7 w-full items-center gap-2 rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-start text-sm hover:bg-muted">
        <I name="drag" size={14} className="text-ink-3" />
        <span className="min-w-0 flex-1 truncate">{DIMS[dim].label}</span>
        <I name="chevronDown" size={14} className="text-ink-3" />
      </MenuTrigger>
      <MenuContent className="min-w-48">
        {where === 'col' && layout.rows.length < 2 && (
          <MenuItem onSelect={() => setLayout({ rows: [...without.rows, dim], col: without.col })}>Move to Rows</MenuItem>
        )}
        {where === 'rows' && (
          <MenuItem onSelect={() => setLayout({ rows: without.rows, col: dim })} disabled={!!layout.col && layout.col !== dim}>
            Move to Columns{layout.col ? ' (in use)' : ''}
          </MenuItem>
        )}
        {where === 'rows' && layout.rows.length === 2 && (
          <MenuItem onSelect={() => setLayout({ rows: [...layout.rows].reverse(), col: layout.col })}>Swap row order</MenuItem>
        )}
        <MenuSeparator />
        <MenuItem destructive onSelect={() => setLayout(without)}>Remove</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function AddField({ label, free, onAdd, disabled }: { label: string; free: Dim[]; onAdd: (d: Dim) => void; disabled?: boolean }) {
  return (
    <Menu>
      <MenuTrigger aria-label={`Add field to ${label}`} disabled={disabled || !free.length} className={btn('ghost', 'sm', 'h-6 w-max px-1.5')}>
        <I name="plus" size={14} />
        Add
      </MenuTrigger>
      <MenuContent className="min-w-40">
        {free.map((d) => (
          <MenuItem key={d} onSelect={() => onAdd(d)}>{DIMS[d].label}</MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

function Well({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="flex flex-col gap-1.5 border-b border-line px-3 py-2.5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-ink-2">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  )
}

function PivotEditor({ layout, setLayout, measure, setMeasure, cats, setCats }: {
  layout: Layout; setLayout: (l: Layout) => void; measure: Measure; setMeasure: (m: Measure) => void; cats: string[]; setCats: (c: string[]) => void
}) {
  const used = [...layout.rows, ...(layout.col ? [layout.col] : [])]
  const free = (Object.keys(DIMS) as Dim[]).filter((d) => !used.includes(d))
  return (
    <div data-part="Field wells" className="flex flex-col">
      <Well title="Rows" action={<AddField label="Rows" free={free} disabled={layout.rows.length >= 2} onAdd={(d) => setLayout({ ...layout, rows: [...layout.rows, d] })} />}>
        {layout.rows.length ? layout.rows.map((d) => <FieldChip key={d} dim={d} where="rows" layout={layout} setLayout={setLayout} />) : <p className="text-xs text-ink-3">No row fields</p>}
      </Well>
      <Well title="Columns" action={<AddField label="Columns" free={free} disabled={!!layout.col} onAdd={(d) => setLayout({ ...layout, col: d })} />}>
        {layout.col ? <FieldChip dim={layout.col} where="col" layout={layout} setLayout={setLayout} /> : <p className="text-xs text-ink-3">No column field</p>}
      </Well>
      <Well title="Values">
        <MeasureSelect value={measure} onChange={setMeasure} label="Value" />
      </Well>
      <Well title="Filters">
        <div data-part="Filters">
          <Menu>
            <MenuTrigger className={btn('outline', 'sm', 'w-full justify-between font-normal')}>
              <span className="truncate">Category: {cats.length === DIMS.category.values.length ? 'All' : `${cats.length} of ${DIMS.category.values.length}`}</span>
              <I name="chevronDown" size={14} className="text-ink-3" />
            </MenuTrigger>
            <MenuContent className="min-w-52">
              {DIMS.category.values.map((c) => (
                <MenuCheckboxItem key={c} value={c} closeOnSelect={false} checked={cats.includes(c)} onCheckedChange={(on) => setCats(on ? [...cats, c] : cats.filter((x) => x !== c))}>
                  <MenuItemIndicator><I name="check" size={14} /></MenuItemIndicator>
                  {c}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
        </div>
      </Well>
    </div>
  )
}

/** Variation: Drag-to-configure pivot. An editor places fields into rows, columns, values and filters. */
export function DragToConfigurePivot() {
  const [layout, setLayout] = useState<Layout>({ rows: ['region', 'category'], col: 'quarter' })
  const [measure, setMeasure] = useState<Measure>('spend')
  const [cats, setCats] = useState(DIMS.category.values)
  const data = DATA.filter((r) => cats.includes(r.category))
  const editor = <PivotEditor layout={layout} setLayout={setLayout} measure={measure} setMeasure={setMeasure} cats={cats} setCats={setCats} />
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">PO spend by region · FY2026</h2>
          <span className="hidden text-xs text-ink-3 @md:inline">{data.length * 31} source rows</span>
          <Popover>
            <PopoverTrigger className={btn('outline', 'sm', 'w-max @lg:hidden')}>
              <I name="sliders" size={14} />
              Edit pivot
            </PopoverTrigger>
            <PopoverContent side="bottom" align="end" className="w-64 rounded-(--radius) border border-line bg-surface p-0 shadow-(--shadow-pop)">
              <PopoverTitle className="border-b border-line px-3 py-2 text-sm font-semibold">Pivot editor</PopoverTitle>
              {editor}
            </PopoverContent>
          </Popover>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <PivotGrid rows={layout.rows} col={layout.col} measure={measure} data={data} />
        </div>
      </div>
      <aside aria-label="Pivot editor" className="hidden w-64 shrink-0 flex-col overflow-y-auto border-s border-line bg-paper @lg:flex">
        <h2 className="flex h-11 shrink-0 items-center border-b border-line px-3 text-sm font-semibold">Pivot editor</h2>
        {editor}
      </aside>
    </div>
  )
}

/* ── Variation: Breakdown table ───────────────────────────────────────── */

type Seg = { region: string; tier: string; invoices: number; amount: number; days: number }

const TIERS = ['Strategic', 'Preferred', 'Approved', 'One-off']
const SEGS: Seg[] = DIMS.region.values.flatMap((region, ri) =>
  TIERS.map((tier, ti) => {
    const invoices = Math.round([620, 410, 260, 95][ti] * [1, 1.3, 0.55][ri] * (1 + ((ri * 3 + ti * 5) % 7) / 20))
    return { region, tier, invoices, amount: Math.round(invoices * [8400, 5200, 2900, 1700][ti] * (1 + ((ri + ti) % 4) / 10)), days: [27, 31, 38, 44][ti] + ((ri * 2 + ti) % 5) }
  }),
)

type SortKey = 'invoices' | 'amount' | 'days'
const COLS: { key: SortKey; label: string; render: (s: { invoices: number; amount: number; days: number }) => string; hide?: string }[] = [
  { key: 'invoices', label: 'Invoices paid', render: (s) => s.invoices.toLocaleString('en-US') },
  { key: 'amount', label: 'Amount', render: (s) => k(s.amount) },
  { key: 'days', label: 'Avg days to pay', render: (s) => `${s.days.toFixed(1)} d`, hide: 'hidden @md:table-cell' },
]

function SortHeader({ col, sort, setSort }: { col: (typeof COLS)[number]; sort: [SortKey, 'asc' | 'desc']; setSort: (s: [SortKey, 'asc' | 'desc']) => void }) {
  const active = sort[0] === col.key
  return (
    <th scope="col" aria-sort={active ? (sort[1] === 'asc' ? 'ascending' : 'descending') : 'none'} className={cx('h-9 border-b border-line px-2 text-right text-xs font-medium text-ink-3', col.hide)}>
      <Button
        onClick={() => setSort([col.key, active && sort[1] === 'desc' ? 'asc' : 'desc'])}
        className={cx('ms-auto inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-xs font-medium hover:bg-muted', active ? 'text-ink' : 'text-ink-3')}
      >
        {col.label}
        <I name={active ? (sort[1] === 'asc' ? 'arrowUp' : 'arrowDown') : 'sort'} size={12} />
      </Button>
    </th>
  )
}

const rollup = (s: Seg[]) => {
  const invoices = s.reduce((a, x) => a + x.invoices, 0)
  return { invoices, amount: s.reduce((a, x) => a + x.amount, 0), days: s.reduce((a, x) => a + x.days * x.invoices, 0) / invoices }
}

/** Variation: Breakdown table. Invoices paid split by region, then supplier tier, with sortable metrics. */
export function BreakdownTable() {
  const [sort, setSort] = useState<[SortKey, 'asc' | 'desc']>(['amount', 'desc'])
  const [view, setView] = useState<'grouped' | 'flat'>('grouped')
  const [open, setOpen] = useState<string[]>(['Americas'])
  const by = <T extends Record<SortKey, number>>(a: T, b: T) => (sort[1] === 'asc' ? a[sort[0]] - b[sort[0]] : b[sort[0]] - a[sort[0]])
  const total = rollup(SEGS)
  const share = (n: number) => (
    <span className="flex items-center justify-end gap-2">
      <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-muted @lg:block">
        <span className="block h-full bg-ink-3" style={{ width: `${(n / total.amount) * 100}%` }} />
      </span>
      <span className="w-12 whitespace-nowrap tabular-nums">{((n / total.amount) * 100).toFixed(1)}%</span>
    </span>
  )
  const groups = DIMS.region.values.map((r) => ({ region: r, segs: SEGS.filter((s) => s.region === r), ...rollup(SEGS.filter((s) => s.region === r)) })).sort(by)
  const td = 'h-8 px-3 text-right tabular-nums'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Field wells" className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-line px-3 py-2 text-sm">
        <span className="text-ink-3">Show</span>
        <Badge tone="soft" icon="checkCircle">Invoice paid</Badge>
        <span className="text-ink-3">by</span>
        <Badge tone="outline">Region</Badge>
        <I name="chevronRight" size={12} className="text-ink-3" />
        <Badge tone="outline">Supplier tier</Badge>
        <span data-part="Filters" className="hidden items-center gap-1 text-ink-3 @md:inline-flex">
          <I name="filter" size={12} />
          Paid Oct 1 – Dec 16, 2026
        </span>
        <span className="flex-1" />
        <SegmentedControl aria-label="Table view" value={view} onValueChange={(v) => v && setView(v as 'grouped' | 'flat')} className="p-0.5">
          <SegmentedControlIndicator className="rounded-full bg-surface shadow-(--shadow-pop)" />
          <SegmentedControlItem value="grouped" className="min-h-0 h-6 px-2.5 text-xs data-checked:text-ink">Grouped</SegmentedControlItem>
          <SegmentedControlItem value="flat" className="min-h-0 h-6 px-2.5 text-xs data-checked:text-ink">Ungrouped</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead data-part="Column headers" className="sticky top-0 z-10 bg-surface">
            <tr>
              <th scope="col" className="h-9 border-b border-line px-3 text-left text-xs font-medium text-ink-3">Segment</th>
              {COLS.map((c) => <SortHeader key={c.key} col={c} sort={sort} setSort={setSort} />)}
              <th scope="col" className="h-9 border-b border-line px-3 text-right text-xs font-medium text-ink-3">Share of amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {view === 'flat'
              ? [...SEGS].sort(by).map((s) => (
                  <tr key={s.region + s.tier}>
                    <th scope="row" data-part="Row headers" className="h-8 truncate px-3 text-left font-normal">{s.region} · {s.tier}</th>
                    {COLS.map((c) => <td key={c.key} data-part="Value cells" className={cx(td, c.hide)}>{c.render(s)}</td>)}
                    <td className={td}>{share(s.amount)}</td>
                  </tr>
                ))
              : groups.map((g) => {
                  const isOpen = open.includes(g.region)
                  return (
                    <Fragment key={g.region}>
                      <tr className="bg-paper">
                        <th scope="row" data-part="Row headers" className="h-8 px-1.5 text-left">
                          <Button
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? open.filter((x) => x !== g.region) : [...open, g.region])}
                            className="inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-sm font-semibold hover:bg-muted"
                          >
                            <I name={isOpen ? 'chevronDown' : 'chevronRight'} size={14} className="text-ink-3" />
                            {g.region}
                          </Button>
                        </th>
                        {COLS.map((c) => <td key={c.key} data-part="Value cells" className={cx(td, 'font-semibold', c.hide)}>{c.render(g)}</td>)}
                        <td className={cx(td, 'font-semibold')}>{share(g.amount)}</td>
                      </tr>
                      {isOpen &&
                        [...g.segs].sort(by).map((s) => (
                          <tr key={s.tier}>
                            <th scope="row" data-part="Row headers" className="h-8 px-3 ps-10 text-left font-normal text-ink-2">{s.tier}</th>
                            {COLS.map((c) => <td key={c.key} data-part="Value cells" className={cx(td, c.hide)}>{c.render(s)}</td>)}
                            <td className={td}>{share(s.amount)}</td>
                          </tr>
                        ))}
                    </Fragment>
                  )
                })}
          </tbody>
          <tfoot className="sticky bottom-0 bg-surface">
            <tr className="border-t-2 border-line-strong font-semibold">
              <th scope="row" className="h-9 px-3 text-left">All segments</th>
              {COLS.map((c) => <td key={c.key} className={cx(td, c.hide)}>{c.render(total)}</td>)}
              <td className={td}>100%</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

/* ── Variation: Grouped analytical table ──────────────────────────────── */

type Gl = { company: string; cc: string; account: string; lines: number; debit: number; credit: number }

const GL: Gl[] = [
  ['1000 Northwind Inc.', '2100 Procurement', [['610100 Software subscriptions', 214, 412840, 18200], ['620300 Consulting fees', 88, 186400, 0], ['640100 Travel', 132, 48210, 3120]]],
  ['1000 Northwind Inc.', '2200 Logistics', [['630200 Freight inbound', 341, 902115, 22640], ['630400 Warehousing', 96, 318900, 0]]],
  ['1000 Northwind Inc.', '3300 Marketing', [['650100 Events', 57, 241300, 12800], ['650300 Paid media', 163, 488020, 0]]],
  ['2000 Northwind GmbH', '2200 Logistics', [['630200 Freight inbound', 228, 611480, 9850], ['630300 Customs and duties', 74, 142760, 0]]],
  ['2000 Northwind GmbH', '1100 Finance', [['620100 Audit fees', 12, 96000, 0], ['640100 Travel', 41, 18450, 960]]],
  ['3000 Northwind KK', '3100 Sales', [['640100 Travel', 66, 52880, 0], ['650100 Events', 23, 77400, 4200]]],
].flatMap(([company, cc, accts]) =>
  (accts as [string, number, number, number][]).map(([account, lines, debit, credit]) => ({ company: company as string, cc: cc as string, account, lines, debit, credit })),
)

type GlKey = 'company' | 'cc'
const usd0 = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 })

/** Variation: Grouped analytical table. GL postings grouped by company code and cost centre with subtotals. */
export function GroupedAnalyticalTable() {
  const [groupBy, setGroupBy] = useState<GlKey[]>(['company', 'cc'])
  const [closed, setClosed] = useState<string[]>(['3000 Northwind KK'])
  const sumOf = (rows: Gl[]) => rows.reduce((a, r) => ({ lines: a.lines + r.lines, debit: a.debit + r.debit, credit: a.credit + r.credit }), { lines: 0, debit: 0, credit: 0 })
  const LABEL: Record<GlKey, string> = { company: 'Company code', cc: 'Cost centre' }
  const Nums = ({ s, strong }: { s: { lines: number; debit: number; credit: number }; strong?: boolean }) => (
    <>
      <td data-part="Value cells" className={cx('hidden px-3 text-right tabular-nums text-ink-2 @md:table-cell', strong && 'font-semibold text-ink')}>{s.lines.toLocaleString('en-US')}</td>
      <td data-part="Value cells" className={cx('hidden px-3 text-right tabular-nums @sm:table-cell', strong && 'font-semibold')}>{usd0(s.debit)}</td>
      <td data-part="Value cells" className={cx('hidden px-3 text-right tabular-nums @lg:table-cell', strong && 'font-semibold')}>{usd0(s.credit)}</td>
      <td data-part="Value cells" className={cx('px-3 text-right tabular-nums', strong && 'font-semibold')}>{usd0(s.debit - s.credit)}</td>
    </>
  )
  const render = (rows: Gl[], level: number, path: string): ReactNode => {
    const key = groupBy[level]
    if (!key)
      return rows.map((r) => (
        <tr key={path + r.account} className="h-8">
          <th scope="row" data-part="Row headers" className="truncate px-3 text-left font-normal" style={{ paddingInlineStart: `${0.75 + level * 1.25}rem` }}>{r.account}</th>
          <Nums s={r} />
        </tr>
      ))
    const values = [...new Set(rows.map((r) => r[key]))]
    return values.map((v) => {
      const id = `${path}/${v}`
      const sub = rows.filter((r) => r[key] === v)
      const isOpen = !closed.includes(v) && !closed.includes(id)
      const s = sumOf(sub)
      return (
        <Fragment key={id}>
          <tr className="h-8 bg-paper">
            <th scope="rowgroup" data-part="Row headers" className="px-1.5 text-left" style={{ paddingInlineStart: `${0.375 + level * 1.25}rem` }}>
              <Button
                aria-expanded={isOpen}
                onClick={() => setClosed(isOpen ? [...closed, id] : closed.filter((x) => x !== id && x !== v))}
                className="inline-flex h-7 max-w-full items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-sm font-semibold hover:bg-muted"
              >
                <I name={isOpen ? 'chevronDown' : 'chevronRight'} size={14} className="text-ink-3" />
                <span className="truncate"><span className="font-normal text-ink-3">{LABEL[key]}:</span> {v}</span>
              </Button>
            </th>
            {isOpen ? <td colSpan={4} className="hidden @sm:table-cell" /> : <Nums s={s} strong />}
          </tr>
          {isOpen && render(sub, level + 1, id)}
          {isOpen && (
            <tr data-part="Subtotals" className="h-8">
              <th scope="row" className="px-3 text-left text-xs font-semibold text-ink-2" style={{ paddingInlineStart: `${2 + level * 1.25}rem` }}>Subtotal {v.split(' ').slice(1).join(' ')}</th>
              <Nums s={s} strong />
            </tr>
          )}
        </Fragment>
      )
    })
  }
  const total = sumOf(GL)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Filters" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">GL postings · Dec 2026 <span className="font-normal text-ink-3">({total.lines.toLocaleString('en-US')} lines)</span></h2>
        <Badge tone="outline" className="@max-md:hidden">Ledger 0L</Badge>
        <Badge tone="outline" className="@max-lg:hidden">Posting date: Dec 1–16</Badge>
        <Menu>
          <MenuTrigger data-part="Field wells" className={btn('outline', 'sm', 'w-max')}>
            <I name="layers" size={14} />
            Group
          </MenuTrigger>
          <MenuContent className="min-w-52">
            <MenuGroup>
              <MenuGroupLabel>Group rows by</MenuGroupLabel>
              {(['company', 'cc'] as GlKey[]).map((g) => (
                <MenuCheckboxItem key={g} value={g} closeOnSelect={false} checked={groupBy.includes(g)} onCheckedChange={(on) => setGroupBy((on ? [...groupBy, g] : groupBy.filter((x) => x !== g)).sort((a, b) => (a === 'company' ? -1 : b === 'company' ? 1 : 0)))}>
                  <MenuItemIndicator><I name="check" size={14} /></MenuItemIndicator>
                  {LABEL[g]}
                </MenuCheckboxItem>
              ))}
            </MenuGroup>
          </MenuContent>
        </Menu>
        <IconBtn label="Export to spreadsheet" icon="download" />
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead data-part="Column headers" className="sticky top-0 z-10 bg-surface">
            <tr className="h-9 text-xs text-ink-3">
              <th scope="col" className="border-b border-line px-3 text-left font-medium">{groupBy.length ? groupBy.map((g) => LABEL[g]).join(' › ') + ' › ' : ''}G/L account</th>
              <th scope="col" className="hidden border-b border-line px-3 text-right font-medium @md:table-cell">Lines</th>
              <th scope="col" className="hidden border-b border-line px-3 text-right font-medium @sm:table-cell">Debit (USD)</th>
              <th scope="col" className="hidden border-b border-line px-3 text-right font-medium @lg:table-cell">Credit (USD)</th>
              <th scope="col" className="border-b border-line px-3 text-right font-medium">Balance (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">{render(GL, 0, '')}</tbody>
          <tfoot className="sticky bottom-0 bg-surface">
            <tr data-part="Grand total" className="h-9 border-t-2 border-line-strong">
              <th scope="row" className="px-3 text-left font-semibold">Grand total</th>
              <Nums s={total} strong />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Google Sheets: the pivot builds on its own sheet; the editor on the right adds rows, columns, values and filters. */
export function GoogleSheetsPivot() {
  const [rows, setRows] = useState<Dim[]>(['category'])
  const [col, setCol] = useState<Dim | null>('region')
  const [measure, setMeasure] = useState<Measure>('spend')
  const [totals, setTotals] = useState(true)
  const [onlyQ4, setOnlyQ4] = useState(false)
  const data = DATA.filter((r) => !onlyQ4 || r.quarter === 'Q4')
  const free = (Object.keys(DIMS) as Dim[]).filter((d) => !rows.includes(d) && d !== col)
  const [tab, setTab] = useState('pivot')
  const card = (d: Dim, remove: () => void) => (
    <div key={d} className="flex flex-col gap-2 rounded-(--radius-sm) border border-line bg-surface p-2">
      <div className="flex items-center justify-between text-sm font-medium">
        {DIMS[d].label}
        <IconBtn size="sm" label={`Remove ${DIMS[d].label}`} icon="x" onClick={remove} />
      </div>
      <Check label={<span className="text-xs">Show totals</span>} checked={totals} onChange={setTotals} />
    </div>
  )
  const addMenu = (label: string, onAdd: (d: Dim) => void, disabled?: boolean) => (
    <Menu>
      <MenuTrigger disabled={disabled || !free.length} className={btn('outline', 'sm', 'h-6 w-max px-2')} aria-label={`Add to ${label}`}>Add</MenuTrigger>
      <MenuContent className="min-w-36">
        {free.map((d) => <MenuItem key={d} onSelect={() => onAdd(d)}>{DIMS[d].label}</MenuItem>)}
      </MenuContent>
    </Menu>
  )
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-3 text-xs">
        <span className="tabular-nums rounded-(--radius-sm) border border-line px-1.5 py-0.5 text-ink-2">A1</span>
        <span /* design-lint-ignore code, query syntax or log output */ className="truncate font-mono text-ink-3">Pivot table 1 · source Spend!A1:G842</span>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-auto">
          <PivotGrid rows={rows} col={col} measure={measure} data={data} subtotals={totals} grandTotal={totals} sheet />
        </div>
        <aside data-part="Field wells" aria-label="Pivot table editor" className="hidden w-60 shrink-0 flex-col gap-3 overflow-y-auto border-s border-line bg-paper p-3 @md:flex">
          <h2 className="text-sm font-semibold">Pivot table editor</h2>
          <section className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-ink-2">Rows {addMenu('Rows', (d) => setRows([...rows, d]), rows.length >= 2)}</div>
            {rows.map((d) => card(d, () => setRows(rows.filter((x) => x !== d))))}
          </section>
          <section className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-ink-2">Columns {addMenu('Columns', setCol, !!col)}</div>
            {col && card(col, () => setCol(null))}
          </section>
          <section className="flex flex-col gap-1.5">
            <div className="text-xs font-medium text-ink-2">Values</div>
            <div className="rounded-(--radius-sm) border border-line bg-surface p-2"><MeasureSelect value={measure} onChange={setMeasure} label="Summarise by" /></div>
          </section>
          <section data-part="Filters" className="flex flex-col gap-1.5">
            <div className="text-xs font-medium text-ink-2">Filters</div>
            <div className="rounded-(--radius-sm) border border-line bg-surface p-2">
              <Check label={<span className="text-xs">Quarter is Q4 only</span>} checked={onlyQ4} onChange={setOnlyQ4} />
            </div>
          </section>
        </aside>
      </div>
      <Tabs value={tab} onValueChange={(v) => setTab(v as string)} className="shrink-0">
        <TabsList aria-label="Sheets" className="flex h-8 items-end gap-0.5 border-t border-line bg-paper px-2 text-xs">
          {[['source', 'Spend'], ['pivot', 'Pivot table 1']].map(([v, l]) => (
            <TabsTab key={v} value={v} className="h-7 rounded-t-(--radius-sm) border border-b-0 border-transparent px-3 text-xs text-ink-3 hover:text-ink data-selected:border-line data-selected:bg-surface data-selected:font-medium data-selected:text-ink">
              {l}
            </TabsTab>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}

const PO_SAMPLE: Record<string, [string, string, number][]> = {
  EMEA: [['PO-48213', 'Halvorsen Freight AS', 48210], ['PO-48190', 'Brightline Software Ltd', 126000]],
  Americas: [['PO-48122', 'Okafor Facilities Group', 18450], ['PO-48097', 'Novak Industrial Supply', 7385]],
  APAC: [['PO-48019', 'Tanaka Precision Parts', 64315]],
}

/** Pattern as seen in Salesforce: a matrix report with row and column groups, record counts, and toggles for detail rows and totals. */
export function SalesforceMatrixReport() {
  const [rowsBy, setRowsBy] = useState<Dim>('region')
  const [colsBy, setColsBy] = useState<Dim>('quarter')
  const [detail, setDetail] = useState(true)
  const [counts, setCounts] = useState(true)
  const [grand, setGrand] = useState(true)
  const toggle = (label: string, v: boolean, set: (b: boolean) => void) => (
    <label className="flex items-center gap-2 whitespace-nowrap text-xs text-ink-2">
      <Switch checked={v} onCheckedChange={set}><SwitchThumb /></Switch>
      {label}
    </label>
  )
  const groupMenu = (label: string, value: Dim, set: (d: Dim) => void, other: Dim) => (
    <Menu>
      <MenuTrigger data-part="Field wells" className={btn('outline', 'sm', 'w-max font-normal')}>
        <span className="text-ink-3">{label}</span> {DIMS[value].label}
        <I name="chevronDown" size={14} className="text-ink-3" />
      </MenuTrigger>
      <MenuContent className="min-w-44">
        {(Object.keys(DIMS) as Dim[]).filter((d) => d !== other).map((d) => (
          <MenuItem key={d} onSelect={() => set(d)}>{DIMS[d].label}</MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
  const cols = DIMS[colsBy].values
  const td = 'h-8 whitespace-nowrap px-3 text-right tabular-nums'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-ink-3">Report: Purchase orders</p>
          <h2 className="truncate text-sm font-semibold">PO spend matrix · FY2026</h2>
        </div>
        {groupMenu('Rows:', rowsBy, setRowsBy, colsBy)}
        <span className="hidden @md:inline">{groupMenu('Columns:', colsBy, setColsBy, rowsBy)}</span>
        <Btn size="sm" variant="primary">Edit</Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead data-part="Column headers" className="sticky top-0 z-10 bg-surface text-xs text-ink-3">
            <tr className="h-8">
              <th scope="col" className="border-b border-line px-3 text-left font-medium">{DIMS[rowsBy].label} ↓ · {DIMS[colsBy].label} →</th>
              {cols.map((c) => <th key={c} scope="col" className="border-b border-line px-3 text-right font-medium">{c}</th>)}
              {grand && <th scope="col" className="border-b border-line bg-paper px-3 text-right font-medium">Total</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {DIMS[rowsBy].values.map((v) => {
              const subset = DATA.filter((r) => r[rowsBy] === v)
              const a = agg(subset)
              return (
                <Fragment key={v}>
                  <tr className={cx(detail && 'bg-paper')}>
                    <th scope="row" data-part="Row headers" className="h-8 whitespace-nowrap px-3 text-left font-medium">
                      {v} {counts && <span className="text-xs font-normal text-ink-3">({a.count.toLocaleString('en-US')})</span>}
                    </th>
                    {cols.map((c) => <td key={c} data-part={detail ? 'Subtotals' : 'Value cells'} className={cx(td, detail && 'font-semibold')}>{k(agg(subset.filter((r) => r[colsBy] === c)).spend)}</td>)}
                    {grand && <td data-part="Subtotals" className={cx(td, 'bg-paper font-semibold')}>{k(a.spend)}</td>}
                  </tr>
                  {detail && rowsBy === 'region' &&
                    PO_SAMPLE[v].map(([po, sup, amt]) => (
                      <tr key={po} className="text-xs text-ink-2">
                        <td className="h-7 truncate px-3 ps-8"><span className="tabular-nums">{po}</span> · {sup}</td>
                        {cols.map((c, i) => <td key={c} className="px-3 text-right tabular-nums">{i === cols.length - 1 ? `$${amt.toLocaleString('en-US')}` : ''}</td>)}
                        {grand && <td className="bg-paper" />}
                      </tr>
                    ))}
                </Fragment>
              )
            })}
          </tbody>
          {grand && (
            <tfoot className="sticky bottom-0 bg-surface">
              <tr data-part="Grand total" className="h-9 border-t-2 border-line-strong font-semibold">
                <th scope="row" className="px-3 text-left">Grand total {counts && <span className="text-xs font-normal text-ink-3">({agg(DATA).count.toLocaleString('en-US')})</span>}</th>
                {cols.map((c) => <td key={c} className={td}>{k(agg(DATA.filter((r) => r[colsBy] === c)).spend)}</td>)}
                <td className={cx(td, 'bg-paper')}>{k(agg(DATA).spend)}</td>
              </tr>
            </tfoot>
          )}
        </table>
        {detail && rowsBy !== 'region' && <p className="px-3 py-2 text-xs text-ink-3">Detail rows show when rows are grouped by Region.</p>}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-t border-line bg-paper px-3 py-2">
        {toggle('Detail rows', detail, setDetail)}
        {toggle('Row counts', counts, setCounts)}
        {toggle('Grand total', grand, setGrand)}
      </div>
    </div>
  )
}
