import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Timeline, TimelineConnector, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from '@ui-sdk/react/timeline'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Textarea } from '@ui-sdk/react/textarea'
import { Input } from '@ui-sdk/react/input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Ava, Badge, Btn, I, btn, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Kind = 'Email' | 'Call' | 'Meeting' | 'Task' | 'Note'
const KIND_ICON: Record<Kind, IconName> = { Email: 'mail', Call: 'phone', Meeting: 'calendar', Task: 'checkCircle', Note: 'doc' }
const KINDS = Object.keys(KIND_ICON) as Kind[]

type Act = { id: string; kind: Kind; title: string; who: string; when: string; iso: string; detail: string; group: string; done?: boolean; overdue?: boolean }

const ACTS: Act[] = [
  { id: 'a1', kind: 'Task', title: 'Send revised pricing for 55 seats', who: 'Dev Patel', when: 'Dec 16', iso: '2026-12-16', detail: 'Include the 3-year term option and the 8% multi-year discount Tomás approved.', group: 'Upcoming & overdue', overdue: true },
  { id: 'a2', kind: 'Meeting', title: 'Procurement review with Acme Logistics', who: 'Dev Patel', when: 'Dec 19, 14:00', iso: '2026-12-19T14:00', detail: 'Attendees: Hana Sato (Acme, procurement), Tomás Ortega. Agenda: security questionnaire, payment terms.', group: 'Upcoming & overdue' },
  { id: 'a3', kind: 'Call', title: 'Call with Hana Sato · 18 min', who: 'Dev Patel', when: 'Dec 17, 10:30', iso: '2026-12-17T10:30', detail: 'Acme wants net 45 instead of net 30. Budget for FY27 is approved; legal needs the DPA by Friday.', group: 'December 2026' },
  { id: 'a4', kind: 'Email', title: 'Re: Renewal quote Q-1182', who: 'Hana Sato', when: 'Dec 15, 16:05', iso: '2026-12-15T16:05', detail: 'Thanks — can you split the onboarding fee across the first two invoices?', group: 'December 2026' },
  { id: 'a5', kind: 'Note', title: 'Champion moved to VP Operations', who: 'Sam Okafor', when: 'Dec 9, 11:20', iso: '2026-12-09T11:20', detail: 'Hana now owns the logistics budget; Ines Duarte is the new day-to-day contact.', group: 'December 2026' },
  { id: 'a6', kind: 'Task', title: 'Share security questionnaire answers', who: 'Sam Okafor', when: 'Dec 4', iso: '2026-12-04', detail: 'Sent the completed questionnaire and our latest SOC 2 report.', group: 'December 2026', done: true },
  { id: 'a7', kind: 'Meeting', title: 'Quarterly business review', who: 'Sam Okafor', when: 'Nov 26, 15:00', iso: '2026-11-26T15:00', detail: 'Usage up 31% quarter on quarter. Acme asked about adding the Hamburg depot.', group: 'November 2026' },
]

/** Item laid out with an icon marker on a vertical connector line. */
const ITEM = 'group/ti relative rounded-(--radius-sm) pb-4 ps-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)'
const LINE = 'absolute start-3 top-6 bottom-0 w-px bg-line group-data-last/ti:hidden'

function Marker({ icon, tone = 'neutral' }: { icon: IconName; tone?: 'neutral' | 'strong' | 'accent' }) {
  return (
    <TimelineMarker
      data-part="Item icon"
      className={cx(
        'absolute start-0 top-0 grid size-6 place-items-center rounded-full border',
        tone === 'strong' ? 'border-ink bg-ink text-paper' : tone === 'accent' ? 'border-accent bg-accent text-(--accent-ink)' : 'border-line bg-muted text-ink-2',
      )}
    >
      <I name={icon} size={12} />
    </TimelineMarker>
  )
}

