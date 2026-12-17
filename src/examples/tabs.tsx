import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Badge, Btn, I, IconBtn, ISSUES, PEOPLE, PriorityIcon, STATUS, cx } from './_kit'
import type { IconName, Tone } from './_kit'
import { IssueRows, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

const TAB_BASE = 'shrink-0 gap-1.5 text-ink-2 hover:text-ink data-selected:border-b-transparent data-selected:text-ink'
const TAB = cx(TAB_BASE, 'h-9 px-2.5 text-sm')

function Indicator({ className = '-bottom-px h-0.5 bg-ink' }: { className?: string }) {
  return (
    <TabsIndicator
      data-part="Active indicator"
      className={cx(
        'pointer-events-none absolute left-(--active-tab-left) w-(--active-tab-width) transition-[left,width] duration-200 ease-out not-data-visible:hidden motion-reduce:transition-none', // design-lint-ignore indicator slides by left and width
        className,
      )}
    />
  )
}

function Count({ n, narrowHide }: { n: number | string; narrowHide?: boolean }) {
  return (
    <span data-part="Count badge" className={cx(narrowHide ? 'hidden @sm:inline-flex' : 'inline-flex', 'h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium tabular-nums text-ink-2')}>
      {n}
    </span>
  )
}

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

const PANEL = 'min-h-0 flex-1 overflow-auto pt-0'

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

export function UnderlineTabs() {
  const stats: [string, string, string][] = [
    ['Balance due', '€4,820.00', '1 invoice overdue'],
    ['Lifetime value', '€182,400', 'since Mar 2022'],
    ['Average days to pay', '24 days', '6 days faster than terms'],
  ]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex shrink-0 items-start gap-3 px-4 pt-4 pb-3">
        <Ava name="Acme Logistics" size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold">Acme Logistics GmbH</h2>
          <p className="truncate text-xs text-ink-3">Customer since Mar 2022 · Net 30 · Berlin</p>
        </div>
        <Btn size="sm" className="@max-sm:hidden">Edit</Btn>
        <Btn size="sm" variant="primary" icon="plus">New invoice</Btn>
      </header>
      <Tabs defaultValue="overview" className="min-h-0 flex-1">
        <TabsList aria-label="Customer" data-part="Tab list" className="relative shrink-0 gap-1 overflow-hidden border-line px-2">
          <TabsTab value="overview" className={TAB}>Overview</TabsTab>
          <TabsTab value="invoices" className={TAB}>Invoices <Count n={12} narrowHide /></TabsTab>
          <TabsTab value="payments" className={TAB}>Payments <Count n={4} narrowHide /></TabsTab>
          <TabsTab value="activity" className={TAB}>Activity</TabsTab>
          <Indicator />
        </TabsList>
        <TabsPanel value="overview" data-part="Tab panel" className={PANEL}>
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
            {[['Hana Sato', 'Billing · hana@acme-logistics.de'], ['Kofi Mensah', 'Operations · kofi@acme-logistics.de'], ['Ines Duarte', 'Purchasing · ines@acme-logistics.de']].map(([n, r]) => (
              <li key={n} className="flex h-10 items-center gap-2.5 px-3">
                <Ava name={n} size="xs" />
                <span className="font-medium">{n}</span>
                <span className="min-w-0 truncate text-xs text-ink-3">{r}</span>
              </li>
            ))}
          </ul>
          </div>
        </TabsPanel>
        <TabsPanel value="invoices" data-part="Tab panel" className={PANEL}><Rows rows={INVOICES} /></TabsPanel>
        <TabsPanel value="payments" data-part="Tab panel" className={PANEL}><Rows rows={PAYMENTS} /></TabsPanel>
        <TabsPanel value="activity" data-part="Tab panel" className={PANEL}><Rows rows={[...ACTIVITY, ...NOTES]} /></TabsPanel>
      </Tabs>
    </div>
  )
}

/* ── Overflow tabs: measured, extras go to a More menu ────────────────── */

type OTab = { value: string; label: string; icon?: IconName; count?: number }

