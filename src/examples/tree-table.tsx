import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Badge, Btn, I, IconBtn, STATUS, btn, cx } from './_kit'
import type { IconName, Tone } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

const money = (n: number) => (Math.abs(n) >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}k`)
const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** Indent of the name cell, from the depth ui-sdk Tree writes on each item. */
const indent = (base = 0.5, step = 1.25) => ({ paddingInlineStart: `calc((var(--tree-level) - 1) * ${step}rem + ${base}rem)` })

const ROW = 'h-8 gap-0 rounded-none border-b border-line ps-0 pe-0 text-sm text-ink hover:bg-muted data-selected:bg-muted data-selected:font-normal'

function TreeCheck({ label }: { label: string }) {
  return (
    <TreeItemCheckbox
      aria-label={`Select ${label}`}
      data-part="Row selection"
      className="group grid size-4 shrink-0 place-items-center rounded-(--radius-sm) border border-line-strong bg-surface text-paper data-checked:border-ink data-checked:bg-ink data-indeterminate:border-ink data-indeterminate:bg-ink"
    >
      <I name="check" size={12} className="hidden group-data-checked:block" />
      <I name="minus" size={12} className="hidden group-data-indeterminate:block" />
    </TreeItemCheckbox>
  )
}

function Chevron({ branch }: { branch: boolean }) {
  return branch ? (
    <TreeItemIndicator data-part="Expand toggle" className="grid size-5 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3">
      <I name="chevronDown" size={14} />
    </TreeItemIndicator>
  ) : (
    <span className="size-5 shrink-0" />
  )
}

function Check({ label, checked, onChange, indeterminate }: { label: string; checked: boolean; onChange: (v: boolean) => void; indeterminate?: boolean }) {
  return (
    <Checkbox aria-label={label} checked={indeterminate ? 'indeterminate' : checked} onCheckedChange={(v) => onChange(v === true)}>
      <CheckboxIndicator>
        <I name={indeterminate ? 'minus' : 'check'} size={12} />
      </CheckboxIndicator>
    </Checkbox>
  )
}

const branchValues = <T extends { value: string; children?: T[] }>(nodes: T[]): string[] =>
  nodes.flatMap((n) => (n.children ? [n.value, ...branchValues(n.children)] : []))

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

function CostRows({ nodes, filter }: { nodes: CC[]; filter: string }) {
  const match = (n: CC): boolean => !filter || n.name.toLowerCase().includes(filter) || !!n.children?.some(match)
  return nodes.filter(match).map((n) => {
    const b = sum(n, 'budget')
    const a = sum(n, 'actual')
    const used = Math.round((a / b) * 100)
    return (
      <TreeItem key={n.value} value={n.value} label={n.name}>
        <TreeItemLabel className={cx(ROW, n.children && 'font-medium')} data-part={n.children ? 'Parent row' : 'Child rows'}>
          <span data-part="Indented name column" className="flex min-w-0 flex-1 items-center gap-1.5 pe-2" style={indent()}>
            <Chevron branch={!!n.children} />
            <TreeCheck label={n.name} />
            <span /* design-lint-ignore identifier set in mono, like code */ className="ms-1 hidden w-10 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{n.code}</span>
            <span className="min-w-0 truncate">{n.name}</span>
          </span>
          <span className="hidden w-36 min-w-0 items-center gap-1.5 px-2 text-ink-2 @3xl:flex">
            <Ava name={n.owner} size="xs" />
            <span className="truncate">{n.owner}</span>
          </span>
          <span className="hidden w-24 px-2 text-right tabular-nums text-ink-2 @md:block">{money(b)}</span>
          <span className="w-20 px-2 text-right tabular-nums @sm:w-24">{money(a)}</span>
          <span className="hidden w-24 px-2 text-right @lg:block">
            <Variance budget={b} actual={a} />
          </span>
          <span className="hidden w-28 items-center gap-2 px-3 @xl:flex">
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span className={cx('block h-full rounded-full', used > 100 ? 'bg-accent' : 'bg-ink-3')} style={{ width: `${Math.min(used, 100)}%` }} />
            </span>
            <span className="w-9 text-right text-xs tabular-nums text-ink-2">{used}%</span>
          </span>
        </TreeItemLabel>
        {n.children && (
          <TreeGroup className="mt-0 gap-0">
            <CostRows nodes={n.children} filter={filter} />
          </TreeGroup>
        )}
      </TreeItem>
    )
  })
}

/** Variation: Hierarchy in rows. Cost-centre budgets as an indented tree with the same columns at every level. */
export function HierarchyInRows() {
  const all = useMemo(() => branchValues(COST_CENTRES), [])
  const [expanded, setExpanded] = useState<string[]>(['1000', '1100', '2000'])
  const [checked, setChecked] = useState<string[]>([])
  const [q, setQ] = useState('')
  const filter = q.trim().toLowerCase()
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">Cost centre budgets · FY2027</h2>
          <p className="hidden truncate text-xs text-ink-3 @md:block">Actuals to 16 Dec 2026 · USD</p>
        </div>
        {checked.length > 0 && <Badge tone="soft">{checked.length} selected</Badge>}
        <InputGroup className="hidden h-8 min-h-0 w-44 px-2 @lg:flex">
          <I name="search" size={14} className="text-ink-3" />
          <Input aria-label="Filter cost centres" placeholder="Filter…" value={q} onValueChange={(v) => { setQ(v); if (v) setExpanded(all) }} className="h-7 text-sm" />
        </InputGroup>
        <IconBtn label="Expand all" icon="chevronsUpDown" onClick={() => setExpanded(all)} />
        <IconBtn label="Collapse all" icon="minus" onClick={() => setExpanded([])} />
        <Btn size="sm" icon="download" className="@max-md:hidden">Export</Btn>
      </div>
      <div className="flex h-8 shrink-0 items-center border-b border-line bg-paper text-xs font-medium text-ink-3" aria-hidden="true">
        <span className="flex-1 ps-12">Cost centre</span>
        <span className="hidden w-36 px-2 @3xl:block">Owner</span>
        <span className="hidden w-24 px-2 text-right @md:block">Budget</span>
        <span className="w-20 px-2 text-right @sm:w-24">Actual</span>
        <span className="hidden w-24 px-2 text-right @lg:block">Variance</span>
        <span className="hidden w-28 px-3 @xl:block">Used</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <Tree aria-label="Cost centre budgets" checkable checked={checked} onCheckedChange={setChecked} expanded={expanded} onExpandedChange={setExpanded} expandOnPress={false} className="flex w-full max-w-none flex-col">
          <CostRows nodes={COST_CENTRES} filter={filter} />
        </Tree>
      </div>
      <div className="flex h-9 shrink-0 items-center border-t border-line bg-paper text-sm font-semibold">
        <span className="flex-1 ps-12">Total</span>
        <span className="hidden w-36 @3xl:block" />
        <span className="hidden w-24 px-2 text-right tabular-nums @md:block">{money(COST_CENTRES.reduce((a, n) => a + sum(n, 'budget'), 0))}</span>
        <span className="w-20 px-2 text-right tabular-nums @sm:w-24">{money(COST_CENTRES.reduce((a, n) => a + sum(n, 'actual'), 0))}</span>
        <span className="hidden w-24 px-2 text-right @lg:block">
          <Variance budget={COST_CENTRES.reduce((a, n) => a + sum(n, 'budget'), 0)} actual={COST_CENTRES.reduce((a, n) => a + sum(n, 'actual'), 0)} />
        </span>
        <span className="hidden w-28 @xl:block" />
      </div>
    </div>
  )
}

/* ── Expandable rows (shared by the detail-panel variation and Carbon) ── */

type ExpRow = { id: string; cells: ReactNode[]; detail: ReactNode; label: string }

function ExpandableTable({
  columns,
  rows,
  selectable,
  selected,
  onSelected,
  open,
  onOpen,
  chevronFirst = true,
}: {
  columns: { label: string; className: string }[]
  rows: ExpRow[]
  selectable?: boolean
  selected?: string[]
  onSelected?: (ids: string[]) => void
  open: string[]
  onOpen: (ids: string[]) => void
  chevronFirst?: boolean
}) {
  const allSel = selected && selected.length === rows.length
  const someSel = selected && selected.length > 0 && !allSel
  return (
    <div className="min-w-0">
      <div className="sticky top-0 z-10 flex h-8 items-center gap-2 border-b border-line bg-paper px-3 text-xs font-medium text-ink-3">
        <span className="size-6 shrink-0" />
        {selectable && (
          <Check label="Select all rows" checked={!!allSel} indeterminate={someSel} onChange={(v) => onSelected?.(v ? rows.map((r) => r.id) : [])} />
        )}
        {columns.map((c) => (
          <span key={c.label} className={c.className}>{c.label}</span>
        ))}
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => {
          const isOpen = open.includes(r.id)
          const isSel = !!selected?.includes(r.id)
          return (
            <li key={r.id}>
              <Collapsible open={isOpen} onOpenChange={(o) => onOpen(o ? [...open, r.id] : open.filter((x) => x !== r.id))}>
                <div data-part="Parent row" data-selected={isSel ? '' : undefined} className="flex h-10 items-center gap-2 px-3 hover:bg-muted data-selected:bg-accent-soft">
                  {chevronFirst && (
                    <CollapsibleTrigger data-part="Expand toggle" aria-label={`Details for ${r.label}`} className="group grid size-6 min-h-0 min-w-0 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted">
                      <I name="chevronRight" size={14} className="transition-transform group-data-open:rotate-90 motion-reduce:transition-none" />
                    </CollapsibleTrigger>
                  )}
                  {selectable && (
                    <span data-part="Row selection" className="inline-flex">
                      <Check label={`Select ${r.label}`} checked={isSel} onChange={(v) => onSelected?.(v ? [...(selected ?? []), r.id] : (selected ?? []).filter((x) => x !== r.id))} />
                    </span>
                  )}
                  {r.cells.map((c, i) => (
                    <span key={i} className={columns[i].className}>{c}</span>
                  ))}
                </div>
                <CollapsiblePanel data-part="Child rows" className="overflow-hidden border-t border-line bg-paper">
                  {r.detail}
                </CollapsiblePanel>
              </Collapsible>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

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

function InvoiceDetail({ inv }: { inv: Invoice }) {
  return (
    <div className="grid gap-4 px-4 py-3 ps-12 @lg:grid-cols-2">
      <div className="min-w-0">
        <h4 className="mb-1.5 text-xs font-medium text-ink-3">Line items</h4>
        <table className="w-full text-xs">
          <tbody className="divide-y divide-line">
            {inv.lines.map(([d, q, p]) => (
              <tr key={d}>
                <td className="py-1.5 pe-2 text-ink">{d}</td>
                <td className="py-1.5 pe-2 text-right tabular-nums text-ink-3">{q} ×</td>
                <td className="py-1.5 text-right tabular-nums">{usd(q * p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
  const [open, setOpen] = useState<string[]>(['INV-20871'])
  const [q, setQ] = useState('')
  const rows = INVOICES.filter((i) => !q || `${i.id} ${i.supplier}`.toLowerCase().includes(q.toLowerCase()))
  const columns = [
    { label: 'Invoice', className: 'w-20 shrink-0 font-mono text-xs text-ink-2 @md:w-24' }, // design-lint-ignore invoice and PO numbers set in mono
    { label: 'Supplier', className: 'min-w-0 flex-1 truncate' },
    { label: 'PO', className: 'hidden w-20 font-mono text-xs text-ink-3 @xl:block' }, // design-lint-ignore invoice and PO numbers set in mono
    { label: 'Due', className: 'hidden w-14 text-xs text-ink-2 @lg:block' },
    { label: 'Status', className: 'hidden w-36 @md:block' },
    { label: 'Amount', className: 'w-24 text-right tabular-nums' },
  ]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Supplier invoices</h2>
        <InputGroup className="hidden h-8 min-h-0 w-48 px-2 @md:flex">
          <I name="search" size={14} className="text-ink-3" />
          <Input aria-label="Search invoices" placeholder="Invoice or supplier" value={q} onValueChange={setQ} className="h-7 text-sm" />
        </InputGroup>
        <Btn size="sm" variant="ghost" onClick={() => setOpen(open.length ? [] : rows.map((r) => r.id))}>
          {open.length ? 'Collapse all' : 'Expand all'}
        </Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <ExpandableTable
          columns={columns}
          open={open}
          onOpen={setOpen}
          rows={rows.map((i) => ({
            id: i.id,
            label: i.id,
            cells: [
              i.id,
              i.supplier,
              i.po,
              i.due,
              <Badge tone={INV_STATUS[i.status].tone} icon={INV_STATUS[i.status].icon}>{i.status}</Badge>,
              usd(i.amount),
            ],
            detail: <InvoiceDetail inv={i} />,
          }))}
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

function WorkRows({ nodes, parentOf }: { nodes: Work[]; parentOf?: (w: Work) => string | undefined }) {
  return nodes.map((w) => {
    const done = w.children?.filter((c) => c.status === 'Done').length ?? 0
    const parent = parentOf?.(w)
    return (
      <TreeItem key={w.value} value={w.value} label={w.title}>
        <TreeItemLabel className={ROW} data-part={w.children ? 'Parent row' : 'Child rows'}>
          <span data-part="Indented name column" className="flex min-w-0 flex-1 items-center gap-2 pe-2" style={indent(0.5, 1.5)}>
            <Chevron branch={!!w.children} />
            <I name={STATUS[w.status].icon} size={14} className="text-ink-2" aria-label={w.status} />
            <span /* design-lint-ignore identifier set in mono, like code */ className="hidden w-16 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{w.key}</span>
            <span className={cx('min-w-0 truncate', w.status === 'Done' && 'text-ink-2')}>{w.title}</span>
            {parent && <span className="hidden shrink-0 truncate text-xs text-ink-3 @lg:inline">› {parent}</span>}
            {w.children && <Progress done={done} total={w.children.length} />}
          </span>
          <span className="hidden w-16 px-2 text-right text-xs text-ink-3 @md:block">{w.due}</span>
          <span className="w-10 px-2">
            <Ava name={w.assignee} size="xs" />
          </span>
        </TreeItemLabel>
        {w.children && (
          <TreeGroup className="mt-0 gap-0">
            <WorkRows nodes={w.children} />
          </TreeGroup>
        )}
      </TreeItem>
    )
  })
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
        <Tree aria-label="Sourcing tasks" defaultExpanded={['PRC-210', 'PRC-198']} expandOnPress={false} className="flex w-full max-w-none flex-col">
          <WorkRows nodes={WORK} />
        </Tree>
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

function AcctRows({ nodes }: { nodes: Acct[] }) {
  return nodes.map((a) => (
    <TreeItem key={a.value} value={a.value} label={a.name}>
      <TreeItemLabel className={cx(ROW, 'h-9')} data-part={a.children ? 'Parent row' : 'Child rows'}>
        <span className="flex w-9 shrink-0 justify-center">
          <TreeCheck label={a.name} />
        </span>
        <span data-part="Indented name column" className="flex min-w-0 flex-1 items-center gap-1" style={indent(0, 0.9375)}>
          <Chevron branch={!!a.children} />
          <span className={cx('min-w-0 truncate', a.children && 'font-medium')}>{a.name}</span>
        </span>
        <span className="hidden w-20 px-2 text-xs text-ink-2 @sm:block">{a.region}</span>
        <span className="w-20 px-3 text-right tabular-nums">{money(arrOf(a))}</span>
      </TreeItemLabel>
      {a.children && (
        <TreeGroup className="mt-0 gap-0">
          <AcctRows nodes={a.children} />
        </TreeGroup>
      )}
    </TreeItem>
  ))
}

/** Pattern as seen in Ant Design: tree data in a table, with a switch for whether parent ticks cascade. */
export function AntTreeDataTable() {
  const [strict, setStrict] = useState(false)
  const [checked, setChecked] = useState<string[]>(['halv-freight'])
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-(--radius) border border-line bg-surface">
      <div data-part="Table toolbar" className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2">
        <span className="min-w-0 flex-1 text-sm font-semibold">Account hierarchy</span>
        <label className="flex items-center gap-2 text-xs text-ink-2">
          <Switch checked={strict} onCheckedChange={(v) => { setStrict(v); setChecked([]) }}>
            <SwitchThumb />
          </Switch>
          Select rows independently
        </label>
      </div>
      <div className="flex h-8 items-center border-b border-line bg-paper text-xs font-medium text-ink-3" aria-hidden="true">
        <span className="w-9" />
        <span className="flex-1 ps-6">Account</span>
        <span className="hidden w-20 px-2 @sm:block">Region</span>
        <span className="w-20 px-3 text-right">ARR</span>
      </div>
      <Tree
        aria-label="Account hierarchy"
        checkable
        checkStrategy={strict ? 'independent' : 'leaf'}
        checked={checked}
        onCheckedChange={setChecked}
        defaultExpanded={['halv', 'brightline']}
        expandOnPress={false}
        className="flex w-full max-w-none flex-col"
      >
        <AcctRows nodes={ACCOUNTS} />
      </Tree>
      <p className="px-3 py-2 text-xs text-ink-3" aria-live="polite">
        {checked.length ? `${checked.length} ${checked.length === 1 ? 'account' : 'accounts'} selected` : 'No accounts selected'} ·{' '}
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

/** Pattern as seen in Carbon: chevron before the checkbox opens a detail row; a batch bar replaces the toolbar on selection. */
export function CarbonExpandableRows() {
  const [open, setOpen] = useState<string[]>(['PR-3391'])
  const [selected, setSelected] = useState<string[]>([])
  const columns = [
    { label: 'Request', className: 'min-w-0 flex-1 truncate' },
    { label: 'Cost centre', className: 'hidden w-40 truncate text-ink-2 @xl:block' },
    { label: 'Requester', className: 'hidden w-32 truncate text-ink-2 @lg:block' },
    { label: 'Status', className: 'hidden w-28 @md:block' },
    { label: 'Amount', className: 'w-24 text-right tabular-nums' },
  ]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {selected.length ? (
        <div data-part="Table toolbar" className="flex h-12 shrink-0 items-center gap-1 bg-ink px-3 text-paper" role="region" aria-label="Batch actions">
          <span className="min-w-0 flex-1 truncate text-sm">{selected.length} {selected.length === 1 ? 'item' : 'items'} selected</span>
          <Btn size="sm" variant="ghost" icon="check" className="text-paper hover:bg-transparent hover:text-paper hover:underline">Approve</Btn>
          <Btn size="sm" variant="ghost" icon="x" className="text-paper hover:bg-transparent hover:text-paper hover:underline @max-sm:hidden">Reject</Btn>
          <span className="mx-1 h-5 w-px bg-ink-3" aria-hidden="true" />
          <Btn size="sm" variant="ghost" className="text-paper hover:bg-transparent hover:text-paper hover:underline" onClick={() => setSelected([])}>Cancel</Btn>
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
        <ExpandableTable
          columns={columns}
          selectable
          selected={selected}
          onSelected={setSelected}
          open={open}
          onOpen={setOpen}
          rows={REQS.map((r) => ({
            id: r.id,
            label: r.title,
            cells: [
              <span className="flex min-w-0 items-baseline gap-2">
                <span /* design-lint-ignore identifier set in mono, like code */ className="hidden font-mono text-xs text-ink-3 @sm:inline">{r.id}</span>
                <span className="truncate">{r.title}</span>
              </span>,
              r.cc,
              r.requester,
              <Badge tone={REQ_STATUS[r.status].tone} icon={REQ_STATUS[r.status].icon}>{r.status}</Badge>,
              money(r.amount),
            ],
            detail: (
              <div className="flex flex-col gap-2 px-4 py-3 ps-20 text-xs @lg:flex-row @lg:gap-8">
                <p className="max-w-sm text-ink-2"><span className="font-medium text-ink">Justification. </span>{r.why}</p>
                <ul className="flex min-w-48 flex-col gap-1">
                  {r.lines.map(([d, v]) => (
                    <li key={d} className="flex justify-between gap-4"><span>{d}</span><span className="tabular-nums">{usd(v)}</span></li>
                  ))}
                </ul>
              </div>
            ),
          }))}
        />
      </div>
    </div>
  )
}

/** Pattern as seen in Linear: nesting is a display option; the parent shows done/total and children stay under it. */
export function LinearNestedSubIssues() {
  const [nested, setNested] = useState(true)
  const flat = WORK.flatMap((w) => [w, ...(w.children ?? [])]).map((w) => ({ ...w, children: undefined }))
  const parentTitle = (w: Work) => WORK.find((p) => p.children?.some((c) => c.value === w.value))?.title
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
        <Tree key={String(nested)} aria-label="Issues" defaultExpanded={['PRC-210', 'PRC-198', 'PRC-187']} expandOnPress={false} className="flex w-full max-w-none flex-col">
          <WorkRows nodes={nested ? WORK : flat} parentOf={nested ? undefined : parentTitle} />
        </Tree>
      </div>
      <p className="flex h-8 shrink-0 items-center gap-2 border-t border-line px-3 text-xs text-ink-3">
        <I name="info" size={12} />
        {nested ? 'Sub-issues sit under their parent. Turn this off in Display.' : 'Sub-issues are listed on their own, with the parent named.'}
      </p>
    </div>
  )
}
