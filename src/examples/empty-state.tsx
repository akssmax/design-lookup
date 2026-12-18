import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Badge, Btn, I, IconBtn, btn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { NavLink, OrgMark } from './_shell'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'
import { SortHeader } from './components/SortHeader'
import './skins/shopify.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

/** Neutral spot illustration: a tilted card behind a front card and a round badge. No brand art. */
function Illus({ icon, size = 'md', className }: { icon: IconName; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const box = { sm: 'h-16 w-20', md: 'h-20 w-24', lg: 'h-20 w-24 @lg:h-28 @lg:w-36' }[size]
  return (
    <div data-part="Illustration" aria-hidden="true" className={cx('relative shrink-0', box, className)}>
      <div className="absolute inset-x-3 top-1 bottom-3 -rotate-6 rounded-(--radius) border border-line bg-muted" />
      <div className="absolute inset-x-2 top-2 bottom-2 flex flex-col gap-1.5 rounded-(--radius) border border-line-strong bg-surface p-2.5">
        <span className="h-1.5 w-1/2 rounded-full bg-line-strong" />
        <span className="h-1.5 w-3/4 rounded-full bg-line" />
        <span className="h-1.5 w-2/3 rounded-full bg-line" />
      </div>
      <div className="absolute -end-1 bottom-0 grid size-9 place-items-center rounded-full border-2 border-(--surface) bg-accent-soft text-ink">
        <I name={icon} size={18} />
      </div>
    </div>
  )
}

/** Left nav + header + body. The header and nav are the context frame that stays visible. */
function AppFrame({
  nav,
  header,
  children,
  part = 'Context frame',
}: {
  nav?: ReactNode
  header: ReactNode
  children: ReactNode
  part?: string
}) {
  return (
    <div className="flex h-full min-h-0 bg-surface">
      {nav && (
        <nav aria-label="Main" className="hidden w-48 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @md:flex">
          {nav}
        </nav>
      )}
      <main className="flex min-w-0 flex-1 flex-col">
        <div data-part={part} className="shrink-0 border-b border-line">
          {header}
        </div>
        <div className="min-h-0 flex-1 overflow-auto">{children}</div>
      </main>
    </div>
  )
}

function Workspace({ name = 'Northwind' }: { name?: string }) {
  return (
    <div className="flex h-9 items-center gap-2 px-2">
      <OrgMark name={name} />
      <span className="truncate text-sm font-semibold">{name}</span>
    </div>
  )
}

function Centered({ children, className }: { children: ReactNode; className?: string }) {
  // data-part-also: the card thumbnail zooms onto the message (meta `subject`); not an anatomy name
  return (
    <div data-part-also="Empty message" className={cx('mx-auto flex max-w-sm flex-col items-center px-4 py-8 text-center', className)}>
      {children}
    </div>
  )
}

const Headline = ({ children, as: As = 'h3' }: { children: ReactNode; as?: 'h2' | 'h3' }) => (
  <As data-part="Headline" className="mt-4 text-lg font-semibold text-ink">
    {children}
  </As>
)
const Explain = ({ children }: { children: ReactNode }) => (
  <p data-part="Explanation" className="mt-1.5 text-sm text-ink-2">
    {children}
  </p>
)

/* ── Variations ───────────────────────────────────────────────────────── */

const TEMPLATES: [IconName, string, string][] = [
  ['flag', 'Product launch', '14 tasks'],
  ['timeline', 'Sprint plan', '9 tasks'],
  ['users', 'Client onboarding', '11 tasks'],
]

/** Variation: First run. A new workspace with one clear way to start. */
export function FirstRun() {
  const [projects, setProjects] = useState<string[]>([])
  return (
    <AppFrame
      nav={
        <>
          <Workspace />
          <NavLink icon="home" label="Home" />
          <NavLink icon="layers" label="Projects" active />
          <NavLink icon="chart" label="Reports" />
          <NavLink icon="settings" label="Settings" />
        </>
      }
      header={
        <div className="flex h-11 items-center gap-2 px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Projects</h2>
          {projects.length > 0 && (
            <Btn size="sm" variant="ghost" icon="refresh" onClick={() => setProjects([])}>
              Start over
            </Btn>
          )}
        </div>
      }
    >
      {projects.length ? (
        <ul className="divide-y divide-line">
          {projects.map((p) => (
            <li key={p} className="flex h-10 items-center gap-2.5 px-4 text-sm">
              <I name="layers" size={15} className="text-ink-3" />
              <span className="min-w-0 flex-1 truncate font-medium">{p}</span>
              <Badge tone="soft" icon="circle">
                Just created
              </Badge>
              <Ava name="Maya Chen" size="xs" />
            </li>
          ))}
        </ul>
      ) : (
        <Centered className="max-w-xl py-5">
          <Illus icon="plus" />
          <Headline>Create your first project</Headline>
          <Explain>A project keeps the tasks, files and people for one goal together. Start blank or bring work over from another tool.</Explain>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Btn variant="primary" icon="plus" data-part="Primary action" onClick={() => setProjects(['Untitled project'])}>
              New project
            </Btn>
            <Btn data-part="Secondary action" icon="upload">
              Import from CSV
            </Btn>
          </div>
          <div className="mt-5 w-full">
            <p className="text-xs font-medium text-ink-3">Or start from a template</p>
            <div className="mt-2 grid grid-cols-1 gap-2 @sm:grid-cols-3">
              {TEMPLATES.map(([icon, name, meta]) => (
                <a
                  key={name}
                  href="#"
                  onClick={(e) => {
                    prevent(e)
                    setProjects([name])
                  }}
                  className="flex items-center gap-2 rounded-(--radius-sm) border border-line px-2.5 py-2 text-start text-ink no-underline hover:bg-muted"
                >
                  <I name={icon} size={16} className="text-ink-2" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{name}</span>
                    <span className="block text-xs text-ink-3">{meta}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Centered>
      )}
    </AppFrame>
  )
}

const INVOICES: Row[] = [
  { id: 'INV-2041', customer: 'Globex', amount: '$4,800.00', status: 'Overdue', due: 'Dec 2' },
  { id: 'INV-2040', customer: 'Initech', amount: '$1,250.00', status: 'Paid', due: 'Dec 5' },
  { id: 'INV-2039', customer: 'Acme Labs', amount: '$12,400.00', status: 'Open', due: 'Dec 20' },
  { id: 'INV-2038', customer: 'Globex', amount: '$980.00', status: 'Paid', due: 'Nov 28' },
  { id: 'INV-2037', customer: 'Umbrella Co', amount: '$3,150.00', status: 'Overdue', due: 'Nov 30' },
  { id: 'INV-2036', customer: 'Hooli', amount: '$7,600.00', status: 'Open', due: 'Dec 22' },
  { id: 'INV-2035', customer: 'Initech', amount: '$2,040.00', status: 'Paid', due: 'Nov 21' },
  { id: 'INV-2034', customer: 'Acme Labs', amount: '$5,500.00', status: 'Open', due: 'Dec 29' },
]

const INVOICE_COLS = ['id', 'customer', 'amount', 'status', 'due'].map((key) => ({ key }))
const INVOICE_SEARCH = ['id', 'customer']
const INVOICE_LABEL: Record<string, string> = { status: 'Status', customer: 'Customer' }
const START = { status: ['Overdue'], customer: ['Globex'] }

function FilterChip({ label, value, onRemove }: { label: string; value: string; onRemove: () => void }) {
  return (
    <span className="inline-flex h-7 max-w-full items-center gap-1 rounded-full border border-line-strong bg-surface ps-2.5 pe-0.5 text-xs">
      <span className="shrink-0 text-ink-3">{label}:</span>
      <span title={value} className="min-w-0 truncate font-medium">
        {value}
      </span>
      <IconBtn size="sm" icon="x" label={`Remove ${label} filter`} className="size-6 shrink-0 rounded-full" onClick={onRemove} />
    </span>
  )
}

/** Variation: No results. The table chrome stays; the empty body says what to change. */
export function NoResults() {
  const t = useExampleTable(INVOICES, { columns: INVOICE_COLS, searchKeys: INVOICE_SEARCH, filter: START, query: 'retainer' })
  const chips = Object.entries(t.filters).flatMap(([key, vals]) => vals.map((value) => ({ key, label: INVOICE_LABEL[key] ?? key, value })))
  const q = t.query.trim()
  return (
    <AppFrame
      header={
        <div className="flex flex-col gap-2 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Invoices</h2>
            <span aria-live="polite" className="text-xs text-ink-3">
              {t.shown.length} of {t.data.length}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full @sm:w-56">
              <I name="search" size={14} className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-ink-3" />
              <Input aria-label="Search invoices" value={t.query} onValueChange={t.setQuery} placeholder="Search invoices" className="h-7 ps-8 text-sm" />
            </div>
            {chips.map((f) => (
              <FilterChip key={f.key + f.value} label={f.label} value={f.value} onRemove={() => t.toggleFilter(f.key, f.value, false)} />
            ))}
          </div>
        </div>
      }
    >
      <table className="w-full table-fixed text-sm">
        <thead className="text-xs text-ink-3">
          <tr className="h-8 border-b border-line text-start">
            <SortHeader t={t} k="id" label="Invoice" className="w-24 px-4 font-medium" />
            <SortHeader t={t} k="customer" label="Customer" className="px-2 font-medium" />
            <SortHeader t={t} k="amount" label="Amount" align="end" className="hidden w-24 px-2 font-medium @sm:table-cell" />
            <SortHeader t={t} k="status" label="Status" className="w-20 px-2 font-medium" />
            <SortHeader t={t} k="due" label="Due" align="end" className="hidden w-16 px-4 font-medium @md:table-cell" />
          </tr>
        </thead>
        <tbody>
          {t.shown.map((r) => (
            <tr key={r.id} className="h-9 border-b border-line">
              <td className="px-4 text-xs tabular-nums text-ink-2">{r.id}</td>
              <td className="truncate px-2">{r.customer}</td>
              <td className="hidden px-2 text-end tabular-nums @sm:table-cell">{r.amount}</td>
              <td className="px-2">
                <span className={cx('inline-flex items-center gap-1 text-xs', r.status === 'Overdue' && 'font-semibold')}>
                  <I name={r.status === 'Paid' ? 'checkCircle' : r.status === 'Overdue' ? 'alert' : 'circle'} size={12} />
                  {r.status}
                </span>
              </td>
              <td className="hidden px-4 text-end text-xs text-ink-3 @md:table-cell">{r.due}</td>
            </tr>
          ))}
          {!t.shown.length && (
            <tr>
              <td colSpan={5}>
                <Centered className="py-6">
                  <Illus icon="search" size="sm" />
                  <Headline>No invoices match</Headline>
                  <Explain>
                    Nothing fits {q && <>“{q}” with </>}
                    {chips.map((f) => `${f.label}: ${f.value}`).join(' and ') || 'this search'}. Remove a filter or search for something else.
                  </Explain>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <Btn variant="solid" data-part="Primary action" onClick={t.clearAll}>
                      Clear search and filters
                    </Btn>
                    {q && (
                      <Btn variant="ghost" data-part="Secondary action" onClick={() => t.setQuery('')}>
                        Clear search only
                      </Btn>
                    )}
                  </div>
                </Centered>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </AppFrame>
  )
}

const UNASSIGNED = [
  { who: 'Ines Duarte', subject: 'Refund for a double charge', when: '4m' },
  { who: 'Kofi Mensah', subject: 'Cannot add a second admin', when: '18m' },
  { who: 'Hana Sato', subject: 'Export stuck at 90%', when: '1h' },
  { who: 'Luca Bianchi', subject: 'Change billing email', when: '2h' },
]

/** Variation: All done. A cleared queue says so calmly and points to where work may be. */
export function AllDone() {
  const [tab, setTab] = useState<string | null>('mine')
  return (
    <AppFrame
      nav={
        <>
          <Workspace />
          <NavLink icon="inbox" label="Conversations" active count={0} />
          <NavLink icon="users" label="Customers" />
          <NavLink icon="doc" label="Saved replies" />
          <NavLink icon="chart" label="Reports" />
        </>
      }
      header={<h2 className="flex h-11 items-center px-4 text-sm font-semibold">Conversations</h2>}
    >
      <Tabs value={tab} onValueChange={setTab} className="h-full">
        <TabsList aria-label="Queues" className="px-2">
          <TabsTab value="mine" className="h-9 text-sm">
            Mine <span className="text-xs tabular-nums text-ink-3">0</span>
          </TabsTab>
          <TabsTab value="unassigned" className="h-9 text-sm">
            Unassigned <span className="text-xs tabular-nums text-ink-3">{UNASSIGNED.length}</span>
          </TabsTab>
        </TabsList>
        <TabsPanel value="mine" className="pt-0!">
          <Centered className="py-10">
            <Illus icon="check" />
            <Headline>You’re all caught up</Headline>
            <Explain>Every conversation assigned to you is closed. New ones will appear here as customers write in.</Explain>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Btn data-part="Primary action" onClick={() => setTab('unassigned')}>
                Pick up from Unassigned
              </Btn>
            </div>
            <p className="mt-4 text-xs text-ink-3">Queue cleared at 4:12 PM</p>
          </Centered>
        </TabsPanel>
        <TabsPanel value="unassigned" className="pt-0!">
          <ul className="divide-y divide-line">
            {UNASSIGNED.map((c) => (
              <li key={c.subject} className="flex h-11 items-center gap-2.5 px-4 text-sm">
                <Ava name={c.who} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{c.who}</span>
                  <span className="block truncate text-xs text-ink-2">{c.subject}</span>
                </span>
                <span className="text-xs text-ink-3">{c.when}</span>
              </li>
            ))}
          </ul>
        </TabsPanel>
      </Tabs>
    </AppFrame>
  )
}

function RequestAccess({ owner, label = 'Request access' }: { owner: string; label?: string }) {
  const [sent, setSent] = useState(false)
  return sent ? (
    <p role="status" className="mt-4 flex items-center gap-2 rounded-(--radius-sm) bg-muted px-3 py-2 text-sm text-ink">
      <I name="checkCircle" size={16} />
      Request sent. We’ll email you when {owner.split(' ')[0]} replies.
    </p>
  ) : (
    <div className="mt-4 flex justify-center">
      <Btn variant="primary" icon="send" data-part="Primary action" onClick={() => setSent(true)}>
        {label}
      </Btn>
    </div>
  )
}

/** Variation: No access. The item exists; say who can grant access and offer one way to ask. */
export function NoAccess() {
  return (
    <AppFrame
      nav={
        <>
          <Workspace />
          <NavLink icon="home" label="Home" />
          <NavLink icon="chart" label="Reports" active />
          <NavLink icon="folder" label="Shared with me" />
        </>
      }
      header={
        <div className="flex h-11 items-center gap-1.5 px-4 text-sm text-ink-3">
          <a href="#" onClick={prevent} className="text-ink-2 no-underline hover:underline">
            Finance
          </a>
          <I name="chevronRight" size={12} />
          <a href="#" onClick={prevent} className="text-ink-2 no-underline hover:underline">
            Reports
          </a>
          <I name="chevronRight" size={12} />
          <span className="flex items-center gap-1 truncate font-semibold text-ink">
            <I name="lock" size={13} /> Q4 board pack
          </span>
        </div>
      }
    >
      <Centered className="py-10">
        <Illus icon="lock" />
        <Headline>You need access to this report</Headline>
        <Explain>Q4 board pack is shared with the Finance team only. Its owner can add you.</Explain>
        <div className="mt-3 flex items-center gap-2 rounded-(--radius-sm) border border-line px-3 py-2 text-start">
          <Ava name="Aiko Tanaka" size="sm" />
          <span className="text-sm">
            <span className="block font-medium">Aiko Tanaka</span>
            <span className="block text-xs text-ink-3">Owner · Finance</span>
          </span>
        </div>
        <RequestAccess owner="Aiko Tanaka" />
        <p className="mt-3 text-xs text-ink-3">
          Signed in as maya@northwind.io ·{' '}
          <a href="#" onClick={prevent} data-part="Secondary action" className="text-ink-2">
            Switch account
          </a>
        </p>
      </Centered>
    </AppFrame>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in the Shopify admin: a centred empty state inside the page's card, header kept above. */
export function ShopifyAdminEmptyState() {
  return (
    <div data-skin="shopify" className="contents">
    <AppFrame
      nav={
        <>
          <Workspace name="Fernhill" />
          <NavLink icon="home" label="Home" />
          <NavLink icon="cart" label="Orders" count={12} />
          <NavLink icon="tag" label="Products" active />
          <NavLink icon="users" label="Customers" />
          <NavLink icon="chart" label="Analytics" />
        </>
      }
      header={
        <div className="flex h-12 items-center gap-2 bg-paper px-4">
          <h2 className="min-w-0 flex-1 truncate text-base font-semibold">Products</h2>
          <Btn size="sm" variant="ghost" className="hidden @sm:inline-flex">
            Export
          </Btn>
          <Btn size="sm" variant="ghost">
            Import
          </Btn>
        </div>
      }
    >
      <div className="h-full bg-paper p-4 pt-0">
        <div className="rounded-(--radius) border border-line bg-surface">
          <Tabs defaultValue="All">
            <TabsList aria-label="Product status" className="flex h-9 items-center gap-1 border-b border-line px-2 text-xs">
              {['All', 'Active', 'Draft', 'Archived'].map((t) => (
                <TabsTab key={t} value={t} data-nav-plain="" className="h-6! rounded-(--radius-sm) px-2! text-xs text-ink-3 hover:bg-muted data-selected:bg-muted data-selected:font-semibold data-selected:text-ink">
                  {t}
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
          <Centered className="py-8">
            <Illus icon="tag" size="lg" />
            <Headline>Add your first product</Headline>
            <Explain>Start with one item you sell. You can add photos, prices and stock now or later.</Explain>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Btn data-part="Secondary action">Import products</Btn>
              <Btn variant="solid" icon="plus" data-part="Primary action">
                Add product
              </Btn>
            </div>
          </Centered>
        </div>
      </div>
    </AppFrame>
    </div>
  )
}

/** Pattern as seen in Carbon: a positive first step that points at the real toolbar button. */
export function CarbonFirstUse() {
  const addRef = useRef<HTMLButtonElement>(null)
  const [hint, setHint] = useState(false)
  return (
    <AppFrame
      nav={
        <>
          <Workspace name="Acme Data" />
          <NavLink icon="layers" label="Catalog" active />
          <NavLink icon="git" label="Pipelines" />
          <NavLink icon="shield" label="Governance" />
        </>
      }
      header={
        <>
          <h2 className="flex h-11 items-center px-4 text-sm font-semibold">Data assets</h2>
          <div className="flex h-11 items-center gap-1 border-t border-line bg-muted px-2">
            <div className="relative min-w-0 flex-1">
              <I name="search" size={14} className="pointer-events-none absolute start-2 top-1/2 -translate-y-1/2 text-ink-3" />
              <Input aria-label="Search data assets" placeholder="Search data assets" disabled className="h-8 border-transparent bg-transparent ps-8 text-sm" />
            </div>
            <IconBtn icon="filter" label="Filter" disabled />
            <Btn
              ref={addRef}
              variant="primary"
              icon="plus"
              data-part="Primary action"
              onBlur={() => setHint(false)}
              className={cx('rounded-none', hint && 'outline-2 outline-offset-2 outline-(--focus)')}
            >
              Add data asset
            </Btn>
          </div>
        </>
      }
    >
      <div className="flex flex-col items-start gap-0 px-6 py-8 @md:px-10">
        <Illus icon="box" size="sm" />
        <Headline>Start by adding data assets</Headline>
        <p data-part="Explanation" className="mt-1.5 max-w-md text-sm text-ink-2">
          Use <span className="inline-flex items-center gap-1 rounded-(--radius-sm) bg-accent px-1.5 text-xs font-medium text-(--accent-ink)"><I name="plus" size={12} />Add data asset</span> in the toolbar above to connect a table, a file or an API. Assets you add are listed here with owners and freshness.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <a
            href="#"
            onClick={(e) => {
              prevent(e)
              setHint(true)
              addRef.current?.focus()
            }}
            className="inline-flex items-center gap-1 text-ink"
          >
            <I name="arrowUp" size={14} /> Show me the button
          </a>
          <a href="#" onClick={prevent} data-part="Secondary action" className="inline-flex items-center gap-1 text-ink-2">
            Learn about data assets <I name="arrowRight" size={14} />
          </a>
        </div>
      </div>
    </AppFrame>
  )
}

const ORDERS = [
  { id: '4500018231', supplier: 'Halvorsen Metals', status: 'Released', total: '€18,420.00' },
  { id: '4500018230', supplier: 'Brightline Plastics', status: 'Blocked', total: '€6,075.50' },
  { id: '4500018226', supplier: 'Halvorsen Metals', status: 'In approval', total: '€2,310.00' },
  { id: '4500018219', supplier: 'Okoro Logistics', status: 'Released', total: '€940.00' },
  { id: '4500018214', supplier: 'Brightline Plastics', status: 'Released', total: '€11,800.00' },
]

/** Pattern as seen in SAP Fiori: an illustrated no-results message in the table area of a list report. */
export function FioriIllustratedNoResults() {
  const [supplier, setSupplier] = useState('Nordvik')
  const [status, setStatus] = useState('Blocked')
  const [fields, setFields] = useState(['Supplier', 'Status'])
  const has = (f: string) => fields.includes(f)
  const rows = ORDERS.filter(
    (o) =>
      (!has('Supplier') || o.supplier.toLowerCase().includes(supplier.trim().toLowerCase())) &&
      (!has('Status') || o.status.toLowerCase().includes(status.trim().toLowerCase())),
  )
  return (
    <AppFrame
      header={
        <div className="flex flex-col gap-2 bg-paper px-4 py-3">
          <h2 className="text-base font-semibold">Manage purchase orders</h2>
          <div className="grid grid-cols-2 gap-2 @md:grid-cols-3 @md:items-end">
            {has('Supplier') && (
              <label className="flex flex-col gap-1 text-xs text-ink-2">
                Supplier
                <Input value={supplier} onValueChange={setSupplier} className="h-7 text-sm" />
              </label>
            )}
            {has('Status') && (
              <label className="flex flex-col gap-1 text-xs text-ink-2">
                Status
                <Input value={status} onValueChange={setStatus} className="h-7 text-sm" />
              </label>
            )}
            <div className="col-span-2 flex gap-2 @md:col-span-1">
              <Menu onCheckedChange={(on, d) => setFields((f) => (on ? [...f, String(d.value)] : f.filter((x) => x !== d.value)))}>
                <MenuTrigger className={btn('ghost', 'sm')}>Adapt filters{fields.length < 2 && ` (${fields.length})`}</MenuTrigger>
                <MenuContent className="min-w-44">
                  {['Supplier', 'Status'].map((f) => (
                    <MenuCheckboxItem key={f} value={f} checked={has(f)}>
                      <MenuItemIndicator keepMounted>
                        <I name="check" size={14} />
                      </MenuItemIndicator>
                      {f}
                    </MenuCheckboxItem>
                  ))}
                </MenuContent>
              </Menu>
            </div>
          </div>
        </div>
      }
    >
      <div className="flex h-9 items-center gap-2 border-b border-line px-4 text-sm font-semibold">
        Purchase orders ({rows.length})
      </div>
      {rows.length ? (
        <ul className="divide-y divide-line text-sm">
          {rows.map((o) => (
            <li key={o.id} className="flex h-9 items-center gap-3 px-4">
              <span className="w-24 shrink-0 text-xs tabular-nums text-ink-2">{o.id}</span>
              <span className="min-w-0 flex-1 truncate">{o.supplier}</span>
              <span className="hidden text-xs text-ink-2 @sm:inline">{o.status}</span>
              <span className="w-24 text-end tabular-nums">{o.total}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center px-4 py-6 text-center @lg:py-8">
          <Illus icon="search" size="lg" />
          <Headline>No results found</Headline>
          <Explain>No purchase orders fit these filter values. Try a different supplier or status.</Explain>
          <div className="mt-4 flex justify-center">
            <Btn
              data-part="Primary action"
              onClick={() => {
                setSupplier('')
                setStatus('')
              }}
            >
              Clear filters
            </Btn>
          </div>
        </div>
      )}
    </AppFrame>
  )
}

const DONE = [
  { repo: 'northwind/web', title: 'Fix flaky checkout test', kind: 'git' as IconName, why: 'Review requested', when: '2h' },
  { repo: 'northwind/api', title: 'Rate-limit webhook retries', kind: 'circleDot' as IconName, why: 'Mentioned', when: '5h' },
  { repo: 'northwind/web', title: 'Bump router to 1.9', kind: 'git' as IconName, why: 'Author', when: 'Yesterday' },
  { repo: 'northwind/infra', title: 'Rotate staging certificates', kind: 'circleDot' as IconName, why: 'Assigned', when: 'Dec 14' },
]

/** Pattern as seen in Primer: a blankslate that says the inbox is empty for now, not broken. */
export function PrimerBlankslateNotifications() {
  const [view, setView] = useState('Inbox')
  return (
    <AppFrame
      nav={
        <>
          {[
            ['inbox', 'Inbox', 0],
            ['bookmark', 'Saved', 0],
            ['check', 'Done', DONE.length],
          ].map(([icon, label, n]) => (
            <NavLink key={label} icon={icon as IconName} label={label as string} count={n as number} active={view === label} onSelect={setView} />
          ))}
          <div className="px-2 pt-3 pb-1 text-xs font-medium text-ink-3">Filters</div>
          <NavLink icon="user" label="Assigned" />
          <NavLink icon="at" label="Mentioned" />
          <NavLink icon="eye" label="Review requested" />
        </>
      }
      header={
        <div className="flex h-11 items-center gap-2 px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{view}</h2>
          {/* design-lint-ignore the filter query is code */}
          <span className="hidden rounded-(--radius-sm) border border-line px-2 py-1 font-mono text-xs text-ink-3 @sm:inline">is:{view === 'Done' ? 'done' : 'unread'}</span>
        </div>
      }
    >
      {view === 'Done' ? (
        <ul className="divide-y divide-line text-sm">
          {DONE.map((n) => (
            <li key={n.title} className="flex h-11 items-center gap-2.5 px-4">
              <I name={n.kind} size={15} className="text-ink-3" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs text-ink-3">{n.repo}</span>
                <span className="block truncate text-ink-2">{n.title}</span>
              </span>
              <span className="hidden text-xs text-ink-3 @md:inline">{n.why}</span>
              <span className="w-16 text-end text-xs text-ink-3">{n.when}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-4">
          <div className="flex flex-col items-center rounded-(--radius) border border-line px-4 py-10 text-center">
            <span data-part="Illustration" aria-hidden="true" className="text-ink-3">
              <I name={view === 'Saved' ? 'bookmark' : 'inbox'} size={32} />
            </span>
            <Headline>{view === 'Saved' ? 'Nothing saved yet' : 'Inbox is empty for now'}</Headline>
            <Explain>
              {view === 'Saved'
                ? 'Save a notification to keep it here after you mark it done.'
                : 'You’ve read every update. New activity on repositories you watch will show up here.'}
            </Explain>
            <a href="#" onClick={prevent} data-part="Primary action" className="mt-4 text-sm text-ink">
              Manage watched repositories
            </a>
          </div>
        </div>
      )}
    </AppFrame>
  )
}

/** Pattern as seen in Atlassian: a work item you can't open, with a lock, who to ask, and Request access. */
export function AtlassianNoAccess() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <OrgMark name="Northwind" />
        <nav aria-label="Main" className="hidden gap-1 text-sm text-ink-2 @md:flex">
          {['Your work', 'Projects', 'Filters'].map((l) => (
            <a
              key={l}
              href="#"
              onClick={prevent}
              aria-current={l === 'Projects' ? 'page' : undefined}
              data-active={l === 'Projects' ? '' : undefined}
              className="rounded-(--radius-sm) px-2 py-1 text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
            >
              {l}
            </a>
          ))}
        </nav>
        <span className="flex-1" />
        <IconBtn icon="bell" label="Notifications" />
        <Ava name="Sam Okafor" size="sm" />
      </header>
      <div data-part="Context frame" className="flex h-10 shrink-0 items-center gap-1.5 px-6 text-sm text-ink-3">
        <a href="#" onClick={prevent} className="text-ink-2 no-underline hover:underline">
          Projects
        </a>
        <I name="chevronRight" size={12} />
        <a href="#" onClick={prevent} className="text-ink-2 no-underline hover:underline">
          Platform
        </a>
        <I name="chevronRight" size={12} />
        <span className="text-xs tabular-nums">PLAT-1290</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <Centered className="py-6">
          <Illus icon="lock" size="lg" />
          <Headline as="h2">You don’t have access to this work item</Headline>
          <Explain>It belongs to the Platform project, which you aren’t a member of. A project admin can add you.</Explain>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-2">
            <Ava name="Jonas Weber" size="xs" /> Project admin: <span className="font-medium text-ink">Jonas Weber</span>
          </p>
          <RequestAccess owner="Jonas Weber" />
          <a href="#" onClick={prevent} className="mt-3 text-xs text-ink-2">
            Back to your work
          </a>
        </Centered>
      </div>
    </div>
  )
}
