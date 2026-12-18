/**
 * Shopify admin orders (pattern as seen in Polaris IndexTable with IndexFilters). Saved-view tabs; a search-and-filter
 * button that swaps the tabs for a query field with Cancel and Save as, plus filter pills, Add filter and Clear all;
 * a sort menu with fields and a direction; bulk actions on selection; Previous and Next at the bottom.
 */
import { useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import { Popover, PopoverClose, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { DataTable, DataTableStack, DataTableToolbar, PagerSimple } from '../components/DataTable'
import type { Col, Row, TableApi } from '../components/DataTable'
import { downloadCsv, orders } from './rows'
import { Btn, I, btn, cx } from '../_kit'
import { tone } from './_shared'
import type { P } from './_shared'
import '../skins/shopify.css'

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

type Applied = Record<string, string[]>
type View = { name: string; applied: Applied; custom?: boolean }
const FACETS: { key: string; label: string; options: string[]; pinned?: boolean }[] = [
  { key: 'fulfillment', label: 'Fulfillment status', options: ['Unfulfilled', 'In progress', 'On hold', 'Fulfilled'], pinned: true },
  { key: 'payment', label: 'Payment status', options: ['Paid', 'Payment pending', 'Partially paid', 'Refunded'], pinned: true },
  { key: 'channel', label: 'Sales channel', options: ['Online Store', 'Point of Sale', 'Shop app'] },
  { key: 'delivery', label: 'Delivery method', options: ['Standard', 'Local delivery'] },
]
const VIEWS: View[] = [
  { name: 'All', applied: {} },
  { name: 'Unfulfilled', applied: { fulfillment: ['Unfulfilled'] } },
  { name: 'Unpaid', applied: { payment: ['Payment pending', 'Partially paid'] } },
  { name: 'On hold', applied: { fulfillment: ['On hold'] } },
]
/** Sort fields, with direction words that fit each. Orders are numbered by date, so Date sorts on the number. */
const SORTS: { label: string; key: string; asc: string; desc: string }[] = [
  { label: 'Date', key: 'order', asc: 'Oldest first', desc: 'Newest first' },
  { label: 'Customer name', key: 'customer', asc: 'A–Z', desc: 'Z–A' },
  { label: 'Total', key: 'total', asc: 'Lowest first', desc: 'Highest first' },
  { label: 'Payment status', key: 'payment', asc: 'A–Z', desc: 'Z–A' },
]

const clean = (a: Applied) => Object.fromEntries(Object.entries(a).filter(([, v]) => v.length))
const same = (a: Applied, b: Applied) => JSON.stringify(clean(a), Object.keys(clean(a)).sort()) === JSON.stringify(clean(b), Object.keys(clean(b)).sort())
const check = (
  <MenuItemIndicator keepMounted>
    <I name="check" size={14} />
  </MenuItemIndicator>
)
const pillBase = 'inline-flex h-7 max-w-full min-w-0 items-stretch rounded-(--ft-pill-radius) border text-xs'
const pillHit = 'inline-flex! h-full! min-w-0 items-center gap-1 border-0! bg-transparent px-2.5! hover:bg-(--ft-hover)'

/** One filter pill: dashed while empty, solid with its values once set; its menu edits the values. */
function Pill({ facet, values, open, onOpen, onChange, onRemove }: {
  facet: (typeof FACETS)[number]
  values: string[]
  open: boolean
  onOpen: (o: boolean) => void
  onChange: (v: string[]) => void
  onRemove?: () => void
}) {
  const on = values.length > 0
  return (
    <span data-part="Filter pill" className={cx(pillBase, on ? 'border-(--ft-pill-line) bg-(--surface)' : 'border-dashed border-(--ft-pill-line)')}>
      <Menu
        open={open}
        onOpenChange={onOpen}
        onCheckedChange={(c, d) => onChange(c ? [...values, String(d.value)] : values.filter((v) => v !== d.value))}
        onAction={(v: string) => v === 'clear' && onChange([])}
      >
        <MenuTrigger data-nav-plain="" data-dt-target="" className={cx(pillHit, 'rounded-s-(--ft-pill-radius)', !onRemove && 'rounded-e-(--ft-pill-radius)')}>
          <span className={cx('truncate', on ? 'font-medium text-(--ink)' : 'text-(--ink-2)')}>
            {facet.label}
            {on && <span className="font-normal">{` is ${values.join(', ')}`}</span>}
          </span>
          {!on && <I name="chevronDown" size={12} />}
        </MenuTrigger>
        <MenuContent align="start" className="min-w-52">
          {facet.options.map((o) => (
            <MenuCheckboxItem key={o} value={o} checked={values.includes(o)}>
              {check}
              {o}
            </MenuCheckboxItem>
          ))}
          <MenuSeparator />
          <MenuItem value="clear" disabled={!on}>
            Clear
          </MenuItem>
        </MenuContent>
      </Menu>
      {onRemove && (
        <Button data-nav-plain="" aria-label={`Remove ${facet.label} filter`} onClick={onRemove} className={cx(pillHit, 'rounded-e-(--ft-pill-radius) px-1.5!')}>
          <I name="x" size={12} />
        </Button>
      )}
    </span>
  )
}

/** Names a new view: from "Save as" (keeps the filters) or the + after the tabs (starts empty). */
function NameView({ children, label, className, title, taken, onSave, disabled }: {
  children: ReactNode
  label?: string
  className: string
  title: string
  taken: string[]
  onSave: (name: string) => void
  disabled?: boolean
}) {
  const [name, setName] = useState('')
  const [open, setOpen] = useState(false)
  const save = () => {
    setOpen(false)
    onSave(name.trim())
  }
  const bad = !name.trim() || taken.includes(name.trim())
  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (o) setName('')
      }}
    >
      <PopoverTrigger data-nav-plain="" aria-label={label} disabled={disabled} className={className}>
        {children}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} className="flex w-64 flex-col gap-3 rounded-(--radius) border border-(--line) bg-(--surface) p-3 shadow-(--shadow-pop)">
        <PopoverTitle className="text-sm font-semibold">{title}</PopoverTitle>
        <Input
          autoFocus
          aria-label="View name"
          placeholder="View name"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault()
            if (!bad) save()
          }}
          className="h-8 w-full rounded-(--radius-sm) px-2 text-sm"
        />
        <span className="flex justify-end gap-2">
          <PopoverClose className={btn('ghost', 'sm')}>Cancel</PopoverClose>
          <Button disabled={bad} onClick={save} className={btn('primary', 'sm')}>
            Save
          </Button>
        </span>
      </PopoverContent>
    </Popover>
  )
}

