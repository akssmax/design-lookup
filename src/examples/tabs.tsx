/**
 * Tabs: every example is the shared <TabBar> or <WorkspaceTabBar> (components/TabBar.tsx) with its own content and a
 * system's skin. Sizes, inks and the active marker come from each skin's --tab-* tokens (skins/*.css).
 */
import { Input } from '@ui-sdk/react/input'
import { Ava, Badge, Btn, I, IconBtn, ISSUES, PEOPLE, PriorityIcon, STATUS } from './_kit'
import type { IconName, Tone } from './_kit'
import { IssueRows, OrgMark } from './_shell'
import { TabBar, WorkspaceTabBar, useWorkspace } from './components/TabBar'
import type { TabItem, WorkTab } from './components/TabBar'
import './skins/material.css'
import './skins/primer.css'
import './skins/fluent.css'
import './skins/atlassian.css'
import './skins/salesforce.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Row = { icon: IconName; title: string; meta: string; badge?: [string, Tone] }

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => (
        <li key={r.title} className="flex h-10 min-w-0 items-center gap-3 px-4 text-sm">
          <I name={r.icon} size={15} className="text-ink-3" />
          <span className="min-w-0 flex-1 truncate">{r.title}</span>
          {r.badge && <Badge tone={r.badge[1]}>{r.badge[0]}</Badge>}
          <span className="hidden w-24 shrink-0 text-right text-xs text-ink-3 @sm:inline">{r.meta}</span>
        </li>
      ))}
    </ul>
  )
}

/* ── Variation: Underline tabs ────────────────────────────────────────── */

const INVOICES: Row[] = [
  { icon: 'file', title: 'INV-2041 · Freight, December', meta: 'Dec 12, 2026', badge: ['Overdue', 'accent'] },
  { icon: 'file', title: 'INV-2033 · Warehousing, November', meta: 'Nov 30, 2026', badge: ['Open', 'outline'] },
  { icon: 'file', title: 'INV-2018 · Freight, November', meta: 'Nov 14, 2026', badge: ['Paid', 'strong'] },
  { icon: 'file', title: 'INV-1997 · Customs handling', meta: 'Oct 28, 2026', badge: ['Paid', 'strong'] },
  { icon: 'file', title: 'INV-1980 · Freight, October', meta: 'Oct 12, 2026', badge: ['Paid', 'strong'] },
  { icon: 'file', title: 'INV-1962 · Warehousing, September', meta: 'Sep 30, 2026', badge: ['Paid', 'strong'] },
]

const PAYMENTS: Row[] = [
  { icon: 'card', title: '€3,410.00 · Bank transfer', meta: 'Dec 2, 2026', badge: ['Settled', 'neutral'] },
  { icon: 'card', title: '€1,980.00 · Card ending 4417', meta: 'Nov 18, 2026', badge: ['Settled', 'neutral'] },
  { icon: 'card', title: '€640.00 · Card ending 4417', meta: 'Nov 3, 2026', badge: ['Refunded', 'outline'] },
  { icon: 'card', title: '€5,200.00 · Bank transfer', meta: 'Oct 21, 2026', badge: ['Settled', 'neutral'] },
]

const ACTIVITY: Row[] = [
  { icon: 'mail', title: 'Reminder sent for INV-2041', meta: '2h ago' },
  { icon: 'edit', title: 'Maya Chen changed payment terms to Net 30', meta: 'Yesterday' },
  { icon: 'card', title: 'Payment of €3,410.00 received', meta: 'Dec 2' },
  { icon: 'user', title: 'Dev Patel added Hana Sato as billing contact', meta: 'Nov 27' },
  { icon: 'file', title: 'INV-2033 created', meta: 'Nov 30' },
]

const NOTES: Row[] = [
  { icon: 'doc', title: 'Prefers invoices split by cost centre', meta: 'Maya Chen' },
  { icon: 'doc', title: 'Quarterly review call booked for Jan 14', meta: 'Dev Patel' },
  { icon: 'doc', title: 'Asked about volume discount above 40 pallets', meta: 'Tomás Ortega' },
]

const CUSTOMER_TABS: TabItem[] = [
  { value: 'overview', label: 'Overview' },
  { value: 'invoices', label: 'Invoices', count: 12 },
  { value: 'payments', label: 'Payments', count: 4 },
  { value: 'activity', label: 'Activity' },
]

