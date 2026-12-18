import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Textarea } from '@ui-sdk/react/textarea'
import { Ava, Badge, Btn, Card, I, IconBtn, Tip, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, NavLink, OrgMark } from './_shell'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'
import './skins/shopify.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Tone = 'warning' | 'critical' | 'info' | 'success' | 'announce'

const TONE: Record<Tone, { bar: string; icon: IconName | null }> = {
  warning: { bar: 'bg-accent-soft text-ink', icon: 'alert' },
  critical: { bar: 'bg-accent text-(--accent-ink)', icon: 'xCircle' },
  info: { bar: 'bg-muted text-ink', icon: 'info' },
  success: { bar: 'bg-muted text-ink', icon: 'checkCircle' },
  announce: { bar: 'bg-ink text-paper', icon: null },
}

/** × that inherits the banner's text colour. */
function Dismiss({ label, onPress, className }: { label: string; onPress: () => void; className?: string }) {
  return (
    <Tip label={label}>
      <Button
        aria-label={label}
        data-part="Dismiss"
        onClick={onPress}
        className={cx('grid size-7 min-h-0 min-w-0 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-current opacity-80 hover:bg-surface/20 hover:opacity-100', className)}
      >
        <I name="x" size={16} />
      </Button>
    </Tip>
  )
}

function BarLink({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <a
      href="#"
      data-part="Action"
      onClick={(e) => {
        prevent(e)
        onClick?.()
      }}
      className="shrink-0 font-semibold text-current underline underline-offset-2 hover:no-underline"
    >
      {children}
    </a>
  )
}

/** Slim top bar of an app: workspace, a few destinations, bell and avatar. */
function AppTop({ section = 'Projects' }: { section?: string }) {
  return (
    <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
      <OrgMark name="Northwind" />
      <span className="text-sm font-semibold">Northwind</span>
      <nav aria-label="Main" className="ms-3 hidden items-center gap-0.5 @md:flex">
        {['Home', 'Projects', 'Reports', 'Team'].map((l) => (
          <NavLink key={l} label={l} active={l === section} className="px-2.5" />
        ))}
      </nav>
      <span className="flex-1" />
      <IconBtn label="Search" icon="search" />
      <IconBtn label="Notifications" icon="bell" />
      <Ava name="Maya Chen" size="sm" />
    </header>
  )
}

function SideList({ active = 'Active issues' }: { active?: string }) {
  const links: [IconName, string, number?][] = [
    ['inbox', 'Inbox', 4],
    ['list', 'Active issues', 23],
    ['board', 'Board'],
    ['timeline', 'Roadmap'],
    ['chart', 'Insights'],
  ]
  return (
    <nav aria-label="Project" className="hidden w-48 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @lg:flex">
      {links.map(([icon, l, c]) => (
        <NavLink key={l} icon={icon} label={l} count={c} active={l === active} />
      ))}
    </nav>
  )
}

function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
      <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
      {children}
    </div>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Full-width system banner. A billing bar above the whole app, dismissible. */
export function FullWidthSystemBanner() {
  const [shown, setShown] = useState(true)
  const restore = useRef<HTMLButtonElement>(null)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {shown && (
        <section
          aria-label="Billing notice"
          data-part="Banner bar"
          className="flex min-h-10 shrink-0 items-center gap-3 bg-accent px-4 py-1.5 text-sm text-(--accent-ink)"
        >
          <span data-part="Status icon" className="inline-flex">
            <I name="alert" />
          </span>
          <p className="min-w-0 flex-1">
            <strong data-part="Heading" className="font-semibold">Your trial ends in 3 days.</strong>{' '}
            <span data-part="Message" className="hidden @md:inline">Add a payment method to keep 14 projects and 9 members active.</span>
          </p>
          <BarLink>Add payment method</BarLink>
          <Dismiss
            label="Dismiss billing notice"
            onPress={() => {
              setShown(false)
              requestAnimationFrame(() => restore.current?.focus())
            }}
          />
        </section>
      )}
      <AppTop />
      <div className="flex min-h-0 flex-1">
        <SideList />
        <main className="flex min-w-0 flex-1 flex-col">
          <PageHead title="Active issues">
            {!shown && (
              <Btn ref={restore} size="sm" variant="ghost" icon="refresh" onClick={() => setShown(true)}>
                Show notice
              </Btn>
            )}
            <Btn size="sm" variant="primary" icon="plus">
              New issue
            </Btn>
          </PageHead>
          <div className="min-h-0 flex-1 overflow-auto">
            <IssueRows />
          </div>
        </main>
      </div>
    </div>
  )
}