function IndexFilters({ t, views, setViews, view, setView, applied, setApplied }: {
  t: TableApi
  views: View[]
  setViews: (f: (v: View[]) => View[]) => void
  view: string
  setView: (v: string) => void
  applied: Applied
  setApplied: (a: Applied | ((a: Applied) => Applied)) => void
}) {
  const [filtering, setFiltering] = useState(false)
  const [added, setAdded] = useState<string[]>([])
  const [openPill, setOpenPill] = useState<string | null>(null)
  const current = views.find((v) => v.name === view) ?? views[0]
  const changed = !same(applied, current.applied) || !!t.query.trim()
  const pick = (name: string) => {
    setView(name)
    setApplied(views.find((v) => v.name === name)?.applied ?? {})
    setAdded([])
    t.setQuery('')
  }
  const addView = (name: string, from: Applied) => {
    setViews((v) => [...v, { name, applied: from, custom: true }])
    setView(name)
    setApplied(from)
    setFiltering(false)
    t.notify(`View "${name}" saved`)
  }
  const sort = SORTS.find((s) => s.key === t.sort?.key) ?? SORTS[0]
  const sortBtn = (
    <Menu>
      <MenuTrigger data-dt-target="" aria-label={`Sort, by ${sort.label}`} className={btn('outline', 'md', 'aspect-square h-(--dt-control)! shrink-0 px-0!')}>
        <I name="chevronsUpDown" size={16} />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-52">
        <MenuGroup>
          <MenuGroupLabel className="text-xs">Sort by</MenuGroupLabel>
          <MenuRadioGroup name="sort-by" value={sort.label} onValueChange={(v: string) => {
            const s = SORTS.find((x) => x.label === v)!
            t.setSort({ key: s.key, dir: t.sort?.dir ?? 'descending' })
          }}>
            {SORTS.map((s) => (
              <MenuRadioItem key={s.label} value={s.label}>
                {check}
                {s.label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuRadioGroup name="sort-dir" value={t.sort?.dir ?? 'descending'} onValueChange={(v: string) => t.setSort({ key: sort.key, dir: v as 'ascending' | 'descending' })}>
          <MenuRadioItem value="ascending">
            {check}
            <I name="arrowUp" size={14} />
            {sort.asc}
          </MenuRadioItem>
          <MenuRadioItem value="descending">
            {check}
            <I name="arrowDown" size={14} />
            {sort.desc}
          </MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )

  if (!filtering)
    return (
      <div data-part="Index filters" className="flex h-11 shrink-0 items-center gap-1 border-b border-(--line) px-2">
        <Tabs value={view} onValueChange={(v: string | null) => v && pick(v)} className="min-w-0 flex-1">
          <TabsList data-part="Saved view tabs" aria-label="Saved views" className="flex items-center gap-1 overflow-x-auto py-1">
            {views.map((v) => (
              <TabsTab
                key={v.name}
                value={v.name}
                data-nav-plain=""
                className="h-(--ft-tab)! shrink-0 rounded-(--radius-sm) px-3! text-xs font-medium whitespace-nowrap text-(--ink-2) hover:bg-(--ft-hover) data-selected:bg-(--ft-tab-sel) data-selected:text-(--ink)"
              >
                {v.name}
              </TabsTab>
            ))}
            <NameView
              title="Create new view"
              taken={views.map((v) => v.name)}
              onSave={(name) => {
                addView(name, {})
                setFiltering(true)
              }}
              label="Create new view"
              className={btn('ghost', 'sm', 'aspect-square shrink-0 px-0!')}
            >
              <I name="plus" size={14} />
            </NameView>
          </TabsList>
        </Tabs>
        <Button
          data-dt-target=""
          aria-label="Search and filter"
          onClick={() => setFiltering(true)}
          className={btn('outline', 'md', 'h-(--dt-control)! shrink-0 gap-0.5 px-2!')}
        >
          <I name="search" size={16} />
          <I name="filter" size={16} />
        </Button>
        {sortBtn}
      </div>
    )

  const shownFacets = FACETS.filter((f) => f.pinned || added.includes(f.key) || applied[f.key]?.length)
  return (
    <div data-part="Index filters" className="flex shrink-0 flex-col border-b border-(--line)">
      <div className="flex h-11 items-center gap-2 px-2">
        <label className="relative flex min-w-0 flex-1 items-center">
          <I name="search" size={16} className="pointer-events-none absolute start-2.5 text-(--ink-3)" />
          <Input
            autoFocus
            type="search"
            aria-label="Search all orders"
            placeholder={view === 'All' ? 'Search all orders' : `Search ${view}`}
            value={t.query}
            onChange={(e) => t.setQuery(e.currentTarget.value)}
            className="h-(--dt-control) w-full rounded-(--ft-field-radius) ps-8 text-sm"
          />
        </label>
        <Btn
          variant="ghost"
          className="h-(--dt-control)!"
          onClick={() => {
            setApplied(current.applied)
            setAdded([])
            t.setQuery('')
            setFiltering(false)
          }}
        >
          Cancel
        </Btn>
        {current.custom ? (
          <Btn
            variant="primary"
            className="h-(--dt-control)!"
            disabled={!changed}
            onClick={() => {
              setViews((vs) => vs.map((v) => (v.name === current.name ? { ...v, applied } : v)))
              setFiltering(false)
              t.notify(`View "${current.name}" updated`)
            }}
          >
            Save
          </Btn>
        ) : (
          <NameView title="Save view as" taken={views.map((v) => v.name)} disabled={!changed} onSave={(name) => addView(name, applied)} className={btn('primary', 'md', 'h-(--dt-control)!')}>
            Save as
          </NameView>
        )}
        {sortBtn}
      </div>
      <div data-part="Filter pills" className="flex flex-wrap items-center gap-2 px-2 pb-2">
        {shownFacets.map((f) => (
          <Pill
            key={f.key}
            facet={f}
            values={applied[f.key] ?? []}
            open={openPill === f.key}
            onOpen={(o) => setOpenPill(o ? f.key : null)}
            onChange={(v) => setApplied((a) => ({ ...a, [f.key]: v }))}
            onRemove={
              applied[f.key]?.length || !f.pinned
                ? () => {
                    setApplied(({ [f.key]: _gone, ...rest }) => rest)
                    setAdded((x) => x.filter((k) => k !== f.key))
                  }
                : undefined
            }
          />
        ))}
        {FACETS.some((f) => !shownFacets.includes(f)) && (
          <Menu
            onAction={(k: string) => {
              setAdded((x) => [...x, k])
              requestAnimationFrame(() => setOpenPill(k))
            }}
          >
            <MenuTrigger data-nav-plain="" className={btn('ghost', 'sm', 'h-7!')}>
              Add filter
              <I name="plus" size={14} />
            </MenuTrigger>
            <MenuContent align="start" className="min-w-48">
              {FACETS.filter((f) => !shownFacets.includes(f)).map((f) => (
                <MenuItem key={f.key} value={f.key}>
                  {f.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
        {(Object.keys(clean(applied)).length > 0 || added.length > 0 || !!t.query) && (
          <Button
            data-nav-plain=""
            onClick={() => {
              setApplied({})
              setAdded([])
              t.setQuery('')
            }}
            className="inline-flex! h-7! items-center rounded-(--radius-sm) border-0! bg-transparent px-1.5! text-xs font-medium text-(--ft-link) hover:underline"
          >
            Clear all
          </Button>
        )}
      </div>
    </div>
  )
}

export function ShopifyAdminTable({ state }: P) {
  const [views, setViews] = useState(VIEWS)
  const [view, setView] = useState('All')
  const [applied, setApplied] = useState<Applied>({})
  const where = useCallback((r: Row) => Object.entries(applied).every(([k, v]) => !v.length || v.includes(String(r[k]))), [applied])
  // The page header's buttons act on the table inside the card.
  const api = useRef<TableApi | null>(null)
  return (
    <div data-skin="shopify" className="flex h-full w-full flex-col gap-3 bg-(--paper) p-4">
      <header className="flex shrink-0 flex-wrap items-center gap-2">
        <h2 className="me-auto text-xl font-bold text-(--ink)">Orders</h2>
        <Btn
          icon="download"
          onClick={() => {
            const t = api.current
            if (!t) return
            downloadCsv('orders.csv', t.shown, orderCols)
            t.notify(`Exported ${t.shown.length} orders as CSV`)
          }}
        >
          Export
        </Btn>
        <Btn
          variant="primary"
          onClick={() => {
            const t = api.current
            if (!t) return
            const n = Math.max(...t.data.map((r) => Number(String(r.order).slice(1)))) + 1
            t.add({ id: `o-new-${n}`, order: `#${n}`, date: 'Today at 9:00 am', customer: 'No customer', channel: 'Online Store', total: '$0.00', payment: 'Payment pending', fulfillment: 'Unfulfilled', items: '0 items', delivery: 'Standard' })
            // Back to All, newest first, so the new order is the top row.
            setView('All')
            setApplied({})
            t.setQuery('')
            t.setSort({ key: 'order', dir: 'descending' })
            t.setPage(1)
            t.notify(`Draft order #${n} created`)
          }}
        >
          Create order
        </Btn>
      </header>
      <DataTable
        toolbar={DataTableToolbar}
        label="Orders"
        top={(t) => {
          api.current = t
          return <IndexFilters t={t} views={views} setViews={setViews} view={view} setView={setView} applied={applied} setApplied={setApplied} />
        }}
        columns={orderCols}
        rows={orders}
        where={where}
        initialSort={{ key: 'order', dir: 'descending' }}
        state={state}
        batch={['Mark as fulfilled', 'Capture payment', 'Archive']}
        noun={['order', 'orders']}
        onAction={(a, ids, t) => {
          const n = `${ids.length} order${ids.length === 1 ? '' : 's'}`
          if (a === 'Mark as fulfilled') t.update(ids, { fulfillment: 'Fulfilled' })
          else if (a === 'Capture payment') t.update(ids, { payment: 'Paid' })
          else return
          t.setSelected([])
          return `${n} ${a === 'Mark as fulfilled' ? 'marked as fulfilled' : 'paid'}`
        }}
        select
        rowLink
        stack={DataTableStack}
        pager={PagerSimple}
        pageSize={15}
        empty="No orders match these filters."
        // Bulk actions sit on a light bar with outlined buttons, not a dark strip.
        className="rounded-(--radius) border border-(--line) shadow-sm [--dt-batch:var(--dt-head-bg)] [--dt-batch-hover:var(--muted)] [--dt-batch-ink:var(--ink)]"
      />
    </div>
  )
}