function CustomerOverview() {
  const stats: [string, string, string][] = [
    ['Balance due', '€4,820.00', '1 invoice overdue'],
    ['Lifetime value', '€182,400', 'since Mar 2022'],
    ['Average days to pay', '24 days', '6 days faster than terms'],
  ]
  return (
    <div className="p-4">
      <div className="grid gap-3 @md:grid-cols-3">
        {stats.map(([k, v, s]) => (
          <div key={k} className="rounded-(--radius) border border-line p-3">
            <div className="text-xs text-ink-3">{k}</div>
            <div className="mt-1 text-lg font-semibold tabular-nums">{v}</div>
            <div className="text-xs text-ink-2">{s}</div>
          </div>
        ))}
      </div>
      <h3 className="mt-4 mb-2 text-xs font-medium text-ink-3">Contacts</h3>
      <ul className="divide-y divide-line rounded-(--radius) border border-line">
        {[
          ['Hana Sato', 'Billing · hana@acme-logistics.de'],
          ['Kofi Mensah', 'Operations · kofi@acme-logistics.de'],
          ['Ines Duarte', 'Purchasing · ines@acme-logistics.de'],
        ].map(([n, r]) => (
          <li key={n} className="flex h-10 items-center gap-2.5 px-3 text-sm">
            <Ava name={n} size="xs" />
            <span className="font-medium">{n}</span>
            <span className="min-w-0 truncate text-xs text-ink-3">{r}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Variation: Underline tabs. A customer record split into sections; counts sit beside the labels. */
export function UnderlineTabs() {
  return (
    <div data-skin="default" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex shrink-0 items-start gap-3 px-4 pt-4 pb-3">
        <Ava name="Acme Logistics" size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold">Acme Logistics GmbH</h2>
          <p className="truncate text-xs text-ink-3">Customer since Mar 2022 · Net 30 · Berlin</p>
        </div>
        <Btn size="sm" className="@max-sm:hidden">
          Edit
        </Btn>
        <Btn size="sm" variant="primary" icon="plus">
          New invoice
        </Btn>
      </header>
      <TabBar
        items={CUSTOMER_TABS}
        label="Customer"
        overflow="more"
        panel={(t) =>
          t.value === 'overview' ? <CustomerOverview /> : <Rows rows={t.value === 'invoices' ? INVOICES : t.value === 'payments' ? PAYMENTS : [...ACTIVITY, ...NOTES]} />
        }
      />
    </div>
  )
}

/* ── Variation: Overflow tabs ─────────────────────────────────────────── */

const PROJECT_TABS: TabItem[] = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks', count: 24 },
  { value: 'timeline', label: 'Timeline' },
  { value: 'files', label: 'Files', count: 18 },
  { value: 'discussions', label: 'Discussions', count: 6 },
  { value: 'budget', label: 'Budget' },
  { value: 'reports', label: 'Reports' },
  { value: 'automations', label: 'Automations' },
  { value: 'members', label: 'Members', count: 9 },
]

const GENERIC: Record<string, Row[]> = {
  files: [
    { icon: 'image', title: 'Homepage hero v4.png', meta: '2.4 MB' },
    { icon: 'doc', title: 'Content inventory.xlsx', meta: '310 KB' },
    { icon: 'file', title: 'Navigation audit.pdf', meta: '1.1 MB' },
    { icon: 'image', title: 'Pricing page mobile.png', meta: '880 KB' },
  ],
  discussions: [
    { icon: 'message', title: 'Should pricing move into the main nav?', meta: '14 replies' },
    { icon: 'message', title: 'Hero copy options for the launch', meta: '8 replies' },
    { icon: 'message', title: 'Accessibility review findings', meta: '5 replies' },
  ],
  members: PEOPLE.slice(0, 6).map((p) => ({ icon: 'user' as IconName, title: `${p.name} · ${p.role}`, meta: p.email })),
  budget: [
    { icon: 'card', title: 'Design and research', meta: '€38,000' },
    { icon: 'card', title: 'Engineering', meta: '€64,500' },
    { icon: 'card', title: 'Copywriting', meta: '€9,200' },
  ],
}

function projectPanel(t: TabItem) {
  if (t.value === 'tasks' || t.value === 'overview') return <IssueRows count={10} />
  const rows = GENERIC[t.value] ?? [
    { icon: 'zap', title: 'When a task is done, move it to Archive', meta: 'Active' },
    { icon: 'clock', title: 'Weekly summary to the website channel', meta: 'Mondays 9:00' },
    { icon: 'user', title: 'Assign new bugs to the on-call designer', meta: 'Active' },
    { icon: 'calendar', title: 'Remind owners two days before due', meta: 'Active' },
    { icon: 'chart', title: 'Burn-up report to stakeholders', meta: 'Fridays 16:00' },
    { icon: 'flag', title: 'Flag tasks blocked for over 3 days', meta: 'Paused' },
  ]
  return <Rows rows={rows} />
}

/** Variation: Overflow tabs. Tabs that don't fit move into a More menu; picking one brings it into the row. */
export function OverflowTabs() {
  return (
    <div data-skin="default" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2 px-4">
        <I name="layers" className="text-ink-3" />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Website redesign</h2>
        <Btn size="sm" icon="users" className="@max-sm:hidden">
          Share
        </Btn>
      </header>
      <TabBar items={PROJECT_TABS} label="Project" overflow="more" panel={projectPanel} />
    </div>
  )
}

/* ── Variation: Workspace tabs ────────────────────────────────────────── */

const CASE_DETAIL: [string, string][] = [
  ['Status', 'Waiting on customer'],
  ['Priority', 'High'],
  ['Channel', 'Email'],
  ['Order', '7731 · €128.40'],
  ['Opened', 'Dec 15, 2026 · 09:42'],
  ['Owner', 'Sam Okafor'],
]

function RecordBody({ tab }: { tab: WorkTab }) {
  return (
    <div className="grid gap-4 p-4 @lg:grid-cols-5">
      <section className="@lg:col-span-3">
        <h3 className="text-base font-semibold">{tab.label}</h3>
        <p className="mt-1 text-sm text-ink-2">
          {tab.icon === 'inbox'
            ? 'Customer reports the refund for a returned jacket has not arrived after 9 days.'
            : tab.icon === 'user'
              ? 'Contact at Acme Logistics. Prefers email, replies within a day.'
              : 'Account with 3 open cases and €4,820.00 outstanding.'}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {CASE_DETAIL.map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="text-xs text-ink-3">{k}</dt>
              <dd className="truncate">{v}</dd>
            </div>
          ))}
        </dl>
        <h4 className="mt-4 mb-1.5 text-xs font-medium text-ink-3">Latest email</h4>
        <div className="rounded-(--radius) border border-line p-3 text-sm">
          <div className="flex items-center gap-2">
            <Ava name="Ines Duarte" size="xs" />
            <span className="font-medium">Ines Duarte</span>
            <span className="ms-auto text-xs text-ink-3">10:12</span>
          </div>
          <p className="mt-1.5 text-ink-2">Hi, I sent the jacket back on Dec 6 and the tracking says it arrived. Could you check where my refund is?</p>
        </div>
      </section>
      <section className="hidden rounded-(--radius) border border-line @lg:col-span-2 @lg:block">
        <h4 className="border-b border-line px-3 py-2 text-xs font-medium text-ink-3">Activity</h4>
        <ul className="divide-y divide-line text-xs">
          {[
            'Email from Ines Duarte · 10:12',
            'Status set to Waiting on customer · 10:30',
            'Refund requested in billing · Dec 15',
            'Return received at warehouse · Dec 9',
            'Sam Okafor took ownership · Dec 15',
            'Case created from email · Dec 15',
          ].map((a) => (
            <li key={a} className="px-3 py-2 text-ink-2">{a}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const START: WorkTab[] = [
  { value: 'case-00481', label: 'Case 00481', icon: 'inbox', sub: ['Case 00481', 'Ines Duarte', 'Order 7731'] },
  { value: 'ines', label: 'Ines Duarte', icon: 'user' },
  { value: 'acme', label: 'Acme Logistics', icon: 'box' },
  { value: 'case-00477', label: 'Case 00477', icon: 'inbox', sub: ['Case 00477', 'Kofi Mensah'] },
]

const newCase = (n: number): WorkTab => ({ value: `case-new-${n}`, label: `New case 0048${1 + n}`, icon: 'inbox' })

/** Variation: Workspace tabs. Closable record tabs, like a browser: + opens a new case, × or Delete closes one. */
export function WorkspaceTabs() {
  const ws = useWorkspace(START.slice(0, 3), newCase)
  return (
    <div data-skin="default" className="flex h-full min-h-0 flex-col bg-surface">
      <WorkspaceTabBar ws={ws} label="Open records" panel={(t) => <RecordBody tab={t} />} />
    </div>
  )
}

/* ══ Variants: system skins ══════════════════════════════════════════════ */

const MAIL_TABS: TabItem[] = [
  { value: 'primary', label: 'Primary', icon: 'inbox' },
  { value: 'updates', label: 'Updates', icon: 'bell', count: 12, fresh: true },
  { value: 'social', label: 'Social', icon: 'users', count: 4, fresh: true },
]

const MAIL: Record<string, [string, string, string][]> = {
  primary: [
    ['Maya Chen', 'Design review moved to Thursday', 'Can we push the review to 2pm? The prototype needs one more pass.'],
    ['Jonas Weber', 'Release notes for 4.12', 'Draft is in the doc, please add the billing changes.'],
    ['Aiko Tanaka', 'November revenue numbers', 'Dashboard is updated with the final figures.'],
    ['Sam Okafor', 'Escalation: SSO login loop', 'Two enterprise customers hit this today.'],
    ['Lena Novak', 'Webhook retries', 'Rate limiting is live behind a flag.'],
    ['Tomás Ortega', 'Q1 roadmap draft', 'Comments welcome until Friday.'],
    ['Dev Patel', 'Renewal call with Acme', 'They want to add 40 seats in January.'],
  ],
  updates: [
    ['Northwind Billing', 'Your December invoice is ready', 'Invoice INV-2041 for €1,240.00 is available.'],
    ['Calendar', 'Reminder: Sprint 25 planning', 'Tomorrow at 10:00, Room 3 and video.'],
    ['Deploys', 'web-9f3c2a1 is live', 'Production deploy finished in 2m 14s.'],
  ],
  social: [
    ['Priya Raman', 'mentioned you in Frontend guild', '“@you can you share the focus ring tokens?”'],
    ['Dev Patel', 'shared an album', 'Team offsite in Lisbon, 48 photos.'],
  ],
}

/** Pattern as seen in Material 3: equal-width icon tabs under the app bar; a badge clears once its tab is viewed. */
export function MaterialPrimaryTabs() {
  return (
    <div data-skin="material" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-16 shrink-0 items-center gap-1 px-1">
        <IconBtn label="Open navigation" icon="menu" className="size-12" />
        <span className="flex-1 px-1 text-xl">Mail</span>
        <IconBtn label="Search" icon="search" className="size-12" />
      </header>
      <TabBar
        items={MAIL_TABS}
        label="Mail categories"
        stacked
        fill
        indicator="label"
        inset=""
        panel={(t) => (
          <ul>
            {MAIL[t.value].map(([from, subject, preview]) => (
              <li key={subject} className="flex gap-3 px-4 py-3">
                <Ava name={from} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{from}</div>
                  <div className="truncate text-sm">{subject}</div>
                  <div className="truncate text-xs text-ink-3">{preview}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      />
    </div>
  )
}

const REPO_TABS: TabItem[] = [
  { value: 'code', label: 'Code', icon: 'code' },
  { value: 'issues', label: 'Issues', icon: 'circleDot', count: 42 },
  { value: 'pulls', label: 'Pull requests', icon: 'git', count: 7 },
  { value: 'actions', label: 'Actions', icon: 'play' },
  { value: 'projects', label: 'Projects', icon: 'table', count: 2 },
  { value: 'wiki', label: 'Wiki', icon: 'doc' },
  { value: 'security', label: 'Security', icon: 'shield' },
  { value: 'insights', label: 'Insights', icon: 'chart' },
  { value: 'settings', label: 'Settings', icon: 'settings' },
]

const CODE_ROWS: Row[] = [
  { icon: 'folder', title: '.github/workflows', meta: '3 days ago' },
  { icon: 'folder', title: 'src/billing', meta: 'yesterday' },
  { icon: 'folder', title: 'src/webhooks', meta: '2 hours ago' },
  { icon: 'folder', title: 'test', meta: 'last week' },
  { icon: 'file', title: 'README.md', meta: 'last month' },
  { icon: 'file', title: 'package.json', meta: '2 hours ago' },
  { icon: 'file', title: 'tsconfig.json', meta: 'in October' },
  { icon: 'file', title: 'LICENSE', meta: 'in 2024' },
  { icon: 'file', title: 'CHANGELOG.md', meta: 'yesterday' },
  { icon: 'file', title: '.env.example', meta: 'last week' },
]

function repoPanel(t: TabItem) {
  if (t.value === 'code') return <Rows rows={CODE_ROWS} />
  if (t.value === 'issues') return <IssueRows count={8} />
  if (t.value === 'pulls')
    return (
      <Rows
        rows={[
          { icon: 'git', title: 'Retry webhooks with exponential backoff', meta: 'PR 318', badge: ['Review', 'soft'] },
          { icon: 'git', title: 'Split invoice export into chunks', meta: 'PR 316', badge: ['Draft', 'outline'] },
          { icon: 'git', title: 'Bump stripe-node to 17.4', meta: 'PR 311' },
        ]}
      />
    )
  return <Rows rows={[{ icon: t.icon ?? 'doc', title: `${t.label} for payments-api`, meta: 'Updated today' }, { icon: 'clock', title: 'Last run 12 minutes ago', meta: 'main' }]} />
}

/** Pattern as seen in Primer: repository areas with icons and counters; icons drop and extras move to More as it narrows. */
export function PrimerUnderlineNav() {
  return (
    <div data-skin="primer" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2 px-4">
        <I name="box" className="text-ink-3" />
        <h2 className="min-w-0 truncate text-sm">
          <span className="text-ink-2">northwind / </span>
          <span className="font-semibold">payments-api</span>
        </h2>
        <Badge tone="outline">Public</Badge>
      </header>
      <TabBar items={REPO_TABS} label="Repository" overflow="more" iconsFrom="lg" inset="px-3" panel={repoPanel} />
    </div>
  )
}

const CHANNEL_TABS: TabItem[] = [
  { value: 'posts', label: 'Posts', icon: 'message' },
  { value: 'files', label: 'Files', icon: 'folder' },
  { value: 'notes', label: 'Meeting notes', icon: 'doc' },
  { value: 'tasks', label: 'Tasks', icon: 'checkCircle' },
  { value: 'wiki', label: 'Wiki', icon: 'bookmark' },
  { value: 'approvals', label: 'Approvals', icon: 'thumbUp' },
  { value: 'insights', label: 'Insights', icon: 'chart' },
  { value: 'whiteboard', label: 'Whiteboard', icon: 'edit' },
]

function channelPanel(t: TabItem) {
  if (t.value === 'posts')
    return (
      <ul className="divide-y divide-line">
        {[
          ['Tomás Ortega', 'Q1 roadmap draft is ready for comments. Please add risks by Friday.', '9:14'],
          ['Aiko Tanaka', 'Funnel numbers for November are in the Insights tab.', '10:02'],
          ['Maya Chen', 'Pricing page prototype, round 2. Feedback thread below.', '11:30'],
          ['Jonas Weber', 'Heads-up: staging is down 13:00–13:30 for the database upgrade.', '12:05'],
          ['Lena Novak', 'Customer interviews are booked for next week. Sign up for a slot in the Wiki.', '14:20'],
          ['Sam Okafor', 'Support volume dropped 12% after the help centre update. Details in Insights.', '16:45'],
        ].map(([n, m, t]) => (
          <li key={m} className="flex gap-3 px-4 py-2.5">
            <Ava name={n} size="md" />
            <div className="min-w-0">
              <div className="text-sm"><span className="font-semibold">{n}</span> <span className="text-xs text-ink-3">{t}</span></div>
              <p className="text-sm text-ink-2">{m}</p>
            </div>
          </li>
        ))}
      </ul>
    )
  return projectPanel(t)
}

/** Pattern as seen in Fluent 2: icon-and-text tabs never wrap; the rest sit behind a +N overflow button. */
export function FluentTablistOverflow() {
  return (
    <div data-skin="fluent" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2.5 px-4">
        <OrgMark name="Planning" />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Product planning</h2>
        <Btn size="sm" icon="phone" className="@max-sm:hidden">
          Meet
        </Btn>
      </header>
      <TabBar items={CHANNEL_TABS} label="Channel" overflow="count" panel={channelPanel} />
    </div>
  )
}

const ACTIVITY_TABS: TabItem[] = ['All', 'Comments', 'History', 'Work log'].map((l) => ({ value: l.toLowerCase(), label: l }))

/** Pattern as seen in Atlassian: an issue's activity groups comments, history and work log under one set of tabs. */
export function AtlassianTabs() {
  const issue = ISSUES[0]
  const comments: [string, string, string][] = [
    ['Jonas Weber', 'Reproduced on staging with coupon WINTER10 plus any gift card.', '2 hours ago'],
    ['Priya Raman', 'The discount is applied twice when the gift card covers the remainder.', '1 hour ago'],
    ['Sam Okafor', 'Two customers reported this today, linking their tickets.', '40 minutes ago'],
  ]
  const history: [string, string][] = [
    ['Priya Raman changed Status from To Do to In Progress', '3 hours ago'],
    ['Jonas Weber changed Priority from High to Urgent', '3 hours ago'],
    ['Sam Okafor created the issue', 'Yesterday'],
  ]
  const work: [string, string, string][] = [
    ['Priya Raman', '2h 30m', 'Dec 17'],
    ['Priya Raman', '1h 15m', 'Dec 16'],
  ]
  const commentList = comments.map(([n, m, t]) => (
    <div key={m} className="flex gap-2.5">
      <Ava name={n} size="sm" />
      <div className="min-w-0 text-sm">
        <div>
          <span className="font-semibold">{n}</span> <span className="text-xs text-ink-3">{t}</span>
        </div>
        <p className="text-ink-2">{m}</p>
      </div>
    </div>
  ))
  const historyList = history.map(([h, t]) => (
    <li key={h} className="flex gap-2 py-2">
      <span className="min-w-0 flex-1 text-ink-2">{h}</span>
      <span className="text-xs text-ink-3">{t}</span>
    </li>
  ))
  return (
    <div data-skin="atlassian" className="flex h-full min-h-0 flex-col overflow-auto bg-surface p-4">
      <div className="flex items-center gap-2 text-xs text-ink-3">
        <span>Payments</span>
        <I name="chevronRight" size={12} />
        <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono">{issue.key}</span>
      </div>
      <h2 className="mt-1 text-lg font-semibold">{issue.title}</h2>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        <Badge tone={STATUS[issue.status].tone} icon={STATUS[issue.status].icon}>
          {issue.status}
        </Badge>
        <span className="inline-flex items-center gap-1 text-ink-2">
          <PriorityIcon level={issue.priority} /> {issue.priority}
        </span>
        <span className="inline-flex items-center gap-1 text-ink-2">
          <Ava name={issue.assignee} size="xs" /> {issue.assignee}
        </span>
      </div>
      <h3 className="mt-4 text-sm font-semibold">Description</h3>
      <p className="mt-1 text-sm text-ink-2">When a customer applies a coupon and pays the rest with a gift card, checkout fails with a 500 at the payment step.</p>
      <h3 className="mt-4 text-sm font-semibold">Activity</h3>
      <TabBar
        items={ACTIVITY_TABS}
        label="Activity"
        defaultValue="comments"
        inset=""
        className="mt-1 flex-none"
        panelClassName="pt-3"
        panel={(t) =>
          t.value === 'comments' ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Ava name="Maya Chen" size="sm" />
                <Input aria-label="Add a comment" placeholder="Add a comment…" className="h-8 flex-1 text-sm" />
              </div>
              {commentList}
            </div>
          ) : t.value === 'history' ? (
            <ul className="divide-y divide-line text-sm">{historyList}</ul>
          ) : t.value === 'work log' ? (
            <ul className="divide-y divide-line text-sm">
              {work.map(([n, d, when]) => (
                <li key={when} className="flex items-center gap-2 py-2">
                  <Ava name={n} size="xs" />
                  <span className="flex-1">
                    {n} logged <b>{d}</b>
                  </span>
                  <span className="text-xs text-ink-3">{when}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-3">
              {commentList}
              <ul className="divide-y divide-line text-sm">{historyList}</ul>
            </div>
          )
        }
      />
    </div>
  )
}

const SUB_ICON = (s: string, i: number): IconName => (i === 0 ? 'inbox' : s.startsWith('Order') ? 'cart' : 'user')

/** Pattern as seen in Salesforce: record tabs with a menu to refresh, pin or close, and related records as subtabs. */
export function SalesforceWorkspaceTabs() {
  const ws = useWorkspace(START, newCase)
  return (
    <div data-skin="salesforce" className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-3">
        <I name="grid" size={16} className="text-ink-3" />
        <span className="text-sm font-semibold">Service console</span>
        <span className="hidden text-xs text-ink-3 @md:inline">· Cases</span>
      </div>
      <WorkspaceTabBar
        ws={ws}
        label="Workspace tabs"
        menu
        panel={(t) =>
          t.sub ? (
            <TabBar
              items={t.sub.map((s, i) => ({ value: s, label: s, icon: SUB_ICON(s, i) }))}
              label={`${t.label} subtabs`}
              panel={(s) => <RecordBody tab={s.value === t.sub?.[0] ? t : { value: s.value, label: s.label, icon: s.value.startsWith('Order') ? 'box' : 'user' }} />}
            />
          ) : (
            <RecordBody tab={t} />
          )
        }
      />
    </div>
  )
}
