/**
 * Data table: every example renders the shared ui-sdk <DataTable> with a system's skin and its own rows.
 * Key measurements per source are in skins/*.css; the rows are in data-table/rows.ts.
 */
import { useCallback, useState } from 'react'
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { DataTable, DataTableColumnFilter, DataTableEditor, DataTableSheet, DataTableStack, DataTableToolbar, PagerNumbered, PagerRange, PagerSimple, Tag } from './components/DataTable'
import type { Col, Row } from './components/DataTable'
import { customers, downloadCsv, invoices, opportunities, orders, products, roadmap, servers, suppliers, tasks } from './data-table/rows'
import { Btn, I, btn, cx } from './_kit'
import './skins/carbon.css'
import './skins/shopify.css'
import './skins/ant.css'
import './skins/salesforce.css'
import './skins/airtable.css'
import './skins/stripe.css'

type P = { state?: string }
type Tone = Parameters<typeof Tag>[0]['tone']
const tone = (map: Record<string, Tone>) => (key: string) => (row: Row) => <Tag tone={map[String(row[key])] ?? 'neutral'}>{row[key]}</Tag>

/* ── Variations (neutral skin) ─────────────────────────────────────────── */

const customerCols: Col[] = [
  { key: 'name', label: 'Customer', primary: true, sort: true },
  { key: 'email', label: 'Email', hide: 'medium' },
  { key: 'location', label: 'Location', hide: 'compact' },
  { key: 'orders', label: 'Orders', align: 'end', sort: true },
  { key: 'spent', label: 'Amount spent', align: 'end', sort: true },
]
export function PaginatedIndexTable({ state }: P) {
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="default"
      label="Customers"
      title="Customers"
      columns={customerCols}
      rows={customers}
      state={state}
      search="Search customers"
      actions={[
        { label: 'Export', icon: 'download', kind: 'export' },
        { label: 'Add customer', icon: 'plus', primary: true },
      ]}
      onAction={(a, _ids, t) => {
        if (a !== 'Add customer') return
        t.clearAll()
        t.setSort(null)
        t.add({ id: `c-new-${t.data.length}`, name: 'New customer', email: 'new@mail.test', location: 'Lisbon, PT', orders: 0, spent: '$0.00', subscribed: 'Subscribed' })
        return 'Customer added — it is at the top'
      }}
      batch={['Delete']}
      noun={['customer', 'customers']}
      select
      rowLink
      stack={DataTableStack}
      pager={PagerNumbered}
      pageSize={10}
    />
  )
}

/** Inventory, many columns: SKU and product stay put, Actions stays on the right, reorder points edit in place. */
const inventory: Row[] = products.map((p, i) => ({
  id: `inv${i}`,
  sku: `${String(p.category).slice(0, 3).toUpperCase()}-${1040 + i * 7}`,
  name: p.name,
  category: p.category,
  warehouse: ['Leeds', 'Rotterdam', 'Leeds', 'Poznań'][i % 4],
  onHand: ((i * 37) % 140) + 3,
  reserved: (i * 11) % 18,
  reorder: 20 + ((i * 3) % 4) * 10,
  cost: `$${(Number(p.price) * 0.42).toFixed(2)}`,
  supplier: suppliers[i % suppliers.length].company,
  counted: `${(i % 27) + 1} Mar`,
}))
const inventoryCols: Col[] = [
  { key: 'sku', label: 'SKU', width: '7.5rem', freeze: 'start', sort: true },
  { key: 'name', label: 'Product', width: '11rem', freeze: 'start', primary: true },
  { key: 'category', label: 'Category', width: '8rem', filters: ['Lighting', 'Seating', 'Tables', 'Storage', 'Textiles'] },
  { key: 'warehouse', label: 'Warehouse', width: '8rem', filters: ['Leeds', 'Rotterdam', 'Poznań'] },
  { key: 'onHand', label: 'On hand', width: '6rem', align: 'end', sort: true },
  { key: 'reserved', label: 'Reserved', width: '6rem', align: 'end', sort: true },
  { key: 'reorder', label: 'Reorder at', width: '7rem', align: 'end', edit: true },
  { key: 'cost', label: 'Unit cost', width: '6.5rem', align: 'end', sort: true },
  { key: 'supplier', label: 'Supplier', width: '11rem' },
  { key: 'counted', label: 'Last counted', width: '7.5rem' },
  {
    key: 'act',
    label: 'Actions',
    width: '6rem',
    freeze: 'end',
    cell: (r, t) => (
      <Menu
        onAction={(v: string) => {
          if (v === 'counted') t.update([r.id], { counted: '18 Dec' })
          else t.update([r.id], (x) => ({ onHand: Math.max(0, Number(x.onHand) + Number(v)) }))
          t.notify(v === 'counted' ? `${r.sku} — counted today` : `${r.sku} — on hand ${Math.max(0, Number(r.onHand) + Number(v))}`)
        }}
      >
        <MenuTrigger data-dt-target="" aria-label={`Adjust stock for ${r.sku}`} className={btn('ghost', 'sm')}>
          Adjust
        </MenuTrigger>
        <MenuContent className="min-w-40">
          <MenuItem value="10">Add 10</MenuItem>
          <MenuItem value="-10">Remove 10</MenuItem>
          <MenuItem value="counted">Mark counted today</MenuItem>
        </MenuContent>
      </Menu>
    ),
  },
]
export function DenseDataGrid({ state }: P) {
  return (
    <DataTable
      toolbar={DataTableToolbar}
      editor={DataTableEditor}
      colFilter={DataTableColumnFilter}
      skin="default"
      label="Stock levels"
      columns={inventoryCols}
      rows={inventory}
      state={state}
      search="Search SKUs"
      actions={[
        { label: 'Columns', icon: 'table', iconOnly: true, kind: 'columns' },
        { label: 'Export', icon: 'download', iconOnly: true, kind: 'export' },
      ]}
      batch={['Export', 'Delete']}
      noun={['SKU', 'SKUs']}
      select
      resize
      lines="all"
      pager={PagerNumbered}
      pageSize={20}
      sizes={[20, 50, 100]}
      className="[--dt-row:2rem]! [--dt-head:2.25rem]! [--dt-pad:0.5rem]! [--dt-font:0.8125rem]!"
    />
  )
}

