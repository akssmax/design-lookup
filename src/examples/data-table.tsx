/**
 * Data table: every example renders the shared ui-sdk <DataTable> with a system's skin and its own rows.
 * Key measurements per source are in skins/*.css; the rows are in data-table/rows.ts.
 */
import { useMemo, useState } from 'react'
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { Button } from '@ui-sdk/react/button'
import { DataTable, DataTableColumnFilter, DataTableEditor, DataTableSheet, DataTableStack, DataTableToolbar, PagerNumbered, PagerRange, PagerSimple, Tag } from './components/DataTable'
import type { Col, Row } from './components/DataTable'
import { customers, invoices, opportunities, orders, products, roadmap, servers, suppliers, tasks } from './data-table/rows'
import { Btn, I, cx } from './_kit'
import type { IconName } from './_kit'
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
        { label: 'Export', icon: 'download' },
        { label: 'Add customer', icon: 'plus', primary: true },
      ]}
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
    cell: () => (
      <Btn size="sm" variant="ghost">
        Adjust
      </Btn>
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
        { label: 'Columns', icon: 'table', iconOnly: true },
        { label: 'Export', icon: 'download', iconOnly: true },
      ]}
      select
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
        { label: 'Table settings', icon: 'settings', iconOnly: true },
        { label: 'Create server', icon: 'plus', primary: true },
      ]}
      batch={['Stop', 'Restart', 'Delete']}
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
    cell: (r) => (
      <span className="flex gap-3">
        <a href="#" onClick={(e) => e.preventDefault()} data-dt-target="" aria-label={`Edit ${r.company}`} className="text-(--dt-link) hover:opacity-80">
          Edit
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} data-dt-target="" aria-label={`Archive ${r.company}`} className="text-(--dt-link) hover:opacity-80">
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
        label="Suppliers"
        columns={supplierCols}
        rows={suppliers}
        state={state}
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
export function SalesforceListView({ state }: P) {
  const [view, setView] = useState('All Opportunities')
  const rows = useMemo(
    () =>
      view === 'My Opportunities'
        ? opportunities.filter((o) => o.owner === 'mokafor')
        : view === 'Recently Viewed'
          ? opportunities.slice(0, 6)
          : view === 'Closing Next Quarter'
            ? opportunities.filter((o) => Number(String(o.close).split('/')[0]) >= 7)
            : opportunities,
    [view],
  )
  return (
    <DataTable
      toolbar={DataTableToolbar}
      editor={DataTableEditor}
      skin="salesforce"
      label={view}
      top={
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
            <Btn variant="outline" className="rounded-e-none">
              New
            </Btn>
            <Btn variant="outline" className="-ms-px rounded-s-none">
              Import
            </Btn>
          </span>
        </div>
      }
      lead={<span className="me-auto text-xs text-(--ink-3)">{rows.length} items · Sorted by Close Date · Updated a few seconds ago</span>}
      search="Search this list…"
      actions={[
        { label: 'List view controls', icon: 'settings', iconOnly: true },
        { label: 'Refresh', icon: 'refresh', iconOnly: true },
        { label: 'Charts', icon: 'chartBar', iconOnly: true },
      ]}
      columns={oppCols}
      rows={rows}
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
  const tools: { label: string; icon: IconName }[] = [
    { label: 'Filter', icon: 'filter' },
    { label: 'Sort', icon: 'sort' },
    { label: 'Color', icon: 'circleHalf' },
    { label: 'Share view', icon: 'link' },
  ]
  return (
    <DataTable
      editor={DataTableEditor}
      skin="airtable"
      label="Product roadmap, grid view"
      top={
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
            {tools.map((t) => (
              <ToolbarButton key={t.label} data-nav-plain="" className="inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm text-(--ink-2) hover:bg-(--muted)">
                <I name={t.icon} size={16} />
                {t.label}
              </ToolbarButton>
            ))}
          </Toolbar>
        </div>
      }
      columns={roadmapCols.filter((c) => shown.includes(c.key))}
      rows={roadmap}
      state={state}
      grid={DataTableSheet}
      numbers
      groupBy={grouped ? 'status' : undefined}
      summary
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
export function StripeInvoices({ state }: P) {
  const [tab, setTab] = useState('All')
  const [amount, setAmount] = useState('')
  const [cols, setCols] = useState(invoiceCols.map((c) => c.key))
  const rows = useMemo(() => {
    const test = TABS.find(([t]) => t === tab)![1]
    const amt = AMOUNTS.find(([a]) => a === amount)?.[1]
    return invoices.filter((r) => test(r) && (!amt || amt(Number(String(r.amount).replace(/[$,]/g, '')))))
  }, [tab, amount])
  const chip = 'inline-flex! h-7! shrink-0 items-center gap-1 rounded-full border px-2.5! text-xs font-medium'
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="stripe"
      label="Invoices"
      top={
        <div className="flex shrink-0 flex-col gap-3 px-4 pt-4">
          <h2 className="text-2xl font-bold text-(--ink)">Invoices</h2>
          <Tabs value={tab} onValueChange={(v: string | null) => v && setTab(v)}>
            <TabsList
              data-part="Status tabs"
              aria-label="Invoice status"
              // design-lint-ignore one-off card grid: as many 7.5rem status cards as fit
              className="flex flex-wrap gap-1 @md:grid @md:grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] @md:gap-2"
            >
              {TABS.map(([t, test]) => (
                <TabsTab
                  key={t}
                  value={t}
                  data-nav-plain=""
                  // design-lint-ignore 2px selected border without shifting layout
                  className="flex! h-7! items-center! gap-1.5 rounded-(--radius) border border-(--line) px-2.5! text-start text-sm text-(--ink-3) hover:border-(--line-strong) data-selected:border-(--ink) data-selected:text-(--ink) data-selected:shadow-[inset_0_0_0_1px_var(--ink)] @md:h-auto! @md:flex-col! @md:items-start! @md:gap-0.5 @md:px-3! @md:py-2!"
                >
                  {t}
                  <span className="font-semibold text-(--ink) @md:text-base">{invoices.filter(test).length}</span>
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
          <div data-part="Filter chips" className="flex flex-wrap items-center gap-2">
            <Menu>
              <MenuTrigger
                data-nav-plain=""
                className={cx(chip, amount ? 'border-(--line-strong) bg-(--muted) text-(--ink)' : 'border-dashed border-(--line-strong) text-(--ink-2) hover:bg-(--muted)')}
              >
                <I name={amount ? 'x' : 'plus'} size={12} />
                Amount{amount && <span className="text-(--ink-3)"> · {amount}</span>}
              </MenuTrigger>
              <MenuContent className="min-w-44">
                <MenuRadioGroup name="amount" value={amount} onValueChange={(v: string) => setAmount(v)}>
                  {[['', 'Any amount'] as const, ...AMOUNTS.map(([a]) => [a, a] as const)].map(([v, l]) => (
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
            {['Created date', 'Due date', 'Customer'].map((c) => (
              <Button key={c} data-nav-plain="" className={cx(chip.replace('inline-flex!', 'hidden! @md:inline-flex!'), 'border-dashed border-(--line) text-(--ink-3) hover:bg-(--muted)')}>
                <I name="plus" size={12} />
                {c}
              </Button>
            ))}
          </div>
        </div>
      }
      lead={
        <span className="ms-auto flex items-center gap-2">
          <Menu onCheckedChange={(on, d) => setCols((s) => (on ? [...s, String(d.value)] : s.filter((k) => k !== d.value)))}>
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
          <Btn size="sm" icon="download">
            Export
          </Btn>
        </span>
      }
      columns={invoiceCols.filter((c) => cols.includes(c.key))}
      rows={rows}
      state={state}
      select
      rowMenu={['View invoice', 'Download PDF', 'Duplicate invoice', 'Void invoice']}
      pager={PagerSimple}
      pageSize={20}
      empty="No invoices match these filters."
    />
  )
}
