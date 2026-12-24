/**
 * Filters: every example renders one of the shared ui-sdk Filters layouts with a system's skin, its own facets and rows,
 * and its results (usually the shared <DataTable>). Token sources are in skins/*.css; rows in data-table/rows.ts.
 */
import { FiltersBar, FiltersConditions, FiltersMenu, FiltersPanel, FiltersSheet } from './components/Filters'
import type { CondGroup, Facet } from './components/Filters'
import { DataTable, DataTableSheet, DataTableStack, PagerRange, PagerSimple, Tag } from './components/DataTable'
import type { Col, Row } from './components/DataTable'
import { issues, orders, products, roadmap, servers, stays, tasks } from './data-table/rows'
import { useState } from 'react'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Badge, Dot, I, btn, cx } from './_kit'
import type { IconName } from './_kit'
import './skins/carbon.css'
import './skins/shopify.css'
import './skins/linear.css'
import './skins/airtable.css'
import './skins/material.css'

type P = { state?: string }
type Tone = Parameters<typeof Tag>[0]['tone']
const tone = (map: Record<string, Tone>) => (key: string) => (row: Row) => <Tag tone={map[String(row[key])] ?? 'neutral'}>{row[key]}</Tag>
const price = (n: number) => `$${n}`
const bucket = (key: string, ranges: [string, number, number][]) => ({
  options: ranges.map(([l]) => l),
  match: (row: Row, o: string) => {
    const [, lo, hi] = ranges.find(([l]) => l === o)!
    const v = Number(String(row[key]).replace(/[^0-9.]/g, ''))
    return v >= lo && v < hi
  },
})

/* ── Shared results ───────────────────────────────────────────────────── */

const stockTone = tone({ 'In stock': 'success', 'Low stock': 'warning', 'Out of stock': 'neutral' })
const productCols: Col[] = [
  { key: 'name', label: 'Product', primary: true, sort: true },
  { key: 'category', label: 'Category' },
  { key: 'brand', label: 'Brand', hide: 'compact' },
  { key: 'colour', label: 'Colour', hide: 'medium' },
  { key: 'stock', label: 'Availability', cell: stockTone('stock'), hide: 'compact' },
  { key: 'price', label: 'Price', align: 'end', sort: true, cell: (r) => price(Number(r.price)) },
]

/** Catalogue cards for the side panel: a picture block, name, maker, price and stock. */
function ProductGrid({ rows }: { rows: Row[] }) {
  const glyph: Record<string, IconName> = { Lighting: 'lamp', Seating: 'chair', Tables: 'diningTable', Storage: 'shelf', Textiles: 'textile' }
  return (
    <ul
      data-part="Results grid"
      aria-label="Products"
      // design-lint-ignore auto-fill card grid needs a minimum card width
      className="grid min-h-0 flex-1 auto-rows-max grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3 overflow-y-auto p-3">
      {rows.map((r) => (
        <li key={r.id} className="flex flex-col gap-1.5 rounded-(--radius) border border-(--line) bg-(--surface) p-2 text-sm">
          {/* design-lint-ignore 4:3 product picture ratio */}
          <span aria-hidden="true" className="grid aspect-[4/3] place-items-center rounded-(--radius-sm) bg-(--muted) text-(--ink-3)">
            <I name={glyph[String(r.category)] ?? 'box'} size={40} strokeWidth={1.25} />
          </span>
          {/* design-lint-ignore 44px touch target below the 640px drawer breakpoint */}
          <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-(--ink) hover:underline @max-[40rem]:inline-flex @max-[40rem]:min-h-11 @max-[40rem]:items-center">
            {r.name}
          </a>
          <span className="text-xs text-(--ink-3)">
            {r.brand} · {r.colour}
          </span>
          <span className="flex items-center justify-between">
            <span className="font-semibold tabular-nums">{price(Number(r.price))}</span>
            {stockTone('stock')(r)}
          </span>
        </li>
      ))}
      {rows.length === 0 && <li className="col-span-full py-16 text-center text-(--ink-3)">No products match. Clear a filter to see more.</li>}
    </ul>
  )
}