const statusTone = tone({ 'To do': 'neutral', 'In progress': 'info', Done: 'success', Blocked: 'critical' })
const taskCols: Col[] = [
  { key: 'task', label: 'Task', icon: 'edit', width: '13rem', freeze: 'start', primary: true, edit: true },
  { key: 'status', label: 'Status', icon: 'circleDot', width: '9rem', cell: statusTone('status') },
  { key: 'owner', label: 'Owner', icon: 'user', width: '8rem', edit: true },
  { key: 'tags', label: 'Tags', icon: 'tag', width: '11rem' },
  { key: 'due', label: 'Due', icon: 'calendar', width: '7rem' },
  { key: 'estimate', label: 'Estimate (h)', icon: 'hash', width: '8rem', align: 'end', edit: true, total: (r) => `Sum ${r.reduce((n, x) => n + Number(x.estimate), 0)}` },
]
export function SpreadsheetStyleGrid({ state }: P) {
  return (
    <DataTable
      editor={DataTableEditor}
      skin="default"
      label="Team tasks"
      columns={taskCols}
      rows={tasks}
      state={state}
      grid={DataTableSheet}
      numbers
      groupBy="status"
      summary
      resize
      lines="all"
      className="[--dt-row:2rem]! [--dt-pad:0.5rem]! [--dt-font:0.8125rem]!"
    />
  )
}

/* ── Variants (system skins) ───────────────────────────────────────────── */

/* Carbon: title and description, toolbar (search, settings, primary), batch actions on selection, expandable rows, pagination bar. */
const serverTone = tone({ Running: 'success', Stopped: 'neutral', Starting: 'info', Failed: 'critical' })
const serverCols: Col[] = [
  { key: 'name', label: 'Name', primary: true, sort: true },
  { key: 'status', label: 'Status', sort: true, cell: serverTone('status') },
  { key: 'zone', label: 'Zone', sort: true, hide: 'compact' },
  { key: 'cpu', label: 'vCPU', sort: true, hide: 'medium' },
  { key: 'memory', label: 'Memory', sort: true, hide: 'medium' },
  { key: 'ip', label: 'Private IP', hide: 'compact' },
]
export function CarbonDataTable({ state }: P) {
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="carbon"
      label="Virtual servers"
      title="Virtual servers"
      description="Instances in your account, refreshed every minute."
      columns={serverCols}
      rows={servers}
      state={state}
      search="Search servers"
      actions={[
        { label: 'Table settings', icon: 'settings', iconOnly: true, kind: 'columns' },
        { label: 'Create server', icon: 'plus', primary: true },
      ]}
      batch={['Stop', 'Restart', 'Delete']}
      noun={['server', 'servers']}
      onAction={(a, ids, t) => {
        const n = `${ids.length} server${ids.length === 1 ? '' : 's'}`
        if (a === 'Stop' || a === 'Restart') {
          t.update(ids, { status: a === 'Stop' ? 'Stopped' : 'Starting' })
          return `${n} ${a === 'Stop' ? 'stopping' : 'restarting'}`
        }
        if (a === 'Create server') {
          const name = `web-dev-${String(t.data.length + 1).padStart(2, '0')}`
          t.clearAll()
          t.setSort(null)
          t.add({ id: `s-new-${t.data.length}`, name, status: 'Starting', zone: 'eu-de-1', cpu: '2 vCPU', memory: '8 GB', ip: `10.240.9.${t.data.length + 10}`, image: 'Ubuntu 24.04', created: 'Dec 18' })
          return `${name} created — starting now`
        }
      }}
      select
      expand={(r) => (
        // design-lint-ignore label/value pairs: labels size to content
        <dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          <dt className="text-(--ink-3)">Image</dt>
          <dd>{r.image}</dd>
          <dt className="text-(--ink-3)">Size</dt>
          <dd>
            {r.cpu}, {r.memory}
          </dd>
          <dt className="text-(--ink-3)">Created</dt>
          <dd>{r.created}, 2027</dd>
          <dt className="text-(--ink-3)">Boot volume</dt>
          <dd>100 GB general purpose</dd>
        </dl>
      )}
      pager={PagerRange}
      pageSize={10}
      sizes={[10, 20, 30]}
      className="bg-(--paper) p-4"
    />
  )
}

