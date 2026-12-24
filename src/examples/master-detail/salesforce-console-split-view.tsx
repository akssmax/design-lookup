import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Menu, MenuContent, MenuGroupLabel, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Listbox, ListboxItem } from '@ui-sdk/react/listbox'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, I, IconBtn, btn, cx } from '../_kit'
import type { IconName, Tone } from '../_kit'

/* Made-up service desk: every company, person and case below is invented. */

type Priority = 'High' | 'Medium' | 'Low'
type Status = 'New' | 'Working' | 'Escalated' | 'Closed'
type Case = { no: string; subject: string; account: string; contact: string; priority: Priority; status: Status; opened: string; mine: boolean; origin: 'Email' | 'Phone' | 'Web'; emails: number }

const CASES: Case[] = [
  {
    no: '00001026',
    subject: 'Shipment arrived damaged',
    account: 'Northwind Traders',
    contact: 'Maya Lund',
    priority: 'High',
    status: 'Escalated',
    opened: '2026-12-17',
    mine: true,
    origin: 'Email',
    emails: 5,
  },
  {
    no: '00001031',
    subject: 'Invoice shows the wrong tax rate',
    account: 'Bluefin Logistics',
    contact: 'Owen Hart',
    priority: 'Medium',
    status: 'Working',
    opened: '2026-12-17',
    mine: true,
    origin: 'Web',
    emails: 2,
  },
  {
    no: '00001019',
    subject: 'Cannot reset portal password',
    account: 'Harbor & Pine',
    contact: 'Ines Ruiz',
    priority: 'Low',
    status: 'New',
    opened: '2026-12-16',
    mine: true,
    origin: 'Web',
    emails: 1,
  },
  {
    no: '00001022',
    subject: 'Late delivery to the north warehouse',
    account: 'Copperleaf Foods',
    contact: 'Theo Park',
    priority: 'High',
    status: 'Working',
    opened: '2026-12-16',
    mine: true,
    origin: 'Phone',
    emails: 3,
  },
  {
    no: '00001014',
    subject: 'Barcode labels print off-centre',
    account: 'Tallgrass Outfitters',
    contact: 'Nora Bell',
    priority: 'Medium',
    status: 'New',
    opened: '2026-12-15',
    mine: false,
    origin: 'Email',
    emails: 2,
  },
  {
    no: '00001011',
    subject: 'Order split into two parcels',
    account: 'Northwind Traders',
    contact: 'Sam Ito',
    priority: 'Low',
    status: 'Working',
    opened: '2026-12-15',
    mine: true,
    origin: 'Email',
    emails: 4,
  },
  {
    no: '00001008',
    subject: 'Refund not received after return',
    account: 'Meridian Clinics',
    contact: 'Ada Moss',
    priority: 'High',
    status: 'Escalated',
    opened: '2026-12-14',
    mine: false,
    origin: 'Phone',
    emails: 6,
  },
  {
    no: '00001005',
    subject: 'Need a copy of the signed contract',
    account: 'Juniper Labs',
    contact: 'Lev Novak',
    priority: 'Low',
    status: 'New',
    opened: '2026-12-13',
    mine: false,
    origin: 'Web',
    emails: 1,
  },
  {
    no: '00000998',
    subject: 'Cold-chain sensor shows gaps',
    account: 'Saltmarsh Supply',
    contact: 'Ruth Kim',
    priority: 'High',
    status: 'Working',
    opened: '2026-12-12',
    mine: true,
    origin: 'Email',
    emails: 3,
  },
  {
    no: '00000994',
    subject: 'Add a second billing contact',
    account: 'Bluefin Logistics',
    contact: 'Owen Hart',
    priority: 'Low',
    status: 'Working',
    opened: '2026-12-11',
    mine: false,
    origin: 'Email',
    emails: 2,
  },
  {
    no: '00000990',
    subject: 'Pallet count does not match packing list',
    account: 'Copperleaf Foods',
    contact: 'Theo Park',
    priority: 'Medium',
    status: 'Escalated',
    opened: '2026-12-10',
    mine: true,
    origin: 'Phone',
    emails: 4,
  },
  {
    no: '00000987',
    subject: 'Change delivery window to mornings',
    account: 'Harbor & Pine',
    contact: 'Ines Ruiz',
    priority: 'Low',
    status: 'Closed',
    opened: '2026-12-09',
    mine: true,
    origin: 'Web',
    emails: 2,
  },
  {
    no: '00000981',
    subject: 'Duplicate charge on card',
    account: 'Tallgrass Outfitters',
    contact: 'Nora Bell',
    priority: 'High',
    status: 'Closed',
    opened: '2026-12-08',
    mine: false,
    origin: 'Phone',
    emails: 3,
  },
  {
    no: '00000976',
    subject: 'Request for on-site training',
    account: 'Juniper Labs',
    contact: 'Lev Novak',
    priority: 'Medium',
    status: 'Working',
    opened: '2026-12-07',
    mine: false,
    origin: 'Email',
    emails: 1,
  },
  {
    no: '00000972',
    subject: 'Replacement part out of stock',
    account: 'Meridian Clinics',
    contact: 'Ada Moss',
    priority: 'Medium',
    status: 'New',
    opened: '2026-12-05',
    mine: true,
    origin: 'Web',
    emails: 2,
  },
]