/** How many tabs fit, measured from a hidden copy of the labels. */
function useFit(count: number, reserve: number) {
  const box = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(count)
  useLayoutEffect(() => {
    const el = box.current
    const m = measure.current
    if (!el || !m) return
    const run = () => {
      const widths = [...m.children].map((c) => (c as HTMLElement).offsetWidth + 4)
      const total = widths.reduce((a, b) => a + b, 0)
      const avail = el.clientWidth
      if (total <= avail) return setFit(count)
      let used = reserve
      let n = 0
      while (n < widths.length && used + widths[n] <= avail) used += widths[n++]
      setFit(Math.max(1, n))
    }
    run()
    const ro = new ResizeObserver(run)
    ro.observe(el)
    return () => ro.disconnect()
  }, [count, reserve])
  return { box, measure, fit }
}

type Look = 'plain' | 'primer' | 'fluent'

const LOOK: Record<Look, { tab: string; list: string; ind: string }> = {
  plain: { tab: TAB, list: 'gap-1 px-2', ind: '-bottom-px h-0.5 bg-ink' },
  primer: {
    tab: cx(TAB_BASE, 'my-1.5 h-8 rounded-(--radius-sm) px-2 text-sm hover:bg-muted data-selected:font-semibold'),
    list: 'gap-1 px-3',
    ind: '-bottom-px h-0.5 rounded-full bg-accent',
  },
  fluent: {
    tab: cx(TAB_BASE, 'h-11 px-3 text-sm data-selected:font-semibold'),
    list: 'gap-0.5 px-2',
    ind: 'bottom-1.5 h-1 rounded-full bg-accent',
  },
}