/* Shopify admin: a filter slot above the table, a link per row, stacked rows on narrow screens, previous and next. */
const payTone = tone({ Paid: 'neutral', 'Payment pending': 'warning', 'Partially paid': 'warning', Refunded: 'neutral' })
const fulTone = tone({ Unfulfilled: 'warning', Fulfilled: 'neutral', 'In progress': 'info', 'On hold': 'critical' })
const orderCols: Col[] = [
  { key: 'order', label: 'Order', primary: true, width: '6rem' },
  { key: 'date', label: 'Date', hide: 'compact' },
  { key: 'customer', label: 'Customer' },
  { key: 'channel', label: 'Channel', hide: 'medium' },
  { key: 'total', label: 'Total', align: 'end' },
  { key: 'payment', label: 'Payment status', cell: payTone('payment') },
  { key: 'fulfillment', label: 'Fulfillment status', cell: fulTone('fulfillment') },
  { key: 'items', label: 'Items', hide: 'medium' },
]
export function ShopifyAdminTable({ state }: P) {
  return (
    <div data-skin="shopify" className="flex h-full w-full flex-col gap-3 bg-(--paper) p-4">
      <h2 className="shrink-0 text-xl font-bold text-(--ink)">Orders</h2>
      <DataTable
        toolbar={DataTableToolbar}
        label="Orders"
        columns={orderCols}
        rows={orders}
        state={state}
        search="Search all orders"
        batch={['Mark as fulfilled', 'Delete']}
        noun={['order', 'orders']}
        onAction={(a, ids, t) => {
          if (a !== 'Mark as fulfilled') return
          t.update(ids, { fulfillment: 'Fulfilled' })
          t.setSelected([])
          return `${ids.length} order${ids.length === 1 ? '' : 's'} marked as fulfilled`
        }}
        select
        rowLink
        stack={DataTableStack}
        pager={PagerSimple}
        pageSize={15}
        className="rounded-(--radius) border border-(--line) shadow-sm"
      />
    </div>
  )
}

/* Ant Design: key columns fixed left, Action fixed right, sorters and filter menus in the headers, page-size changer. */
const supplierCols: Col[] = [
  { key: 'company', label: 'Company', width: '12rem', freeze: 'start', primary: true, sort: true },
  { key: 'contact', label: 'Contact', width: '10rem', freeze: 'start' },
  { key: 'country', label: 'Country', width: '8rem', filters: ['Portugal', 'Vietnam', 'Mexico', 'Poland', 'Kenya', 'Turkey', 'India', 'Canada'] },
  { key: 'category', label: 'Category', width: '9rem', filters: ['Packaging', 'Textiles', 'Electronics', 'Furniture', 'Food', 'Ceramics'] },
  { key: 'rating', label: 'Rating', width: '6rem', align: 'end', sort: true },
  { key: 'orders', label: 'Orders', width: '6rem', align: 'end', sort: true },
  { key: 'spend', label: 'Spend', width: '9rem', align: 'end', sort: true },
  { key: 'terms', label: 'Terms', width: '7rem' },
  { key: 'lead', label: 'Lead time', width: '7rem', sort: true },
  { key: 'since', label: 'Since', width: '6rem', align: 'end', sort: true },
  {
    key: 'action',
    label: 'Action',
    width: '8rem',
    freeze: 'end',
    cell: (r, t) => (
      <span className="flex gap-3">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            t.edit(r.id, 'contact')
          }}
          data-dt-target=""
          aria-label={`Edit contact for ${r.company}`}
          className="text-(--dt-link) hover:opacity-80"
        >
          Edit
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            t.remove([r.id])
            t.notify(`${r.company} archived`, true)
          }}
          data-dt-target=""
          aria-label={`Archive ${r.company}`}
          className="text-(--dt-link) hover:opacity-80"
        >
          Archive
        </a>
      </span>
    ),
  },
]
export function AntFixedColumns({ state }: P) {
  return (
    <div data-skin="ant" className="flex h-full w-full flex-col bg-(--paper) p-4">
      <DataTable
        colFilter={DataTableColumnFilter}
        toolbar={DataTableToolbar}
        editor={DataTableEditor}
        label="Suppliers"
        columns={supplierCols}
        rows={suppliers}
        state={state}
        batch={['Archive']}
        noun={['supplier', 'suppliers']}
        select
        pager={PagerNumbered}
        pageSize={10}
        sizes={[10, 20, 50]}
        className="rounded-(--radius) bg-(--surface)"
      />
    </div>
  )
}