/** Places to stay, as a phone list. */
function StayList({ rows }: { rows: Row[] }) {
  return (
    <ul data-part="Results list" aria-label="Places to stay" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pt-1 pb-4">
      {rows.map((r) => (
        <li key={r.id} className="flex gap-3 rounded-(--radius) bg-(--surface) p-2 shadow-sm ring-1 ring-(--line)">
          <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-(--radius-sm) bg-(--muted) text-(--ink-3)">
            <I name="home" size={24} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-sm">
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-11 items-center truncate font-medium text-(--ink)">
              {r.name}
            </a>
            <span className="text-(--ink-3)">
              {r.type} · {r.area}
            </span>
            <span className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-(--ink-2)">
                <I name="star" size={14} />
                {r.rating}
              </span>
              <span className="font-semibold text-(--ink)">
                €{r.price}
                <span className="font-normal text-(--ink-3)"> night</span>
              </span>
            </span>
          </span>
        </li>
      ))}
      {rows.length === 0 && <li className="py-12 text-center text-sm text-(--ink-3)">No stays match these filters.</li>}
    </ul>
  )
}

/* ── Variations (neutral skin) ─────────────────────────────────────────── */

const productFacets: Facet[] = [
  { key: 'category', label: 'Category', icon: 'layers', options: ['Lighting', 'Seating', 'Tables', 'Storage', 'Textiles'] },
  { key: 'brand', label: 'Brand', icon: 'tag', options: ['Fenn', 'Holm', 'Oaktree', 'Lune', 'Vardo'] },
  {
    key: 'price',
    label: 'Price',
    icon: 'wallet',
    ...bucket('price', [
      ['Under $100', 0, 100],
      ['$100 – $300', 100, 300],
      ['$300 and over', 300, 1e9],
    ]),
  },
  { key: 'stock', label: 'Availability', icon: 'box', options: ['In stock', 'Low stock', 'Out of stock'] },
  { key: 'colour', label: 'Colour', icon: 'circleHalf', options: ['Natural', 'Black', 'White', 'Green', 'Rust'] },
]

export function TopFilterBar({ state }: P) {
  return (
    <FiltersBar
      skin="default"
      state={state}
      rows={products}
      facets={productFacets}
      noun={['product', 'products']}
      initial={{ category: ['Lighting', 'Seating'], stock: ['In stock'] }}
      search="Search products"
      results={(rows) => <DataTable label="Products" columns={productCols} rows={rows} part="Results table" pager={PagerSimple} pageSize={12} />}
    />
  )
}

export function SidePanel({ state }: P) {
  return (
    <FiltersPanel
      skin="default"
      state={state}
      rows={products}
      facets={productFacets}
      noun={['product', 'products']}
      initial={{ category: ['Lighting', 'Seating'], price: ['$100 – $300'] }}
      search="Search the catalogue"
      results={(rows) => <ProductGrid rows={rows} />}
    />
  )
}