function ActItem({ a, open, onOpen, onDone, extra }: { a: Act; open: boolean; onOpen: (o: boolean) => void; onDone?: (done: boolean) => void; extra?: ReactNode }) {
  return (
    <TimelineItem data-part="Timeline item" className={ITEM}>
      <Marker icon={KIND_ICON[a.kind]} tone={a.overdue && !a.done ? 'accent' : 'neutral'} />
      <TimelineConnector data-part="Connector line" className={LINE} />
      <Collapsible open={open} onOpenChange={onOpen}>
        <div className="flex items-start gap-2">
          {a.kind === 'Task' && onDone && (
            <Checkbox checked={!!a.done} onCheckedChange={(c) => onDone(c === true)} aria-label={`Mark "${a.title}" complete`} className="mt-0.5 size-4">
              <CheckboxIndicator><I name="check" size={12} /></CheckboxIndicator>
            </Checkbox>
          )}
          <CollapsibleTrigger data-part="Expand control" className="group flex min-w-0 flex-1 items-start gap-1.5 text-start">
            <span className="min-w-0 flex-1">
              <TimelineTitle render={<span />} className={cx('block text-sm font-medium', a.done && 'text-ink-3 line-through')}>{a.title}</TimelineTitle>
              <span className="block text-xs text-ink-3">
                {a.kind} · {a.who}
                {a.overdue && !a.done && <span className="ms-1.5 font-medium text-ink">· Overdue</span>}
              </span>
            </span>
            <TimelineTime dateTime={a.iso} className="shrink-0 text-xs text-ink-3">{a.when}</TimelineTime>
            <I name="chevronDown" size={14} className="mt-0.5 text-ink-3 transition-transform group-data-open:rotate-180 motion-reduce:transition-none" />
          </CollapsibleTrigger>
        </div>
        <CollapsiblePanel>
          <TimelineDescription className="mt-1.5 block rounded-(--radius-sm) border border-line bg-paper p-2.5 text-sm text-ink-2">{a.detail}</TimelineDescription>
        </CollapsiblePanel>
      </Collapsible>
      {extra}
    </TimelineItem>
  )
}

function useActivity() {
  const [acts, setActs] = useState(ACTS)
  const [open, setOpen] = useState<string[]>(['a3'])
  const setDone = (id: string, done: boolean) => setActs((xs) => xs.map((x) => (x.id === id ? { ...x, done } : x)))
  const toggle = (id: string, o: boolean) => setOpen((xs) => (o ? [...xs, id] : xs.filter((x) => x !== id)))
  return { acts, setActs, open, setOpen, setDone, toggle }
}

function Groups({ acts, open, toggle, setDone }: { acts: Act[]; open: string[]; toggle: (id: string, o: boolean) => void; setDone: (id: string, d: boolean) => void }) {
  const groups = [...new Set(acts.map((a) => a.group))]
  if (!acts.length) return <p className="py-6 text-center text-sm text-ink-3">No activity matches these filters.</p>
  return (
    <>
      {groups.map((g) => (
        <section key={g} aria-label={g}>
          <h3 data-part="Date group header" className="mb-2 flex items-center gap-2 text-xs font-semibold text-ink-2">
            {g}
            <span className="h-px flex-1 bg-line" />
          </h3>
          <Timeline aria-label={g}>
            {acts.filter((a) => a.group === g).map((a) => (
              <ActItem key={a.id} a={a} open={open.includes(a.id)} onOpen={(o) => toggle(a.id, o)} onDone={(d) => setDone(a.id, d)} />
            ))}
          </Timeline>
        </section>
      ))}
    </>
  )
}

/* ── Variation: CRM activity timeline ────────────────────────────────── */