/* Salesforce: list view picker in the page header, pencils on editable cells, locks on read-only ones, a Save bar. */
const VIEWS = ['Recently Viewed', 'All Opportunities', 'My Opportunities', 'Closing Next Quarter']
const oppCols: Col[] = [
  { key: 'name', label: 'Opportunity Name', primary: true, sort: true },
  {
    key: 'account',
    label: 'Account Name',
    sort: true,
    hide: 'compact',
    cell: (r) => (
      <a href="#" onClick={(e) => e.preventDefault()} data-dt-target="" className="text-(--dt-link) hover:underline">
        {r.account}
      </a>
    ),
  },
  { key: 'stage', label: 'Stage', edit: true, sort: true, hide: 'compact' },
  { key: 'close', label: 'Close Date', edit: true, sort: true, hide: 'medium' },
  { key: 'amount', label: 'Amount', edit: true, align: 'end', sort: true },
  { key: 'owner', label: 'Owner Alias', lock: true, hide: 'medium' },
]
const RECENT = new Set(opportunities.slice(0, 6).map((o) => o.id))
const IMPORTS: [string, string, string][] = [
  ['Solace Hotels – Pilot', 'Solace Hotels', '$24,000.00'],
  ['Granite Bank – Services', 'Granite Bank', '$61,000.00'],
  ['Lumen Media – Expansion', 'Lumen Media', '$38,000.00'],
]
const amountOf = (r: Row) => Number(String(r.amount).replace(/[$,]/g, ''))

/** Amount by stage for the rows in view, as plain bars. */
function StageChart({ rows }: { rows: Row[] }) {
  const stages = [...new Set(rows.map((r) => String(r.stage)))].sort()
  const sums = stages.map((st) => rows.filter((r) => r.stage === st).reduce((n, r) => n + amountOf(r), 0))
  const max = Math.max(1, ...sums)
  return (
    <figure data-part="List view chart" className="flex shrink-0 flex-col gap-1 border-y border-(--line) bg-(--surface) px-4 py-2 text-xs">
      <figcaption className="font-semibold text-(--ink)">Amount by stage</figcaption>
      {stages.map((st, i) => (
        // design-lint-ignore chart row: stage label column sized to the longest stage
        <span key={st} className="grid grid-cols-[7rem_1fr_4rem] items-center gap-2">
          <span className="truncate text-(--ink-3)">{st}</span>
          <span className="h-2 rounded-full bg-(--accent)" style={{ width: `${(sums[i] / max) * 100}%` }} />
          <span className="text-end text-(--ink-2) tabular-nums">${Math.round(sums[i] / 1000)}k</span>
        </span>
      ))}
    </figure>
  )
}

