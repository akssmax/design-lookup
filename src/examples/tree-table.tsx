import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import {
  columnFilteringFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  filterFns,
  globalFilteringFeature,
  rowExpandingFeature,
  rowSelectionFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import type { ExpandedState, ReactTable, Row, RowData, RowSelectionState } from '@tanstack/react-table'
import { Ava, Badge, Btn, I, IconBtn, STATUS, btn, cx } from './_kit'
import type { IconName, Tone } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

const money = (n: number) => (Math.abs(n) >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}k`)
const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/**
 * One feature set for every table in this file: sub-rows and detail rows expand, rows can be ticked,
 * and a search box filters from the leaves up so a match keeps its parents visible.
 */
const features = tableFeatures({
  rowExpandingFeature,
  rowSelectionFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  expandedRowModel: createExpandedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  filterFns,
})
type F = typeof features

/** Indent of the name cell from the row depth. */
const indent = (depth: number, base = 0.5, step = 1.25) => ({ paddingInlineStart: `${depth * step + base}rem` })

function Check({ label, checked, onChange, indeterminate }: { label: string; checked: boolean; onChange: (v: boolean) => void; indeterminate?: boolean }) {
  return (
    <Checkbox aria-label={label} checked={indeterminate ? 'indeterminate' : checked} onCheckedChange={(v) => onChange(v === true)}>
      <CheckboxIndicator>
        <I name={indeterminate ? 'minus' : 'check'} size={12} />
      </CheckboxIndicator>
    </Checkbox>
  )
}

/** Tick box for a tree row. With cascade on, a parent reads as ticked when all its children are, and part-ticked when some are. */
function RowCheck<T extends RowData>({ row: shown, label, cascade = true }: { row: Row<F, T>; label: string; cascade?: boolean }) {
  // Read the unfiltered row, so a search that hides some children doesn't make a part-ticked parent look fully ticked.
  const row = shown.table.getCoreRowModel().rowsById[shown.id] ?? shown
  const all = row.getIsSelected() || (cascade && row.getIsAllSubRowsSelected())
  return (
    <span data-part="Row selection" className="inline-flex">
      <Check
        label={`Select ${label}`}
        checked={all}
        indeterminate={cascade && !all && row.getIsSomeSelected()}
        onChange={(v) => row.toggleSelected(v, { selectChildren: cascade, deselectParents: cascade })}
      />
    </span>
  )
}

/** Chevron that opens a row's children or detail. Right and Left arrows open and close it too. */
function ExpandToggle<T extends RowData>({ row, label }: { row: Row<F, T>; label: string }) {
  if (!row.getCanExpand()) return <span className="size-6 shrink-0" />
  const open = row.getIsExpanded()
  return (
    <Button
      data-part="Expand toggle"
      aria-expanded={open}
      aria-label={label}
      onClick={() => row.toggleExpanded()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' && !open) row.toggleExpanded(true)
        else if (e.key === 'ArrowLeft' && open) row.toggleExpanded(false)
        else return
        e.preventDefault()
      }}
      className="grid size-6 min-h-0 min-w-0 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted"
    >
      <I name="chevronRight" size={14} className={cx('transition-transform motion-reduce:transition-none', open && 'rotate-90')} />
    </Button>
  )
}

/**
 * Our markup for a TanStack table. `cls` holds one class set per column id (width, visibility, alignment), used by the
 * header and body cells alike so they line up; `head` only shifts a header label past a row's chevron, and `td` adds body-only styling. `detail` renders a full-width row under each expanded row.
 */
function DataGrid<T extends RowData>({
  table,
  label,
  cls,
  head = cls,
  td = {},
  rowClass,
  rowPart,
  detail,
  foot,
}: {
  table: ReactTable<F, T>
  label: string
  cls: Record<string, string>
  head?: Record<string, string>
  td?: Record<string, string>
  rowClass?: (row: Row<F, T>) => string | false | undefined
  rowPart?: (row: Row<F, T>) => string
  detail?: (row: Row<F, T>) => ReactNode
  foot?: ReactNode
}) {
  const span = table.getAllLeafColumns().length
  return (
    <table className="w-full table-fixed border-collapse text-sm">
      <caption className="sr-only">{label}</caption>
      <thead className="sticky top-0 z-10 bg-paper text-xs text-ink-3">
        {table.getHeaderGroups().map((g) => (
          <tr key={g.id} className="h-8 border-b border-line">
            {g.headers.map((h) => (
              <th key={h.id} scope="col" className={cx('align-middle font-medium', head[h.column.id])}>
                <table.FlexRender header={h} />
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <Fragment key={row.id}>
            <tr
              data-part={rowPart?.(row)}
              data-selected={row.getIsSelected() ? '' : undefined}
              className={cx('border-b border-line hover:bg-muted', rowClass?.(row))}
            >
              {row.getAllCells().map((cell) => (
                <td key={cell.id} className={cx('align-middle', cls[cell.column.id], td[cell.column.id])}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
            {detail && row.getIsExpanded() && (
              <tr data-part="Child rows" className="border-b border-line bg-paper">
                <td colSpan={span} className="p-0">
                  {detail(row)}
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
      {foot}
    </table>
  )
}

const leafSelected = <T extends RowData>(table: ReactTable<F, T>) => table.getCoreRowModel().flatRows.filter((r) => !r.subRows.length && r.getIsSelected()).length

/* ── Variation: Hierarchy in rows ─────────────────────────────────────── */

type CC = { value: string; code: string; name: string; owner: string; budget?: number; actual?: number; children?: CC[] }

const COST_CENTRES: CC[] = [
  {
    value: '1000', code: '1000', name: 'Corporate', owner: 'Tomás Ortega', children: [
      { value: '1100', code: '1100', name: 'Finance', owner: 'Aiko Tanaka', children: [
        { value: '1110', code: '1110', name: 'Accounts payable', owner: 'Aiko Tanaka', budget: 486000, actual: 471200 },
        { value: '1120', code: '1120', name: 'Treasury', owner: 'Lena Novak', budget: 312000, actual: 329800 },
        { value: '1130', code: '1130', name: 'Financial planning', owner: 'Dev Patel', budget: 442000, actual: 398400 },
      ] },
      { value: '1200', code: '1200', name: 'Legal and compliance', owner: 'Sam Okafor', budget: 618000, actual: 640900 },
    ],
  },
  {
    value: '2000', code: '2000', name: 'Operations', owner: 'Jonas Weber', children: [
      { value: '2100', code: '2100', name: 'Procurement', owner: 'Maya Chen', children: [
        { value: '2110', code: '2110', name: 'Indirect sourcing', owner: 'Maya Chen', budget: 274000, actual: 251300 },
        { value: '2120', code: '2120', name: 'Supplier quality', owner: 'Priya Raman', budget: 198000, actual: 204600 },
      ] },
      { value: '2200', code: '2200', name: 'Logistics', owner: 'Jonas Weber', budget: 1340000, actual: 1287500 },
      { value: '2300', code: '2300', name: 'Facilities', owner: 'Sam Okafor', budget: 905000, actual: 861200 },
    ],
  },
  {
    value: '3000', code: '3000', name: 'Commercial', owner: 'Dev Patel', children: [
      { value: '3100', code: '3100', name: 'Sales EMEA', owner: 'Tomás Ortega', budget: 1720000, actual: 1804300 },
      { value: '3200', code: '3200', name: 'Sales Americas', owner: 'Dev Patel', budget: 2110000, actual: 1946800 },
      { value: '3300', code: '3300', name: 'Marketing', owner: 'Maya Chen', budget: 960000, actual: 902100 },
    ],
  },
]

const sum = (n: CC, k: 'budget' | 'actual'): number => (n.children ? n.children.reduce((a, c) => a + sum(c, k), 0) : (n[k] ?? 0))

function Variance({ budget, actual }: { budget: number; actual: number }) {
  const v = budget - actual
  const over = v < 0
  return (
    <span className={cx('inline-flex items-center justify-end gap-1 tabular-nums', over ? 'font-semibold text-ink' : 'text-ink-2')}>
      {over && <I name="alert" size={12} aria-label="Over budget" />}
      {over ? '−' : '+'}
      {money(Math.abs(v))}
    </span>
  )
}

const ch = createColumnHelper<F, CC>()
const CC_COLUMNS = ch.columns([
  ch.accessor('name', {
    header: 'Cost centre',
    cell: ({ row }) => (
      <span data-part="Indented name column" className="flex min-w-0 items-center gap-1.5" style={indent(row.depth, 0.75)}>
        <ExpandToggle row={row} label={row.original.name} />
        <RowCheck row={row} label={row.original.name} />
        <span /* design-lint-ignore identifier set in mono, like code */ className="ms-1 hidden w-10 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{row.original.code}</span>
        <span className="min-w-0 truncate">{row.original.name}</span>
      </span>
    ),
  }),
  ch.accessor('owner', {
    header: 'Owner',
    enableGlobalFilter: false,
    cell: (c) => (
      <span className="flex min-w-0 items-center gap-1.5 text-ink-2">
        <Ava name={c.getValue()} size="xs" />
        <span className="truncate">{c.getValue()}</span>
      </span>
    ),
  }),
  ch.accessor((n) => sum(n, 'budget'), { id: 'budget', header: 'Budget', enableGlobalFilter: false, cell: (c) => money(c.getValue()) }),
  ch.accessor((n) => sum(n, 'actual'), { id: 'actual', header: 'Actual', enableGlobalFilter: false, cell: (c) => money(c.getValue()) }),
  ch.display({ id: 'variance', header: 'Variance', cell: ({ row }) => <Variance budget={sum(row.original, 'budget')} actual={sum(row.original, 'actual')} /> }),
  ch.display({
    id: 'used',
    header: 'Used',
    cell: ({ row }) => {
      const used = Math.round((sum(row.original, 'actual') / sum(row.original, 'budget')) * 100)
      return (
        <span className="flex items-center gap-2">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <span className={cx('block h-full rounded-full', used > 100 ? 'bg-accent' : 'bg-ink-3')} style={{ width: `${Math.min(used, 100)}%` }} />
          </span>
          <span className="w-9 text-right text-xs tabular-nums text-ink-2">{used}%</span>
        </span>
      )
    },
  }),
])
const CC_CELL: Record<string, string> = {
  name: 'pe-2 text-left',
  owner: 'hidden w-36 px-2 text-left @3xl:table-cell',
  budget: 'hidden w-24 px-2 text-right tabular-nums @md:table-cell',
  actual: 'w-20 px-2 text-right tabular-nums @sm:w-24',
  variance: 'hidden w-24 px-2 text-right tabular-nums @lg:table-cell',
  used: 'hidden w-28 px-3 text-left @xl:table-cell',
}
const CC_HEAD: Record<string, string> = { ...CC_CELL, name: 'pe-2 ps-16 text-left' }

/** Variation: Hierarchy in rows. Cost-centre budgets as an indented tree with the same columns at every level. */
export function HierarchyInRows() {
  const [expanded, setExpanded] = useState<ExpandedState>({ '1000': true, '1100': true, '2000': true })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [q, setQ] = useState('')
  const table = useTable({
    features,
    columns: CC_COLUMNS,
    data: COST_CENTRES,
    getRowId: (n) => n.value,
    getSubRows: (n) => n.children,
    state: { expanded, rowSelection, globalFilter: q },
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setQ,
    globalFilterFn: 'includesString',
    filterFromLeafRows: true,
  })
  const checked = leafSelected(table)
  const totalB = COST_CENTRES.reduce((a, n) => a + sum(n, 'budget'), 0)
  const totalA = COST_CENTRES.reduce((a, n) => a + sum(n, 'actual'), 0)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">Cost centre budgets · FY2027</h2>
          <p className="hidden truncate text-xs text-ink-3 @md:block">Actuals to 16 Dec 2026 · USD</p>
        </div>
        {checked > 0 && <Badge tone="soft">{checked} selected</Badge>}
        <InputGroup className="hidden h-8 min-h-0 w-44 px-2 @lg:flex">
          <I name="search" size={14} className="text-ink-3" />
          <Input
            aria-label="Filter cost centres"
            placeholder="Filter…"
            value={q}
            onValueChange={(v) => {
              table.setGlobalFilter(v)
              if (v) table.toggleAllRowsExpanded(true)
            }}
            className="h-7 text-sm"
          />
        </InputGroup>
        <IconBtn label="Expand all" icon="chevronsUpDown" onClick={() => table.toggleAllRowsExpanded(true)} />
        <IconBtn label="Collapse all" icon="minus" onClick={() => table.toggleAllRowsExpanded(false)} />
        <Btn size="sm" icon="download" className="@max-md:hidden">Export</Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <DataGrid
          table={table}
          label="Cost centre budgets"
          cls={CC_CELL}
          head={CC_HEAD}
          rowPart={(row) => (row.original.children ? 'Parent row' : 'Child rows')}
          rowClass={(row) => cx('h-8', row.original.children && 'font-medium')}
          foot={
            <tfoot className="sticky bottom-0 bg-paper font-semibold">
              <tr className="h-9">
                <td className={cx('align-middle', CC_HEAD.name)}>Total</td>
                <td className={CC_CELL.owner} />
                <td className={cx('align-middle', CC_CELL.budget)}>{money(totalB)}</td>
                <td className={cx('align-middle', CC_CELL.actual)}>{money(totalA)}</td>
                <td className={cx('align-middle', CC_CELL.variance)}>
                  <Variance budget={totalB} actual={totalA} />
                </td>
                <td className={CC_CELL.used} />
              </tr>
            </tfoot>
          }
        />
      </div>
    </div>
  )
}

/* ── Expandable rows (shared by the detail-panel variation and Carbon) ── */

type Invoice = { id: string; supplier: string; po: string; amount: number; due: string; status: 'Awaiting approval' | 'Approved' | 'On hold' | 'Paid'; lines: [string, number, number][]; approvals: [string, string, string][] }

const INVOICES: Invoice[] = [
  { id: 'INV-20871', supplier: 'Halvorsen Freight AS', po: 'PO-48213', amount: 48210.5, due: 'Dec 22', status: 'Awaiting approval',
    lines: [['Ocean freight, Rotterdam → Newark (4×40ft)', 4, 9850], ['Port handling and customs', 1, 6420.5], ['Fuel surcharge Q4', 1, 2390]],
    approvals: [['Maya Chen', 'Requester', 'Submitted Dec 12'], ['Jonas Weber', 'Cost centre owner', 'Approved Dec 14'], ['Aiko Tanaka', 'Finance', 'Waiting since Dec 14']] },
  { id: 'INV-20866', supplier: 'Brightline Software Ltd', po: 'PO-48190', amount: 126000, due: 'Dec 31', status: 'On hold',
    lines: [['Analytics platform, enterprise tier (12 mo)', 1, 108000], ['Premium support', 1, 18000]],
    approvals: [['Dev Patel', 'Requester', 'Submitted Dec 9'], ['Aiko Tanaka', 'Finance', 'On hold: price differs from PO by $6,000']] },
  { id: 'INV-20859', supplier: 'Okafor Facilities Group', po: 'PO-48122', amount: 18450, due: 'Dec 19', status: 'Approved',
    lines: [['Office cleaning, November', 1, 12600], ['HVAC filter replacement', 3, 1950]],
    approvals: [['Sam Okafor', 'Requester', 'Submitted Dec 2'], ['Aiko Tanaka', 'Finance', 'Approved Dec 10']] },
  { id: 'INV-20852', supplier: 'Novak Industrial Supply', po: 'PO-48097', amount: 7385.2, due: 'Dec 18', status: 'Awaiting approval',
    lines: [['Safety gloves, nitrile (cases)', 40, 96.5], ['Pallet wrap 500mm', 60, 58.42]],
    approvals: [['Priya Raman', 'Requester', 'Submitted Dec 11'], ['Maya Chen', 'Procurement', 'Waiting since Dec 11']] },
  { id: 'INV-20847', supplier: 'Meridian Travel Partners', po: 'PO-48051', amount: 22940, due: 'Dec 15', status: 'Paid',
    lines: [['Sales kickoff flights, Lisbon', 38, 540], ['Group hotel block', 1, 2420]],
    approvals: [['Tomás Ortega', 'Requester', 'Submitted Nov 28'], ['Aiko Tanaka', 'Finance', 'Paid Dec 15']] },
  { id: 'INV-20841', supplier: 'Tanaka Precision Parts', po: 'PO-48019', amount: 64315, due: 'Jan 4', status: 'Approved',
    lines: [['CNC housings, rev C', 1200, 48.6], ['Tooling amortisation', 1, 5995]],
    approvals: [['Jonas Weber', 'Requester', 'Submitted Nov 30'], ['Aiko Tanaka', 'Finance', 'Approved Dec 8']] },
]

const INV_STATUS: Record<Invoice['status'], { icon: IconName; tone: Tone }> = {
  'Awaiting approval': { icon: 'clock', tone: 'soft' },
  Approved: { icon: 'checkCircle', tone: 'neutral' },
  'On hold': { icon: 'alert', tone: 'accent' },
  Paid: { icon: 'checkCircle', tone: 'strong' },
}

const ih = createColumnHelper<F, Invoice>()
const INV_COLUMNS = ih.columns([
  ih.display({ id: 'expand', header: '', cell: ({ row }) => <ExpandToggle row={row} label={`Details for ${row.original.id}`} /> }),
  ih.accessor('id', { header: 'Invoice', cell: (c) => c.getValue() }),
  ih.accessor('supplier', { header: 'Supplier', cell: (c) => c.getValue() }),
  ih.accessor('po', { header: 'PO', enableGlobalFilter: false, cell: (c) => c.getValue() }),
  ih.accessor('due', { header: 'Due', enableGlobalFilter: false, cell: (c) => c.getValue() }),
  ih.accessor('status', {
    header: 'Status',
    enableGlobalFilter: false,
    cell: (c) => (
      <Badge tone={INV_STATUS[c.getValue()].tone} icon={INV_STATUS[c.getValue()].icon}>
        {c.getValue()}
      </Badge>
    ),
  }),
  ih.accessor('amount', { header: 'Amount', enableGlobalFilter: false, cell: (c) => usd(c.getValue()) }),
])
const INV_CELL: Record<string, string> = {
  expand: 'w-11 ps-3 pe-2',
  id: 'w-22 px-2 text-left @md:w-26',
  supplier: 'truncate px-2 text-left',
  po: 'hidden w-24 px-2 text-left @xl:table-cell',
  due: 'hidden w-18 px-2 text-left @lg:table-cell',
  status: 'hidden w-40 px-2 text-left @md:table-cell',
  amount: 'w-28 ps-2 pe-3 text-right tabular-nums',
}
const INV_TD: Record<string, string> = {
  id: 'font-mono text-xs text-ink-2', // design-lint-ignore invoice and PO numbers set in mono
  po: 'font-mono text-xs text-ink-3', // design-lint-ignore invoice and PO numbers set in mono
  due: 'text-xs text-ink-2',
}

const invLineFeatures = tableFeatures({})
const lh = createColumnHelper<typeof invLineFeatures, Invoice['lines'][number]>()
const LINE_COLUMNS = lh.columns([
  lh.accessor((l) => l[0], { id: 'item', header: 'Item', cell: (c) => c.getValue() }),
  lh.accessor((l) => l[1], { id: 'qty', header: 'Qty', cell: (c) => `${c.getValue()} ×` }),
  lh.accessor((l) => l[1] * l[2], { id: 'total', header: 'Total', cell: (c) => usd(c.getValue()) }),
])
const LINE_CELL: Record<string, string> = { item: 'pe-2 text-left', qty: 'w-14 pe-2 text-right tabular-nums', total: 'w-24 text-right tabular-nums' }

function LineItems({ lines }: { lines: Invoice['lines'] }) {
  const table = useTable({ features: invLineFeatures, columns: LINE_COLUMNS, data: lines, getRowId: (l) => l[0] })
  return (
    <table className="w-full text-xs">
      <thead className="sr-only">
        {table.getHeaderGroups().map((g) => (
          <tr key={g.id}>
            {g.headers.map((h) => (
              <th key={h.id} scope="col" className={LINE_CELL[h.column.id]}>
                <table.FlexRender header={h} />
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody className="divide-y divide-line">
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id} className={cx('py-1.5 align-middle', LINE_CELL[cell.column.id], cell.column.id === 'qty' ? 'text-ink-3' : cell.column.id === 'item' && 'text-ink')}>
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function InvoiceDetail({ inv }: { inv: Invoice }) {
  return (
    <div className="grid gap-4 px-4 py-3 ps-12 @lg:grid-cols-2">
      <div className="min-w-0">
        <h4 className="mb-1.5 text-xs font-medium text-ink-3">Line items</h4>
        <LineItems lines={inv.lines} />
      </div>
      <div className="min-w-0">
        <h4 className="mb-1.5 text-xs font-medium text-ink-3">Approval path</h4>
        <ol className="flex flex-col gap-1.5">
          {inv.approvals.map(([who, role, note]) => (
            <li key={who + role} className="flex items-center gap-2 text-xs">
              <Ava name={who} size="xs" />
              <span className="font-medium">{who}</span>
              <span className="text-ink-3">{role}</span>
              <span className="ms-auto truncate text-ink-2">{note}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/** Variation: Expandable detail panel. Each invoice row opens its line items and approval path beneath it. */
export function ExpandableDetailPanel() {
  const [expanded, setExpanded] = useState<ExpandedState>({ 'INV-20871': true })
  const [q, setQ] = useState('')
  const table = useTable({
    features,
    columns: INV_COLUMNS,
    data: INVOICES,
    getRowId: (i) => i.id,
    getRowCanExpand: () => true,
    state: { expanded, globalFilter: q },
    onExpandedChange: setExpanded,
    onGlobalFilterChange: setQ,
    globalFilterFn: 'includesString',
  })
  const anyOpen = table.getIsSomeRowsExpanded()
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Supplier invoices</h2>
        <InputGroup className="hidden h-8 min-h-0 w-48 px-2 @md:flex">
          <I name="search" size={14} className="text-ink-3" />
          <Input aria-label="Search invoices" placeholder="Invoice or supplier" value={q} onValueChange={(v) => table.setGlobalFilter(v)} className="h-7 text-sm" />
        </InputGroup>
        <Btn size="sm" variant="ghost" onClick={() => table.toggleAllRowsExpanded(!anyOpen)}>
          {anyOpen ? 'Collapse all' : 'Expand all'}
        </Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <DataGrid
          table={table}
          label="Supplier invoices"
          cls={INV_CELL}
          td={INV_TD}
          rowPart={() => 'Parent row'}
          rowClass={() => 'h-10'}
          detail={(row) => <InvoiceDetail inv={row.original} />}
        />
      </div>
    </div>
  )
}

/* ── Variation: Nested work items ─────────────────────────────────────── */

type Work = { value: string; key: string; title: string; status: keyof typeof STATUS; assignee: string; due: string; children?: Work[] }

const WORK: Work[] = [
  { value: 'PRC-210', key: 'PRC-210', title: 'Renew facilities management contract', status: 'In progress', assignee: 'Sam Okafor', due: 'Jan 15', children: [
    { value: 'PRC-211', key: 'PRC-211', title: 'Collect usage data from three sites', status: 'Done', assignee: 'Priya Raman', due: 'Dec 10' },
    { value: 'PRC-212', key: 'PRC-212', title: 'Issue RFP to shortlisted vendors', status: 'Done', assignee: 'Sam Okafor', due: 'Dec 14' },
    { value: 'PRC-213', key: 'PRC-213', title: 'Score bids against weighted criteria', status: 'In progress', assignee: 'Maya Chen', due: 'Dec 22' },
    { value: 'PRC-214', key: 'PRC-214', title: 'Legal review of master agreement', status: 'Todo', assignee: 'Lena Novak', due: 'Jan 8' },
  ] },
  { value: 'PRC-198', key: 'PRC-198', title: 'Onboard Halvorsen Freight as preferred carrier', status: 'In review', assignee: 'Jonas Weber', due: 'Dec 20', children: [
    { value: 'PRC-199', key: 'PRC-199', title: 'Verify insurance certificates', status: 'Done', assignee: 'Aiko Tanaka', due: 'Dec 9' },
    { value: 'PRC-200', key: 'PRC-200', title: 'Set up supplier in ERP and bank details check', status: 'In review', assignee: 'Aiko Tanaka', due: 'Dec 18' },
    { value: 'PRC-201', key: 'PRC-201', title: 'Agree lane rates for Q1 2027', status: 'Done', assignee: 'Jonas Weber', due: 'Dec 12' },
  ] },
  { value: 'PRC-187', key: 'PRC-187', title: 'Consolidate laptop purchasing to two resellers', status: 'Todo', assignee: 'Dev Patel', due: 'Feb 2', children: [
    { value: 'PRC-188', key: 'PRC-188', title: 'Pull 2026 spend by reseller', status: 'Todo', assignee: 'Aiko Tanaka', due: 'Jan 12' },
    { value: 'PRC-189', key: 'PRC-189', title: 'Draft volume discount proposal', status: 'Backlog', assignee: 'Dev Patel', due: 'Jan 20' },
  ] },
  { value: 'PRC-176', key: 'PRC-176', title: 'Close out Q4 maverick spend report', status: 'Done', assignee: 'Maya Chen', due: 'Dec 5' },
]

function Progress({ done, total }: { done: number; total: number }) {
  const r = 6
  const c = 2 * Math.PI * r
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-ink-3">
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r={r} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth="2" />
        <circle cx="8" cy="8" r={r} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={`${(done / total) * c} ${c}`} transform="rotate(-90 8 8)" />
      </svg>
      <span aria-label={`${done} of ${total} sub-issues done`}>{done}/{total}</span>
    </span>
  )
}

const parentTitle = (w: Work) => WORK.find((p) => p.children?.some((c) => c.value === w.value))?.title
/** Every task on its own row, children unhooked from their parent. */
const FLAT_WORK: Work[] = WORK.flatMap((w) => [w, ...(w.children ?? [])]).map((w) => ({ ...w, children: undefined }))

const wh = createColumnHelper<F, Work>()
const workColumns = (showParent: boolean) =>
  wh.columns([
    wh.accessor('title', {
      header: 'Task',
      cell: ({ row }) => {
        const w = row.original
        const done = w.children?.filter((c) => c.status === 'Done').length ?? 0
        const parent = showParent ? parentTitle(w) : undefined
        return (
          <span data-part="Indented name column" className="flex min-w-0 items-center gap-2" style={indent(row.depth, 0.5, 1.5)}>
            <ExpandToggle row={row} label={w.title} />
            <I name={STATUS[w.status].icon} size={14} className="shrink-0 text-ink-2" aria-label={w.status} />
            <span /* design-lint-ignore identifier set in mono, like code */ className="hidden w-16 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{w.key}</span>
            <span className={cx('min-w-0 truncate', w.status === 'Done' && 'text-ink-2')}>{w.title}</span>
            {parent && <span className="hidden shrink-0 truncate text-xs text-ink-3 @lg:inline">› {parent}</span>}
            {w.children && <Progress done={done} total={w.children.length} />}
          </span>
        )
      },
    }),
    wh.accessor('due', { header: 'Due', cell: (c) => c.getValue() }),
    wh.accessor('assignee', { header: () => <span className="sr-only">Assignee</span>, cell: (c) => <Ava name={c.getValue()} size="xs" /> }),
  ])
const WORK_COLUMNS = workColumns(false)
const WORK_COLUMNS_FLAT = workColumns(true)
const WORK_CELL: Record<string, string> = {
  title: 'pe-2 text-left',
  due: 'hidden w-16 px-2 text-right @md:table-cell',
  assignee: 'w-10 px-2',
}
const WORK_HEAD: Record<string, string> = { ...WORK_CELL, title: 'pe-2 ps-10 text-left' }

/** Tasks under their projects. Nested rows come from TanStack sub-rows; flat mode lists every task with its parent named. */
function WorkTable({ nested = true, open }: { nested?: boolean; open: string[] }) {
  const [expanded, setExpanded] = useState<ExpandedState>(() => Object.fromEntries(open.map((v) => [v, true])))
  const table = useTable({
    features,
    columns: nested ? WORK_COLUMNS : WORK_COLUMNS_FLAT,
    data: nested ? WORK : FLAT_WORK,
    getRowId: (w) => w.value,
    getSubRows: (w) => w.children,
    state: { expanded },
    onExpandedChange: setExpanded,
  })
  return (
    <DataGrid
      table={table}
      label="Sourcing tasks"
      cls={WORK_CELL}
      head={WORK_HEAD}
      rowPart={(row) => (row.original.children ? 'Parent row' : 'Child rows')}
      rowClass={() => 'h-8'}
    />
  )
}

/** Variation: Nested work items. Sub-tasks sit under their parent with a done/total count. */
export function NestedWorkItems() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
        <I name="box" size={16} className="text-ink-3" />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Procurement · Q1 sourcing plan</h2>
        <span className="hidden text-xs text-ink-3 @md:inline">4 projects · 13 tasks</span>
        <Btn size="sm" variant="primary" icon="plus">New task</Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <WorkTable open={['PRC-210', 'PRC-198']} />
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

type Acct = { value: string; name: string; arr: number; region: string; children?: Acct[] }

const ACCOUNTS: Acct[] = [
  { value: 'halv', name: 'Halvorsen Group', arr: 0, region: 'EMEA', children: [
    { value: 'halv-freight', name: 'Halvorsen Freight AS', arr: 184000, region: 'Norway' },
    { value: 'halv-energy', name: 'Halvorsen Energy', arr: 96500, region: 'Norway' },
    { value: 'halv-uk', name: 'Halvorsen UK Ltd', arr: 41200, region: 'UK' },
  ] },
  { value: 'brightline', name: 'Brightline Holdings', arr: 0, region: 'Americas', children: [
    { value: 'bl-soft', name: 'Brightline Software', arr: 212000, region: 'US' },
    { value: 'bl-labs', name: 'Brightline Labs', arr: 38400, region: 'Canada' },
  ] },
  { value: 'tanaka', name: 'Tanaka Precision', arr: 128900, region: 'APAC' },
]

const arrOf = (a: Acct): number => (a.children ? a.children.reduce((s, c) => s + arrOf(c), 0) : a.arr)

const ah = createColumnHelper<F, Acct>()
const acctColumns = (cascade: boolean) =>
  ah.columns([
    ah.display({ id: 'select', header: () => <span className="sr-only">Select</span>, cell: ({ row }) => <RowCheck row={row} label={row.original.name} cascade={cascade} /> }),
    ah.accessor('name', {
      header: 'Account',
      cell: ({ row }) => (
        <span data-part="Indented name column" className="flex min-w-0 items-center gap-1" style={indent(row.depth, 0.25, 0.9375)}>
          <ExpandToggle row={row} label={row.original.name} />
          <span className={cx('min-w-0 truncate', row.original.children && 'font-medium')}>{row.original.name}</span>
        </span>
      ),
    }),
    ah.accessor('region', { header: 'Region', cell: (c) => c.getValue() }),
    ah.accessor((a) => arrOf(a), { id: 'arr', header: 'ARR', cell: (c) => money(c.getValue()) }),
  ])
const ACCT_COLUMNS = { cascade: acctColumns(true), independent: acctColumns(false) }
const ACCT_CELL: Record<string, string> = {
  select: 'w-9 text-center',
  name: 'text-left',
  region: 'hidden w-20 px-2 text-left @sm:table-cell',
  arr: 'w-24 px-3 text-right tabular-nums',
}
const ACCT_HEAD: Record<string, string> = { ...ACCT_CELL, name: 'ps-8 text-left' }

/** Pattern as seen in Ant Design: tree data in a table, with a switch for whether parent ticks cascade. */
export function AntTreeDataTable() {
  const [strict, setStrict] = useState(false)
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({ 'halv-freight': true })
  const [expanded, setExpanded] = useState<ExpandedState>({ halv: true, brightline: true })
  const table = useTable({
    features,
    columns: strict ? ACCT_COLUMNS.independent : ACCT_COLUMNS.cascade,
    data: ACCOUNTS,
    getRowId: (a) => a.value,
    getSubRows: (a) => a.children,
    state: { rowSelection, expanded },
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,
    // Off: a parent tick stays on the parent alone.
    enableSubRowSelection: !strict,
  })
  const count = strict ? Object.values(rowSelection).filter(Boolean).length : leafSelected(table)
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-(--radius) border border-line bg-surface">
      <div data-part="Table toolbar" className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2">
        <span className="min-w-0 flex-1 text-sm font-semibold">Account hierarchy</span>
        <label className="flex items-center gap-2 text-xs text-ink-2">
          <Switch
            checked={strict}
            onCheckedChange={(v) => {
              setStrict(v)
              table.resetRowSelection(true)
            }}
          >
            <SwitchThumb />
          </Switch>
          Select rows independently
        </label>
      </div>
      <DataGrid
        table={table}
        label="Account hierarchy"
        cls={ACCT_CELL}
        head={ACCT_HEAD}
        rowPart={(row) => (row.original.children ? 'Parent row' : 'Child rows')}
        rowClass={() => 'h-9'}
      />
      <p className="px-3 py-2 text-xs text-ink-3" aria-live="polite">
        {count ? `${count} ${count === 1 ? 'account' : 'accounts'} selected` : 'No accounts selected'} ·{' '}
        {strict ? 'Parents and children are ticked separately.' : 'Ticking a parent ticks its subsidiaries.'}
      </p>
    </div>
  )
}

type Req = { id: string; title: string; requester: string; cc: string; amount: number; status: 'Pending' | 'Needs info' | 'Approved'; why: string; lines: [string, number][] }

const REQS: Req[] = [
  { id: 'PR-3391', title: 'Replacement forklifts, Newark DC', requester: 'Jonas Weber', cc: '2200 Logistics', amount: 86400, status: 'Pending', why: 'Two units failed inspection in November; rental costs $4,100 a month until replaced.', lines: [['Electric forklift 2.5t', 76800], ['Charger and install', 9600]] },
  { id: 'PR-3388', title: 'Design tool seats for brand team', requester: 'Maya Chen', cc: '3300 Marketing', amount: 7920, status: 'Needs info', why: 'Six new hires start in January. Existing seats are fully assigned.', lines: [['Seats × 6 (12 months)', 7920]] },
  { id: 'PR-3385', title: 'External audit support, year end', requester: 'Aiko Tanaka', cc: '1100 Finance', amount: 54000, status: 'Pending', why: 'Statutory audit fieldwork Jan 12–30; fixed fee agreed in the engagement letter.', lines: [['Audit fieldwork', 48000], ['Travel cap', 6000]] },
  { id: 'PR-3379', title: 'Ergonomic chairs, Lisbon office', requester: 'Sam Okafor', cc: '2300 Facilities', amount: 12650, status: 'Approved', why: 'Health and safety review flagged 23 chairs below standard.', lines: [['Task chair × 23', 12650]] },
  { id: 'PR-3374', title: 'Penetration test, customer portal', requester: 'Lena Novak', cc: '1200 Legal and compliance', amount: 18500, status: 'Pending', why: 'Required before the SOC 2 renewal window opens on Feb 1.', lines: [['Web app test (10 days)', 16500], ['Retest', 2000]] },
  { id: 'PR-3370', title: 'Trade show booth, LogiMat 2027', requester: 'Tomás Ortega', cc: '3100 Sales EMEA', amount: 31200, status: 'Needs info', why: 'Booth deposit due Jan 5 to keep the corner location.', lines: [['Booth space 36m²', 22800], ['Stand build', 8400]] },
]

const REQ_STATUS: Record<Req['status'], { icon: IconName; tone: Tone }> = {
  Pending: { icon: 'clock', tone: 'soft' },
  'Needs info': { icon: 'info', tone: 'accent' },
  Approved: { icon: 'checkCircle', tone: 'strong' },
}

const rh = createColumnHelper<F, Req>()
const REQ_COLUMNS = rh.columns([
  rh.display({ id: 'expand', header: '', cell: ({ row }) => <ExpandToggle row={row} label={`Details for ${row.original.title}`} /> }),
  rh.display({
    id: 'select',
    header: ({ table }) => (
      <Check
        label="Select all rows"
        checked={table.getIsAllRowsSelected()}
        indeterminate={table.getIsSomeRowsSelected()}
        onChange={(v) => table.toggleAllRowsSelected(v)}
      />
    ),
    cell: ({ row }) => (
      <span data-part="Row selection" className="inline-flex">
        <Check label={`Select ${row.original.title}`} checked={row.getIsSelected()} onChange={(v) => row.toggleSelected(v)} />
      </span>
    ),
  }),
  rh.accessor('title', {
    header: 'Request',
    cell: ({ row }) => (
      <span className="flex min-w-0 items-baseline gap-2">
        <span /* design-lint-ignore identifier set in mono, like code */ className="hidden shrink-0 whitespace-nowrap font-mono text-xs text-ink-3 @sm:inline">{row.original.id}</span>
        <span className="truncate">{row.original.title}</span>
      </span>
    ),
  }),
  rh.accessor('cc', { header: 'Cost centre', cell: (c) => c.getValue() }),
  rh.accessor('requester', { header: 'Requester', cell: (c) => c.getValue() }),
  rh.accessor('status', {
    header: 'Status',
    cell: (c) => (
      <Badge tone={REQ_STATUS[c.getValue()].tone} icon={REQ_STATUS[c.getValue()].icon}>
        {c.getValue()}
      </Badge>
    ),
  }),
  rh.accessor('amount', { header: 'Amount', cell: (c) => money(c.getValue()) }),
])
const REQ_CELL: Record<string, string> = {
  expand: 'w-9 ps-3',
  select: 'w-9 px-1',
  title: 'px-2 text-left',
  cc: 'hidden w-40 truncate px-2 text-left @3xl:table-cell',
  requester: 'hidden w-36 truncate px-2 text-left @lg:table-cell',
  status: 'hidden w-32 px-2 text-left @md:table-cell',
  amount: 'w-28 ps-2 pe-3 text-right tabular-nums',
}
const REQ_TD: Record<string, string> = { cc: 'text-ink-2', requester: 'text-ink-2' }

/** Pattern as seen in Carbon: chevron before the checkbox opens a detail row; a batch bar replaces the toolbar on selection. */
export function CarbonExpandableRows() {
  const [expanded, setExpanded] = useState<ExpandedState>({ 'PR-3391': true })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const table = useTable({
    features,
    columns: REQ_COLUMNS,
    data: REQS,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    state: { expanded, rowSelection },
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
  })
  const selected = table.getSelectedRowModel().rows.length
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {selected ? (
        <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-1 bg-ink px-3 text-paper" role="region" aria-label="Batch actions">
          <span className="min-w-0 flex-1 truncate text-sm">{selected} {selected === 1 ? 'item' : 'items'} selected</span>
          <Btn size="sm" variant="ghost" icon="check" className="text-paper hover:bg-transparent hover:text-paper hover:underline">Approve</Btn>
          <Btn size="sm" variant="ghost" icon="x" className="text-paper hover:bg-transparent hover:text-paper hover:underline @max-sm:hidden">Reject</Btn>
          <span className="mx-1 h-5 w-px bg-ink-3" aria-hidden="true" />
          <Btn size="sm" variant="ghost" className="text-paper hover:bg-transparent hover:text-paper hover:underline" onClick={() => table.resetRowSelection(true)}>Cancel</Btn>
        </div>
      ) : (
        <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold">Purchase requests</h2>
            <p className="hidden truncate text-xs text-ink-3 @md:block">Waiting for your approval · December 2026</p>
          </div>
          <IconBtn label="Search" icon="search" />
          <IconBtn label="Filter" icon="filter" />
          <Btn size="sm" variant="primary" icon="plus" className="@max-sm:hidden">New request</Btn>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        <DataGrid
          table={table}
          label="Purchase requests"
          cls={REQ_CELL}
          td={REQ_TD}
          rowPart={() => 'Parent row'}
          rowClass={() => 'h-10 data-selected:bg-accent-soft'}
          detail={({ original: r }) => (
            <div className="flex flex-col gap-2 px-4 py-3 ps-20 text-xs @lg:flex-row @lg:gap-8">
              <p className="max-w-sm text-ink-2"><span className="font-medium text-ink">Justification. </span>{r.why}</p>
              <ul className="flex min-w-48 flex-col gap-1">
                {r.lines.map(([d, v]) => (
                  <li key={d} className="flex justify-between gap-4"><span>{d}</span><span className="tabular-nums">{usd(v)}</span></li>
                ))}
              </ul>
            </div>
          )}
        />
      </div>
    </div>
  )
}

/** Pattern as seen in Linear: nesting is a display option; the parent shows done/total and children stay under it. */
export function LinearNestedSubIssues() {
  const [nested, setNested] = useState(true)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <span className="min-w-0 flex-1 truncate text-sm font-medium">Procurement <span className="text-ink-3">›</span> Active</span>
        <Menu>
          <MenuTrigger className={btn('outline', 'sm', 'w-max')}>
            <I name="sliders" size={14} />
            Display
          </MenuTrigger>
          <MenuContent className="min-w-56">
            <MenuGroup>
              <MenuGroupLabel>List options</MenuGroupLabel>
              <MenuCheckboxItem value="nested" checked={nested} onCheckedChange={setNested} closeOnSelect={false}>
                <MenuItemIndicator><I name="check" size={14} /></MenuItemIndicator>
                Nested sub-issues
              </MenuCheckboxItem>
            </MenuGroup>
          </MenuContent>
        </Menu>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <WorkTable key={String(nested)} nested={nested} open={['PRC-210', 'PRC-198', 'PRC-187']} />
      </div>
      <p className="flex h-8 shrink-0 items-center gap-2 border-t border-line px-3 text-xs text-ink-3">
        <I name="info" size={12} />
        {nested ? 'Sub-issues sit under their parent. Turn this off in Display.' : 'Sub-issues are listed on their own, with the parent named.'}
      </p>
    </div>
  )
}