const VIEWS = ['My Open Cases', 'All Open Cases', 'Escalated', 'High Priority', 'Recently Viewed'] as const
type View = (typeof VIEWS)[number]
const SORTS = ['Date opened', 'Priority', 'Status'] as const
type Sort = (typeof SORTS)[number]

const open = (c: Case) => c.status !== 'Closed'
const inView = (v: View, c: Case, recent: string[]) =>
  v === 'My Open Cases'
    ? c.mine && open(c)
    : v === 'All Open Cases'
      ? open(c)
      : v === 'Escalated'
        ? c.status === 'Escalated'
        : v === 'High Priority'
          ? c.priority === 'High' && open(c)
          : recent.includes(c.no)

const P_RANK: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 }
const S_RANK: Record<Status, number> = { Escalated: 0, New: 1, Working: 2, Closed: 3 }
const byDate = (a: Case, b: Case) => b.opened.localeCompare(a.opened) || b.no.localeCompare(a.no)
const SORT_FN: Record<Sort, (a: Case, b: Case) => number> = {
  'Date opened': byDate,
  Priority: (a, b) => P_RANK[a.priority] - P_RANK[b.priority] || byDate(a, b),
  Status: (a, b) => S_RANK[a.status] - S_RANK[b.status] || byDate(a, b),
}

const STATUS_BADGE: Record<Status, [Tone, IconName]> = { Escalated: ['strong', 'alert'], New: ['outline', 'circleDashed'], Working: ['outline', 'circleHalf'], Closed: ['subtle', 'checkCircle'] }
const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const [tone, icon] = STATUS_BADGE[status]
  return (
    <Badge tone={tone} icon={icon} className={className}>
      {status}
    </Badge>
  )
}