const statusTone = tone({ 'To do': 'neutral', 'In progress': 'info', Done: 'success', Blocked: 'critical' })
const taskFacets: Facet[] = [
  { key: 'status', label: 'Status', type: 'select', options: ['To do', 'In progress', 'Done', 'Blocked'] },
  { key: 'owner', label: 'Owner', type: 'select', options: ['Amara', 'Farah', 'Kai', 'Priya', 'Uma', 'Bea', 'Gus', 'Lena'] },
  { key: 'tags', label: 'Tags', type: 'tags', options: ['Marketing', 'Legal', 'Web', 'Ops'] },
  { key: 'task', label: 'Task', type: 'text', options: [] },
  { key: 'estimate', label: 'Estimate (h)', type: 'number', options: [] },
]
const taskCols: Col[] = [
  { key: 'task', label: 'Task', primary: true },
  { key: 'status', label: 'Status', cell: statusTone('status') },
  { key: 'owner', label: 'Owner', hide: 'compact' },
  { key: 'tags', label: 'Tags', hide: 'compact' },
  { key: 'estimate', label: 'Estimate (h)', align: 'end', hide: 'medium' },
]
export function ConditionBuilder({ state }: P) {
  const conditions: CondGroup = {
    id: 'root',
    conj: 'and',
    items: [
      { id: 'a', field: 'status', op: 'is not', value: 'Done' },
      { id: 'b', field: 'tags', op: 'has any of', value: 'Web' },
      {
        id: 'g',
        conj: 'or',
        items: [
          { id: 'c', field: 'owner', op: 'is', value: 'Amara' },
          { id: 'd', field: 'estimate', op: '>', value: '4' },
        ],
      },
    ],
  }
  return (
    <FiltersConditions
      skin="default"
      state={state ?? 'Open'}
      rows={tasks}
      facets={taskFacets}
      noun={['task', 'tasks']}
      conditions={conditions}
      head={<h2 className="shrink-0 px-4 pt-4 pb-2 text-lg font-semibold">Launch tasks</h2>}
      results={(rows) => <DataTable label="Tasks" columns={taskCols} rows={rows} part="Results table" lines="all" />}
    />
  )
}

const stayFacets: Facet[] = [
  { key: 'cancel', label: 'Cancellation', options: ['Free cancellation', 'Non-refundable'], quick: true },
  { key: 'pets', label: 'Pets', options: ['Pets allowed'], quick: true },
  {
    key: 'price',
    label: 'Price per night',
    ...bucket('price', [
      ['Under €100', 0, 100],
      ['€100 – €180', 100, 180],
      ['€180 and over', 180, 1e9],
    ]),
  },
  { key: 'type', label: 'Type', options: ['Hotel', 'Apartment', 'Guesthouse'] },
  {
    key: 'rating',
    label: 'Guest rating',
    ...bucket('rating', [
      ['4.5 and up', 4.5, 6],
      ['4.0 and up', 4, 6],
    ]),
  },
  { key: 'area', label: 'Neighbourhood', options: ['Alfama', 'Baixa', 'Belém', 'Graça', 'Chiado'] },
]
export function DrawerSheet({ state }: P) {
  return (
    <FiltersSheet
      skin="default"
      state={state}
      rows={stays}
      facets={stayFacets}
      noun={['stay', 'stays']}
      initial={{ cancel: ['Free cancellation'] }}
      search="Search Lisbon"
      head={<h2 className="shrink-0 px-4 pt-4 text-xl font-semibold">Stays in Lisbon</h2>}
      results={(rows) => <StayList rows={rows} />}
    />
  )
}

/* ── Variants (system skins) ───────────────────────────────────────────── */