const CUSTOMERS = [
  ['Ines Duarte', 'ines@duarte.pt', 'Lisbon', '$1,240.00'],
  ['Kofi Mensah', 'kofi@mensah.co', 'Accra', '$860.50'],
  ['Hana Sato', 'hana.sato@kumo.jp', 'Osaka', '$2,115.00'],
  ['Oliver Brandt', 'o.brandt@posteo.de', 'Hamburg', '$415.20'],
  ['Amara Nwosu', 'amara@nwosu.ng', 'Lagos', '$1,930.75'],
  ['Lucía Gómez', 'lucia@gomez.mx', 'Puebla', '$305.00'],
  ['Felix Laurent', 'felix@laurent.fr', 'Lyon', '$742.10'],
]

const CUSTOMER_COLS = [
  { key: 'name', label: 'Customer', cls: 'pe-3 text-start' },
  { key: 'email', label: 'Email', cls: 'hidden pe-3 text-start @md:table-cell', ink: 'text-ink-2' },
  { key: 'city', label: 'City', cls: 'hidden pe-3 text-start @sm:table-cell', ink: 'text-ink-2' },
  { key: 'spent', label: 'Spent', cls: 'text-end tabular-nums' },
]
const CUSTOMER_ROWS: Row[] = CUSTOMERS.map(([name, email, city, spent]) => ({ id: name, name, email, city, spent }))