function Radio({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  return (
    <MenuRadioGroup value={value} onValueChange={(v: string) => v && onChange(v)}>
      <MenuGroupLabel>{label}</MenuGroupLabel>
      {options.map((o) => (
        <MenuRadioItem key={o} value={o} closeOnSelect className="gap-2">
          <span className="flex-1">{o}</span>
          <MenuItemIndicator>
            <I name="check" size={14} />
          </MenuItemIndicator>
        </MenuRadioItem>
      ))}
    </MenuRadioGroup>
  )
}

/* ── the example ──────────────────────────────────────────────────────── */

export function SalesforceConsoleSplitView() {
  const [cases, setCases] = useState(CASES)
  const [view, setView] = useState<View>('My Open Cases')
  const [sort, setSort] = useState<Sort>('Date opened')
  const [q, setQ] = useState('')
  const [tabs, setTabs] = useState(['00001026', '00001031'])
  const [active, setActive] = useState<string | null>('00001026')
  const [recent, setRecent] = useState(['00001026', '00001031'])
  const [collapsed, setCollapsed] = useState(false)
  const [section, setSection] = useState('feed')

  const needle = q.trim().toLowerCase()
  const list = cases.filter((c) => inView(view, c, recent) && (!needle || `${c.no} ${c.subject} ${c.account}`.toLowerCase().includes(needle))).sort(SORT_FN[sort])
  const get = (no: string) => cases.find((c) => c.no === no)!
  const cur = active ? get(active) : undefined

  const openCase = (no: string) => {
    setTabs((t) => (t.includes(no) ? t : [...t, no]))
    setActive(no)
    setRecent((r) => [no, ...r.filter((x) => x !== no)])
  }
  const closeTab = (no: string) => {
    const i = tabs.indexOf(no)
    const next = tabs.filter((x) => x !== no)
    setTabs(next)
    if (active === no) setActive(next[i] ?? next[i - 1] ?? null)
  }
  const setStatus = (no: string, status: Status) => setCases((cs) => cs.map((c) => (c.no === no ? { ...c, status } : c)))
  const onTabKey = (no: string) => (e: KeyboardEvent) => {
    if (e.key === 'Delete') closeTab(no)
  }

  return (
    <div className="@container flex h-full min-h-0 flex-col bg-paper text-sm text-ink">
      {/* Navigation bar with one workspace tab per open case */}
      <div data-part="Navigation bar" className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-2">
        <IconBtn label="App launcher" icon="grid" size="sm" />
        <span className="hidden shrink-0 font-semibold @md:inline">Service Console</span>
        <span className="flex shrink-0 items-center gap-1.5 border-x border-line px-3 text-ink-2">
          <I name="clipboard" size={14} />
          Cases
        </span>
        <Tabs value={active ?? ''} onValueChange={(v) => v && openCase(String(v))} className="min-w-0 flex-1">
          <TabsList aria-label="Open cases" className="flex h-11 min-w-0 items-stretch overflow-x-auto">
            {tabs.map((no) => {
              const c = get(no)
              return (
                <span key={no} className={cx('group flex min-w-0 shrink-0 items-center border-e border-line pe-1', no === active && 'bg-paper')}>
                  <TabsTab
                    value={no}
                    onKeyDown={onTabKey(no)}
                    title={`${c.no} · ${c.subject} (Delete closes)`}
                    className="flex h-full max-w-48 min-w-0 items-center gap-1.5 ps-3 pe-1 text-sm text-ink-2 data-selected:font-medium data-selected:text-ink"
                  >
                    <I name="clipboard" size={14} className="shrink-0 text-ink-3" />
                    <span className="truncate">
                      {c.no} · {c.account}
                    </span>
                  </TabsTab>
                  <IconBtn label={`Close ${c.no}`} icon="x" size="xs" onClick={() => closeTab(no)} />
                </span>
              )
            })}
          </TabsList>
        </Tabs>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Record list */}
        {collapsed ? (
          <div className="flex w-11 shrink-0 flex-col items-center border-e border-line bg-surface py-2">
            <IconBtn label="Expand list" icon="sidebar" size="sm" onClick={() => setCollapsed(false)} />
          </div>
        ) : (
          <section data-part="Record list" aria-label={view} className="flex w-72 shrink-0 flex-col bg-surface @max-md:w-60">
            <div data-part="List toolbar" className="flex shrink-0 flex-col gap-2 border-b border-line p-2">
              <div className="flex items-center gap-1">
                <Menu>
                  <MenuTrigger data-part="List view picker" className={btn('ghost', 'sm', 'min-w-0 gap-1 px-1.5 text-base font-semibold')}>
                    <span className="truncate">{view}</span>
                    <I name="chevronDown" size={14} className="shrink-0" />
                  </MenuTrigger>
                  <MenuContent className="min-w-52 text-sm">
                    <Radio label="List views" value={view} options={VIEWS} onChange={(v) => setView(v as View)} />
                  </MenuContent>
                </Menu>
                <span className="ms-auto flex shrink-0 items-center">
                  <Menu>
                    <MenuTrigger aria-label="List display options" className={btn('ghost', 'sm', 'size-7 px-0')}>
                      <I name="more" size={16} />
                    </MenuTrigger>
                    <MenuContent align="end" className="min-w-48 text-sm">
                      <Radio label="Sort by" value={sort} options={SORTS} onChange={(v) => setSort(v as Sort)} />
                    </MenuContent>
                  </Menu>
                  <IconBtn label="Collapse list" icon="sidebar" size="sm" onClick={() => setCollapsed(true)} />
                </span>
              </div>
              <p className="px-1.5 text-xs text-ink-3" aria-live="polite">
                {list.length} {list.length === 1 ? 'item' : 'items'} · Sorted by {sort}
              </p>
              <InputGroup className="h-7 min-h-0 min-w-0 gap-1.5 px-2">
                <I name="search" size={14} className="text-ink-3" />
                <Input aria-label="Search this list" value={q} onValueChange={setQ} placeholder="Search this list…" className="h-6 text-sm" />
                <InputClear aria-label="Clear search" className="grid size-5 place-items-center rounded-full text-ink-3 hover:bg-muted">
                  <I name="x" size={12} />
                </InputClear>
              </InputGroup>
            </div>

            {list.length ? (
              <Listbox aria-label="Cases" value={active ?? ''} onValueChange={(v) => v && openCase(String(v))} className="min-h-0 w-full flex-1 overflow-auto rounded-none border-0 p-1">
                {list.map((c) => (
                  <ListboxItem
                    key={c.no}
                    value={c.no}
                    data-part={c.no === active ? 'Selected row' : undefined}
                    className="flex h-auto shrink-0 flex-col items-stretch gap-0.5 rounded-(--radius-sm) px-2 py-2 data-highlighted:bg-muted data-selected:bg-accent-soft"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-xs tabular-nums text-ink-3">{c.no}</span>
                      <span className="ms-auto text-xs text-ink-3">{day(c.opened)}</span>
                    </span>
                    <span className="truncate font-medium">{c.subject}</span>
                    <span className="flex min-w-0 items-center gap-2 text-xs text-ink-2">
                      <span className="min-w-0 flex-1 truncate">{c.account}</span>
                      {c.priority === 'High' && <I name="flag" size={12} className="shrink-0 text-ink" aria-label="High priority" role="img" />}
                      <StatusBadge status={c.status} />
                    </span>
                  </ListboxItem>
                ))}
              </Listbox>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
                <span className="grid size-10 place-items-center rounded-full bg-muted text-ink-2">
                  <I name="search" size={18} />
                </span>
                <p className="font-medium">No cases match</p>
                <p className="text-xs text-ink-3">{needle ? `Nothing in ${view} matches “${q.trim()}”.` : `${view} is empty right now.`}</p>
                {needle ? (
                  <Btn size="sm" onClick={() => setQ('')}>
                    Clear search
                  </Btn>
                ) : (
                  <Btn size="sm" onClick={() => setView('All Open Cases')}>
                    Show all open cases
                  </Btn>
                )}
              </div>
            )}
          </section>
        )}

        <div data-part="Pane divider" role="separator" aria-orientation="vertical" className="w-px shrink-0 bg-line" />

        {/* Detail */}
        {cur ? (
          <CaseRecord c={cur} section={section} onSection={setSection} onStatus={(s) => setStatus(cur.no, s)} />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-ink-2">
            <I name="clipboard" size={24} className="text-ink-3" />
            <p className="font-medium text-ink">No case open</p>
            <p className="text-xs text-ink-3">Pick a case from the list to open it in a tab.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function CaseRecord({ c, section, onSection, onStatus }: { c: Case; section: string; onSection: (v: string) => void; onStatus: (s: Status) => void }) {
  const closed = c.status === 'Closed'
  const fields: [string, string][] = [
    ['Priority', c.priority],
    ['Status', c.status],
    ['Owner', c.mine ? 'You' : 'Priya (Tier 2)'],
    ['Opened', day(c.opened)],
  ]
  const feed = [
    ...(closed ? [{ who: 'You', what: 'closed this case', when: 'Just now' }] : []),
    { who: c.contact, what: `replied by email: “Any update on this? We need it sorted before Friday.”`, when: 'Yesterday' },
    { who: c.mine ? 'You' : 'Priya', what: 'set priority to ' + c.priority, when: day(c.opened) },
    { who: c.contact, what: `opened the case by ${c.origin.toLowerCase()}`, when: day(c.opened) },
  ]
  const tab = 'h-9 min-h-0 px-3 text-sm text-ink-2 data-selected:text-ink'
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-auto bg-paper p-4">
      <header data-part="Detail header" className="flex shrink-0 flex-col gap-3 rounded-(--radius) border border-line bg-surface p-4">
        <div className="flex flex-wrap items-start gap-3">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
            <I name="clipboard" size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink-3">Case {c.no}</p>
            <h2 className="truncate text-lg font-semibold">{c.subject}</h2>
          </div>
          {closed ? (
            <Btn size="sm" icon="refresh" onClick={() => onStatus('Working')}>
              Reopen
            </Btn>
          ) : (
            <Btn size="sm" variant="primary" icon="checkCircle" onClick={() => onStatus('Closed')}>
              Close case
            </Btn>
          )}
        </div>
        <dl className="grid grid-cols-2 gap-3 @lg:grid-cols-4">
          {fields.map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="text-xs text-ink-3">{k}</dt>
              <dd className="truncate font-medium">{k === 'Status' ? <StatusBadge status={c.status} /> : v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Tabs data-part="Detail sections" value={section} onValueChange={(v) => v && onSection(String(v))} className="flex min-h-0 flex-col rounded-(--radius) border border-line bg-surface">
        <TabsList aria-label="Case sections" className="shrink-0 border-b border-line px-2">
          <TabsTab value="feed" className={tab}>
            Feed
          </TabsTab>
          <TabsTab value="details" className={tab}>
            Details
          </TabsTab>
          <TabsTab value="related" className={tab}>
            Related
          </TabsTab>
        </TabsList>
        <TabsPanel value="feed" className="p-4">
          <ol className="flex flex-col gap-3">
            {feed.map((f, i) => (
              <li key={i} className="flex gap-3">
                <Ava name={f.who} size="sm" title="" />
                <p className="min-w-0 flex-1 text-sm">
                  <span className="font-medium">{f.who}</span> <span className="text-ink-2">{f.what}</span>
                  <span className="block text-xs text-ink-3">{f.when}</span>
                </p>
              </li>
            ))}
          </ol>
        </TabsPanel>
        <TabsPanel value="details" className="p-4">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 @lg:grid-cols-2">
            {(
              [
                ['Case number', c.no],
                ['Subject', c.subject],
                ['Account', c.account],
                ['Contact', c.contact],
                ['Priority', c.priority],
                ['Status', c.status],
                ['Origin', c.origin],
                ['Opened', day(c.opened)],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="flex min-w-0 flex-col border-b border-line pb-2">
                <dt className="text-xs text-ink-3">{k}</dt>
                <dd className="truncate">{v}</dd>
              </div>
            ))}
          </dl>
        </TabsPanel>
        <TabsPanel value="related" className="flex flex-col gap-4 p-4">
          <section aria-labelledby="sf-rel-contact">
            <h3 id="sf-rel-contact" className="mb-2 text-sm font-semibold">
              Contact
            </h3>
            <p className="flex items-center gap-2">
              <Ava name={c.contact} size="sm" title="" />
              <span className="font-medium">{c.contact}</span>
              <span className="text-xs text-ink-3">· {c.account}</span>
            </p>
          </section>
          <section aria-labelledby="sf-rel-mail">
            <h3 id="sf-rel-mail" className="mb-2 text-sm font-semibold">
              Emails ({c.emails})
            </h3>
            <ul className="flex flex-col divide-y divide-line rounded-(--radius-sm) border border-line">
              {Array.from({ length: Math.min(c.emails, 3) }, (_, i) => (
                <li key={i} className="flex items-center gap-2 px-3 py-2">
                  <I name="mail" size={14} className="text-ink-3" />
                  <span className="min-w-0 flex-1 truncate">{i === 0 ? `Re: ${c.subject}` : i === 1 ? `Case ${c.no} received` : `Follow-up on ${c.subject.toLowerCase()}`}</span>
                  <span className="text-xs text-ink-3">{i === 0 ? 'Yesterday' : day(c.opened)}</span>
                </li>
              ))}
            </ul>
          </section>
        </TabsPanel>
      </Tabs>
    </div>
  )
}
