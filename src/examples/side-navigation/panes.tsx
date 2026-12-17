/**
 * Quiet page content beside each sidebar. One small world per source; the sidebar stays the subject.
 */
import type { ReactNode } from 'react'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, I, cx } from '../_kit'
import type { IconName } from '../_kit'
import { SideNavTrigger } from '../components/SideNav'
import type { MainApi } from '../components/SideNav'

export function PageHead({ title, sub, trigger, children }: { title: string; sub?: string; trigger?: boolean; children?: ReactNode }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-(--line) px-4">
      {trigger && (
        <>
          <SideNavTrigger />
          <span aria-hidden="true" className="h-4 w-px bg-(--line)" />
        </>
      )}
      <div className="flex min-w-0 flex-1 items-baseline gap-2">
        <h2 className="truncate text-base font-semibold text-(--ink)">{title}</h2>
        {sub && <span className="truncate text-sm text-(--ink-3)">{sub}</span>}
      </div>
      {children}
    </header>
  )
}

export type QuietRow = { lead?: ReactNode; title: string; meta?: string; trail?: string }

export function Rows({ rows }: { rows: QuietRow[] }) {
  return (
    <ul className="flex flex-col px-4 py-2">
      {rows.map((r, i) => (
        <li key={i} className="flex h-11 items-center gap-3 border-b border-(--line) text-sm last:border-b-0">
          {r.lead}
          <span className="min-w-0 flex-1 truncate text-(--ink)">{r.title}</span>
          {r.meta && <span className="hidden shrink-0 truncate text-(--ink-3) @lg:inline">{r.meta}</span>}
          {r.trail && <span className="shrink-0 text-xs tabular-nums text-(--ink-3)">{r.trail}</span>}
        </li>
      ))}
    </ul>
  )
}

export const Ico = ({ name }: { name: IconName }) => <I name={name} className="text-(--ink-3)" />
export const Dot = ({ filled }: { filled?: boolean }) => <span className={cx('size-2.5 shrink-0 rounded-full border border-(--ink-3)', filled && 'bg-(--ink-3)')} />
/** A person's avatar with initials from the shared kit. */
export const Initials = ({ name }: { name: string }) => <Ava name={name} size="sm" />

/* ── Per-source panes ─────────────────────────────────────────────────── */

export function MailPane({ label }: MainApi) {
  return (
    <>
      <PageHead title={label || 'Inbox'} sub="24 unread" />
      <Rows
        rows={[
          { lead: <Initials name="Priya Shah" />, title: 'Priya Shah — Venue shortlist for the offsite', trail: '9:41' },
          { lead: <Initials name="Tom Becker" />, title: 'Tom Becker — Invoice 2207 is ready', trail: '8:15' },
          { lead: <Initials name="Lena Moreau" />, title: 'Lena Moreau — Slides for Thursday', trail: 'Tue' },
          { lead: <Initials name="Kofi Owusu" />, title: 'Kofi Owusu — Re: hiring loop feedback', trail: 'Mon' },
          { lead: <Initials name="Ana Ruiz" />, title: 'Ana Ruiz — Your flight is confirmed', trail: 'Mon' },
          { lead: <Initials name="Jonas Weber" />, title: 'Jonas Weber — On-call handover notes', trail: 'Sun' },
          { lead: <Initials name="Maya Chen" />, title: 'Maya Chen — Design crit moved to 3pm', trail: 'Fri' },
          { lead: <Initials name="Dev Patel" />, title: 'Dev Patel — Renewal call with Harbor Dental', trail: 'Thu' },
        ]}
      />
    </>
  )
}

export function ProjectsPane({ label }: MainApi) {
  return (
    <>
      <PageHead title={label || 'Projects'} sub="6 active" />
      <Rows
        rows={[
          { lead: <Dot filled />, title: 'Spring catalogue launch', meta: 'Due 14 Mar', trail: '68%' },
          { lead: <Dot filled />, title: 'Warehouse scanner rollout', meta: 'Due 2 Apr', trail: '41%' },
          { lead: <Dot />, title: 'Supplier portal redesign', meta: 'Due 30 Apr', trail: '12%' },
          { lead: <Dot />, title: 'Returns policy update', meta: 'No date', trail: '0%' },
          { lead: <Dot filled />, title: 'Loyalty points pilot', meta: 'Due 9 May', trail: '23%' },
          { lead: <Dot />, title: 'Gift card redesign', meta: 'Due 20 May', trail: '5%' },
        ]}
      />
    </>
  )
}

