/**
 * Status badge: every example renders the shared <StatusBadge> / <StatusPicker> with a system's skin and its own
 * content. Token sources are in skins/*.css.
 */
import { BadgeRoot, StatusBadge, StatusPicker } from './components/StatusBadge'
import type { Progress, Status, StatusOption } from './components/StatusBadge'
import { DataTable, PagerSimple } from './components/DataTable'
import type { Col, Row } from './components/DataTable'
import { orders } from './data-table/rows'
import { cx } from './_kit'
import type { IconName } from './_kit'
import './skins/atlassian.css'
import './skins/shopify.css'
import './skins/primer.css'
import './skins/geist.css'
import './skins/clickup.css'

type P = { state?: string }
type Badge = { label: string; status: Status; icon?: IconName; progress?: Progress }

/* ── Variations (neutral skin) ─────────────────────────────────────────── */

/** Subtle pill: payment and fulfilment on every order row, quiet enough to repeat. */
const PAY: Record<string, Badge> = {
  Paid: { label: 'Paid', status: 'neutral', progress: 'complete' },
  'Payment pending': { label: 'Payment pending', status: 'warning', progress: 'incomplete' },
  'Partially paid': { label: 'Partially paid', status: 'warning', progress: 'partial' },
  Refunded: { label: 'Refunded', status: 'neutral', icon: 'arrowLeft' },
}
const FUL: Record<string, Badge> = {
  Unfulfilled: { label: 'Unfulfilled', status: 'warning', progress: 'incomplete' },
  'In progress': { label: 'In progress', status: 'info', progress: 'partial' },
  Fulfilled: { label: 'Fulfilled', status: 'neutral', progress: 'complete' },
  'On hold': { label: 'On hold', status: 'critical', icon: 'pause' },
}
export function SubtlePill() {
  return (
    <BadgeRoot skin="default">
      {(mode) => (
        <div className="p-4">
          <h2 className="mb-3 text-base font-semibold">Recent orders</h2>
          <ul data-wire="content" className="divide-y divide-(--line) rounded-(--radius) border border-(--line) bg-(--surface)">
            {orders.slice(0, 7).map((o) => (
              <li key={o.id} className={cx('flex items-center gap-x-3 gap-y-1.5 px-3 py-2.5 text-sm', mode === 'compact' && 'flex-wrap')}>
                <span className="w-14 shrink-0 font-medium tabular-nums">{o.order}</span>
                <span className="min-w-0 flex-1 truncate text-(--ink-2)">{o.customer}</span>
                {mode === 'wide' && <span className="w-28 text-(--ink-3)">{o.date}</span>}
                <span className={cx('flex gap-2', mode === 'compact' ? 'basis-full ps-16' : 'w-80 justify-end')}>
                  <StatusBadge {...PAY[String(o.payment)]} />
                  <StatusBadge {...FUL[String(o.fulfillment)]} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

/** Bold / solid: the lifecycle state of an incident, filled, in each incident's header. */
const INCIDENTS: { id: string; title: string; since: string; owner: string; state: Badge }[] = [
  { id: 'INC-2041', title: 'Checkout latency above 2 s in eu-west', since: 'Started 14 min ago', owner: 'Payments on-call', state: { label: 'Investigating', status: 'critical', icon: 'alert' } },
  { id: 'INC-2040', title: 'Webhook deliveries delayed', since: 'Started 1 h ago', owner: 'Platform on-call', state: { label: 'Monitoring', status: 'warning', icon: 'eye' } },
  { id: 'INC-2038', title: 'Search index rebuild stalled', since: 'Resolved at 09:12', owner: 'Search team', state: { label: 'Resolved', status: 'success', icon: 'checkCircle' } },
  { id: 'INC-2035', title: 'Login emails sent twice', since: 'Closed yesterday', owner: 'Identity team', state: { label: 'Postmortem', status: 'discovery', icon: 'doc' } },
]
export function BoldSolid() {
  return (
    <BadgeRoot skin="default">
      {(mode) => (
        <div className={cx('grid gap-3 p-4', mode === 'compact' ? 'grid-cols-1' : 'grid-cols-2')}>
          {INCIDENTS.map((x) => (
            <article key={x.id} className="flex flex-col gap-2 rounded-(--radius) border border-(--line) bg-(--surface) p-4">
              <div className="flex items-center gap-2">
                <StatusBadge {...x.state} look="bold" size="md" />
                <span className="text-sm text-(--ink-3) tabular-nums">{x.id}</span>
              </div>
              <h3 className="text-base font-semibold">{x.title}</h3>
              <p data-wire="bar" className="text-sm text-(--ink-2)">
                {x.since} · {x.owner}
              </p>
            </article>
          ))}
        </div>
      )}
    </BadgeRoot>
  )
}

/** Dot + text: a status page where most rows are calm and the dot carries the tone. */
const SERVICES: { name: string; note: string; state: Badge; pulse?: boolean }[] = [
  { name: 'API', note: '99.99% this month', state: { label: 'Operational', status: 'success' } },
  { name: 'Dashboard', note: '99.98% this month', state: { label: 'Operational', status: 'success' } },
  { name: 'Webhooks', note: 'Deliveries up to 4 min late', state: { label: 'Degraded', status: 'warning' }, pulse: true },
  { name: 'Payouts', note: 'Bank file failed in two regions', state: { label: 'Partial outage', status: 'critical' }, pulse: true },
  { name: 'Reporting', note: 'Tonight 01:00–02:00 UTC', state: { label: 'Maintenance', status: 'info' } },
  { name: 'Sandbox', note: '99.95% this month', state: { label: 'Operational', status: 'success' } },
]
export function DotText() {
  return (
    <BadgeRoot skin="default">
      {(mode) => (
        <div className="p-4">
          <h2 className="mb-3 text-base font-semibold">System status</h2>
          <ul data-wire="content" className="divide-y divide-(--line) rounded-(--radius) border border-(--line) bg-(--surface)">
            {SERVICES.map((s) => (
              <li key={s.name} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                <span className="w-28 shrink-0 font-medium">{s.name}</span>
                {mode !== 'compact' && <span className="min-w-0 flex-1 truncate text-(--ink-3)">{s.note}</span>}
                <StatusBadge {...s.state} look="dot" pulse={s.pulse} className={cx(mode === 'compact' && 'ms-auto')} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

/** Interactive status: each task's badge opens a grouped list to change it in place. */
const TASK: StatusOption[] = [
  { value: 'To do', status: 'neutral', icon: 'circle', group: 'Not started' },
  { value: 'In progress', status: 'info', icon: 'circleHalf', group: 'Active' },
  { value: 'In review', status: 'discovery', icon: 'eye', group: 'Active' },
  { value: 'Blocked', status: 'critical', icon: 'alert', group: 'Active' },
  { value: 'Done', status: 'success', icon: 'checkCircle', group: 'Closed' },
]
const TASKS = [
  { name: 'Draft spring launch brief', who: 'Amara', status: 'In progress' },
  { name: 'Legal review of new terms', who: 'Kai', status: 'Blocked' },
  { name: 'Record onboarding video', who: 'Priya', status: 'To do' },
  { name: 'Update pricing page copy', who: 'Lena', status: 'In review' },
  { name: 'Send partner newsletter', who: 'Gus', status: 'Done' },
]
export function InteractiveStatus({ state }: P) {
  return (
    <BadgeRoot skin="default">
      {(mode) => (
        <div className="p-4">
          <h2 className="mb-3 text-base font-semibold">Launch tasks</h2>
          <ul data-wire="content" className="rounded-(--radius) border border-(--line) bg-(--surface)">
            {TASKS.map((t, i) => (
              <li key={t.name} className="flex items-center gap-3 border-b border-(--line) px-3 py-2 text-sm last:border-b-0">
                <span className="min-w-0 flex-1 truncate">{t.name}</span>
                {mode !== 'compact' && <span className="w-16 text-(--ink-3)">{t.who}</span>}
                <span className="flex w-36 justify-end">
                  <StatusPicker options={TASK} defaultValue={t.status} context={t.name} open={i === 0 && state === 'Open'} align="end" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

/* ── Variants (system skins) ───────────────────────────────────────────── */

/** Atlassian: lozenges on an issue list, subtle and bold, a 200px truncation, and a lozenge dropdown trigger. */
const JIRA: StatusOption[] = [
  { value: 'To do', status: 'neutral', group: 'To do' },
  { value: 'In progress', status: 'info', group: 'In progress' },
  { value: 'In review', status: 'info', group: 'In progress' },
  { value: 'Done', status: 'success', group: 'Done' },
]
const ISSUES: { key: string; title: string; status: Badge; bold?: boolean; extra?: Badge }[] = [
  { key: 'WEB-318', title: 'Checkout button overlaps footer on small screens', status: { label: 'In progress', status: 'info' } },
  { key: 'WEB-317', title: 'Add Apple Pay to the express checkout', status: { label: 'New', status: 'discovery' } },
  { key: 'WEB-312', title: 'Cookie banner text out of date', status: { label: 'Done', status: 'success' } },
  { key: 'WEB-309', title: 'Payment form loses state on back', status: { label: 'Blocked', status: 'critical' }, bold: true },
  { key: 'WEB-305', title: 'Migrate order emails to new templates', status: { label: 'Moved', status: 'warning' } },
  { key: 'WEB-301', title: 'Refund flow for partial orders', status: { label: 'Waiting for customer approval on scope', status: 'neutral' }, extra: { label: '3', status: 'neutral' } },
]
export function AtlassianLozenge({ state }: P) {
  return (
    <BadgeRoot skin="atlassian">
      {(mode) => (
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-base font-semibold">WEB-321 Store locator shows closed stores</h2>
            <StatusPicker options={JIRA} defaultValue="In progress" context="WEB-321" open={state === 'Open'} />
          </div>
          <ul data-wire="content" className="divide-y divide-(--line) rounded-(--radius) border border-(--line) bg-(--surface)">
            {ISSUES.map((x) => (
              <li key={x.key} className={cx('flex items-center gap-3 px-3 py-2 text-sm', mode === 'compact' && 'flex-wrap gap-y-1')}>
                <span className="w-16 shrink-0 text-(--ink-3) tabular-nums">{x.key}</span>
                <span className="min-w-0 flex-1 truncate">{x.title}</span>
                <span className={cx('flex items-center gap-1.5', mode === 'compact' ? 'basis-full ps-20' : 'w-56 justify-end')}>
                  <StatusBadge {...x.status} look={x.bold ? 'bold' : 'subtle'} title={x.status.label} />
                  {x.extra && <StatusBadge {...x.extra} />}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

/** Shopify admin: Payment and Fulfillment badges in the orders index; the icon fills as the order moves on. */
const shopifyCols: Col[] = [
  { key: 'order', label: 'Order', primary: true, width: '6rem' },
  { key: 'date', label: 'Date', hide: 'compact' },
  { key: 'customer', label: 'Customer' },
  { key: 'total', label: 'Total', align: 'end', hide: 'compact' },
  { key: 'payment', label: 'Payment status', cell: (r: Row) => <StatusBadge {...PAY[String(r.payment)]} />, hide: 'medium' },
  { key: 'fulfillment', label: 'Fulfillment status', cell: (r: Row) => <StatusBadge {...FUL[String(r.fulfillment)]} /> },
]
export function ShopifyAdminBadge() {
  return (
    <div data-skin="shopify" className="flex h-full w-full flex-col gap-3 bg-(--paper) p-4">
      <h2 className="text-lg font-semibold">Orders</h2>
      <DataTable label="Orders" columns={shopifyCols} rows={orders.slice(0, 12)} rowLink pager={PagerSimple} pageSize={12} className="min-h-0 flex-1 rounded-(--radius) border border-(--line)" />
    </div>
  )
}

/** Geist: deployments with a dot and a word; the dot pulses while Queued or Building. */
const DEPLOYS: { sha: string; msg: string; branch: string; env: string; took: string; when: string; state: Badge; pulse?: boolean }[] = [
  { sha: '9f3c2a1', msg: 'Fix cart total rounding', branch: 'main', env: 'Production', took: '—', when: 'just now', state: { label: 'Queued', status: 'neutral' }, pulse: true },
  { sha: '7d1e0b4', msg: 'Add store locator map', branch: 'feat/locator', env: 'Preview', took: '38s', when: '1m ago', state: { label: 'Building', status: 'warning' }, pulse: true },
  { sha: '41aa9c8', msg: 'Bump image loader', branch: 'deps/images', env: 'Preview', took: '52s', when: '12m ago', state: { label: 'Error', status: 'critical' } },
  { sha: 'c93d556', msg: 'Copy edits on pricing', branch: 'main', env: 'Production', took: '1m 04s', when: '1h ago', state: { label: 'Ready', status: 'success' } },
  { sha: '0be2f17', msg: 'Try edge caching for search', branch: 'exp/edge-cache', env: 'Preview', took: '—', when: '3h ago', state: { label: 'Canceled', status: 'neutral' } },
  { sha: 'a7b210e', msg: 'Release 4.2', branch: 'main', env: 'Production', took: '58s', when: 'Yesterday', state: { label: 'Ready', status: 'success' } },
]
export function GeistStatusDot() {
  return (
    <BadgeRoot skin="geist">
      {(mode) => (
        <div className="p-4">
          <h2 className="mb-3 text-base font-semibold">Deployments</h2>
          <ul data-wire="content" className="divide-y divide-(--line) rounded-(--radius) border border-(--line) bg-(--surface)">
            {DEPLOYS.map((d) => (
              <li key={d.sha} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">{d.msg}</span>
                  <span className="truncate text-xs text-(--ink-3)">
                    {d.branch} · {d.sha}
                  </span>
                </span>
                {mode !== 'compact' && <span className="w-24 text-(--ink-2)">{d.env}</span>}
                <StatusBadge {...d.state} look="dot" pulse={d.pulse} className="w-24" />
                {mode === 'wide' && <span className="w-16 text-end text-(--ink-3) tabular-nums">{d.took}</span>}
                {mode !== 'compact' && <span className="w-20 text-end text-(--ink-3)">{d.when}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

/** Primer: a solid state label leads each pull request header and row; the icon follows the state. */
const PR: Record<string, Badge> = {
  Open: { label: 'Open', status: 'success', icon: 'git' },
  Draft: { label: 'Draft', status: 'neutral', icon: 'git' },
  Merged: { label: 'Merged', status: 'discovery', icon: 'git' },
  Closed: { label: 'Closed', status: 'critical', icon: 'xCircle' },
}
const PRS = [
  { n: 482, title: 'Store locator: hide closed stores', state: 'Open', meta: 'opened 2 hours ago by amara' },
  { n: 479, title: 'Move order emails to new templates', state: 'Draft', meta: 'opened yesterday by kai' },
  { n: 476, title: 'Round cart totals once, at checkout', state: 'Merged', meta: 'merged 3 days ago by priya' },
  { n: 471, title: 'Try edge caching for search', state: 'Closed', meta: 'closed last week by gus' },
]
export function PrimerStateLabel() {
  return (
    <BadgeRoot skin="primer">
      {(mode) => (
        <div className="flex flex-col gap-4 p-4">
          <header className="flex flex-col gap-2 border-b border-(--line) pb-4">
            <h2 className="text-xl">
              {PRS[0].title} <span className="text-(--ink-3)">#{PRS[0].n}</span>
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-sm text-(--ink-2)">
              <StatusBadge {...PR.Open} look="bold" size="md" />
              <span data-wire="bar">amara wants to merge 3 commits into main from fix/locator</span>
            </div>
          </header>
          <ul data-wire="content" className="divide-y divide-(--line) rounded-(--radius) border border-(--line)">
            {PRS.map((p) => (
              <li key={p.n} className="flex items-start gap-3 px-3 py-2.5 text-sm">
                <StatusBadge {...PR[p.state]} look="bold" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <a href="#" onClick={(e) => e.preventDefault()} className={cx('truncate font-semibold hover:text-(--accent) hover:underline', mode === 'compact' && 'flex min-h-11 items-center')}>
                    {p.title}
                  </a>
                  <span className="text-xs text-(--ink-3)">
                    #{p.n} {mode !== 'compact' && p.meta}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </BadgeRoot>
  )
}