function CustomerTable({ rows = CUSTOMERS.length }: { rows?: number }) {
  const data = useMemo(() => CUSTOMER_ROWS.slice(0, rows), [rows])
  const t = useExampleTable(data, { columns: CUSTOMER_COLS })
  return (
    <table className="w-full text-sm">
      <thead className="text-xs text-ink-3">
        <tr className="border-b border-line">
          {CUSTOMER_COLS.map((c) => (
            <th key={c.key} scope="col" className={cx('py-2 align-middle font-medium', c.cls)}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {t.paged.map((r) => (
          <tr key={r.id} className="h-9">
            {CUSTOMER_COLS.map((c) => (
              <td key={c.key} className={cx('align-middle', c.cls, c.ink)}>
                {c.key === 'name' ? (
                  <span className="flex items-center gap-2">
                    <Ava name={String(r.name)} size="xs" />
                    {r.name}
                  </span>
                ) : (
                  r[c.key]
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** A boxed banner at content width, with heading, message, actions and dismiss. */
function PageBanner({
  tone,
  heading,
  children,
  actions,
  onDismiss,
  label,
}: {
  tone: Tone
  heading: string
  children: ReactNode
  actions?: ReactNode
  onDismiss?: () => void
  label: string
}) {
  const t = TONE[tone]
  return (
    <section
      aria-label={label}
      data-part="Banner bar"
      className={cx('flex gap-3 rounded-(--radius) border border-line-strong p-3', t.bar)}
    >
      {t.icon && (
        <span data-part="Status icon" className="mt-0.5 inline-flex">
          <I name={t.icon} size={18} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 data-part="Heading" className="text-sm font-semibold">
          {heading}
        </h3>
        <p data-part="Message" className={cx('text-sm', tone !== 'critical' && 'text-ink-2')}>
          {children}
        </p>
        {actions && <div className="mt-1.5 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {onDismiss && <Dismiss label={`Dismiss: ${heading}`} onPress={onDismiss} className="-me-1 -mt-1" />}
    </section>
  )
}

/** Variation: In-page notification. The result of the last import, at the top of the page content. */
export function InPageNotification() {
  const [shown, setShown] = useState(true)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <AppTop section="Team" />
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-4 @md:px-6">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-3">Contacts / Customers</p>
              <h1 className="text-xl font-semibold">Customers</h1>
            </div>
            {!shown && (
              <Btn size="sm" variant="ghost" onClick={() => setShown(true)}>
                Show import result
              </Btn>
            )}
            <Btn size="sm" variant="primary" icon="upload">
              Import
            </Btn>
          </div>
          {shown && (
            <PageBanner
              tone="warning"
              label="Import result"
              heading="Import finished: 1,284 customers added"
              onDismiss={() => setShown(false)}
              actions={
                <>
                  <Btn size="sm" data-part="Action">
                    Review 37 skipped rows
                  </Btn>
                  <Btn size="sm" variant="ghost" icon="download">
                    Download report
                  </Btn>
                </>
              }
            >
              37 rows were skipped because the email address was missing. Fix them in the file and import it again.
            </PageBanner>
          )}
          <CustomerTable />
        </div>
      </main>
    </div>
  )
}

/** Variation: Admin-authored announcement. Text an admin set in settings, shown to everyone; details expand. */
export function AdminAuthoredAnnouncement() {
  const [shown, setShown] = useState(true)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {shown && (
        <Collapsible>
          <section aria-label="Announcement" data-part="Banner bar" className="shrink-0 bg-ink px-4 py-2 text-sm text-paper">
            <div className="flex items-center gap-3">
              <span data-part="Status icon" className="inline-flex">
                <I name="info" />
              </span>
              <p className="min-w-0 flex-1 truncate">
                <strong data-part="Heading" className="font-semibold">Scheduled maintenance</strong>{' '}
                <span data-part="Message">Sat, Dec 19, 22:00–23:30 UTC. Editing is paused during this window.</span>
              </p>
              <CollapsibleTrigger
                data-part="Action"
                className="group inline-flex min-h-0 shrink-0 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1.5 py-0.5 font-semibold text-paper hover:bg-surface/20"
              >
                Details
                <I name="chevronDown" size={14} className="transition-transform group-data-open:rotate-180 motion-reduce:transition-none" />
              </CollapsibleTrigger>
              <Dismiss label="Dismiss announcement" onPress={() => setShown(false)} />
            </div>
            <CollapsiblePanel className="text-paper">
              <div className="flex flex-col gap-1 ps-8 pt-2 pb-1 text-sm opacity-90">
                <p>We are moving the database to faster storage. You can still read issues and docs; saving, comments and imports resume at 23:30 UTC.</p>
                <p className="text-xs">Posted by IT Operations on Dec 16 · Shown to all members</p>
              </div>
            </CollapsiblePanel>
          </section>
        </Collapsible>
      )}
      <AppTop />
      <div className="flex min-h-0 flex-1">
        <SideList active="Board" />
        <main className="flex min-w-0 flex-1 flex-col">
          <PageHead title="Board">
            {!shown && (
              <Btn size="sm" variant="ghost" onClick={() => setShown(true)}>
                Show announcement
              </Btn>
            )}
          </PageHead>
          <div className="min-h-0 flex-1 overflow-auto">
            <IssueRows count={9} />
          </div>
        </main>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const ATL: Record<'warning' | 'error' | 'announcement', { tone: Tone; text: string; action: string }> = {
  warning: { tone: 'warning', text: 'Your site will be read-only from 22:00 UTC on Dec 19 while we move it to a new region in Frankfurt.', action: 'Read more' },
  error: { tone: 'critical', text: 'Issue search is down. Some boards may show out-of-date results until the incident is resolved.', action: 'View status' },
  announcement: { tone: 'announce', text: 'Northwind is closed Dec 24 – Jan 2. Urgent requests go to the on-call rota.', action: 'See on-call' },
}

/** Pattern as seen in Atlassian: a one-line bar at the very top; announcements drop the icon. */
export function AtlassianBanner() {
  const [kind, setKind] = useState<keyof typeof ATL>('warning')
  const b = ATL[kind]
  const t = TONE[b.tone]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <section aria-label="Site banner" data-part="Banner bar" className={cx('flex h-10 shrink-0 items-center justify-center gap-2 px-4 text-sm', t.bar)}>
        {t.icon && (
          <span data-part="Status icon" className="inline-flex">
            <I name={t.icon} />
          </span>
        )}
        <span data-part="Message" className="min-w-0 truncate font-medium">
          {b.text}
        </span>
        <BarLink>{b.action}</BarLink>
      </section>
      <AppTop />
      <div className="flex min-h-0 flex-1">
        <SideList />
        <main className="flex min-w-0 flex-1 flex-col">
          <PageHead title="Active issues">
            <SegmentedControl
              aria-label="Banner appearance"
              value={kind}
              onValueChange={(v) => v && setKind(v as keyof typeof ATL)}
              className="text-xs"
            >
              <SegmentedControlIndicator />
              <SegmentedControlItem value="warning">Warning</SegmentedControlItem>
              <SegmentedControlItem value="error">Error</SegmentedControlItem>
              <SegmentedControlItem value="announcement">
                <span className="hidden @sm:inline">Announcement</span>
                <span className="@sm:hidden">Notice</span>
              </SegmentedControlItem>
            </SegmentedControl>
          </PageHead>
          <div className="min-h-0 flex-1 overflow-auto">
            <IssueRows />
          </div>
        </main>
      </div>
    </div>
  )
}

/** Pattern as seen in GOV.UK: a bordered box with a title strip, right before the h1. */
export function GovukNotificationBanner() {
  const [sent, setSent] = useState(false)
  const success = useRef<HTMLElement>(null)
  useEffect(() => {
    if (sent) success.current?.focus()
  }, [sent])
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-3 border-b-4 border-accent bg-ink px-4 text-paper">
        <I name="shield" size={18} />
        <span className="text-sm font-semibold">Renew a trading licence</span>
        <span className="flex-1" />
        <a href="#" onClick={prevent} className="text-sm text-paper underline underline-offset-2">
          Sign out
        </a>
      </header>
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-5">
          <section
            ref={success}
            tabIndex={-1}
            role={sent ? 'alert' : 'region'}
            aria-labelledby="govuk-banner-title"
            data-part="Banner bar"
            className={cx('rounded-(--radius-sm) border-4 outline-offset-2', sent ? 'border-ink bg-ink' : 'border-accent bg-accent')}
          >
            <h2 id="govuk-banner-title" data-part="Heading" className={cx('px-4 py-1 text-sm font-semibold', sent ? 'text-paper' : 'text-(--accent-ink)')}>
              {sent ? 'Success' : 'Important'}
            </h2>
            <div className="bg-surface px-4 py-3">
              <p data-part="Message" className="text-base font-semibold">
                {sent ? 'Your documents have been sent. We will email you within 5 working days.' : 'You have 9 days to send your proof of address.'}
              </p>
              <p className="mt-1 text-sm">
                <a
                  href="#"
                  data-part="Action"
                  onClick={(e) => {
                    prevent(e)
                    setSent(!sent)
                  }}
                  className="font-medium text-ink underline underline-offset-2"
                >
                  {sent ? 'Send another document' : 'Send your documents now'}
                </a>
              </p>
            </div>
          </section>
          <h1 className="text-2xl font-semibold">Your licence renewal</h1>
          <dl className="divide-y divide-line border-y border-line text-sm">
            {[
              ['Reference', 'TL-2026-48113'],
              ['Business name', 'Northwind Coffee Ltd'],
              ['Licence type', 'Street trading'],
              ['Proof of address', sent ? 'Received Dec 17' : 'Not sent'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 py-2">
                <dt className="w-36 shrink-0 font-medium">{k}</dt>
                <dd className="text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
          {!sent && (
            <div>
              <Btn variant="primary" onClick={() => setSent(true)}>
                Send documents
              </Btn>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

/** Pattern as seen in the Shopify admin: a page-wide banner outside sections and a contextual one inside a card. */
export function ShopifyAdminBanner() {
  const [page, setPage] = useState(true)
  const [ctx, setCtx] = useState(true)
  return (
    <div data-skin="shopify" className="flex h-full min-h-0 flex-col bg-paper">
      <AppTop section="Home" />
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-4 @md:px-6">
          <div className="flex items-center gap-2">
            <h1 className="min-w-0 flex-1 text-xl font-semibold">Payments</h1>
            {(!page || !ctx) && (
              <Btn
                size="sm"
                variant="ghost"
                onClick={() => {
                  setPage(true)
                  setCtx(true)
                }}
              >
                Show banners
              </Btn>
            )}
          </div>
          {page && (
            <PageBanner
              tone="critical"
              label="Payouts paused"
              heading="Payouts are paused"
              onDismiss={() => setPage(false)}
              actions={
                <>
                  <Btn size="sm" data-part="Action">
                    Verify identity
                  </Btn>
                  <Btn size="sm">Learn more</Btn>
                </>
              }
            >
              Confirm your identity by Dec 22 to release $4,830.20 held since Dec 10.
            </PageBanner>
          )}
          <Card className="flex flex-col gap-3 p-4">
            <div className="flex items-center gap-2">
              <h2 className="flex-1 text-sm font-semibold">Payment methods</h2>
              <Badge tone="neutral">3 active</Badge>
            </div>
            {ctx && (
              <PageBanner
                tone="info"
                label="Payment method notice"
                heading="Local methods available"
                onDismiss={() => setCtx(false)}
                actions={
                  <Btn size="sm" data-part="Action">
                    Turn on iDEAL
                  </Btn>
                }
              >
                Customers in the Netherlands paid by card 212 times this month. Offering iDEAL may lift checkout.
              </PageBanner>
            )}
            <ul className="divide-y divide-line text-sm">
              {[
                ['card', 'Cards', 'Visa, Mastercard, Amex'],
                ['globe', 'PayPal', 'Connected Dec 2'],
                ['zap', 'Express checkout', 'Shown on product pages'],
              ].map(([icon, n, d]) => (
                <li key={n} className="flex h-10 items-center gap-3">
                  <I name={icon as IconName} className="text-ink-2" />
                  <span className="flex-1">{n}</span>
                  <span className="hidden text-xs text-ink-3 @sm:inline">{d}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </main>
    </div>
  )
}

const DEFAULT_TEXT = 'Planned upgrade on Sat, Dec 19, 22:00–23:00 UTC. Issues are read-only during the upgrade.'

/** Pattern as seen in Jira Data Center: admins set banner text and visibility, then Set banner. */
export function JiraAnnouncementBanner() {
  const [draft, setDraft] = useState(DEFAULT_TEXT)
  const [visibility, setVisibility] = useState('public')
  const [live, setLive] = useState<{ text: string; visibility: string } | null>({ text: DEFAULT_TEXT, visibility: 'public' })
  const field = 'w-full rounded-(--radius-sm) border border-line-strong bg-surface px-3 py-2 text-sm text-ink'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {live && (
        <section aria-label="Announcement" data-part="Banner bar" className="flex min-h-9 shrink-0 items-center gap-2 bg-accent-soft px-4 py-1.5 text-sm text-ink">
          <I name="info" size={16} />
          <span data-part="Message" className="min-w-0 flex-1 truncate">
            {live.text}
          </span>
          {live.visibility === 'private' && <Badge tone="outline">Members only</Badge>}
        </section>
      )}
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
        <OrgMark name="Northwind" />
        <span className="text-sm font-semibold">Administration</span>
        <span className="flex-1" />
        <Ava name="Jonas Weber" size="sm" />
      </header>
      <div className="flex min-h-0 flex-1">
        <nav aria-label="Administration" className="hidden w-48 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @lg:flex">
          <p className="px-2 pt-1 pb-1 text-xs font-medium text-ink-3">System</p>
          {['General configuration', 'Announcement banner', 'Look and feel', 'Mail servers', 'Audit log'].map((l) => (
            <NavLink key={l} label={l} active={l === 'Announcement banner'} />
          ))}
        </nav>
        <main className="min-h-0 min-w-0 flex-1 overflow-auto">
          <form
            data-part="Announcement settings"
            className="flex max-w-xl flex-col gap-4 p-4 @md:p-5"
            onSubmit={(e) => {
              e.preventDefault()
              setLive(draft.trim() ? { text: draft.trim(), visibility } : null)
            }}
          >
            <div>
              <h1 className="text-lg font-semibold">Announcement banner</h1>
              <p className="text-sm text-ink-2">Shown at the top of every page. Keep it to one dated sentence.</p>
            </div>
            <Field className="flex flex-col gap-1.5">
              <FieldLabel className="text-sm font-medium">Banner text</FieldLabel>
              <Textarea value={draft} onValueChange={setDraft} rows={3} className={cx(field, 'h-auto resize-none')} />
              <FieldDescription className="text-xs text-ink-3">Basic formatting allowed. Leave empty to remove the banner.</FieldDescription>
            </Field>
            <Field className="flex flex-col gap-1.5">
              <FieldLabel className="text-sm font-medium">Visibility</FieldLabel>
              <RadioGroup value={visibility} onValueChange={(v) => v && setVisibility(v as string)} className="flex-row gap-5">
                {[
                  ['public', 'Public', 'Also on the sign-in page'],
                  ['private', 'Private', 'Signed-in members only'],
                ].map(([v, l, d]) => (
                  <label key={v} className="flex items-start gap-2 text-sm">
                    <Radio value={v} className="mt-0.5">
                      <RadioIndicator />
                    </Radio>
                    <span>
                      {l}
                      <span className="block text-xs text-ink-3">{d}</span>
                    </span>
                  </label>
                ))}
              </RadioGroup>
            </Field>
            <div className="flex gap-2">
              <Btn type="submit" variant="primary" data-part="Action">
                Set banner
              </Btn>
              <Btn
                variant="ghost"
                disabled={!live}
                onClick={() => {
                  setLive(null)
                  setDraft('')
                }}
              >
                Remove banner
              </Btn>
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}