export function SalesforceListView({ state }: P) {
  const [view, setView] = useState('All Opportunities')
  const [chart, setChart] = useState(false)
  const where = useCallback(
    (o: Row) =>
      view === 'My Opportunities'
        ? o.owner === 'mokafor'
        : view === 'Recently Viewed'
          ? RECENT.has(o.id) || o.id.startsWith('y-new')
          : view === 'Closing Next Quarter'
            ? Number(String(o.close).split('/')[0]) >= 7
            : true,
    [view],
  )
  return (
    <DataTable
      toolbar={DataTableToolbar}
      editor={DataTableEditor}
      skin="salesforce"
      label={view}
      top={(t) => (
        <>
          <div className="flex shrink-0 flex-wrap items-center gap-3 bg-(--paper) px-4 pt-3 pb-1">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-(--radius-sm) bg-(--accent) text-(--accent-ink)">
              <I name="target" size={20} />
            </span>
            <div className="me-auto">
              <p className="text-xs text-(--ink-3)">Opportunities</p>
              <Menu>
                <MenuTrigger data-part="List view picker" data-nav-plain="" className="inline-flex! h-8! items-center gap-1 rounded-(--radius-sm) px-1! text-lg font-bold hover:bg-(--muted)">
                  {view}
                  <I name="chevronDown" size={16} />
                </MenuTrigger>
                <MenuContent className="min-w-56">
                  <MenuRadioGroup name="view" value={view} onValueChange={(v: string) => setView(v)}>
                    {VIEWS.map((v) => (
                      <MenuRadioItem key={v} value={v}>
                        <MenuItemIndicator keepMounted>
                          <I name="check" size={14} />
                        </MenuItemIndicator>
                        {v}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>
            </div>
            <span className="flex">
              <Btn
                variant="outline"
                className="rounded-e-none"
                onClick={() => {
                  t.clearAll()
                  t.setSort(null)
                  t.add({ id: `y-new-${t.data.length}`, name: 'New opportunity', account: 'Halcyon Freight', stage: 'Prospecting', close: '12/31/2027', amount: '$0.00', owner: 'mokafor' })
                  t.notify('Opportunity "New opportunity" was created')
                }}
              >
                New
              </Btn>
              <Btn
                variant="outline"
                className="-ms-px rounded-s-none"
                onClick={() => {
                  t.clearAll()
                  t.setSort(null)
                  IMPORTS.forEach(([name, account, amount], i) =>
                    t.add({ id: `y-new-${t.data.length + i}`, name, account, stage: 'Qualification', close: '9/15/2027', amount, owner: 'jlind' }, i),
                  )
                  t.notify('3 opportunities imported')
                }}
              >
                Import
              </Btn>
            </span>
          </div>
          {chart && <StageChart rows={t.shown} />}
        </>
      )}
      lead={(t) => (
        <span className="me-auto text-xs text-(--ink-3)">
          {t.shown.length} items · {t.sort ? `Sorted by ${oppCols.find((c) => c.key === t.sort!.key)?.label}` : 'Not sorted'} · Updated a few seconds ago
        </span>
      )}
      search="Search this list…"
      actions={[
        { label: 'List view controls', icon: 'settings', iconOnly: true, kind: 'columns' },
        { label: 'Refresh', icon: 'refresh', iconOnly: true, kind: 'refresh' },
        { label: chart ? 'Hide charts' : 'Charts', icon: 'chartBar', iconOnly: true },
      ]}
      onAction={(a) => {
        if (a === 'Charts' || a === 'Hide charts') setChart((c) => !c)
      }}
      batch={['Delete']}
      noun={['opportunity', 'opportunities']}
      initialSort={{ key: 'close', dir: 'ascending' }}
      columns={oppCols}
      rows={opportunities}
      where={where}
      state={state}
      select
      rowLink
      lines="all"
      numbers={false}
    />
  )
}

/* Airtable: view bar, frozen primary field, row numbers, grouped records with counts, summary bar, arrow-key grid. */
const rmTone = tone({ 'In progress': 'info', Planned: 'neutral', Shipped: 'success' })
const prioTone = tone({ High: 'critical', Medium: 'warning', Low: 'neutral' })
const roadmapCols: Col[] = [
  { key: 'feature', label: 'Feature', icon: 'edit', width: '14rem', freeze: 'start', primary: true, edit: true },
  { key: 'status', label: 'Status', icon: 'circleDot', width: '9rem', cell: rmTone('status') },
  { key: 'priority', label: 'Priority', icon: 'flag', width: '8rem', cell: prioTone('priority') },
  { key: 'owner', label: 'Owner', icon: 'user', width: '8rem', edit: true },
  { key: 'quarter', label: 'Target', icon: 'calendar', width: '8rem' },
  { key: 'effort', label: 'Effort (pts)', icon: 'hash', width: '8rem', align: 'end', edit: true, total: (r) => `Sum ${r.reduce((n, x) => n + Number(x.effort), 0)}` },
]
export function AirtableGrid({ state }: P) {
  const [grouped, setGrouped] = useState(true)
  const [shown, setShown] = useState(roadmapCols.map((c) => c.key))
  const [color, setColor] = useState('')
  const tool = (on: boolean) =>
    cx('inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', on ? 'bg-(--ft-active) text-(--ink)' : 'text-(--ink-2) hover:bg-(--muted)')
  const radio = (items: [string, string][]) =>
    items.map(([v, l]) => (
      <MenuRadioItem key={v} value={v}>
        <MenuItemIndicator keepMounted>
          <I name="check" size={14} />
        </MenuItemIndicator>
        {l}
      </MenuRadioItem>
    ))
  return (
    <DataTable
      editor={DataTableEditor}
      skin="airtable"
      label="Product roadmap, grid view"
      top={(t) => (
        <div data-part="Table toolbar" className="flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b border-(--line) px-2">
          <span className="inline-flex h-8 shrink-0 items-center gap-1.5 px-2 text-sm font-semibold">
            <I name="grid" size={16} />
            Grid view
          </span>
          <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-(--line)" />
          <Toolbar aria-label="View options" className="flex items-center gap-0.5">
            <Menu onCheckedChange={(on, d) => setShown((s) => (on ? [...s, String(d.value)] : s.filter((k) => k !== d.value)))}>
              <ToolbarButton
                render={<MenuTrigger />}
                data-nav-plain=""
                className="inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm text-(--ink-2) hover:bg-(--muted)"
              >
                <I name="eye" size={16} />
                {shown.length < roadmapCols.length ? `${roadmapCols.length - shown.length} hidden field${roadmapCols.length - shown.length > 1 ? 's' : ''}` : 'Hide fields'}
              </ToolbarButton>
              <MenuContent className="min-w-48">
                {roadmapCols.slice(1).map((c) => (
                  <MenuCheckboxItem key={c.key} value={c.key} checked={shown.includes(c.key)}>
                    <MenuItemIndicator keepMounted>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    {c.label}
                  </MenuCheckboxItem>
                ))}
              </MenuContent>
            </Menu>
            <ToolbarButton
              data-nav-plain=""
              aria-pressed={grouped}
              onClick={() => setGrouped((g) => !g)}
              className={cx('inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', grouped ? 'bg-(--ft-active) text-(--ink)' : 'text-(--ink-2) hover:bg-(--muted)')}
            >
              <I name="list" size={16} />
              {grouped ? 'Grouped by 1 field' : 'Group'}
            </ToolbarButton>
            <Menu onCheckedChange={(on, d) => t.toggleFilter('priority', String(d.value), on)}>
              <ToolbarButton render={<MenuTrigger />} data-nav-plain="" className={tool(!!t.filters.priority?.length)}>
                <I name="filter" size={16} />
                {t.filters.priority?.length ? `Filtered by ${t.filters.priority.length}` : 'Filter'}
              </ToolbarButton>
              <MenuContent className="min-w-44">
                {['High', 'Medium', 'Low'].map((v) => (
                  <MenuCheckboxItem key={v} value={v} checked={!!t.filters.priority?.includes(v)}>
                    <MenuItemIndicator keepMounted>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    Priority is {v}
                  </MenuCheckboxItem>
                ))}
              </MenuContent>
            </Menu>
            <Menu>
              <ToolbarButton render={<MenuTrigger />} data-nav-plain="" className={tool(!!t.sort)}>
                <I name="sort" size={16} />
                {t.sort ? 'Sorted by 1 field' : 'Sort'}
              </ToolbarButton>
              <MenuContent className="min-w-48">
                <MenuRadioGroup
                  name="sort"
                  value={t.sort ? `${t.sort.key}:${t.sort.dir}` : ''}
                  onValueChange={(v: string) => {
                    const [key, dir] = v.split(':')
                    t.setSort(key ? { key, dir: dir as 'ascending' | 'descending' } : null)
                  }}
                >
                  {radio([
                    ['', 'No sort'],
                    ['feature:ascending', 'Feature, A → Z'],
                    ['feature:descending', 'Feature, Z → A'],
                    ['effort:descending', 'Effort, high to low'],
                    ['effort:ascending', 'Effort, low to high'],
                  ])}
                </MenuRadioGroup>
              </MenuContent>
            </Menu>
            <Menu>
              <ToolbarButton render={<MenuTrigger />} data-nav-plain="" className={tool(!!color)}>
                <I name="circleHalf" size={16} />
                {color ? `Colored by ${color}` : 'Color'}
              </ToolbarButton>
              <MenuContent className="min-w-44">
                <MenuRadioGroup name="color" value={color} onValueChange={(v: string) => setColor(v)}>
                  {radio([
                    ['', 'No color'],
                    ['priority', 'By priority'],
                    ['status', 'By status'],
                  ])}
                </MenuRadioGroup>
              </MenuContent>
            </Menu>
            <ToolbarButton
              data-nav-plain=""
              onClick={() =>
                navigator.clipboard?.writeText(window.location.href).then(
                  () => t.notify('Link to this view copied'),
                  () => t.notify('Could not copy — copy the address bar instead'),
                )
              }
              className={tool(false)}
            >
              <I name="link" size={16} />
              Share view
            </ToolbarButton>
          </Toolbar>
        </div>
      )}
      columns={roadmapCols.filter((c) => shown.includes(c.key))}
      rows={roadmap}
      state={state}
      grid={DataTableSheet}
      numbers
      groupBy={grouped ? 'status' : undefined}
      summary
      resize
      rowTone={
        color === 'priority'
          ? (r) => ({ High: 'critical', Medium: 'warning', Low: 'neutral' } as const)[String(r.priority) as 'High']
          : color === 'status'
            ? (r) => ({ 'In progress': 'info', Planned: 'neutral', Shipped: 'success' } as const)[String(r.status) as 'Planned']
            : undefined
      }
      lines="all"
    />
  )
}

/* Stripe: status tabs with counts, dashed filter chips, Edit columns and Export, row overflow menu, Previous and Next. */
const invTone = tone({ Paid: 'success', Open: 'info', 'Past due': 'warning', Draft: 'neutral', Void: 'neutral', Uncollectible: 'critical' })
const invoiceCols: Col[] = [
  { key: 'amount', label: 'Amount', align: 'end', sort: true, primary: true, width: '7rem' },
  { key: 'status', label: 'Status', cell: invTone('status'), width: '8rem' },
  { key: 'number', label: 'Invoice number', hide: 'compact' },
  { key: 'email', label: 'Customer email', hide: 'compact' },
  { key: 'due', label: 'Due', sort: true, hide: 'medium' },
  { key: 'created', label: 'Created', sort: true, hide: 'medium' },
]
const TABS: [string, (r: Row) => boolean][] = [
  ['All', () => true],
  ['Draft', (r) => r.status === 'Draft'],
  ['Outstanding', (r) => r.status === 'Open' || r.status === 'Past due'],
  ['Past due', (r) => r.status === 'Past due'],
  ['Paid', (r) => r.status === 'Paid'],
]
const AMOUNTS: [string, (n: number) => boolean][] = [
  ['Under $200', (n) => n < 200],
  ['$200 – $500', (n) => n >= 200 && n <= 500],
  ['Over $500', (n) => n > 500],
]
const month = (key: string) => (r: Row) => String(r[key]).split(' ')[0]
const domain = (r: Row) => String(r.email).split('@')[1]
const CHIPS: { key: string; label: string; of: (r: Row) => string; wide?: boolean }[] = [
  { key: 'created', label: 'Created date', of: month('created'), wide: true },
  { key: 'due', label: 'Due date', of: month('due'), wide: true },
  { key: 'customer', label: 'Customer', of: domain, wide: true },
]
const chip = 'inline-flex! h-7! shrink-0 items-center gap-1 rounded-full border px-2.5! text-xs font-medium'

/** A dashed filter chip that opens a one-choice menu; filled once a value is set. */
function ChipMenu({ label, value, options, onChange, wide }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void; wide?: boolean }) {
  return (
    <Menu>
      <MenuTrigger
        data-nav-plain=""
        aria-label={value ? `${label}: ${options.find(([v]) => v === value)?.[1]}` : `Add filter: ${label}`}
        className={cx(
          wide ? chip.replace('inline-flex!', 'hidden! @md:inline-flex!') : chip,
          value ? 'border-(--line-strong) bg-(--muted) text-(--ink)' : 'border-dashed border-(--line-strong) text-(--ink-2) hover:bg-(--muted)',
        )}
      >
        <I name={value ? 'check' : 'plus'} size={12} />
        {label}
        {value && <span className="text-(--ink-3)"> · {options.find(([v]) => v === value)?.[1]}</span>}
      </MenuTrigger>
      <MenuContent className="min-w-44">
        <MenuRadioGroup name={label} value={value} onValueChange={(v: string) => onChange(v)}>
          {[['', `Any ${label.toLowerCase()}`] as [string, string], ...options].map(([v, l]) => (
            <MenuRadioItem key={l} value={v}>
              <MenuItemIndicator keepMounted>
                <I name="check" size={14} />
              </MenuItemIndicator>
              {l}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

export function StripeInvoices({ state }: P) {
  const [tab, setTab] = useState('All')
  const [chosen, setChosen] = useState<Record<string, string>>({})
  const [cols, setCols] = useState(invoiceCols.map((c) => c.key))
  const where = useCallback(
    (r: Row) => {
      const amt = AMOUNTS.find(([a]) => a === chosen.amount)?.[1]
      return (
        TABS.find(([x]) => x === tab)![1](r) &&
        (!amt || amt(Number(String(r.amount).replace(/[$,]/g, '')))) &&
        CHIPS.every((c) => !chosen[c.key] || c.of(r) === chosen[c.key])
      )
    },
    [tab, chosen],
  )
  const set = (key: string) => (v: string) => setChosen((c) => ({ ...c, [key]: v }))
  const shownCols = invoiceCols.filter((c) => cols.includes(c.key))
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="stripe"
      label="Invoices"
      top={(t) => (
        <div className="flex shrink-0 flex-col gap-3 px-4 pt-4">
          <h2 className="text-2xl font-bold text-(--ink)">Invoices</h2>
          <Tabs value={tab} onValueChange={(v: string | null) => v && setTab(v)}>
            <TabsList
              data-part="Status tabs"
              aria-label="Invoice status"
              // design-lint-ignore one-off card grid: as many 7.5rem status cards as fit
              className="flex flex-wrap gap-1 @md:grid @md:grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] @md:gap-2"
            >
              {TABS.map(([x, test]) => (
                <TabsTab
                  key={x}
                  value={x}
                  data-nav-plain=""
                  // design-lint-ignore 2px selected border without shifting layout
                  className="flex! h-7! items-center! gap-1.5 rounded-(--radius) border border-(--line) px-2.5! text-start text-sm text-(--ink-3) hover:border-(--line-strong) data-selected:border-(--ink) data-selected:text-(--ink) data-selected:shadow-[inset_0_0_0_1px_var(--ink)] @md:h-auto! @md:flex-col! @md:items-start! @md:gap-0.5 @md:px-3! @md:py-2!"
                >
                  {x}
                  <span className="font-semibold text-(--ink) @md:text-base">{t.data.filter(test).length}</span>
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
          <div data-part="Filter chips" className="flex flex-wrap items-center gap-2">
            <ChipMenu label="Amount" value={chosen.amount ?? ''} options={AMOUNTS.map(([x]) => [x, x])} onChange={set('amount')} />
            {CHIPS.map((c) => (
              <ChipMenu
                key={c.key}
                label={c.label}
                value={chosen[c.key] ?? ''}
                options={[...new Set(invoices.map(c.of))].sort().map((v) => [v, v])}
                onChange={set(c.key)}
                wide={c.wide}
              />
            ))}
          </div>
        </div>
      )}
      lead={(t) => (
        <span className="ms-auto flex items-center gap-2">
          <Menu onCheckedChange={(on, d) => setCols((x) => (on ? [...x, String(d.value)] : x.filter((k) => k !== d.value)))}>
            <MenuTrigger data-nav-plain="" className="inline-flex! h-7! items-center gap-1.5 rounded-(--radius-sm) border border-(--line-strong) px-2! text-xs font-medium hover:bg-(--muted)">
              <I name="sliders" size={14} />
              Edit columns
            </MenuTrigger>
            <MenuContent className="min-w-48">
              {invoiceCols.slice(2).map((c) => (
                <MenuCheckboxItem key={c.key} value={c.key} checked={cols.includes(c.key)}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  {c.label}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
          <Btn
            size="sm"
            icon="download"
            onClick={() => {
              downloadCsv('invoices.csv', t.shown, shownCols)
              t.notify(`Exported ${t.shown.length} invoices as CSV`)
            }}
          >
            Export
          </Btn>
        </span>
      )}
      columns={shownCols}
      rows={invoices}
      where={where}
      outerFilters={{ count: Object.values(chosen).filter(Boolean).length, clear: () => setChosen({}) }}
      state={state}
      select
      batch={['Mark as paid', 'Delete']}
      noun={['invoice', 'invoices']}
      rowMenu={['Mark as paid', 'Duplicate invoice', 'Void invoice', 'Delete invoice']}
      onAction={(a, ids, t) => {
        const n = `${ids.length} invoice${ids.length === 1 ? '' : 's'}`
        if (a === 'Mark as paid' || a === 'Void invoice') {
          t.update(ids, { status: a === 'Mark as paid' ? 'Paid' : 'Void' })
          t.setSelected([])
          return `${n} ${a === 'Mark as paid' ? 'marked as paid' : 'voided'}`
        }
        if (a === 'Duplicate invoice') {
          const i = t.data.findIndex((r) => r.id === ids[0])
          const row = t.data[i]
          t.add({ ...row, id: `${row.id}-copy${t.data.length}`, status: 'Draft', number: `${String(row.number).slice(0, 9)}-DRAFT` }, i + 1)
          return 'Invoice duplicated as a draft'
        }
      }}
      pager={PagerSimple}
      pageSize={20}
      empty="No invoices match these filters."
    />
  )
}
