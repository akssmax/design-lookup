import { Fragment, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  aggregationFn_sum,
  columnFilteringFeature,
  columnGroupingFeature,
  columnVisibilityFeature,
  constructAggregationFn,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createGroupedRowModel,
  createSortedRowModel,
  rowAggregationFeature,
  rowExpandingFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import type { ColumnFiltersState, ExpandedState, FilterFn, Row as TRow, SortingState } from '@tanstack/react-table'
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

/* ── Pivot grid, shared: TanStack groups the rows and aggregates every value column ── */

type Pair = { spend: number; count: number }
const ZERO: Pair = { spend: 0, count: 0 }
const sumPairs = constructAggregationFn<any, any, Pair, Pair>({
  aggregate: ({ rows, getValue }) =>
    rows.reduce<Pair>((a, r) => {
      const v = getValue(r)
      return { spend: a.spend + v.spend, count: a.count + v.count }
    }, ZERO),
})

const pivotFeatures = tableFeatures({
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  columnGroupingFeature,
  rowAggregationFeature,
  groupedRowModel: createGroupedRowModel(),
  columnVisibilityFeature,
})
type PF = typeof pivotFeatures
const inList: FilterFn<PF, Row> = (row, id, v: string[]) => v.includes(String(row.getValue(id)))
const ph = createColumnHelper<PF, Row>()
const DIM_IDS = Object.keys(DIMS) as Dim[]
/** Dimension columns (grouped or hidden), one value column per column-field value, then the total. */
const pivotColumns = (col: Dim | null) =>
  ph.columns([
    ...DIM_IDS.map((d) => ph.accessor((r) => r[d], { id: d, header: DIMS[d].label, filterFn: inList })),
    ...(col ? DIMS[col].values.map((c) => ph.accessor((r): Pair => (r[col] === c ? r : ZERO), { id: `v:${c}`, header: c, aggregationFn: sumPairs })) : []),
    ph.accessor((r): Pair => r, { id: 'total', header: 'Total', aggregationFn: sumPairs }),
  ])
const PIVOT_COLUMNS = Object.fromEntries([null, ...DIM_IDS].map((d) => [d ?? 'none', pivotColumns(d)])) as Record<Dim | 'none', ReturnType<typeof pivotColumns>>
const NO_FILTERS: ColumnFiltersState = []

/** Rows fields become TanStack grouping; the column field picks the value columns; filters are column filters. */
function usePivot(rows: Dim[], col: Dim | null, columnFilters: ColumnFiltersState = NO_FILTERS, total = true) {
  const columnVisibility = useMemo(() => ({ ...Object.fromEntries(DIM_IDS.map((d) => [d, rows.includes(d)])), total }), [rows, total])
  return useTable({ features: pivotFeatures, columns: PIVOT_COLUMNS[col ?? 'none'], data: DATA, state: { grouping: rows, columnFilters, columnVisibility } })
}
type PivotTable = ReturnType<typeof usePivot>
type PivotRow = TRow<PF, Row>

function PivotGrid({
  table,
  measure,
  subtotals = true,
  grandTotal = true,
  counts,
  sheet,
}: {
  table: PivotTable
  measure: Measure
  subtotals?: boolean
  grandTotal?: boolean
  counts?: boolean
  sheet?: boolean
}) {
  const headers = table.getHeaderGroups()[0]?.headers ?? []
  const rowHeads = headers.filter((h) => h.column.getIsGrouped())
  const valueHeads = headers.filter((h) => !h.column.getIsGrouped())
  const hasCol = valueHeads.length > 1
  const th = cx('h-8 whitespace-nowrap px-3 text-xs font-medium', sheet ? 'border border-line bg-muted text-ink' : 'border-b border-line text-ink-3')
  const td = cx('h-8 whitespace-nowrap px-3 text-right align-middle tabular-nums', sheet && 'border border-line')
  const rh = cx('h-8 whitespace-nowrap px-3 text-left align-middle', sheet && 'border border-line')
  const pairOf = (r: PivotRow) => (id: string) => r.getValue<Pair>(id)
  const grandOf = (id: string) => table.getColumn(id)!.getAggregationValue<Pair>()
  const valueCells = (pair: (id: string) => Pair, strong?: boolean) =>
    valueHeads.map((h) => {
      const total = h.column.id === 'total'
      const p = pair(h.column.id)
      return (
        <td key={h.id} data-part={total && strong ? 'Grand total' : 'Value cells'} className={cx(td, (strong || total) && 'font-semibold', total && !sheet && 'bg-paper')}>
          {fmt(measure, p.spend, p.count)}
        </td>
      )
    })
  const count = (r: PivotRow) => counts && <span className="ms-1.5 text-xs font-normal text-ink-3">({r.getValue<Pair>('total').count})</span>
  // Sheet mode: row numbers and column letters live in the same table, so they line up with the cells.
  let rowNo = 1
  const num = () => (sheet ? <td aria-hidden="true" className="tabular-nums w-8 border border-line bg-muted px-1 text-center align-middle text-ink-3">{++rowNo}</td> : null)
  const letterCount = Math.max(rowHeads.length, 1) + valueHeads.length
  const groups = rowHeads.length ? table.getRowModel().rows : []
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
          {rowHeads.map((h) => (
            <th key={h.id} scope="col" className={cx(th, 'text-left')}>
              <table.FlexRender header={h} />
            </th>
          ))}
          {!rowHeads.length && <th className={th} />}
          {valueHeads.map((h) => (
            <th key={h.id} scope="col" className={cx(th, 'text-right tabular-nums', h.column.id === 'total' && !sheet && 'bg-paper')}>
              {h.column.id === 'total' ? (hasCol ? 'Total' : MEASURES[measure]) : <table.FlexRender header={h} />}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={cx(!sheet && 'divide-y divide-line')}>
        {!rowHeads.length && (
          <tr>
            {num()}
            <th scope="row" className={cx(rh, 'font-medium')}>{MEASURES[measure]}</th>
            {valueCells(grandOf)}
          </tr>
        )}
        {groups.map((g) => {
          const v = String(g.groupingValue)
          if (rowHeads.length < 2)
            return (
              <tr key={g.id}>
                {num()}
                <th scope="row" data-part="Row headers" className={cx(rh, 'font-medium')}>
                  {v}
                  {count(g)}
                </th>
                {valueCells(pairOf(g))}
              </tr>
            )
          return (
            <Fragment key={g.id}>
              {g.subRows.map((inner, i) => (
                <tr key={inner.id}>
                  {num()}
                  {i === 0 ? (
                    <th scope="rowgroup" rowSpan={g.subRows.length + (subtotals ? 1 : 0)} data-part="Row headers" className={cx(rh, 'align-top font-medium', !sheet && 'border-e border-line pt-2')}>
                      {v}
                      {count(g)}
                    </th>
                  ) : null}
                  <th scope="row" data-part="Row headers" className={cx(rh, 'font-normal text-ink-2')}>{String(inner.groupingValue)}</th>
                  {valueCells(pairOf(inner))}
                </tr>
              ))}
              {subtotals && (
                <tr data-part="Subtotals" className={cx(!sheet && 'bg-paper')}>
                  {num()}
                  <th scope="row" className={cx(rh, 'font-semibold')}>{v} total</th>
                  {valueCells(pairOf(g), true)}
                </tr>
              )}
            </Fragment>
          )
        })}
      </tbody>
      {grandTotal && rowHeads.length > 0 && (
        <tfoot className="sticky bottom-0 bg-surface">
          <tr data-part="Grand total" className={cx(!sheet && 'border-t-2 border-line-strong')}>
            {num()}
            <th scope="row" colSpan={rowHeads.length} className={cx(rh, 'font-semibold')}>Grand total</th>
            {valueCells(grandOf, true)}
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
  const filters = useMemo(() => [{ id: 'category', value: cats }], [cats])
  const table = usePivot(layout.rows, layout.col, filters)
  const editor = <PivotEditor layout={layout} setLayout={setLayout} measure={measure} setMeasure={setMeasure} cats={cats} setCats={setCats} />
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">PO spend by region · FY2026</h2>
          <span className="hidden text-xs text-ink-3 @md:inline">{table.getFilteredRowModel().rows.length * 31} source rows</span>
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
          <PivotGrid table={table} measure={measure} />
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

const weightedDays = constructAggregationFn<any, Seg, number, number>({
  aggregate: ({ rows }) => {
    const invoices = rows.reduce((a, r) => a + r.original.invoices, 0)
    return rows.reduce((a, r) => a + r.original.days * r.original.invoices, 0) / invoices
  },
})
const BD_FMT: Record<string, (n: number) => string> = {
  invoices: (n) => n.toLocaleString('en-US'),
  amount: k,
  days: (n) => `${n.toFixed(1)} d`,
}

function Share({ n, of }: { n: number; of: number }) {
  return (
    <span className="flex items-center justify-end gap-2">
      <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-muted @lg:block">
        <span className="block h-full bg-ink-3" style={{ width: `${(n / of) * 100}%` }} />
      </span>
      <span className="w-12 whitespace-nowrap tabular-nums">{((n / of) * 100).toFixed(1)}%</span>
    </span>
  )
}

const bdFeatures = tableFeatures({
  columnGroupingFeature,
  rowAggregationFeature,
  aggregationFns: { sum: aggregationFn_sum },
  groupedRowModel: createGroupedRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
  columnVisibilityFeature,
})
const bh = createColumnHelper<typeof bdFeatures, Seg>()
const BD_COLUMNS = bh.columns([
  bh.accessor('region', { header: 'Region', enableSorting: false }),
  bh.accessor((s) => `${s.region} · ${s.tier}`, {
    id: 'segment',
    header: 'Segment',
    enableSorting: false,
    cell: ({ row, getValue }) =>
      row.getIsGrouped() ? (
        <Button
          aria-expanded={row.getIsExpanded()}
          onClick={row.getToggleExpandedHandler()}
          className="inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-sm font-semibold hover:bg-muted"
        >
          <I name={row.getIsExpanded() ? 'chevronDown' : 'chevronRight'} size={14} className="text-ink-3" />
          {String(row.groupingValue)}
        </Button>
      ) : row.depth ? (
        row.original.tier
      ) : (
        getValue()
      ),
  }),
  bh.accessor('invoices', { header: 'Invoices paid', sortDescFirst: true, aggregationFn: 'sum', cell: (c) => BD_FMT.invoices(c.getValue()), aggregatedCell: (c) => BD_FMT.invoices(c.getValue()) }),
  bh.accessor('amount', { header: 'Amount', sortDescFirst: true, aggregationFn: 'sum', cell: (c) => BD_FMT.amount(c.getValue()), aggregatedCell: (c) => BD_FMT.amount(c.getValue()) }),
  bh.accessor('days', { header: 'Avg days to pay', sortDescFirst: true, aggregationFn: weightedDays, cell: (c) => BD_FMT.days(c.getValue()), aggregatedCell: (c) => BD_FMT.days(c.getValue()) }),
  bh.accessor((s) => s.amount, {
    id: 'share',
    header: 'Share of amount',
    enableSorting: false,
    aggregationFn: 'sum',
    cell: (c) => <Share n={c.getValue()} of={c.column.getAggregationValue<number>()} />,
    aggregatedCell: (c) => <Share n={c.getValue()} of={c.column.getAggregationValue<number>()} />,
  }),
])
const BD_HIDDEN = { region: false }
/** Responsive hiding, shared by header, body and footer so columns stay aligned. */
const BD_HIDE: Record<string, string> = { days: 'hidden @md:table-cell' }
const ariaSort = (s: false | 'asc' | 'desc') => (s === 'asc' ? 'ascending' : s === 'desc' ? 'descending' : 'none')

/** Variation: Breakdown table. Invoices paid split by region, then supplier tier, with sortable metrics. */
export function BreakdownTable() {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'amount', desc: true }])
  const [view, setView] = useState<'grouped' | 'flat'>('grouped')
  const [expanded, setExpanded] = useState<ExpandedState>({ 'region:Americas': true })
  const grouping = useMemo(() => (view === 'grouped' ? ['region'] : []), [view])
  const table = useTable({
    features: bdFeatures,
    columns: BD_COLUMNS,
    data: SEGS,
    getRowId: (s) => `${s.region}/${s.tier}`,
    state: { sorting, grouping, expanded, columnVisibility: BD_HIDDEN },
    onSortingChange: setSorting,
    onExpandedChange: setExpanded,
    enableSortingRemoval: false,
    autoResetExpanded: false,
  })
  const td = 'h-8 px-3 text-right align-middle tabular-nums'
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
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => {
                  const sorted = h.column.getIsSorted()
                  const label = h.column.id === 'segment'
                  return (
                    <th
                      key={h.id}
                      scope="col"
                      aria-sort={h.column.getCanSort() ? ariaSort(sorted) : undefined}
                      className={cx('h-9 whitespace-nowrap border-b border-line align-middle text-xs font-medium text-ink-3', label ? 'px-3 text-left' : 'text-right tabular-nums', h.column.getCanSort() ? 'px-1.5' : !label && 'px-3', BD_HIDE[h.column.id])}
                    >
                      {h.column.getCanSort() ? (
                        <Button
                          onClick={h.column.getToggleSortingHandler()}
                          className={cx('ms-auto inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-xs font-medium hover:bg-muted', sorted ? 'text-ink' : 'text-ink-3')}
                        >
                          <I name={sorted === 'asc' ? 'arrowUp' : sorted === 'desc' ? 'arrowDown' : 'sort'} size={12} />
                          <table.FlexRender header={h} />
                        </Button>
                      ) : (
                        <table.FlexRender header={h} />
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-line">
            {table.getRowModel().rows.map((row) => {
              const group = row.getIsGrouped()
              return (
                <tr key={row.id} className={cx(group && 'bg-paper')}>
                  {row.getVisibleCells().map((cell) =>
                    cell.column.id === 'segment' ? (
                      <th key={cell.id} scope="row" data-part="Row headers" className={cx('h-8 text-left align-middle', group ? 'px-1.5' : row.depth ? 'px-3 ps-10 font-normal text-ink-2' : 'truncate px-3 font-normal')}>
                        <table.FlexRender cell={cell} />
                      </th>
                    ) : (
                      <td key={cell.id} data-part={cell.column.id === 'share' ? undefined : 'Value cells'} className={cx(td, group && 'font-semibold', BD_HIDE[cell.column.id])}>
                        <table.FlexRender cell={cell} />
                      </td>
                    ),
                  )}
                </tr>
              )
            })}
          </tbody>
          <tfoot className="sticky bottom-0 bg-surface">
            <tr className="border-t-2 border-line-strong font-semibold">
              {table.getVisibleLeafColumns().map((col) =>
                col.id === 'segment' ? (
                  <th key={col.id} scope="row" className="h-9 px-3 text-left align-middle">All segments</th>
                ) : (
                  <td key={col.id} className={cx(td, BD_HIDE[col.id])}>{col.id === 'share' ? '100%' : BD_FMT[col.id](col.getAggregationValue<number>())}</td>
                ),
              )}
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
const LABEL: Record<GlKey, string> = { company: 'Company code', cc: 'Cost centre' }
const usd0 = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 })

const GL_FMT: Record<string, (n: number) => string> = { lines: (n) => n.toLocaleString('en-US'), debit: usd0, credit: usd0, balance: usd0 }
const glFeatures = tableFeatures({
  columnGroupingFeature,
  rowAggregationFeature,
  aggregationFns: { sum: aggregationFn_sum },
  groupedRowModel: createGroupedRowModel(),
  rowExpandingFeature,
  columnVisibilityFeature,
})
const gh = createColumnHelper<typeof glFeatures, Gl>()
const GL_COLUMNS = gh.columns([
  gh.accessor('company', { header: LABEL.company }),
  gh.accessor('cc', { header: LABEL.cc }),
  gh.accessor('account', { header: 'G/L account' }),
  gh.accessor('lines', { header: 'Lines', aggregationFn: 'sum', cell: (c) => GL_FMT.lines(c.getValue()), aggregatedCell: (c) => GL_FMT.lines(c.getValue()) }),
  gh.accessor('debit', { header: 'Debit (USD)', aggregationFn: 'sum', cell: (c) => GL_FMT.debit(c.getValue()), aggregatedCell: (c) => GL_FMT.debit(c.getValue()) }),
  gh.accessor('credit', { header: 'Credit (USD)', aggregationFn: 'sum', cell: (c) => GL_FMT.credit(c.getValue()), aggregatedCell: (c) => GL_FMT.credit(c.getValue()) }),
  gh.accessor((r) => r.debit - r.credit, { id: 'balance', header: 'Balance (USD)', aggregationFn: 'sum', cell: (c) => GL_FMT.balance(c.getValue()), aggregatedCell: (c) => GL_FMT.balance(c.getValue()) }),
])
/** Grouped fields show as group rows, so their own columns stay hidden. */
const GL_HIDDEN = { company: false, cc: false }
/** Responsive hiding, shared by header, body and footer so columns stay aligned. */
const GL_HIDE: Record<string, string> = { lines: 'hidden text-ink-2 @md:table-cell', debit: 'hidden @sm:table-cell', credit: 'hidden @lg:table-cell' }
type GlRow = TRow<typeof glFeatures, Gl>

/** Expanded state for a grouping: every group row TanStack builds (`column:value`, nested with `>`) is open except `closed` values. */
const openGroups = (keys: GlKey[], closed: string[]) => {
  const out: Record<string, boolean> = {}
  const walk = (rows: Gl[], level: number, parent: string) => {
    const key = keys[level]
    if (!key) return
    for (const v of new Set(rows.map((r) => r[key]))) {
      const id = `${parent}${key}:${v}`
      if (!closed.includes(v)) out[id] = true
      walk(rows.filter((r) => r[key] === v), level + 1, `${id}>`)
    }
  }
  walk(GL, 0, '')
  return out
}
const START_CLOSED = ['3000 Northwind KK']

/** Variation: Grouped analytical table. GL postings grouped by company code and cost centre with subtotals. */
export function GroupedAnalyticalTable() {
  const [groupBy, setGroupBy] = useState<GlKey[]>(['company', 'cc'])
  const [expanded, setExpanded] = useState<ExpandedState>(() => openGroups(['company', 'cc'], START_CLOSED))
  const table = useTable({
    features: glFeatures,
    columns: GL_COLUMNS,
    data: GL,
    getRowId: (r) => `${r.company}/${r.cc}/${r.account}`,
    state: { grouping: groupBy, expanded, columnVisibility: GL_HIDDEN },
    onExpandedChange: setExpanded,
    autoResetExpanded: false,
  })
  const regroup = (next: GlKey[]) => {
    setGroupBy(next)
    setExpanded(openGroups(next, START_CLOSED))
  }
  const numCols = table.getVisibleLeafColumns().filter((c) => c.id !== 'account')
  const num = 'px-3 text-right align-middle tabular-nums'
  const Nums = ({ row, strong }: { row: GlRow; strong?: boolean }) => (
    <>
      {row.getVisibleCells().filter((c) => c.column.id !== 'account').map((c) => (
        <td key={c.id} data-part="Value cells" className={cx(num, GL_HIDE[c.column.id], strong && 'font-semibold text-ink')}>
          <table.FlexRender cell={c} />
        </td>
      ))}
    </>
  )
  const render = (rows: GlRow[]): ReactNode =>
    rows.map((row) => {
      if (!row.getIsGrouped())
        return (
          <tr key={row.id} className="h-8">
            <th scope="row" data-part="Row headers" className="truncate px-3 text-left align-middle font-normal" style={{ paddingInlineStart: `${0.75 + row.depth * 1.25}rem` }}>{row.original.account}</th>
            <Nums row={row} />
          </tr>
        )
      const key = row.groupingColumnId as GlKey
      const v = String(row.groupingValue)
      const isOpen = row.getIsExpanded()
      return (
        <Fragment key={row.id}>
          <tr className="h-8 bg-paper">
            <th scope="rowgroup" data-part="Row headers" className="px-1.5 text-left align-middle" style={{ paddingInlineStart: `${0.375 + row.depth * 1.25}rem` }}>
              <Button
                aria-expanded={isOpen}
                onClick={row.getToggleExpandedHandler()}
                className="inline-flex h-7 max-w-full items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 text-sm font-semibold hover:bg-muted"
              >
                <I name={isOpen ? 'chevronDown' : 'chevronRight'} size={14} className="text-ink-3" />
                <span className="truncate"><span className="font-normal text-ink-3">{LABEL[key]}:</span> {v}</span>
              </Button>
            </th>
            {isOpen ? <td colSpan={numCols.length} className="hidden @sm:table-cell" /> : <Nums row={row} strong />}
          </tr>
          {isOpen && render(row.subRows)}
          {isOpen && (
            <tr data-part="Subtotals" className="h-8">
              <th scope="row" className="px-3 text-left align-middle text-xs font-semibold text-ink-2" style={{ paddingInlineStart: `${2 + row.depth * 1.25}rem` }}>Subtotal {v.split(' ').slice(1).join(' ')}</th>
              <Nums row={row} strong />
            </tr>
          )}
        </Fragment>
      )
    })
  const lines = table.getColumn('lines')!.getAggregationValue<number>()
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Filters" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">GL postings · Dec 2026 <span className="font-normal text-ink-3">({lines.toLocaleString('en-US')} lines)</span></h2>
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
                <MenuCheckboxItem key={g} value={g} closeOnSelect={false} checked={groupBy.includes(g)} onCheckedChange={(on) => regroup((on ? [...groupBy, g] : groupBy.filter((x) => x !== g)).sort((a, b) => (a === 'company' ? -1 : b === 'company' ? 1 : 0)))}>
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
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="h-9 text-xs text-ink-3">
                {hg.headers.map((h) =>
                  h.column.id === 'account' ? (
                    <th key={h.id} scope="col" className="border-b border-line px-3 text-left align-middle font-medium">{groupBy.length ? groupBy.map((g) => LABEL[g]).join(' › ') + ' › ' : ''}G/L account</th>
                  ) : (
                    <th key={h.id} scope="col" className={cx('whitespace-nowrap border-b border-line font-medium', num, GL_HIDE[h.column.id]?.replace('text-ink-2', ''))}>
                      <table.FlexRender header={h} />
                    </th>
                  ),
                )}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-line">{render(table.getRowModel().rows)}</tbody>
          <tfoot className="sticky bottom-0 bg-surface">
            <tr data-part="Grand total" className="h-9 border-t-2 border-line-strong">
              <th scope="row" className="px-3 text-left align-middle font-semibold">Grand total</th>
              {numCols.map((c) => (
                <td key={c.id} data-part="Value cells" className={cx(num, GL_HIDE[c.id], 'font-semibold text-ink')}>{GL_FMT[c.id](c.getAggregationValue<number>())}</td>
              ))}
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
  const filters = useMemo(() => (onlyQ4 ? [{ id: 'quarter', value: ['Q4'] }] : NO_FILTERS), [onlyQ4])
  const table = usePivot(rows, col, filters)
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
          <PivotGrid table={table} measure={measure} subtotals={totals} grandTotal={totals} sheet />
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
  const grouping = useMemo(() => [rowsBy], [rowsBy])
  const table = usePivot(grouping, colsBy, NO_FILTERS, grand)
  const valueHeads = (table.getHeaderGroups()[0]?.headers ?? []).filter((h) => !h.column.getIsGrouped())
  const lastValue = valueHeads.filter((h) => h.column.id !== 'total').at(-1)?.column.id
  const td = 'h-8 whitespace-nowrap px-3 text-right align-middle tabular-nums'
  const all = table.getColumn('total')!.getAggregationValue<Pair>()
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
              <th scope="col" className="border-b border-line px-3 text-left align-middle font-medium">{DIMS[rowsBy].label} ↓ · {DIMS[colsBy].label} →</th>
              {valueHeads.map((h) => (
                <th key={h.id} scope="col" className={cx('border-b border-line px-3 text-right align-middle font-medium tabular-nums', h.column.id === 'total' && 'bg-paper')}>
                  <table.FlexRender header={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {table.getRowModel().rows.map((g) => {
              const v = String(g.groupingValue)
              return (
                <Fragment key={g.id}>
                  <tr className={cx(detail && 'bg-paper')}>
                    <th scope="row" data-part="Row headers" className="h-8 whitespace-nowrap px-3 text-left align-middle font-medium">
                      {v} {counts && <span className="text-xs font-normal text-ink-3">({g.getValue<Pair>('total').count.toLocaleString('en-US')})</span>}
                    </th>
                    {valueHeads.map((h) => {
                      const total = h.column.id === 'total'
                      return (
                        <td key={h.id} data-part={detail || total ? 'Subtotals' : 'Value cells'} className={cx(td, (detail || total) && 'font-semibold', total && 'bg-paper')}>
                          {k(g.getValue<Pair>(h.column.id).spend)}
                        </td>
                      )
                    })}
                  </tr>
                  {detail && rowsBy === 'region' &&
                    PO_SAMPLE[v].map(([po, sup, amt]) => (
                      <tr key={po} className="text-xs text-ink-2">
                        <td className="h-7 truncate px-3 ps-8 align-middle"><span className="tabular-nums">{po}</span> · {sup}</td>
                        {valueHeads.map((h) => (
                          <td key={h.id} className={cx('px-3 text-right align-middle tabular-nums', h.column.id === 'total' && 'bg-paper')}>{h.column.id === lastValue ? `$${amt.toLocaleString('en-US')}` : ''}</td>
                        ))}
                      </tr>
                    ))}
                </Fragment>
              )
            })}
          </tbody>
          {grand && (
            <tfoot className="sticky bottom-0 bg-surface">
              <tr data-part="Grand total" className="h-9 border-t-2 border-line-strong font-semibold">
                <th scope="row" className="px-3 text-left align-middle">Grand total {counts && <span className="text-xs font-normal text-ink-3">({all.count.toLocaleString('en-US')})</span>}</th>
                {valueHeads.map((h) => (
                  <td key={h.id} className={cx(td, h.column.id === 'total' && 'bg-paper')}>{k(table.getColumn(h.column.id)!.getAggregationValue<Pair>().spend)}</td>
                ))}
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