export function CodePane({ mode }: Pick<MainApi, 'mode'>) {
  const lines = [
    ['import', ' { charge } ', 'from', " './gateway'"],
    [],
    ['export async function', ' payInvoice(id: string) {'],
    ['  const', ' invoice = await db.invoices.find(id)'],
    ['  if', ' (invoice.paid) return invoice'],
    ['  const', ' receipt = await charge(invoice.total, invoice.card)'],
    ['  return', ' db.invoices.update(id, { paid: true, receipt })'],
    ['}'],
  ]
  return (
    // design-lint-ignore this pane is a code editor, so it uses the code face
    <div className="flex h-full min-h-0 flex-col font-mono text-xs">
      <Tabs defaultValue="payment.ts" className="shrink-0">
        <TabsList aria-label="Open editors" className={cx('flex border-b border-(--line) bg-(--paper)', mode === 'compact' ? 'h-12' : 'h-9')}>
          {['payment.ts', 'routes.ts'].map((t) => (
            <TabsTab
              key={t}
              value={t}
              className="flex h-full items-center gap-2 rounded-none border-0 border-e border-(--line) bg-transparent px-3 font-sans text-sm text-(--ink-3) hover:text-(--ink) data-selected:bg-(--surface) data-selected:text-(--ink)"
            >
              <I name="code" size={14} /> {t}
            </TabsTab>
          ))}
        </TabsList>
      </Tabs>
      <pre className="min-h-0 flex-1 overflow-auto px-4 py-3 leading-6 text-(--ink-2)">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-4">
            <span className="w-6 select-none text-end text-(--ink-3)">{i + 1}</span>
            <span>
              {l.map((part, j) => (
                <span key={j} className={j % 2 === 0 ? 'font-semibold text-(--ink)' : undefined}>
                  {part}
                </span>
              ))}
            </span>
          </div>
        ))}
      </pre>
      <div className="flex h-6 shrink-0 items-center gap-4 border-t border-(--line) bg-(--paper) px-3 font-sans text-xs text-(--ink-3)">
        <span className="flex items-center gap-1">
          <I name="git" size={12} /> main*
        </span>
        <span className="flex-1" />
        <span>Ln 6, Col 18</span>
        <span>TypeScript</span>
      </div>
    </div>
  )
}