/* Shopify admin index filters: saved-view tabs, search and filter mode, sort, removable pills, Save as. */
const payTone = tone({ Paid: 'neutral', 'Payment pending': 'warning', 'Partially paid': 'warning', Refunded: 'neutral' })
const fulTone = tone({ Unfulfilled: 'warning', Fulfilled: 'neutral', 'In progress': 'info', 'On hold': 'critical' })
const orderCols: Col[] = [
  { key: 'order', label: 'Order', primary: true, width: '6rem' },
  { key: 'date', label: 'Date', hide: 'compact' },
  { key: 'customer', label: 'Customer' },
  { key: 'channel', label: 'Channel', hide: 'medium' },
  { key: 'total', label: 'Total', align: 'end' },
  { key: 'payment', label: 'Payment status', cell: payTone('payment'), hide: 'compact' },
  { key: 'fulfillment', label: 'Fulfillment status', cell: fulTone('fulfillment') },
]
const orderFacets: Facet[] = [
  { key: 'payment', label: 'Payment status', options: ['Paid', 'Payment pending', 'Partially paid', 'Refunded'] },
  { key: 'fulfillment', label: 'Fulfillment status', options: ['Unfulfilled', 'In progress', 'Fulfilled', 'On hold'] },
  { key: 'channel', label: 'Sales channel', options: ['Online Store', 'Point of Sale', 'Shop app'] },
  { key: 'delivery', label: 'Delivery method', options: ['Standard', 'Local delivery'] },
]
export function ShopifyAdminIndexFilters({ state }: P) {
  return (
    <FiltersBar
      skin="shopify"
      state={state}
      rows={orders}
      facets={orderFacets}
      noun={['order', 'orders']}
      views={[
        { name: 'All', applied: {} },
        { name: 'Unfulfilled', applied: { fulfillment: ['Unfulfilled'] } },
        { name: 'Unpaid', applied: { payment: ['Payment pending', 'Partially paid'] } },
        { name: 'Local delivery', applied: { delivery: ['Local delivery'] } },
      ]}
      initial={{ fulfillment: ['Unfulfilled', 'In progress'], channel: ['Online Store', 'Shop app'] }}
      sort={[
        { label: 'Order number', key: 'order', desc: true },
        { label: 'Customer name', key: 'customer' },
        { label: 'Total, high to low', key: 'total', desc: true },
        { label: 'Total, low to high', key: 'total' },
      ]}
      search="Searching all orders"
      results={(rows) => <DataTable label="Orders" columns={orderCols} rows={rows} part="Results table" select rowLink stack={DataTableStack} pager={PagerSimple} pageSize={15} />}
    />
  )
}

/* Carbon: categories in a left panel, batched behind "Apply filters", with a filter indicator and result count above the table. */
const serverTone = tone({ Running: 'success', Stopped: 'neutral', Starting: 'info', Failed: 'critical' })
const serverCols: Col[] = [
  { key: 'name', label: 'Name', primary: true, sort: true },
  { key: 'status', label: 'Status', cell: serverTone('status') },
  { key: 'zone', label: 'Zone', hide: 'compact' },
  { key: 'image', label: 'Image', hide: 'medium' },
  { key: 'cpu', label: 'vCPU', hide: 'medium' },
]
export function CarbonFilterPanel({ state }: P) {
  return (
    <FiltersPanel
      skin="carbon"
      apply
      state={state}
      rows={servers}
      facets={[
        { key: 'status', label: 'Status', options: ['Running', 'Stopped', 'Starting', 'Failed'] },
        { key: 'zone', label: 'Zone', options: ['us-south-1', 'us-south-2', 'eu-de-1', 'eu-gb-2', 'jp-tok-1'] },
        { key: 'image', label: 'Image', options: ['Ubuntu 24.04', 'Ubuntu 22.04', 'Debian 12', 'Rocky Linux 9'] },
        { key: 'cpu', label: 'Size', options: ['2 vCPU', '4 vCPU', '8 vCPU', '16 vCPU'] },
      ]}
      noun={['server', 'servers']}
      initial={{ status: ['Running'], zone: ['us-south-1', 'us-south-2'] }}
      search="Search servers"
      head={<h2 className="shrink-0 bg-(--ft-bar-bg) px-4 pt-4 pb-2 text-xl">Virtual servers</h2>}
      results={(rows) => <DataTable label="Virtual servers" columns={serverCols} rows={rows} part="Results table" select pager={PagerRange} pageSize={10} sizes={[10, 20]} />}
    />
  )
}