export function CrmActivityTimeline() {
  const { acts, open, setOpen, setDone, toggle } = useActivity()
  const [types, setTypes] = useState<Kind[]>(KINDS)
  const shown = acts.filter((a) => types.includes(a.kind))
  const allOpen = shown.every((a) => open.includes(a.id))
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div data-part="Composer actions" className="flex flex-wrap gap-1.5" role="group" aria-label="Log activity">
        {(['Note', 'Email', 'Call', 'Task', 'Meeting'] as Kind[]).map((k) => (
          <Btn key={k} size="sm" icon={KIND_ICON[k]}>{k}</Btn>
        ))}
      </div>
      <div data-part="Filter bar" className="flex items-center gap-2 border-b border-line pb-2">
        <Popover>
          <PopoverTrigger className={btn('outline', 'sm', 'w-max')}>
            <I name="filter" size={14} /> Types ({types.length}/{KINDS.length})
          </PopoverTrigger>
          <PopoverContent sideOffset={6} className="w-52 rounded-(--radius) border border-line bg-surface p-3 shadow-(--shadow-pop)">
            <PopoverTitle className="mb-2 text-xs font-semibold text-ink-2">Show activity types</PopoverTitle>
            <div className="flex flex-col gap-2">
              {KINDS.map((k) => (
                <label key={k} className="flex items-center gap-2 text-sm">
                  <Checkbox checked={types.includes(k)} onCheckedChange={(c) => setTypes((t) => (c === true ? [...t, k] : t.filter((x) => x !== k)))} className="size-4">
                    <CheckboxIndicator><I name="check" size={12} /></CheckboxIndicator>
                  </Checkbox>
                  <I name={KIND_ICON[k]} size={14} className="text-ink-3" />
                  {k}s
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <span className="min-w-0 flex-1 truncate text-xs text-ink-3">All time · all users</span>
        <Btn variant="ghost" size="sm" onClick={() => setOpen(allOpen ? [] : shown.map((a) => a.id))} data-part="Expand control">
          {allOpen ? 'Collapse all' : 'Expand all'}
        </Btn>
      </div>
      <div className="flex flex-col gap-3">
        <Groups acts={shown} open={open} toggle={toggle} setDone={setDone} />
      </div>
    </div>
  )
}

/* ── Variation: Conversation timeline ────────────────────────────────── */

type Post = { id: string; type: 'comment'; who: string; when: string; body: string } | { id: string; type: 'event'; icon: IconName; text: ReactNode; when: string }

const THREAD: Post[] = [
  { id: 'c1', type: 'comment', who: 'Maya Chen', when: 'Dec 12, 09:14', body: 'Requesting 40 laptops for the Berlin office move in January. Quote from Contoso is attached: €38,400 incl. 3-year warranty.' },
  { id: 'e1', type: 'event', icon: 'tag', text: <><b className="font-medium text-ink">Tomás Ortega</b> added the <Badge tone="outline">Capex</Badge> label</>, when: 'Dec 12' },
  { id: 'e2', type: 'event', icon: 'user', text: <><b className="font-medium text-ink">Tomás Ortega</b> requested approval from <b className="font-medium text-ink">Dev Patel</b></>, when: 'Dec 12' },
  { id: 'c2', type: 'comment', who: 'Dev Patel', when: 'Dec 13, 15:40', body: 'Can we get a second quote? Anything above €25k needs two bids under the new policy.' },
  { id: 'e3', type: 'event', icon: 'paperclip', text: <><b className="font-medium text-ink">Maya Chen</b> attached Fabrikam-quote.pdf</>, when: 'Dec 15' },
  { id: 'e4', type: 'event', icon: 'edit', text: <><b className="font-medium text-ink">Maya Chen</b> changed the amount from €41,200 to €38,400</>, when: 'Dec 15' },
  { id: 'c3', type: 'comment', who: 'Maya Chen', when: 'Dec 15, 10:02', body: 'Fabrikam came in at €41,200 for the same spec, so Contoso stays the cheaper option.' },
]

function Thread({ posts }: { posts: Post[] }) {
  return (
    <Timeline aria-label="Request thread">
      {posts.map((p) =>
        p.type === 'comment' ? (
          <TimelineItem key={p.id} data-part="Timeline item" className={cx(ITEM, 'pb-5')}>
            <TimelineMarker data-part="Item icon" className="absolute start-0 top-0">
              <Ava name={p.who} size="sm" />
            </TimelineMarker>
            <TimelineConnector data-part="Connector line" className={LINE} />
            <div className="overflow-hidden rounded-(--radius) border border-line">
              <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-1.5 text-xs">
                <TimelineTitle className="font-semibold">{p.who}</TimelineTitle>
                <TimelineTime className="text-ink-3">{p.when}</TimelineTime>
              </div>
              <TimelineDescription className="block px-3 py-2 text-sm">{p.body}</TimelineDescription>
            </div>
          </TimelineItem>
        ) : (
          <TimelineItem key={p.id} data-part="Timeline item" className={cx(ITEM, 'pb-3')}>
            <TimelineMarker data-part="Item icon" className="absolute start-1 top-0 grid size-4 place-items-center rounded-full bg-surface text-ink-3">
              <I name={p.icon} size={14} />
            </TimelineMarker>
            <TimelineConnector data-part="Connector line" className={LINE} />
            <div className="flex flex-wrap items-center gap-x-1.5 text-xs text-ink-2">
              <TimelineTitle>{p.text}</TimelineTitle>
              <TimelineTime className="text-ink-3">· {p.when}</TimelineTime>
            </div>
          </TimelineItem>
        ),
      )}
    </Timeline>
  )
}

function Composer({ onSend, cta = 'Comment', extra }: { onSend: (t: string) => void; cta?: string; extra?: ReactNode }) {
  const [text, setText] = useState('')
  const send = () => {
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }
  return (
    <div data-part="Composer actions" className="flex flex-col gap-2 rounded-(--radius) border border-line bg-surface p-2">
      <Textarea aria-label="Add a comment" value={text} onValueChange={setText} onSubmit={send} submitShortcut="mod+enter" placeholder="Add a comment… (⌘↵ to send)" className="min-h-12 w-full resize-none bg-transparent px-1 text-sm outline-none" />
      <div className="flex items-center gap-2">
        <span className="flex-1">{extra}</span>
        <Btn variant="primary" size="sm" onClick={send} disabled={!text.trim()}>{cta}</Btn>
      </div>
    </div>
  )
}

export function ConversationTimeline() {
  const [posts, setPosts] = useState(THREAD)
  const end = useRef<HTMLDivElement>(null)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex shrink-0 items-center gap-2 border-b border-line px-4 py-2.5">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">40 laptops for the Berlin office</h2>
          <p className="truncate text-xs text-ink-3">PR-2291 · €38,400 · opened by Maya Chen</p>
        </div>
        <Badge tone="soft" icon="circleDot">Awaiting approval</Badge>
      </header>
      <div className="min-h-0 flex-1 overflow-auto px-4 pt-4">
        <div className="mx-auto max-w-2xl">
          <Thread posts={posts} />
          <div ref={end} />
        </div>
      </div>
      <div className="shrink-0 border-t border-line bg-paper p-3">
        <div className="mx-auto max-w-2xl">
          <Composer
            onSend={(body) => {
              setPosts((p) => [...p, { id: `c${p.length + 1}`, type: 'comment', who: 'Dev Patel', when: 'Just now', body }])
              setTimeout(() => end.current?.scrollIntoView({ block: 'end' }), 0)
            }}
            extra={<Btn size="sm" variant="ghost" icon="paperclip">Attach</Btn>}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Variation: Plain event timeline ─────────────────────────────────── */

const SHIPMENT: { title: string; when: string; iso: string; note: string; status: 'complete' | 'current' | 'upcoming' }[] = [
  { title: 'Order placed', when: 'Dec 12, 09:20', iso: '2026-12-12T09:20', note: 'PO-4471 sent to Contoso Freight GmbH', status: 'complete' },
  { title: 'Approved', when: 'Dec 13, 17:20', iso: '2026-12-13T17:20', note: 'Dev Patel, Finance', status: 'complete' },
  { title: 'Shipped', when: 'Dec 16, 08:05', iso: '2026-12-16T08:05', note: '4 pallets from Rotterdam', status: 'complete' },
  { title: 'In customs', when: 'Dec 17, 11:40', iso: '2026-12-17T11:40', note: 'Expected to clear today', status: 'current' },
  { title: 'Delivered to Berlin office', when: 'Est. Dec 19', iso: '2026-12-19', note: 'Goods receipt posts on arrival', status: 'upcoming' },
]

export function PlainEventTimeline() {
  return (
    <div className="w-full max-w-sm">
      <h3 className="mb-3 text-sm font-semibold">PO-4471 · delivery</h3>
      <Timeline aria-label="Delivery progress">
        {SHIPMENT.map((s) => (
          <TimelineItem key={s.title} status={s.status} data-part="Timeline item" className="group/ti relative flex gap-3 rounded-(--radius-sm) pb-4 ps-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)">
            <TimelineMarker
              data-part="Item icon"
              className="absolute start-0.5 top-1 size-3 rounded-full border-2 border-ink-3 data-complete:border-ink data-complete:bg-ink data-current:border-accent data-current:bg-accent data-current:ring-4 data-current:ring-(--accent-soft)"
            />
            <TimelineConnector data-part="Connector line" className="absolute start-1.5 top-5 bottom-0 w-px bg-line-strong group-data-last/ti:hidden data-upcoming:bg-line" />
            <div className="min-w-0 flex-1">
              <TimelineTitle className="block text-sm font-medium group-data-upcoming/ti:text-ink-3">
                {s.title}
                {s.status === 'current' && <span className="ms-2 text-xs font-normal text-ink-2">Now</span>}
              </TimelineTitle>
              <TimelineDescription className="block text-xs text-ink-3">{s.note}</TimelineDescription>
            </div>
            <TimelineTime dateTime={s.iso} className="shrink-0 text-xs tabular-nums text-ink-3">{s.when}</TimelineTime>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

/* ── Variant: Salesforce activity timeline (publisher tabs) ──────────── */

export function SalesforceActivityTimeline() {
  const { acts, setActs, open, setOpen, setDone, toggle } = useActivity()
  const [subject, setSubject] = useState('')
  const [tab, setTab] = useState('Task')
  const add = () => {
    if (!subject.trim()) return
    const kind = (tab === 'Log a call' ? 'Call' : tab === 'Event' ? 'Meeting' : tab) as Kind
    const upcoming = kind === 'Task' || kind === 'Meeting'
    setActs((xs) => [{ id: `n${xs.length}`, kind, title: subject.trim(), who: 'Dev Patel', when: upcoming ? 'Dec 18' : 'Just now', iso: '2026-12-17', detail: 'Added from the activity composer.', group: upcoming ? 'Upcoming & overdue' : 'December 2026' }, ...xs])
    setSubject('')
  }
  const allOpen = acts.every((a) => open.includes(a.id))
  const tabCls = 'h-8 min-h-0 whitespace-nowrap px-2.5 text-sm'
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 rounded-(--radius) border border-line p-3">
      <Tabs value={tab} onValueChange={(v) => v && setTab(String(v))} data-part="Composer actions">
        <TabsList aria-label="New activity" className="overflow-x-auto">
          {(['Task', 'Log a call', 'Event', 'Email'] as const).map((t) => (
            <TabsTab key={t} value={t} className={tabCls}>
              <I name={KIND_ICON[t === 'Log a call' ? 'Call' : t === 'Event' ? 'Meeting' : t]} size={14} /> {t === 'Task' ? 'New task' : t === 'Event' ? 'New event' : t}
            </TabsTab>
          ))}
        </TabsList>
        {['Task', 'Log a call', 'Event', 'Email'].map((t) => (
          <TabsPanel key={t} value={t} className="flex gap-2 pt-2">
            <Input
              aria-label="Subject"
              value={subject}
              onValueChange={setSubject}
              onKeyDown={(e) => e.key === 'Enter' && add()}
              placeholder={t === 'Email' ? 'Subject: Renewal next steps' : t === 'Log a call' ? 'Call summary' : 'Subject: Send signed DPA'}
              className="h-8 min-w-0 flex-1 rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-sm"
            />
            <Btn variant="primary" size="md" onClick={add}>{t === 'Email' ? 'Compose' : 'Save'}</Btn>
          </TabsPanel>
        ))}
      </Tabs>
      <div data-part="Filter bar" className="flex items-center gap-2 text-xs text-ink-2">
        <span className="min-w-0 flex-1 truncate">Filters: All time · All activities · All types</span>
        <a href="#" onClick={prevent} className="hover:underline">Refresh</a>
        <span aria-hidden="true" className="text-ink-3">·</span>
        <a href="#" data-part="Expand control" onClick={(e) => { prevent(e); setOpen(allOpen ? [] : acts.map((a) => a.id)) }} className="hover:underline">
          {allOpen ? 'Collapse all' : 'Expand all'}
        </a>
      </div>
      <div className="flex flex-col gap-3">
        <Groups acts={acts} open={open} toggle={toggle} setDone={setDone} />
      </div>
    </div>
  )
}

/* ── Variant: HubSpot record timeline (type tabs + filter menu) ──────── */

export function HubspotRecordTimeline() {
  const { acts, open, setOpen, toggle, setDone } = useActivity()
  const [tab, setTab] = useState('All')
  const [types, setTypes] = useState<Kind[]>(KINDS)
  const [user, setUser] = useState('All users')
  const shown = acts.filter((a) => (tab === 'All' ? types.includes(a.kind) : a.kind === tab) && (user === 'All users' || a.who === user))
  const allOpen = shown.length > 0 && shown.every((a) => open.includes(a.id))
  const tabCls = 'h-8 min-h-0 whitespace-nowrap px-2.5 text-sm'
  return (
    <Tabs value={tab} onValueChange={(v) => v && setTab(String(v))} className="flex w-full max-w-xl flex-col gap-3">
      <TabsList aria-label="Activity type" className="overflow-x-auto">
        {['All', 'Note', 'Email', 'Call', 'Task', 'Meeting'].map((t) => (
          <TabsTab key={t} value={t} className={tabCls}>{t === 'All' ? 'Activity' : `${t}s`}</TabsTab>
        ))}
      </TabsList>
      <div data-part="Filter bar" className="flex flex-wrap items-center gap-2">
        <Menu>
          <MenuTrigger className={btn('outline', 'sm', 'w-max')} disabled={tab !== 'All'}>
            Filter activity ({types.length}/{KINDS.length}) <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent className="min-w-48 text-sm">
            {KINDS.map((k) => (
              <MenuCheckboxItem key={k} value={k} checked={types.includes(k)} closeOnSelect={false} onCheckedChange={(c) => setTypes((t) => (c ? [...t, k] : t.filter((x) => x !== k)))}>
                <MenuItemIndicator><I name="check" size={14} /></MenuItemIndicator>
                {k}s
              </MenuCheckboxItem>
            ))}
          </MenuContent>
        </Menu>
        <Select value={user} onValueChange={(v) => setUser(String(v))}>
          <SelectTrigger aria-label="User" className={btn('outline', 'sm', 'justify-between font-normal w-max')}>
            <SelectValue /> <I name="chevronDown" size={12} />
          </SelectTrigger>
          <SelectContent className="min-w-40 text-sm">
            {['All users', 'Dev Patel', 'Sam Okafor', 'Hana Sato'].map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
          </SelectContent>
        </Select>
        <span className="flex-1" />
        <Btn variant="ghost" size="sm" data-part="Expand control" onClick={() => setOpen(allOpen ? [] : shown.map((a) => a.id))}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </Btn>
      </div>
      {['All', 'Note', 'Email', 'Call', 'Task', 'Meeting'].map((t) => (
        <TabsPanel key={t} value={t} className="flex flex-col gap-3">
          <div data-part="Composer actions" className="flex justify-end">
            {t !== 'All' && <Btn size="sm" icon={KIND_ICON[t as Kind]}>{t === 'Email' ? 'Create email' : t === 'Call' ? 'Log call' : `Create ${t.toLowerCase()}`}</Btn>}
          </div>
          <Groups acts={shown} open={open} toggle={toggle} setDone={setDone} />
        </TabsPanel>
      ))}
    </Tabs>
  )
}

/* ── Variant: GitHub pull request conversation ───────────────────────── */

const PR_THREAD: Post[] = [
  { id: 'd', type: 'comment', who: 'Priya Raman', when: 'Dec 15', body: 'Invoice export rounded VAT per line, so totals were off by a cent on large orders. This rounds once per invoice, matching the ERP. Fixes NW-482.' },
  { id: 'e1', type: 'event', icon: 'git', text: <><b className="font-medium text-ink">Priya Raman</b> added 3 commits</>, when: 'Dec 15' },
  { id: 'e2', type: 'event', icon: 'user', text: <><b className="font-medium text-ink">Priya Raman</b> requested a review from <b className="font-medium text-ink">Jonas Weber</b></>, when: 'Dec 15' },
  { id: 'e3', type: 'event', icon: 'tag', text: <><b className="font-medium text-ink">Jonas Weber</b> added the <Badge tone="outline">Payments</Badge> label</>, when: 'Dec 16' },
  { id: 'r1', type: 'comment', who: 'Jonas Weber', when: 'Dec 16', body: 'Approved. One nit: keep the old rounding behind a flag until finance signs off on the December close.' },
  { id: 'e4', type: 'event', icon: 'git', text: <><b className="font-medium text-ink">Priya Raman</b> added 1 commit: Add legacy rounding flag</>, when: 'Dec 17' },
]

export function GithubPrConversation() {
  const [posts, setPosts] = useState(PR_THREAD)
  const tabCls = 'h-9 min-h-0 whitespace-nowrap px-2.5 text-sm'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="shrink-0 px-4 pt-3">
        <h2 className="truncate text-base font-semibold">Round VAT once per invoice in CSV export <span className="font-normal text-ink-3">#{491}</span></h2>
        <p className="mt-1 flex items-center gap-2 text-xs text-ink-2">
          <Badge tone="accent" icon="git">Open</Badge>
          <span className="truncate">Priya Raman wants to merge 4 commits into <code className="font-mono">main</code></span>
        </p>
      </header>
      <Tabs defaultValue="conversation" className="flex min-h-0 flex-1 flex-col">
        <TabsList aria-label="Pull request" className="mt-2 shrink-0 overflow-x-auto px-2">
          <TabsTab value="conversation" className={tabCls}>Conversation <Badge>2</Badge></TabsTab>
          <TabsTab value="commits" className={tabCls}>Commits <Badge>4</Badge></TabsTab>
          <TabsTab value="files" className={tabCls}>Files changed <Badge>3</Badge></TabsTab>
        </TabsList>
        <TabsPanel value="conversation" className="flex min-h-0 flex-1">
          <div className="min-h-0 flex-1 overflow-auto p-4">
            <Thread posts={posts} />
            <div className="ps-10">
              <div className="mb-3 flex items-center gap-2 rounded-(--radius) border border-line bg-paper px-3 py-2 text-sm">
                <I name="checkCircle" size={16} />
                <span className="min-w-0 flex-1"><b className="font-medium">All checks passed</b> <span className="text-ink-3">· 1 approval</span></span>
                <Btn size="sm" variant="solid">Merge</Btn>
              </div>
              <Composer onSend={(body) => setPosts((p) => [...p, { id: `c${p.length}`, type: 'comment', who: 'Dev Patel', when: 'Just now', body }])} />
            </div>
          </div>
          <aside aria-label="Pull request details" className="hidden w-52 shrink-0 overflow-auto border-s border-line p-4 text-sm @lg:block">
            {[['Reviewers', ['Jonas Weber']], ['Assignees', ['Priya Raman']]].map(([h, ns]) => (
              <div key={h as string} className="mb-4">
                <h3 className="mb-1.5 text-xs font-semibold text-ink-2">{h}</h3>
                {(ns as string[]).map((n) => <p key={n} className="flex items-center gap-1.5"><Ava name={n} size="xs" />{n}{h === 'Reviewers' && <I name="check" size={14} aria-hidden="true" />}</p>)}
              </div>
            ))}
            <h3 className="mb-1.5 text-xs font-semibold text-ink-2">Labels</h3>
            <div className="flex flex-wrap gap-1"><Badge tone="outline">Payments</Badge><Badge tone="outline">Bug</Badge></div>
          </aside>
        </TabsPanel>
        <TabsPanel value="commits" className="min-h-0 flex-1 overflow-auto">
          <ul className="divide-y divide-line">
            {['Round VAT once per invoice', 'Update export snapshot tests', 'Document rounding in CHANGELOG', 'Add legacy rounding flag'].map((c, i) => (
              <li key={c} className="flex h-10 items-center gap-2 px-4 text-sm"><I name="git" size={14} className="text-ink-3" /><span className="min-w-0 flex-1 truncate">{c}</span><code className="font-mono text-xs text-ink-3">{['a41f2c9', 'b7e0d13', 'c3d9a52', 'f02be77'][i]}</code></li>
            ))}
          </ul>
        </TabsPanel>
        <TabsPanel value="files" className="min-h-0 flex-1 overflow-auto">
          <ul className="divide-y divide-line">
            {[['src/export/invoice-csv.ts', '+18 −9'], ['src/export/rounding.ts', '+42 −0'], ['test/invoice-csv.test.ts', '+64 −12']].map(([f, d]) => (
              <li /* design-lint-ignore identifier set in mono, like code */ key={f} className="flex h-10 items-center gap-2 px-4 text-sm"><I name="file" size={14} className="text-ink-3" /><span className="min-w-0 flex-1 truncate font-mono text-xs">{f}</span><span className="font-mono text-xs text-ink-2">{d}</span></li>
            ))}
          </ul>
        </TabsPanel>
      </Tabs>
    </div>
  )
}

/* ── Variant: Primer timeline (condensed items, clipped line, break) ─── */

export function PrimerTimeline() {
  type P = { icon: IconName; condensed?: boolean; text: ReactNode; when: string; body?: string; strong?: boolean } | 'break'
  const items: P[] = [
    { icon: 'message', text: <><b className="font-semibold">Ines Duarte</b> opened a dispute on INV-20931</>, when: 'Dec 10', body: 'We were billed for 55 seats but only 48 were active in November.' },
    { icon: 'user', condensed: true, text: <><b className="font-medium">Sam Okafor</b> assigned this to <b className="font-medium">Aiko Tanaka</b></>, when: 'Dec 10' },
    { icon: 'tag', condensed: true, text: <><b className="font-medium">Sam Okafor</b> added the <Badge tone="outline">Billing</Badge> label</>, when: 'Dec 10' },
    'break',
    { icon: 'doc', text: <><b className="font-semibold">Aiko Tanaka</b> commented</>, when: 'Dec 16', body: 'Usage logs confirm 48 seats. Issuing a credit note for 7 seats, €1,190.' },
    { icon: 'checkCircle', strong: true, condensed: true, text: <><b className="font-medium">Aiko Tanaka</b> resolved this as credited</>, when: 'Dec 17' },
  ]
  return (
    <ol aria-label="Dispute timeline" className="w-full max-w-lg">
      {items.map((it, i) =>
        it === 'break' ? (
          <li key="break" aria-hidden="true" className="my-2 ms-4 h-4 border-y-4 border-surface bg-line-strong" />
        ) : (
          <li key={i} data-part="Timeline item" className={cx('relative flex gap-3 ps-1', it.condensed ? 'py-1.5' : 'py-3')}>
            <span data-part="Connector line" aria-hidden="true" className={cx('absolute start-4 w-0.5 bg-line', i === 0 ? 'top-4' : 'top-0', i === items.length - 1 ? 'h-4' : 'bottom-0')} />
            <span
              data-part="Item icon"
              className={cx(
                'relative z-10 grid shrink-0 place-items-center rounded-full',
                it.condensed ? 'mx-1 size-6' : 'size-8 border border-line',
                it.strong ? 'bg-ink text-paper' : it.condensed ? 'bg-surface text-ink-3' : 'bg-muted text-ink-2',
              )}
            >
              <I name={it.icon} size={it.condensed ? 14 : 16} />
            </span>
            <div className={cx('min-w-0 flex-1 text-sm', it.condensed ? 'pt-0.5 text-ink-2' : 'pt-1.5')}>
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {it.text}
                <a href="#" onClick={prevent} className="text-xs text-ink-3 hover:underline">{it.when}</a>
              </p>
              {it.body && <p className="mt-2 rounded-(--radius) border border-line p-3 text-ink-2">{it.body}</p>}
            </div>
          </li>
        ),
      )}
    </ol>
  )
}

/* ── Variant: Ant Design timeline (reverse, alternate, pending) ──────── */

export function AntTimeline() {
  const [reverse, setReverse] = useState(false)
  const [mode, setMode] = useState('left')
  const steps = [
    { t: 'Payment run created', d: 'December run · 14 invoices · €211,940', when: 'Dec 15, 09:00', tone: 'done' },
    { t: 'Approved by CFO', d: 'Tomás Ortega', when: 'Dec 16, 16:30', tone: 'done' },
    { t: 'Bank file rejected', d: 'One IBAN failed validation; Contoso Freight removed', when: 'Dec 17, 08:12', tone: 'error' },
    { t: 'Bank file resubmitted', d: '13 invoices · €173,540', when: 'Dec 17, 09:05', tone: 'done' },
  ]
  const ordered = reverse ? [...steps].reverse() : steps
  const pending = { t: 'Waiting for bank confirmation…', d: '', when: '', tone: 'pending' }
  const all = reverse ? [pending, ...ordered] : [...ordered, pending]
  const alt = mode === 'alternate'
  return (
    <div className="w-full max-w-lg">
      <div data-part="Filter bar" className="mb-4 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={reverse} onCheckedChange={setReverse}><SwitchThumb /></Switch>
          Newest first
        </label>
        <SegmentedControl aria-label="Layout" value={mode} onValueChange={(v) => v && setMode(String(v))} className="p-0.5">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="left" className="min-h-0 h-6 px-2.5 text-xs">Left</SegmentedControlItem>
          <SegmentedControlItem value="alternate" className="min-h-0 h-6 px-2.5 text-xs">Alternate</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <Timeline aria-label="Payment run" aria-busy="true">
        {all.map((s, i) => {
          const right = alt && i % 2 === 1
          return (
            <TimelineItem
              key={s.t}
              data-part="Timeline item"
              className={cx('group/ti relative flex min-h-12 pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)', alt ? 'ps-0' : 'ps-6')}
            >
              <TimelineMarker
                data-part="Item icon"
                className={cx(
                  'absolute top-1 grid size-3 place-items-center rounded-full border-2',
                  alt ? 'start-1/2 -translate-x-1/2' : 'start-0.5',
                  s.tone === 'done' && 'border-ink bg-surface',
                  s.tone === 'error' && 'border-accent bg-accent',
                  s.tone === 'pending' && 'border-transparent',
                )}
              >
                {s.tone === 'pending' && <I name="refresh" size={12} className="animate-spin text-ink-3 motion-reduce:animate-none" />}
              </TimelineMarker>
              <TimelineConnector data-part="Connector line" className={cx('absolute top-5 bottom-0 w-px bg-line-strong group-data-last/ti:hidden', alt ? 'start-1/2' : 'start-1.5')} />
              <div className={cx('min-w-0', alt ? 'w-1/2' : 'flex-1', alt && (right ? 'ms-auto ps-5' : 'pe-5 text-end'))}>
                <TimelineTitle className={cx('block text-sm', s.tone === 'pending' ? 'text-ink-3' : 'font-medium')}>
                  {s.tone === 'error' && <span className="me-1 font-semibold">Error:</span>}
                  {s.t}
                </TimelineTitle>
                {s.d && <TimelineDescription className="block text-xs text-ink-2">{s.d}</TimelineDescription>}
                {s.when && <TimelineTime className="block text-xs text-ink-3">{s.when}</TimelineTime>}
              </div>
            </TimelineItem>
          )
        })}
      </Timeline>
    </div>
  )
}