function OverflowTabBar({
  tabs,
  value,
  onChange,
  look = 'plain',
  label,
  panels,
  hideIconsNarrow,
}: {
  tabs: OTab[]
  value: string
  onChange: (v: string) => void
  look?: Look
  label: string
  panels: (t: OTab) => ReactNode
  hideIconsNarrow?: boolean
}) {
  const { box, measure, fit } = useFit(tabs.length, 96)
  const idx = tabs.findIndex((t) => t.value === value)
  let shown = tabs.slice(0, fit)
  if (idx >= fit) shown = [...tabs.slice(0, fit - 1), tabs[idx]]
  const extra = tabs.filter((t) => !shown.includes(t))
  const s = LOOK[look]
  const inner = (t: OTab) => (
    <>
      {t.icon && <I name={t.icon} size={16} className={cx('text-ink-3', hideIconsNarrow && 'hidden @lg:block')} />}
      {t.label}
      {t.count !== undefined && <Count n={t.count} />}
    </>
  )
  return (
    <Tabs value={value} onValueChange={(v) => v && onChange(v)} className="min-h-0 flex-1">
      <div ref={box} className="relative flex shrink-0 items-center border-b border-line">
        <div aria-hidden="true" className="invisible absolute inset-0 overflow-hidden">
          <div ref={measure} className="flex w-max">
            {tabs.map((t) => (
              <span key={t.value} className={cx(s.tab, 'inline-flex items-center whitespace-nowrap font-semibold')}>
                {inner(t)}
              </span>
            ))}
          </div>
        </div>
        <TabsList aria-label={label} data-part="Tab list" className={cx('relative min-w-0 border-b-0', s.list)}>
          {shown.map((t) => (
            <TabsTab key={t.value} value={t.value} className={s.tab}>
              {inner(t)}
            </TabsTab>
          ))}
          <Indicator className={s.ind} />
        </TabsList>
        {extra.length > 0 && (
          <Menu onAction={onChange}>
            <MenuTrigger data-part="Overflow menu" className="ms-1 inline-flex h-8 shrink-0 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-2 text-sm font-medium text-ink-2 hover:bg-muted hover:text-ink">
              {look === 'fluent' ? <><I name="more" size={16} />+{extra.length}</> : <>More <I name="chevronDown" size={14} /></>}
              {look === 'fluent' && <span className="sr-only">more tabs</span>}
            </MenuTrigger>
            <MenuContent className="min-w-44">
              {extra.map((t) => (
                <MenuItem key={t.value} value={t.value} className="gap-2">
                  {t.icon && <I name={t.icon} size={15} className="text-ink-3" />}
                  <span className="flex-1">{t.label}</span>
                  {t.count !== undefined && <span className="text-xs tabular-nums text-ink-3">{t.count}</span>}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
      </div>
      {tabs.map((t) => (
        <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className={PANEL}>
          {panels(t)}
        </TabsPanel>
      ))}
    </Tabs>
  )
}

const PROJECT_TABS: OTab[] = [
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

function projectPanel(t: OTab) {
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

export function OverflowTabs() {
  const [value, setValue] = useState('overview')
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2 px-4">
        <I name="layers" className="text-ink-3" />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Website redesign</h2>
        <Btn size="sm" icon="users" className="@max-sm:hidden">Share</Btn>
      </header>
      <OverflowTabBar tabs={PROJECT_TABS} value={value} onChange={setValue} label="Project" panels={projectPanel} />
    </div>
  )
}

/* ── Variation: Workspace tabs ────────────────────────────────────────── */

type WTab = { value: string; label: string; icon: IconName; sub?: string[] }

const CASE_DETAIL: [string, string][] = [
  ['Status', 'Waiting on customer'],
  ['Priority', 'High'],
  ['Channel', 'Email'],
  ['Order', '7731 · €128.40'],
  ['Opened', 'Dec 15, 2026 · 09:42'],
  ['Owner', 'Sam Okafor'],
]

function RecordBody({ tab }: { tab: WTab }) {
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

const START: WTab[] = [
  { value: 'case-00481', label: 'Case 00481', icon: 'inbox', sub: ['Case 00481', 'Ines Duarte', 'Order 7731'] },
  { value: 'ines', label: 'Ines Duarte', icon: 'user' },
  { value: 'acme', label: 'Acme Logistics', icon: 'box' },
  { value: 'case-00477', label: 'Case 00477', icon: 'inbox', sub: ['Case 00477', 'Kofi Mensah'] },
]

function useWorkspace(start: WTab[]) {
  const [tabs, setTabs] = useState(start)
  const [value, setValue] = useState(start[0].value)
  const [n, setN] = useState(482)
  const close = (v: string) => {
    const i = tabs.findIndex((t) => t.value === v)
    const next = tabs.filter((t) => t.value !== v)
    setTabs(next)
    if (v === value && next.length) setValue(next[Math.min(i, next.length - 1)].value)
  }
  const add = () => {
    const t: WTab = { value: `case-00${n}`, label: `New case 00${n}`, icon: 'inbox' }
    setTabs([...tabs, t])
    setValue(t.value)
    setN(n + 1)
  }
  return { tabs, setTabs, value, setValue, close, add }
}

const WTAB =
  'h-9 max-w-44 gap-2 border-e border-line bg-transparent ps-3 text-sm text-ink-2 hover:bg-surface hover:text-ink data-selected:border-b-transparent data-selected:bg-surface data-selected:font-medium data-selected:text-ink'

export function WorkspaceTabs() {
  const ws = useWorkspace(START.slice(0, 3))
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <Tabs value={ws.value} onValueChange={(v) => v && ws.setValue(v)} className="min-h-0 flex-1">
        <div className="flex shrink-0 items-center border-b border-line bg-muted">
          <TabsList
            aria-label="Open records"
            data-part="Tab list"
            className="relative min-w-0 overflow-hidden border-b-0"
            onKeyDown={(e) => {
              if (e.key === 'Delete') ws.close(ws.value)
            }}
          >
            {ws.tabs.map((t) => (
              <div key={t.value} className="relative flex min-w-0 shrink items-center">
                <TabsTab value={t.value} className={cx(WTAB, 'min-w-0 pe-10')}>
                  <I name={t.icon} size={14} className="text-ink-3" />
                  <span className="truncate">{t.label}</span>
                </TabsTab>
                <IconBtn data-part="Close button" size="sm" label={`Close ${t.label}`} icon="x" tabIndex={-1} className="absolute end-1" onClick={() => ws.close(t.value)} />
              </div>
            ))}
            <Indicator className="top-0 h-0.5 bg-accent" />
          </TabsList>
          <IconBtn label="New tab" icon="plus" size="sm" className="mx-1" onClick={ws.add} />
        </div>
        {ws.tabs.map((t) => (
          <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className={PANEL}>
            <RecordBody tab={t} />
          </TabsPanel>
        ))}
        {ws.tabs.length === 0 && (
          <div className="grid flex-1 place-items-center text-sm text-ink-3">
            <div className="text-center">
              <p>No records open.</p>
              <Btn size="sm" className="mt-2" onClick={ws.add}>Open a new case</Btn>
            </div>
          </div>
        )}
      </Tabs>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Material 3: equal-width primary tabs under the app bar, badges clear once viewed. */
export function MaterialPrimaryTabs() {
  const tabs: { value: string; label: string; icon: IconName; badge?: number }[] = [
    { value: 'primary', label: 'Primary', icon: 'inbox' },
    { value: 'updates', label: 'Updates', icon: 'bell', badge: 12 },
    { value: 'social', label: 'Social', icon: 'users', badge: 4 },
  ]
  const [seen, setSeen] = useState<string[]>(['primary'])
  const mail: Record<string, [string, string, string][]> = {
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
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-14 shrink-0 items-center gap-2 px-2">
        <IconBtn label="Open navigation" icon="menu" className="size-11" />
        <span className="flex-1 text-base font-semibold">Mail</span>
        <IconBtn label="Search" icon="search" className="size-11" />
      </header>
      <Tabs defaultValue="primary" onValueChange={(v) => v && setSeen((s) => [...s, v])} className="min-h-0 flex-1">
        <TabsList aria-label="Mail categories" data-part="Tab list" className="shrink-0 border-line">
          {tabs.map((t) => (
            <TabsTab key={t.value} value={t.value} className="group relative h-16 flex-1 flex-col gap-1 rounded-none px-2 text-sm text-ink-2 data-selected:border-b-transparent data-selected:text-ink">
              <span className="relative">
                <I name={t.icon} size={22} />
                {t.badge && !seen.includes(t.value) && (
                  <span data-part="Count badge" className="absolute -top-1.5 start-3 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-xs leading-none font-medium text-(--accent-ink)">
                    {t.badge}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </span>
              <span className="relative font-medium">
                {t.label}
                <span data-part="Active indicator" className="absolute inset-x-0 -bottom-3 h-1 rounded-t-full bg-accent opacity-0 group-data-selected:opacity-100" />
              </span>
            </TabsTab>
          ))}
        </TabsList>
        {tabs.map((t) => (
          <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className={PANEL}>
            <ul>
              {mail[t.value].map(([from, subject, preview]) => (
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
          </TabsPanel>
        ))}
      </Tabs>
    </div>
  )
}

const REPO_TABS: OTab[] = [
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

function repoPanel(t: OTab) {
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

/** Pattern as seen in Primer: an underline nav of repository areas with icons and counters. */
export function PrimerUnderlineNav() {
  const [value, setValue] = useState('code')
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2 px-4">
        <I name="box" className="text-ink-3" />
        <h2 className="min-w-0 truncate text-sm">
          <span className="text-ink-2">northwind / </span>
          <span className="font-semibold">payments-api</span>
        </h2>
        <Badge tone="outline">Public</Badge>
      </header>
      <OverflowTabBar tabs={REPO_TABS} value={value} onChange={setValue} look="primer" label="Repository" panels={repoPanel} hideIconsNarrow />
    </div>
  )
}

const CHANNEL_TABS: OTab[] = [
  { value: 'posts', label: 'Posts', icon: 'message' },
  { value: 'files', label: 'Files', icon: 'folder' },
  { value: 'notes', label: 'Meeting notes', icon: 'doc' },
  { value: 'tasks', label: 'Tasks', icon: 'checkCircle' },
  { value: 'wiki', label: 'Wiki', icon: 'bookmark' },
  { value: 'approvals', label: 'Approvals', icon: 'thumbUp' },
  { value: 'insights', label: 'Insights', icon: 'chart' },
  { value: 'whiteboard', label: 'Whiteboard', icon: 'edit' },
]

function channelPanel(t: OTab) {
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

/** Pattern as seen in Fluent 2: icon-and-text tabs that never wrap; extras go behind a “+N” overflow button. */
export function FluentTablistOverflow() {
  const [value, setValue] = useState('posts')
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2.5 px-4">
        <OrgMark name="Planning" />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Product planning</h2>
        <Btn size="sm" icon="phone" className="@max-sm:hidden">Meet</Btn>
      </header>
      <OverflowTabBar tabs={CHANNEL_TABS} value={value} onChange={setValue} look="fluent" label="Channel" panels={channelPanel} />
    </div>
  )
}

/** Pattern as seen in Atlassian: an issue’s activity section groups similar feeds under one set of tabs. */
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
  return (
    <div className="flex h-full min-h-0 flex-col overflow-auto bg-surface p-4">
      <div className="flex items-center gap-2 text-xs text-ink-3">
        <span>Payments</span>
        <I name="chevronRight" size={12} />
        <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono">{issue.key}</span>
      </div>
      <h2 className="mt-1 text-lg font-semibold">{issue.title}</h2>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        <Badge tone={STATUS[issue.status].tone} icon={STATUS[issue.status].icon}>{issue.status}</Badge>
        <span className="inline-flex items-center gap-1 text-ink-2"><PriorityIcon level={issue.priority} /> {issue.priority}</span>
        <span className="inline-flex items-center gap-1 text-ink-2"><Ava name={issue.assignee} size="xs" /> {issue.assignee}</span>
      </div>
      <h3 className="mt-4 text-sm font-semibold">Description</h3>
      <p className="mt-1 text-sm text-ink-2">When a customer applies a coupon and pays the rest with a gift card, checkout fails with a 500 at the payment step.</p>
      <h3 className="mt-4 text-sm font-semibold">Activity</h3>
      <Tabs defaultValue="comments" className="mt-1">
        <TabsList aria-label="Activity" data-part="Tab list" className="relative gap-1 border-line">
          {['All', 'Comments', 'History', 'Work log'].map((l) => (
            <TabsTab key={l} value={l.toLowerCase()} className={cx(TAB_BASE, 'h-9 px-1.5 text-sm')}>{l}</TabsTab>
          ))}
          <Indicator className="-bottom-px h-0.5 bg-accent" />
        </TabsList>
        <TabsPanel value="all" data-part="Tab panel" className="pt-2">
          <ul className="space-y-2 text-sm">
            {[...comments.map(([n, m, t]) => `${n} commented · ${t}: ${m}`), ...history.map(([h, t]) => `${h} · ${t}`)].map((x) => (
              <li key={x} className="text-ink-2">{x}</li>
            ))}
          </ul>
        </TabsPanel>
        <TabsPanel value="comments" data-part="Tab panel" className="space-y-3 pt-3">
          <div className="flex items-center gap-2.5">
            <Ava name="Maya Chen" size="sm" />
            <Input aria-label="Add a comment" placeholder="Add a comment…" className="h-8 flex-1 text-sm" />
          </div>
          {comments.map(([n, m, t]) => (
            <div key={m} className="flex gap-2.5">
              <Ava name={n} size="sm" />
              <div className="min-w-0 text-sm">
                <div><span className="font-semibold">{n}</span> <span className="text-xs text-ink-3">{t}</span></div>
                <p className="text-ink-2">{m}</p>
              </div>
            </div>
          ))}
        </TabsPanel>
        <TabsPanel value="history" data-part="Tab panel" className="pt-2">
          <ul className="divide-y divide-line text-sm">
            {history.map(([h, t]) => (
              <li key={h} className="flex gap-2 py-2"><span className="min-w-0 flex-1 text-ink-2">{h}</span><span className="text-xs text-ink-3">{t}</span></li>
            ))}
          </ul>
        </TabsPanel>
        <TabsPanel value="work log" data-part="Tab panel" className="pt-2">
          <ul className="divide-y divide-line text-sm">
            {work.map(([n, d, t]) => (
              <li key={t} className="flex items-center gap-2 py-2"><Ava name={n} size="xs" /><span className="flex-1">{n} logged <b>{d}</b></span><span className="text-xs text-ink-3">{t}</span></li>
            ))}
          </ul>
        </TabsPanel>
      </Tabs>
    </div>
  )
}

/** Pattern as seen in Salesforce: console workspace tabs with a tab menu, and related records as subtabs. */
export function SalesforceWorkspaceTabs() {
  const ws = useWorkspace(START)
  const [pinned, setPinned] = useState<string[]>([])
  const ordered = [...ws.tabs.filter((t) => pinned.includes(t.value)), ...ws.tabs.filter((t) => !pinned.includes(t.value))]
  const act = (v: string, a: string) => {
    if (a === 'close') ws.close(v)
    if (a === 'pin') setPinned((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]))
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-3">
        <I name="grid" size={16} className="text-ink-3" />
        <span className="text-sm font-semibold">Service console</span>
        <span className="hidden text-xs text-ink-3 @md:inline">· Cases</span>
      </div>
      <Tabs value={ws.value} onValueChange={(v) => v && ws.setValue(v)} className="min-h-0 flex-1">
        <div className="flex shrink-0 items-center border-b border-line bg-muted">
          <TabsList aria-label="Workspace tabs" data-part="Tab list" className="relative min-w-0 overflow-hidden border-b-0">
            {ordered.map((t) => {
              const pin = pinned.includes(t.value)
              return (
                <div key={t.value} className="relative flex min-w-0 shrink items-center">
                  <TabsTab value={t.value} aria-label={pin ? t.label : undefined} className={cx(WTAB, 'min-w-0', pin ? 'w-16 pe-8' : 'pe-12')}>
                    <I name={pin ? 'pin' : t.icon} size={14} className="text-ink-3" />
                    {!pin && <span className="truncate">{t.label}</span>}
                  </TabsTab>
                  <div className="absolute end-0.5 flex items-center">
                    <Menu onAction={(a) => act(t.value, a)}>
                      <MenuTrigger data-part="Overflow menu" aria-label={`Actions for ${t.label}`} tabIndex={-1} className="grid size-6 min-h-0 min-w-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink">
                        <I name="chevronDown" size={12} />
                      </MenuTrigger>
                      <MenuContent className="min-w-40">
                        <MenuItem value="refresh" className="gap-2"><I name="refresh" size={14} />Refresh tab</MenuItem>
                        <MenuItem value="pin" className="gap-2"><I name="pin" size={14} />{pin ? 'Unpin tab' : 'Pin tab'}</MenuItem>
                        <MenuSeparator />
                        <MenuItem value="close" className="gap-2"><I name="x" size={14} />Close tab</MenuItem>
                      </MenuContent>
                    </Menu>
                    {!pin && (
                      <IconBtn data-part="Close button" size="xs" label={`Close ${t.label}`} icon="x" tabIndex={-1} className="text-ink-3" onClick={() => ws.close(t.value)} />
                    )}
                  </div>
                </div>
              )
            })}
            <Indicator className="top-0 h-0.5 bg-accent" />
          </TabsList>
          <IconBtn label="New tab" icon="plus" size="sm" className="mx-1" onClick={ws.add} />
        </div>
        {ws.tabs.map((t) => (
          <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className={cx(PANEL, 'flex flex-col')}>
            {t.sub ? (
              <Tabs defaultValue={t.sub[0]} className="min-h-0 flex-1">
                <TabsList aria-label={`${t.label} subtabs`} className="relative shrink-0 gap-0 border-line px-2">
                  {t.sub.map((s, i) => (
                    <TabsTab key={s} value={s} className={cx(TAB_BASE, 'h-8 px-2.5 text-xs')}>
                      <I name={i === 0 ? 'inbox' : s.startsWith('Order') ? 'cart' : 'user'} size={13} className="text-ink-3" />
                      {s}
                    </TabsTab>
                  ))}
                  <Indicator />
                </TabsList>
                {t.sub.map((s, i) => (
                  <TabsPanel key={s} value={s} className={PANEL}>
                    <RecordBody tab={i === 0 ? t : { value: s, label: s, icon: s.startsWith('Order') ? 'box' : 'user' }} />
                  </TabsPanel>
                ))}
              </Tabs>
            ) : (
              <RecordBody tab={t} />
            )}
          </TabsPanel>
        ))}
      </Tabs>
    </div>
  )
}
