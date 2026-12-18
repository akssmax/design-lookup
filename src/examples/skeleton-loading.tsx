import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { createColumnHelper, tableFeatures, useTable } from '@tanstack/react-table'
import { Ava, Badge, Btn, Card, I, IconBtn, PEOPLE, Spark, cx } from './_kit'
import type { IconName } from './_kit'
import { NavLink, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

/**
 * One wave for every placeholder. `background-attachment: fixed` ties the gradient to the viewport,
 * so all bars on the page shimmer in sync instead of each running its own wave.
 */
const SHIMMER_CSS = `@keyframes dl-skeleton-wave{from{background-position:100% 0}to{background-position:-100% 0}}
.dl-skeleton{background:linear-gradient(90deg,var(--muted) 35%,var(--line-strong) 50%,var(--muted) 65%) 0 0/200% 100% fixed;animation:dl-skeleton-wave 1.8s linear infinite}
@media (prefers-reduced-motion:reduce){.dl-skeleton{animation:none;background:var(--muted)}}`

function ShimmerStyle() {
  return (
    <style href="dl-skeleton" precedence="default">
      {SHIMMER_CSS}
    </style>
  )
}

/** A grey placeholder. `part` sets its anatomy name; `still` drops the wave. */
function Bone({ className, part = 'Text bars', still }: { className?: string; part?: string; still?: boolean }) {
  return <span aria-hidden="true" data-part={part} data-part-also={still ? undefined : 'Shimmer'} className={cx('block rounded-(--radius-sm)', still ? 'bg-muted' : 'dl-skeleton', className)} />
}

/** Loading for `ms`, then loaded. `replay()` starts over. */
function useLoad(ms = 1800) {
  const [run, setRun] = useState(0)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), ms)
    return () => clearTimeout(t)
  }, [run, ms])
  return { loading, replay: () => setRun((r) => r + 1) }
}

function Replay({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <Btn size="sm" variant="ghost" icon="refresh" onClick={onClick} disabled={disabled}>
      Replay
    </Btn>
  )
}

const SrStatus = ({ loading, what }: { loading: boolean; what: string }) => (
  <span role="status" className="sr-only">
    {loading ? `Loading ${what}…` : `${what} loaded`}
  </span>
)

/* ── Variations ───────────────────────────────────────────────────────── */

const POSTS = [
  { who: 'Maya Chen', role: 'Product designer', when: '12m', text: 'Shared the new checkout flow for review. Two open questions on the coupon step are pinned in the file.', media: true },
  { who: 'Jonas Weber', role: 'Engineering lead', when: '1h', text: 'Release 4.12 is on staging. Please try SSO with an expired session before 3 PM.', media: false },
  { who: 'Aiko Tanaka', role: 'Data analyst', when: '3h', text: 'Weekly retention is up 2.1 points since the onboarding checklist shipped.', media: true },
]