export function ChatPane({ channel, messages }: { channel: string; messages: { who: string; at: string; text: string }[] }) {
  return (
    <>
      <PageHead title={channel} sub={`${messages.length + 9} members`} />
      <ul className="flex flex-col gap-4 px-4 py-4">
        {messages.map((m, i) => (
          <li key={i} className="flex gap-3 text-sm">
            <Ava name={m.who} size="md" />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="flex items-baseline gap-2">
                <span className="font-semibold text-(--ink)">{m.who}</span>
                <span className="text-xs text-(--ink-3)">{m.at}</span>
              </span>
              <span className="text-(--ink-2)">{m.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Body copy per page; any other page gets a short generic intro. */
const DOC_BODY: Record<string, string[]> = {
  'On-call guide': ['Who is on call this week, how to hand over, and what to do in the first fifteen minutes of an incident.', 'Page the secondary if the primary does not acknowledge within five minutes.', 'Post a one-line update in #incidents every 30 minutes until the issue is resolved, then write the summary within two working days.', 'Hand over on Monday at 10:00. Leave open alerts and anything odd in the on-call doc for the next person.'],
  'Code review norms': ['Review within one working day. Ask questions before you request changes.', 'Small pull requests merge faster: aim for under 400 lines.', 'Approve when it is better than what is there now, not when it is perfect. Leave nits as suggestions.', 'If a review thread passes three rounds, move it to a call and write the outcome back in the thread.'],
}

export function DocPane({ label, trail }: MainApi) {
  const body = DOC_BODY[label] ?? [`Notes, decisions and links for ${label}.`, 'Pages inside it are listed in the sidebar.', 'Owners review this page at the start of each quarter. Ask in #docs if something is out of date.']
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-11 shrink-0 items-center gap-1 px-4 text-sm text-(--ink-3)">
        <span className="truncate">{trail.join(' / ')}</span>
        <span className="flex-1" />
        <span>Edited 2h ago</span>
      </div>
      <article className="mx-auto flex w-full max-w-xl flex-col gap-3 px-6 pb-6 pt-10 text-sm leading-relaxed text-(--ink-2)">
        <h2 className="text-3xl font-semibold text-(--ink)">{label}</h2>
        {body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h3 className="mt-3 text-sm font-semibold text-(--ink)">Related pages</h3>
        <ul className="flex flex-col">
          {[
            ['Incident severity levels', 'Updated last week'],
            ['Escalation contacts', 'Updated Dec 2'],
            ['Postmortem template', 'Updated Nov 18'],
          ].map(([t, m]) => (
            <li key={t} className="flex h-9 items-center gap-2 border-b border-(--line) last:border-b-0">
              <Ico name="doc" />
              <span className="min-w-0 flex-1 truncate text-(--ink)">{t}</span>
              <span className="shrink-0 text-xs text-(--ink-3)">{m}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}

export function TasksPane({ label }: MainApi) {
  return (
    <>
      <PageHead title={label || 'Sprint 14'} sub="23 tasks" trigger />
      <Rows
        rows={[
          { lead: <Dot filled />, title: 'Rate-limit the export endpoint', meta: 'In progress', trail: 'Mar 12' },
          { lead: <Dot filled />, title: 'Retry webhooks with backoff', meta: 'In progress', trail: 'Mar 13' },
          { lead: <Dot />, title: 'Move cron jobs to the queue', meta: 'To do', trail: 'Mar 15' },
          { lead: <Dot />, title: 'Drop the legacy auth table', meta: 'To do', trail: 'Mar 18' },
          { lead: <Dot />, title: 'Add tracing to checkout calls', meta: 'To do', trail: 'Mar 19' },
          { lead: <Dot filled />, title: 'Fix flaky cart totals test', meta: 'In review', trail: 'Mar 11' },
        ]}
      />
    </>
  )
}

export function IssuesPane({ label }: MainApi) {
  return (
    <>
      <PageHead title={label || 'Issues'} sub="Web" />
      <Rows
        rows={[
          { lead: <Ico name="circleHalf" />, title: 'WEB-212 Checkout button jumps on slow networks', trail: 'Mar 11' },
          { lead: <Ico name="circleHalf" />, title: 'WEB-209 Saved cards list ignores the default card', trail: 'Mar 10' },
          { lead: <Ico name="circle" />, title: 'WEB-205 Add a skeleton to the order history', trail: 'Mar 8' },
          { lead: <Ico name="circleDashed" />, title: 'WEB-198 Audit focus rings on the account page', trail: 'Mar 4' },
          { lead: <Ico name="circle" />, title: 'WEB-196 Gift card balance shows stale value', trail: 'Mar 3' },
          { lead: <Ico name="checkCircle" />, title: 'WEB-191 Coupon field loses focus on error', trail: 'Feb 27' },
          { lead: <Ico name="circleDashed" />, title: 'WEB-187 Compress hero images on the home page', trail: 'Feb 24' },
        ]}
      />
    </>
  )
}

export function OrdersPane({ label }: MainApi) {
  return (
    <>
      <PageHead title={label || 'Orders'} />
      <div className="m-4 mt-3 overflow-hidden rounded-(--radius) border border-(--line) bg-(--surface)">
        <Rows
          rows={[
            { title: 'Order 1048 · Hannah Lee', meta: 'Unfulfilled', trail: '$184.00' },
            { title: 'Order 1047 · Marco Silva', meta: 'Fulfilled', trail: '$62.50' },
            { title: 'Order 1046 · Yuki Tanaka', meta: 'Unfulfilled', trail: '$310.00' },
            { title: 'Order 1045 · Omar Haddad', meta: 'Fulfilled', trail: '$48.00' },
            { title: 'Order 1044 · Grace Kim', meta: 'Fulfilled', trail: '$129.90' },
            { title: 'Order 1043 · Kofi Mensah', meta: 'Unfulfilled', trail: '$76.40' },
            { title: 'Order 1042 · Chloé Martin', meta: 'Fulfilled', trail: '$215.00' },
          ]}
        />
      </div>
    </>
  )
}

/** A light page (title, KPI cards, a rows card) so a card-shaped shell shows its edge, radius and gap. */
function LightPage({ title, sub, bare }: { title: string; sub: string; bare?: boolean }) {
  const kpis: [string, string][] = [
    ['Revenue', '$48.2k'],
    ['Orders', '1,284'],
    ['Refunds', '2.1%'],
  ]
  const orders: [string, string, string][] = [
    ['Order 1048', 'Hannah Lee', '$212.00'],
    ['Order 1047', 'Marco Silva', '$89.50'],
    ['Order 1046', 'Yuki Tanaka', '$1,140.00'],
    ['Order 1045', 'Omar Haddad', '$64.20'],
  ]
  return (
    <div className={cx('flex min-h-0 flex-1 flex-col gap-4 pb-6', bare ? 'px-4' : 'px-6')}>
      {!bare && (
        <div className="flex items-baseline gap-2 pt-1">
          <h2 className="text-xl font-semibold text-(--ink)">{title}</h2>
          <span className="text-sm text-(--ink-3)">{sub}</span>
        </div>
      )}
      <div className="grid grid-cols-3 gap-4">
        {kpis.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 rounded-(--radius) border border-(--line) bg-(--surface) p-4">
            <span className="text-xs text-(--ink-3)">{k}</span>
            <span className="text-2xl font-semibold tabular-nums text-(--ink)">{v}</span>
          </div>
        ))}
      </div>
      <div className="rounded-(--radius) border border-(--line) bg-(--surface)">
        <div className="border-b border-(--line) px-4 py-3 text-sm font-semibold text-(--ink)">Recent orders</div>
        {orders.map(([o, who, amt]) => (
          <div key={o} className="flex items-center gap-3 border-b border-(--line) px-4 py-3 text-sm last:border-b-0">
            <span className="text-(--ink)">{o}</span>
            <span className="flex-1 text-(--ink-3)">{who}</span>
            <span className="tabular-nums text-(--ink-2)">{amt}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BlocksPane({ crumbs, filled, mode }: { crumbs: [string, string]; filled?: boolean; mode: MainApi['mode'] }) {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2 px-4">
        <SideNavTrigger />
        <span aria-hidden="true" className="h-4 w-px bg-(--line)" />
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-(--ink-3)">
          {/* shadcn hides the parent crumb below md; on phones only the current page shows */}
          {mode !== 'compact' && (
            <>
              <a href="#" className="hover:text-(--ink)">
                {crumbs[0]}
              </a>
              <I name="chevronRight" size={14} />
            </>
          )}
          <span aria-current="page" className="text-(--ink)">
            {crumbs[1]}
          </span>
        </nav>
      </header>
      <LightPage title={crumbs[1]} sub="Last 30 days" bare={!filled} />
    </>
  )
}

export function DashboardPane({ label, full }: MainApi & { full?: boolean }) {
  if (full)
    return (
      <>
        <PageHead title={label || 'Overview'} sub="Last 30 days" trigger />
        <LightPage title="Store performance" sub="All channels" />
      </>
    )
  const kpis: [string, string][] = [
    ['Revenue', '$48.2k'],
    ['Orders', '1,284'],
    ['Refunds', '2.1%'],
  ]
  return (
    <>
      <PageHead title={label || 'Overview'} sub="Last 30 days" trigger />
      <div className="grid grid-cols-3 gap-3 p-4">
        {kpis.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 rounded-(--radius) border border-(--line) bg-(--surface) p-4">
            <span className="text-xs text-(--ink-3)">{k}</span>
            <span className="text-2xl font-semibold tabular-nums text-(--ink)">{v}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export function ResourcesPane({ label }: MainApi) {
  return (
    <>
      <div className="flex flex-col gap-1 px-8 pb-4 pt-8">
        <span className="text-xs text-(--ink-3)">Resources</span>
        <h2 className="text-2xl text-(--ink)">{label || 'Compute'}</h2>
      </div>
      <div className="mx-8 bg-(--surface)">
        <Rows
          rows={[
            { title: 'api-gateway-01', meta: 'us-east · 4 vCPU', trail: 'Running' },
            { title: 'worker-pool-a', meta: 'us-east · 16 vCPU', trail: 'Running' },
            { title: 'batch-nightly', meta: 'eu-west · 8 vCPU', trail: 'Stopped' },
            { title: 'search-index-2', meta: 'eu-west · 8 vCPU', trail: 'Running' },
            { title: 'billing-cron', meta: 'us-east · 2 vCPU', trail: 'Running' },
            { title: 'media-transcode', meta: 'ap-south · 32 vCPU', trail: 'Stopped' },
          ]}
        />
      </div>
    </>
  )
}

export function PhoneListPane({ label, rows, large, children }: MainApi & { rows: QuietRow[]; large?: boolean; children?: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {large && <h2 className="px-4 pb-2 pt-12 text-4xl font-bold text-(--ink)">{label}</h2>}
      <Rows rows={rows} />
      {children}
    </div>
  )
}