/* Linear: F opens a type-ahead menu; filters read as sentences whose operator switches in place. */
const PRIORITY: Record<string, IconName> = { Urgent: 'alert', High: 'chartBar', Medium: 'chartBar', Low: 'chartBar', 'No priority': 'minus' }
const STATUS: Record<string, IconName> = { 'In Progress': 'circleHalf', Todo: 'circle', Backlog: 'circleDashed', 'In Review': 'circleDot', Done: 'checkCircle' }
function IssueList({ rows }: { rows: Row[] }) {
  return (
    <ul data-part="Results list" aria-label="Issues" className="min-h-0 flex-1 overflow-y-auto">
      {rows.map((r) => (
        <li
          key={r.id}
          data-dt-row=""
          // design-lint-ignore 13px row text from the linear skin
          className="flex h-11 items-center gap-3 border-b border-(--dt-line) px-4 text-[0.8125rem]">
          <I name={PRIORITY[String(r.priority)]} size={16} aria-label={`Priority: ${r.priority}`} role="img" className="shrink-0 text-(--ink-3)" />
          <span className="w-16 shrink-0 text-(--ink-3) tabular-nums">{r.key}</span>
          <I name={STATUS[String(r.status)]} size={16} aria-label={`Status: ${r.status}`} role="img" className="shrink-0 text-(--ink-2)" />
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-11 min-w-0 flex-1 items-center truncate text-(--ink)">
            {r.title}
          </a>
          <span className="hidden shrink-0 @sm:inline-flex">
            <Badge tone="outline">
              <Dot />
              {r.label}
            </Badge>
          </span>
          <Ava name={String(r.assignee)} size="sm" aria-label={`Assignee: ${r.assignee}`} />
        </li>
      ))}
      {rows.length === 0 && <li className="py-16 text-center text-sm text-(--ink-3)">No issues match these filters.</li>}
    </ul>
  )
}
export function LinearFilterMenu({ state }: P) {
  return (
    <FiltersMenu
      skin="linear"
      state={state}
      rows={issues}
      facets={[
        { key: 'status', label: 'Status', icon: 'circleDot', options: ['Backlog', 'Todo', 'In Progress', 'In Review', 'Done'] },
        { key: 'assignee', label: 'Assignee', icon: 'user', options: ['Amara', 'Farah', 'Kai', 'Priya', 'Uma', 'Bea', 'Gus', 'Lena', 'Wren'] },
        { key: 'priority', label: 'Priority', icon: 'chartBar', options: ['Urgent', 'High', 'Medium', 'Low', 'No priority'] },
        { key: 'label', label: 'Labels', icon: 'tag', options: ['Bug', 'Improvement', 'Feature'] },
        { key: 'project', label: 'Project', icon: 'box', options: ['Platform', 'Billing', 'Mobile'] },
      ]}
      noun={['issue', 'issues']}
      initial={{ status: ['In Progress', 'Todo', 'In Review'], label: ['Bug', 'Improvement'] }}
      search="Search issues"
      head={
        <span
          // design-lint-ignore 13px breadcrumb text from the linear skin
          className="flex items-center gap-1.5 text-[0.8125rem] font-medium"
        >
          <span className="text-(--ink-3)">Engineering</span>
          <I name="chevronRight" size={12} className="text-(--ink-3)" />
          Issues
        </span>
      }
      results={(rows) => <IssueList rows={rows} />}
    />
  )
}