/** Variation: Content-shaped skeleton. Placeholders echo the avatar, name, text and media of each post. */
export function ContentShapedSkeleton() {
  const { loading, replay } = useLoad()
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <ShimmerStyle />
      <header data-part="Real chrome" className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Team updates</h2>
        <Replay onClick={replay} disabled={loading} />
      </header>
      <SrStatus loading={loading} what="updates" />
      <div className="min-h-0 flex-1 overflow-auto" aria-busy={loading}>
        <ul className="mx-auto flex max-w-2xl flex-col gap-3 p-4">
          {POSTS.map((p) => (
            <li key={p.who}>
              <Card className="flex gap-3 p-3">
                {loading ? (
                  <>
                    <Bone part="Media blocks" className="size-9 shrink-0 rounded-full" />
                    <div className="flex min-w-0 flex-1 flex-col gap-2 pt-0.5">
                      <Bone className="h-3 w-40" />
                      <Bone className="h-2.5 w-24" />
                      <Bone className="mt-1 h-2.5 w-full" />
                      <Bone className="h-2.5 w-3/4" />
                      {p.media && <Bone part="Media blocks" className="mt-1 h-20 w-full @md:w-2/3" />}
                    </div>
                  </>
                ) : (
                  <>
                    <Ava name={p.who} size="md" className="size-9" />
                    <div data-part="Loaded content" className="min-w-0 flex-1">
                      <p className="flex items-baseline gap-2 text-sm">
                        <span className="font-semibold">{p.who}</span>
                        <span className="text-xs text-ink-3">{p.when}</span>
                      </p>
                      <p className="text-xs text-ink-3">{p.role}</p>
                      <p className="mt-1.5 text-sm text-ink-2">{p.text}</p>
                      {p.media && (
                        <div className="mt-2 flex h-20 w-full items-center gap-3 rounded-(--radius-sm) border border-line bg-muted px-3 text-ink-2 @md:w-2/3">
                          <I name={p.who === 'Maya Chen' ? 'image' : 'chart'} size={20} />
                          <span className="text-xs">{p.who === 'Maya Chen' ? 'Checkout flow v3 · 6 frames' : 'Retention by week · chart'}</span>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

type InvRow = { id: string; customer: string; amount: string; status: string; due: string }

const ROWS: InvRow[] = [
  { id: 'INV-2041', customer: 'Globex', amount: '$4,800.00', status: 'Overdue', due: 'Dec 2' },
  { id: 'INV-2040', customer: 'Initech', amount: '$1,250.00', status: 'Paid', due: 'Dec 5' },
  { id: 'INV-2039', customer: 'Acme Labs', amount: '$12,400.00', status: 'Open', due: 'Dec 20' },
  { id: 'INV-2038', customer: 'Globex', amount: '$980.00', status: 'Paid', due: 'Nov 28' },
  { id: 'INV-2037', customer: 'Umbrella Co', amount: '$3,150.00', status: 'Overdue', due: 'Nov 30' },
  { id: 'INV-2036', customer: 'Hooli', amount: '$7,600.00', status: 'Open', due: 'Dec 22' },
  { id: 'INV-2035', customer: 'Initech', amount: '$2,040.00', status: 'Paid', due: 'Nov 21' },
  { id: 'INV-2034', customer: 'Acme Labs', amount: '$5,500.00', status: 'Open', due: 'Dec 29' },
  { id: 'INV-2033', customer: 'Stark Freight', amount: '$860.00', status: 'Paid', due: 'Nov 18' },
]
const STATUS_ICON: Record<string, IconName> = { Paid: 'checkCircle', Overdue: 'alert', Open: 'circle' }

const skFeatures = tableFeatures({})
const sk = createColumnHelper<typeof skFeatures, InvRow>()
const SK_COLUMNS = sk.columns([
  sk.accessor('id', { header: 'Invoice', cell: (c) => c.getValue() }),
  sk.accessor('customer', { header: 'Customer', cell: (c) => c.getValue() }),
  sk.accessor('amount', { header: 'Amount', cell: (c) => c.getValue() }),
  sk.accessor('status', {
    header: 'Status',
    cell: (c) => (
      <span className={cx('inline-flex items-center gap-1 text-xs', c.getValue() === 'Overdue' && 'font-semibold')}>
        <I name={STATUS_ICON[c.getValue()]} size={12} /> {c.getValue()}
      </span>
    ),
  }),
  sk.accessor('due', { header: 'Due', cell: (c) => c.getValue() }),
])
/** One class set per column, shared by header and body cells so they line up. */
const SK_CELL: Record<string, string> = {
  id: 'w-24 px-4 text-start',
  customer: 'truncate px-2 text-start',
  amount: 'hidden w-28 px-2 text-end tabular-nums @sm:table-cell',
  status: 'w-24 px-2 text-start',
  due: 'hidden w-20 px-4 text-end @md:table-cell',
}
const SK_BONE: Record<string, string> = { id: 'w-16', customer: 'w-24', amount: 'ms-auto w-20', status: 'w-14', due: 'ms-auto w-10' }

/** Variation: Table skeleton. Toolbar and headers are real; only the cells wait. */
export function TableSkeleton() {
  const { loading, replay } = useLoad()
  const table = useTable({ features: skFeatures, columns: SK_COLUMNS, data: ROWS, getRowId: (r) => r.id })
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <ShimmerStyle />
      <div data-part="Real chrome" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Invoices</h2>
        <IconBtn icon="filter" label="Filter" />
        <IconBtn icon="download" label="Export CSV" />
        <Replay onClick={replay} disabled={loading} />
      </div>
      <SrStatus loading={loading} what="invoices" />
      <div className="min-h-0 flex-1 overflow-auto" aria-busy={loading}>
        <table className="w-full table-fixed text-sm">
          <thead data-part="Real chrome" className="sticky top-0 bg-surface text-xs text-ink-3">
            {table.getHeaderGroups().map((g) => (
              <tr key={g.id} className="h-8 border-b border-line">
                {g.headers.map((h) => (
                  <th key={h.id} scope="col" className={cx('align-middle font-medium', SK_CELL[h.column.id])}>
                    <table.FlexRender header={h} />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, i) => (
              <tr key={row.id} className="h-9 border-b border-line">
                {row.getAllCells().map((cell) => {
                  const id = cell.column.id
                  return loading ? (
                    <td key={cell.id} className={cx('align-middle', SK_CELL[id])}>
                      <Bone className={cx('h-2.5 max-w-full', i % 3 === 1 && id === 'customer' ? 'w-16' : SK_BONE[id])} />
                    </td>
                  ) : (
                    <td
                      key={cell.id}
                      data-part={id === 'id' ? 'Loaded content' : undefined}
                      className={cx('align-middle', SK_CELL[id], id === 'id' && 'font-mono text-xs text-ink-2', id === 'due' && 'text-xs text-ink-3')} // design-lint-ignore identifier set in mono, like code
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const WIDGETS: { title: string; at: number; body: ReactNode; kind: 'stat' | 'chart' | 'list' }[] = [
  { title: 'Monthly revenue', at: 500, kind: 'stat', body: <><p className="text-xl font-semibold tabular-nums">$84,210</p><p className="text-xs text-ink-2">+6.2% vs November</p></> },
  { title: 'New customers', at: 900, kind: 'stat', body: <><p className="text-xl font-semibold tabular-nums">312</p><p className="text-xs text-ink-2">+41 vs November</p></> },
  { title: 'Churn', at: 2600, kind: 'stat', body: <><p className="text-xl font-semibold tabular-nums">1.8%</p><p className="text-xs text-ink-2">−0.3 pts</p></> },
  { title: 'Signups by day', at: 1500, kind: 'chart', body: <Spark data={[14, 18, 12, 22, 25, 19, 28, 31, 27, 35, 33, 38]} kind="bar" className="h-28 text-ink-2" label="Signups by day, trending up" /> },
  { title: 'Plan mix', at: 2100, kind: 'chart', body: <Spark data={[40, 42, 41, 45, 47, 46, 50, 52]} kind="area" className="h-28 text-ink" label="Share of paid plans, rising" /> },
  {
    title: 'Largest open invoices',
    at: 1800,
    kind: 'list',
    body: (
      <ul className="divide-y divide-line">
        {[['Acme Logistics', 'Due Dec 20', '$12,400'], ['Contoso Retail', 'Due Dec 24', '$8,950'], ['Fabrikam Labs', 'Due Jan 3', '$6,120']].map(([who, due, amt]) => (
          <li key={who} className="flex h-9 items-center gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate">{who}</span>
            <span className="text-xs text-ink-3">{due}</span>
            <span className="w-20 text-end tabular-nums">{amt}</span>
          </li>
        ))}
      </ul>
    ),
  },
]

/** Variation: Progressive load. Each panel shows as soon as its own request returns. */
export function ProgressiveLoad() {
  const [run, setRun] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    setElapsed(0)
    const start = Date.now()
    const t = setInterval(() => {
      const e = Date.now() - start
      setElapsed(e)
      if (e > 2800) clearInterval(t)
    }, 100)
    return () => clearInterval(t)
  }, [run])
  const ready = WIDGETS.filter((w) => elapsed >= w.at).length
  const busy = ready < WIDGETS.length
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <ShimmerStyle />
      <nav aria-label="Main" data-part="Real chrome" className="hidden w-44 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @md:flex">
        <div className="flex h-9 items-center gap-2 px-2">
          <OrgMark name="Northwind" />
          <span className="text-sm font-semibold">Northwind</span>
        </div>
        <NavLink icon="home" label="Overview" active />
        <NavLink icon="users" label="Customers" />
        <NavLink icon="card" label="Billing" />
      </nav>
      <main className="flex min-w-0 flex-1 flex-col">
        <div data-part="Real chrome" className="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Overview · December</h2>
          <Progress value={ready} max={WIDGETS.length} getValueLabel={(v) => `${v} of ${WIDGETS.length} panels loaded`} className="hidden w-36 min-w-0 gap-1 @sm:grid">
            <ProgressLabel className="text-xs font-normal text-ink-3">Loading</ProgressLabel>
            <ProgressValue className="text-xs">{() => `${ready}/${WIDGETS.length}`}</ProgressValue>
            <ProgressTrack className="h-1">
              <ProgressIndicator /* design-lint-ignore width animates, no named Tailwind transition for it */ className="transition-[width] duration-200 ease-out" />
            </ProgressTrack>
          </Progress>
          <Replay onClick={() => setRun((r) => r + 1)} disabled={busy} />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-auto p-4 @sm:grid-cols-3">
          {WIDGETS.map((w) => {
            const on = elapsed >= w.at
            return (
              <Card key={w.title} aria-busy={!on} className={cx('flex flex-col gap-2 p-3', w.kind !== 'stat' && '@sm:col-span-3', w.title === 'Signups by day' && '@lg:col-span-2', w.title === 'Plan mix' && '@lg:col-span-1')}>
                <p className="text-xs text-ink-3">{w.title}</p>
                {on ? (
                  <div data-part="Loaded content" className="flex flex-col gap-0.5">
                    {w.body}
                  </div>
                ) : w.kind === 'stat' ? (
                  <div className="flex flex-col gap-2 py-0.5">
                    <Bone className="h-5 w-24" />
                    <Bone className="h-2.5 w-20" />
                  </div>
                ) : w.kind === 'list' ? (
                  <div className="flex flex-col gap-3 py-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Bone className="h-3 flex-1" />
                        <Bone className="h-3 w-16" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <Bone part="Media blocks" className="h-28 w-full" />
                )}
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const COMMENTS = [
  { who: 'Priya Raman', text: 'The coupon field now validates on blur. Can someone check it on a small phone?' },
  { who: 'Tomás Ortega', text: 'Looks good on my side. Shipping it with Friday’s release.' },
  { who: 'Sam Okafor', text: 'Support saw two tickets about this last week, so thanks for the fix.' },
]

/** Pattern as seen in Ant Design: avatar, title bar and paragraph rows with a shorter last row; `active` animates. */
export function AntListSkeleton() {
  const { loading, replay } = useLoad(2000)
  const [active, setActive] = useState(true)
  return (
    <div className="w-full max-w-md">
      <ShimmerStyle />
      <div className="mb-2 flex items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-2">
          <Switch checked={active} onCheckedChange={setActive}>
            <SwitchThumb />
          </Switch>
          Animate
        </label>
        <span className="flex-1" />
        <Replay onClick={replay} disabled={loading} />
      </div>
      <SrStatus loading={loading} what="comments" />
      <ul className="divide-y divide-line rounded-(--radius) border border-line bg-surface" aria-busy={loading}>
        {COMMENTS.map((c) => (
          <li key={c.who} className="flex gap-3 p-3">
            {loading ? (
              <>
                <Bone part="Media blocks" still={!active} className="size-8 shrink-0 rounded-full" />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <Bone still={!active} className="h-3 w-2/5" />
                  <Bone still={!active} className="h-2.5 w-full" />
                  <Bone still={!active} className="h-2.5 w-3/5" />
                </div>
              </>
            ) : (
              <div data-part="Loaded content" className="flex min-w-0 flex-1 gap-3">
                <Ava name={c.who} size="md" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{c.who}</p>
                  <p className="text-sm text-ink-2">{c.text}</p>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Pattern as seen in Fluent 2: persona placeholders (circle, title, subtitle) with one synced wave across the grid. */
export function FluentPersonaSkeleton() {
  const { loading, replay } = useLoad()
  const people = [...PEOPLE].slice(0, 8)
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <ShimmerStyle />
      <nav aria-label="Main" data-part="Real chrome" className="hidden w-14 shrink-0 flex-col items-center gap-1 border-e border-line bg-paper py-2 @md:flex">
        {(['home', 'message', 'users', 'calendar', 'folder'] as IconName[]).map((icon) => (
          <IconBtn key={icon} icon={icon} label={icon === 'users' ? 'People' : icon[0].toUpperCase() + icon.slice(1)} className={icon === 'users' ? 'bg-muted text-ink' : ''} />
        ))}
      </nav>
      <main className="flex min-w-0 flex-1 flex-col">
        <div data-part="Real chrome" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">People</h2>
          <Badge tone="outline">Product &amp; Engineering</Badge>
          <Replay onClick={replay} disabled={loading} />
        </div>
        <SrStatus loading={loading} what="people" />
        <ul className="grid min-h-0 flex-1 grid-cols-1 content-start gap-2 overflow-auto p-4 @sm:grid-cols-2" aria-busy={loading}>
          {people.map((p) => (
            <li key={p.name} className="flex h-16 items-center gap-3 rounded-(--radius) border border-line px-3">
              {loading ? (
                <>
                  <Bone part="Media blocks" className="size-9 shrink-0 rounded-full" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <Bone className="h-3 w-28" />
                    <Bone className="h-2.5 w-20" />
                    <Bone className="h-2.5 w-32" />
                  </div>
                </>
              ) : (
                <>
                  <Ava name={p.name} size="md" className="size-9" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <p className="truncate text-xs text-ink-3">{p.role}</p>
                    <p className="truncate text-xs text-ink-3">{p.email}</p>
                  </div>
                  <IconBtn size="sm" icon="message" label={`Message ${p.name}`} />
                </>
              )}
            </li>
          ))}
        </ul>
        <div data-part="Real chrome" className="flex h-12 shrink-0 items-center gap-3 border-t border-line px-4">
          <p className="min-w-0 flex-1 truncate text-xs text-ink-3">{people.length} people in this team</p>
          <Btn size="sm" icon="plus">Invite people</Btn>
        </div>
      </main>
    </div>
  )
}