/* Airtable: "Where field operator value" rows, one And or Or per group, groups nested inside. */
const rmTone = tone({ 'In progress': 'info', Planned: 'neutral', Shipped: 'success' })
/** A toolbar menu that picks one option; the trigger shows the choice once one is made. */
function PickMenu({ label, icon, value, options, onChange }: { label: string; icon: IconName; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  const chosen = options.find(([v]) => v === value)
  return (
    <Menu>
      <MenuTrigger className={cx(btn('ghost', 'sm'), value && 'bg-(--ft-active) text-(--ft-active-ink)')}>
        <I name={icon} size={16} />
        {value && chosen ? `${label}: ${chosen[1]}` : label}
      </MenuTrigger>
      <MenuContent className="min-w-44">
        <MenuRadioGroup name={label} value={value} onValueChange={(v: string | null) => onChange(v ?? '')}>
          {[['', 'None'] as [string, string], ...options].map(([v, text]) => (
            <MenuRadioItem key={v || 'none'} value={v}>
              <MenuItemIndicator keepMounted>
                <I name="check" size={14} />
              </MenuItemIndicator>
              {text}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}
const RM_TONE = { Planned: 'neutral', 'In progress': 'info', Shipped: 'success', High: 'critical', Medium: 'warning', Low: 'neutral' } as const
export function AirtableConditionBuilder({ state }: P) {
  const [group, setGroup] = useState('')
  const [sort, setSort] = useState('')
  const [color, setColor] = useState('')
  const fields: [string, string][] = [
    ['status', 'Status'],
    ['priority', 'Priority'],
    ['owner', 'Owner'],
  ]
  return (
    <FiltersConditions
      skin="airtable"
      state={state ?? 'Open'}
      rows={roadmap}
      facets={[
        { key: 'status', label: 'Status', type: 'select', options: ['Planned', 'In progress', 'Shipped'] },
        { key: 'priority', label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'] },
        { key: 'owner', label: 'Owner', type: 'select', options: ['Amara', 'Farah', 'Kai', 'Priya', 'Uma', 'Bea', 'Gus', 'Lena'] },
        { key: 'feature', label: 'Feature', type: 'text', options: [] },
        { key: 'effort', label: 'Effort (pts)', type: 'number', options: [] },
      ]}
      noun={['record', 'records']}
      conditions={{
        id: 'root',
        conj: 'and',
        items: [
          { id: 'a', field: 'status', op: 'is not', value: 'Shipped' },
          {
            id: 'g',
            conj: 'or',
            items: [
              { id: 'b', field: 'priority', op: 'is', value: 'High' },
              { id: 'c', field: 'effort', op: '>', value: '8' },
            ],
          },
        ],
      }}
      tools={
        <>
          <PickMenu label="Group" icon="list" value={group} options={fields} onChange={setGroup} />
          <PickMenu label="Sort" icon="sort" value={sort} options={[...fields, ['effort', 'Effort'], ['feature', 'Feature']]} onChange={setSort} />
          <PickMenu label="Color" icon="circleHalf" value={color} options={fields.slice(0, 2)} onChange={setColor} />
        </>
      }
      results={(rows) => (
        <DataTable
          key={sort}
          initialSort={sort ? { key: sort, dir: sort === 'effort' ? 'descending' : 'ascending' } : undefined}
          groupBy={group || undefined}
          rowTone={color ? (r) => RM_TONE[String(r[color]) as keyof typeof RM_TONE] : undefined}
          label="Product roadmap"
          part="Results grid"
          columns={[
            { key: 'feature', label: 'Feature', icon: 'edit', width: '14rem', freeze: 'start', primary: true },
            { key: 'status', label: 'Status', icon: 'circleDot', width: '9rem', cell: rmTone('status') },
            { key: 'priority', label: 'Priority', icon: 'flag', width: '8rem' },
            { key: 'owner', label: 'Owner', icon: 'user', width: '8rem' },
            { key: 'effort', label: 'Effort (pts)', icon: 'hash', width: '8rem', align: 'end' },
          ]}
          rows={rows}
          grid={DataTableSheet}
          numbers
          lines="all"
          summary
        />
      )}
    />
  )
}

/* Material 3: a scrolling row of filter chips under search; every facet in a modal bottom sheet. */
export function MaterialFilterChipsSheet({ state }: P) {
  return (
    <FiltersSheet
      skin="material"
      state={state}
      rows={stays}
      facets={stayFacets}
      noun={['stay', 'stays']}
      initial={{ pets: ['Pets allowed'] }}
      search="Search stays in Lisbon"
      results={(rows) => <StayList rows={rows} />}
    />
  )
}
