import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Menu, MenuContent, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@ui-sdk/react/alert-dialog'
import { Dialog, DialogBackdrop, DialogContent, DialogShortcut, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { Toast, ToastAction, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast'
import { Ava, Badge, Btn, I, INLINE, IconBtn, Kbd, btn, cx, prevent } from './_kit'
import type { IconName, Tone } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Chat = { id: string; title: string; when: string; q: string; a: string; project?: string; archived?: boolean; pinned?: boolean }

const CHATS: Chat[] = [
  { id: 'c1', when: 'Today', title: 'Q4 accrual for Kessler Logistics invoices', q: 'Kessler sent three December invoices after cut-off. How much should we accrue for Q4?', a: 'Accrue $48,210: the two freight invoices for services delivered on Dec 18 and Dec 22. The third covers January storage, so book it next period.' },
  { id: 'c2', when: 'Today', title: 'Summarise Globex renewal call notes', q: 'Summarise the Globex renewal call and list the open risks.', a: 'Globex wants a two-year term at the current price. Risks: the CFO has not joined a call, and the security review is still open.', project: 'Vendor renewals' },
  { id: 'c3', when: 'Today', title: 'PO justification for 40 laptops', q: 'Draft a justification for a purchase order of 40 laptops for the support team.', a: 'The support team grows from 62 to 102 seats in January. Current devices are out of warranty, and repair costs rose 38% this year.' },
  { id: 'c4', when: 'Yesterday', title: 'Variance in Facilities cost centre 4410', q: 'Why is cost centre 4410 over budget in November?', a: 'Two drivers: an unplanned HVAC repair ($22,400) and the Leeds lease uplift that started in October ($9,150 a month).', project: 'FY27 budget' },
  { id: 'c5', when: 'Yesterday', title: 'Rewrite vendor onboarding email', q: 'Make the vendor onboarding email shorter and friendlier.', a: 'Here is a shorter version with the three documents we need and one link to upload them.' },
  { id: 'c6', when: 'Previous 7 days', title: 'Compare three freight quotes', q: 'Compare the freight quotes from Kessler, Baltic Line and Orion.', a: 'Baltic Line is cheapest per pallet, but Orion is the only one that meets the 48-hour delivery window.' },
  { id: 'c7', when: 'Previous 7 days', title: 'Lease treatment for the Leeds office', q: 'How do we treat the Leeds office lease under IFRS 16?', a: 'Recognise a right-of-use asset and a lease liability of about $1.2M at commencement, then depreciate over the 7-year term.', project: 'FY27 budget' },
  { id: 'c8', when: 'Previous 7 days', title: 'SQL for open POs over $25k', q: 'Write SQL that lists open purchase orders over $25,000.', a: 'Filter purchase_orders on status = open and amount > 25000, then join suppliers for the name.' },
  { id: 'c9', when: 'Previous 30 days', title: 'FY27 headcount plan for the board deck', q: 'Turn the FY27 headcount plan into three board-ready bullets.', a: 'Net +46 roles, mostly in support and engineering; cost +$5.8M; hiring back-loaded to the second half.', project: 'FY27 budget' },
  { id: 'c10', when: 'Previous 30 days', title: 'Payment terms negotiation script', q: 'Give me a script to move Orion from net 30 to net 45.', a: 'Open with volume growth, offer a 12-month commitment, and ask for net 45 in exchange.', project: 'Vendor renewals' },
  { id: 'c11', when: 'Previous 30 days', title: 'Expense policy Q&A for new hires', q: 'What are the most common expense policy questions?', a: 'Meal limits when travelling, client entertainment approval, and home-office equipment.', archived: true },
  { id: 'c12', when: 'Previous 30 days', title: 'FY26 travel budget recap', q: 'Recap FY26 travel spend against budget.', a: 'Travel came in at $412,000, 6% under budget, mostly from fewer sales trips in Q3.', archived: true },
]

const GROUPS = ['Today', 'Yesterday', 'Previous 7 days', 'Previous 30 days']

function useFrameToaster() {
  const [toaster] = useState(() => createToaster<ReactNode>())
  useEffect(() => () => void toaster.dismiss(), [toaster])
  return toaster
}

/** Toasts pinned to the bottom of the example frame. */
function FrameToasts({ toaster, className }: { toaster: Toaster; className?: string }) {
  return (
    <ToastRegion toaster={toaster} side="bottom" align="end" className={cx('absolute bottom-4 end-4 m-0 w-72 max-w-full', className)}>
      {() => (
        <Toast className="flex min-h-11 items-center gap-3 rounded-(--radius) bg-ink px-3 py-2 text-sm text-paper shadow-(--shadow-pop)">
          <ToastTitle className="min-w-0 flex-1 font-medium" />
          <ToastAction className="h-7 rounded-(--radius-sm) px-2 text-xs font-semibold text-paper underline underline-offset-2 hover:bg-ink-2" />
        </Toast>
      )}
    </ToastRegion>
  )
}

type Toaster = ReturnType<typeof createToaster<ReactNode>>

const MENU = 'min-w-44 text-sm'

function RowMenu({ title, pinned, onAction, extra }: { title: string; pinned?: boolean; onAction: (a: string) => void; extra?: ReactNode }) {
  return (
    <Menu onAction={onAction}>
      <MenuTrigger
        aria-label={`Options for ${title}`}
        data-part="Row menu"
        className="grid size-6 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3 opacity-0 hover:bg-line hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 data-open:opacity-100"
      >
        <I name="more" size={14} />
      </MenuTrigger>
      <MenuContent className={MENU}>
        <MenuItem value="pin">{pinned ? 'Unpin' : 'Pin to top'}</MenuItem>
        {extra}
        <MenuItem value="archive">Archive</MenuItem>
        <MenuSeparator />
        <MenuItem value="delete" destructive>
          Delete…
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function DeleteDialog({ title, open, onOpenChange, onConfirm, what = 'chat' }: { title?: string; open: boolean; onOpenChange: (o: boolean) => void; onConfirm: () => void; what?: string }) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogBackdrop className={INLINE.backdrop} />
      <AlertDialogContent inline className={INLINE.center}>
        <AlertDialogTitle className="text-base font-semibold">Delete this {what}?</AlertDialogTitle>
        <AlertDialogDescription className="text-sm text-ink-2">
          “{title}” and its files are removed for good. Archive it instead to hide it and keep it searchable.
        </AlertDialogDescription>
        <div className="flex justify-end gap-2">
          <AlertDialogClose className={btn('outline')}>Cancel</AlertDialogClose>
          <AlertDialogClose className={btn('danger')} action={onConfirm}>
            Delete
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** List state shared by the sidebars: select, pin, archive (with undo), delete (with confirm). */
function useChatList(initial: Chat[], toaster: Toaster, noun = 'Chat') {
  const [items, setItems] = useState(initial)
  const [current, setCurrent] = useState(initial[0].id)
  const [deleting, setDeleting] = useState<Chat | null>(null)
  const patch = (id: string, p: Partial<Chat>) => setItems((all) => all.map((c) => (c.id === id ? { ...c, ...p } : c)))
  const act = (c: Chat) => (a: string) => {
    if (a === 'pin') patch(c.id, { pinned: !c.pinned })
    if (a === 'archive') {
      patch(c.id, { archived: true, pinned: false })
      toaster(`${noun} archived`, { action: { label: 'Undo', onAction: () => patch(c.id, { archived: false }) } })
    }
    if (a === 'delete') setDeleting(c)
  }
  const confirmDelete = () => {
    if (!deleting) return
    setItems((all) => all.filter((c) => c.id !== deleting.id))
    toaster(`${noun} deleted`)
  }
  const dialog = <DeleteDialog title={deleting?.title} open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)} onConfirm={confirmDelete} what={noun.toLowerCase()} />
  return { items, setItems, current, setCurrent, act, dialog, patch }
}

function ChatRow({ chat, active, onSelect, onAction, sub }: { chat: Chat; active: boolean; onSelect: () => void; onAction: (a: string) => void; sub?: ReactNode }) {
  return (
    <li className={cx('group flex items-center gap-1 rounded-(--radius-sm) pe-1 hover:bg-muted', active && 'bg-muted')}>
      <a
        href="#"
        aria-current={active ? 'page' : undefined}
        data-active={active ? '' : undefined}
        onClick={(e) => {
          prevent(e)
          onSelect()
        }}
        className="flex h-8 min-w-0 flex-1 items-center gap-1.5 ps-2 text-sm text-ink-2 no-underline data-active:font-medium data-active:text-ink"
      >
        {chat.pinned && <I name="pin" size={12} className="text-ink-3" />}
        <span className="min-w-0 flex-1 truncate">{chat.title}</span>
        {sub}
      </a>
      <RowMenu title={chat.title} pinned={chat.pinned} onAction={onAction} />
    </li>
  )
}

function GroupLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div data-part="Time groups" className="flex h-7 items-center justify-between px-2 pt-2 text-xs font-medium text-ink-3">
      <span>{children}</span>
      {action}
    </div>
  )
}

/** Right-hand chat view: the open conversation. */
function ChatView({ chat, className }: { chat?: Chat; className?: string }) {
  if (!chat) return <div className={cx('flex-1 bg-surface', className)} />
  return (
    <main className={cx('min-w-0 flex-1 flex-col bg-surface', className)}>
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{chat.title}</h2>
        {chat.project && (
          <Badge tone="outline" icon="folder">
            {chat.project}
          </Badge>
        )}
        <IconBtn size="sm" label="Share" icon="link" />
      </header>
      <div className="min-h-0 flex-1 space-y-4 overflow-auto p-5 text-sm">
        <p className="ms-auto max-w-md rounded-(--radius) bg-muted px-3 py-2">{chat.q}</p>
        <div className="flex max-w-xl gap-2.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft">
            <I name="sparkle" size={13} />
          </span>
          <p className="leading-relaxed text-ink">{chat.a}</p>
        </div>
      </div>
      <div className="m-4 mt-0 flex h-11 items-center gap-2 rounded-(--radius) border border-line-strong px-3 text-sm text-ink-3">
        <span className="flex-1">Reply…</span>
        <I name="send" size={15} />
      </div>
    </main>
  )
}

function SearchField({ value, onChange, placeholder = 'Search chats' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <InputGroup data-part="Search" className="min-h-8 gap-2 px-2">
      <I name="search" size={14} />
      <Input value={value} onValueChange={onChange} aria-label={placeholder} placeholder={placeholder} className="h-8 text-sm" />
    </InputGroup>
  )
}

const matches = (c: Chat, q: string) => !q || `${c.title} ${c.q} ${c.a}`.toLowerCase().includes(q.toLowerCase())

/* ── Variation: Chronological sidebar ─────────────────────────────────── */

export function ChronologicalSidebar() {
  const toaster = useFrameToaster()
  const list = useChatList(CHATS, toaster)
  const [q, setQ] = useState('')
  const [showArchived, setShowArchived] = useState(false)
  const active = list.items.filter((c) => !c.archived)
  const archived = list.items.filter((c) => c.archived)
  const found = active.filter((c) => matches(c, q))
  const pinned = found.filter((c) => c.pinned)
  const current = list.items.find((c) => c.id === list.current)
  const projects = [...new Set(CHATS.map((c) => c.project).filter(Boolean))] as string[]
  const row = (c: Chat) => <ChatRow key={c.id} chat={c} active={c.id === list.current} onSelect={() => list.setCurrent(c.id)} onAction={list.act(c)} />
  return (
    <div className="relative flex h-full min-h-0">
      <nav aria-label="Chat history" data-part="Sidebar" className="flex w-full shrink-0 flex-col border-e border-line bg-paper @md:w-64">
        <div className="flex flex-col gap-2 p-2">
          <Btn variant="primary" icon="edit" data-part="New chat button" className="w-full justify-start" onClick={() => list.setCurrent('')}>
            New chat
          </Btn>
          <SearchField value={q} onChange={setQ} />
        </div>
        <div data-part="Chat list" className="min-h-0 flex-1 overflow-auto px-2 pb-2">
          {!q && (
            <>
              <GroupLabel>Projects</GroupLabel>
              <ul>
                {projects.map((p) => (
                  <li key={p}>
                    <a href="#" onClick={prevent} className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink">
                      <I name="folder" size={14} className="text-ink-3" />
                      <span className="flex-1 truncate">{p}</span>
                      <span className="text-xs tabular-nums text-ink-3">{CHATS.filter((c) => c.project === p).length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {pinned.length > 0 && (
            <>
              <GroupLabel>Pinned</GroupLabel>
              <ul>{pinned.map(row)}</ul>
            </>
          )}
          {GROUPS.map((g) => {
            const rows = found.filter((c) => c.when === g && !c.pinned)
            return rows.length ? (
              <section key={g} aria-label={g}>
                <GroupLabel>{g}</GroupLabel>
                <ul>{rows.map(row)}</ul>
              </section>
            ) : null
          })}
          {q && archived.filter((c) => matches(c, q)).length > 0 && (
            <>
              <GroupLabel>Archived</GroupLabel>
              <ul>
                {archived.filter((c) => matches(c, q)).map((c) => (
                  <ChatRow key={c.id} chat={c} active={c.id === list.current} onSelect={() => list.setCurrent(c.id)} onAction={list.act(c)} sub={<Badge tone="outline">Archived</Badge>} />
                ))}
              </ul>
            </>
          )}
          {q && found.length === 0 && <p className="px-2 py-6 text-center text-sm text-ink-3">No chats match “{q}”.</p>}
        </div>
        <Collapsible open={showArchived} onOpenChange={setShowArchived} data-part="Archive" className="border-t border-line p-2">
          <CollapsibleTrigger className="flex h-8 w-full items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 hover:bg-muted">
            <I name="archive" size={14} className="text-ink-3" />
            <span className="flex-1 text-start">Archived chats</span>
            <span className="text-xs tabular-nums text-ink-3">{archived.length}</span>
            <I name="chevronUp" size={14} className={cx('text-ink-3 transition-transform', !showArchived && 'rotate-180')} />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <ul className="max-h-24 overflow-auto pt-1">
              {archived.map((c) => (
                <li key={c.id} className="flex h-8 items-center gap-2 ps-2 text-sm text-ink-2">
                  <span className="min-w-0 flex-1 truncate">{c.title}</span>
                  <Btn size="sm" variant="ghost" onClick={() => list.patch(c.id, { archived: false })}>
                    Restore
                  </Btn>
                </li>
              ))}
            </ul>
          </CollapsiblePanel>
        </Collapsible>
      </nav>
      <ChatView chat={current} className="hidden @md:flex" />
      {list.dialog}
      <FrameToasts toaster={toaster} />
    </div>
  )
}

/* ── Sessions (status) ────────────────────────────────────────────────── */

type SessionStatus = 'Running' | 'Needs input' | 'Done' | 'Failed' | 'Queued'
type Session = { id: string; title: string; ws: string; status: SessionStatus; note: string; progress?: number; when: string; added?: number; removed?: number; files?: number; pinned?: boolean; archived?: boolean }

const S_STATUS: Record<SessionStatus, { icon: IconName; tone: Tone }> = {
  Running: { icon: 'circleHalf', tone: 'soft' },
  'Needs input': { icon: 'alert', tone: 'accent' },
  Done: { icon: 'checkCircle', tone: 'strong' },
  Failed: { icon: 'xCircle', tone: 'outline' },
  Queued: { icon: 'circleDashed', tone: 'outline' },
}

const SESSIONS: Session[] = [
  { id: 's1', ws: 'Finance close', title: 'Reconcile November card transactions', status: 'Running', note: 'Matched 1,284 of 1,940 lines', progress: 66, when: '2m' },
  { id: 's2', ws: 'Finance close', title: 'Draft Q4 accrual journal entries', status: 'Needs input', note: 'Which FX rate source: ECB or treasury desk?', when: '8m' },
  { id: 's3', ws: 'Finance close', title: 'Flag duplicate vendor invoices', status: 'Done', note: '3 duplicates found · $18,420', when: '1h' },
  { id: 's4', ws: 'Procurement', title: 'Summarise 12 bids for the packaging RFP', status: 'Done', note: 'Comparison table ready', when: '3h' },
  { id: 's5', ws: 'Procurement', title: 'Update PO approval thresholds', status: 'Failed', note: 'No write access to the ERP sandbox', when: '4h' },
  { id: 's6', ws: 'Procurement', title: 'Renewal reminders for Q1 contracts', status: 'Queued', note: 'Starts after the bid summary', when: '4h' },
  { id: 's7', ws: 'CRM hygiene', title: 'Merge duplicate accounts in EMEA', status: 'Running', note: '212 of 530 pairs reviewed', progress: 40, when: '12m' },
  { id: 's8', ws: 'CRM hygiene', title: 'Backfill industry on 1,100 accounts', status: 'Done', note: '1,064 filled · 36 need review', when: 'Yesterday' },
]

function StatusLine({ s }: { s: Session }) {
  const st = S_STATUS[s.status]
  return (
    <span className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
      <I name={st.icon} size={12} className={cx(s.status === 'Running' && 'animate-pulse motion-reduce:animate-none', s.status === 'Needs input' ? 'text-ink' : 'text-ink-2')} />
      <span className={cx('shrink-0', s.status === 'Needs input' && 'font-medium text-ink')}>{s.status}</span>
      <span aria-hidden="true">·</span>
      <span className="truncate">{s.note}</span>
    </span>
  )
}

function MiniProgress({ value, label }: { value: number; label: string }) {
  return (
    <Progress value={value} aria-label={label} className="w-full">
      <ProgressTrack className="h-1 overflow-hidden rounded-full bg-line">
        <ProgressIndicator className="h-full rounded-full bg-ink-2" />
      </ProgressTrack>
    </Progress>
  )
}

/* ── Variation: Session list with status ──────────────────────────────── */

export function SessionListWithStatus() {
  const toaster = useFrameToaster()
  const [items, setItems] = useState(SESSIONS)
  const [current, setCurrent] = useState('s2')
  const [filter, setFilter] = useState<string | null>('all')
  const [q, setQ] = useState('')
  const [deleting, setDeleting] = useState<Session | null>(null)
  const patch = (id: string, p: Partial<Session>) => setItems((all) => all.map((s) => (s.id === id ? { ...s, ...p } : s)))
  const shown = items.filter(
    (s) =>
      !s.archived &&
      (filter === 'all' || (filter === 'active' ? ['Running', 'Needs input', 'Queued'].includes(s.status) : ['Done', 'Failed'].includes(s.status))) &&
      (!q || s.title.toLowerCase().includes(q.toLowerCase())),
  )
  const workspaces = [...new Set(items.map((s) => s.ws))]
  const sel = items.find((s) => s.id === current)
  const act = (s: Session) => (a: string) => {
    if (a === 'pin') patch(s.id, { pinned: !s.pinned })
    if (a === 'archive') {
      patch(s.id, { archived: true })
      toaster('Session archived', { action: { label: 'Undo', onAction: () => patch(s.id, { archived: false }) } })
    }
    if (a === 'delete') setDeleting(s)
  }
  return (
    <div className="relative flex h-full min-h-0">
      <nav aria-label="Agent sessions" data-part="Sidebar" className="flex w-full shrink-0 flex-col border-e border-line bg-paper @md:w-72">
        <div className="flex flex-col gap-2 border-b border-line p-2">
          <div className="flex gap-2">
            <div className="min-w-0 flex-1">
              <SearchField value={q} onChange={setQ} placeholder="Search sessions" />
            </div>
            <Btn variant="primary" icon="plus" data-part="New chat button">
              New
            </Btn>
          </div>
          <SegmentedControl aria-label="Show" value={filter} onValueChange={setFilter} className="w-full p-0.5">
            <SegmentedControlIndicator />
            {[
              ['all', 'All'],
              ['active', 'Active'],
              ['done', 'Finished'],
            ].map(([v, l]) => (
              <SegmentedControlItem key={v} value={v} className="h-6 min-h-6 flex-1 px-2 text-xs">
                {l}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <div data-part="Chat list" className="min-h-0 flex-1 overflow-auto p-2 pt-0">
          {workspaces.map((ws) => {
            const rows = shown.filter((s) => s.ws === ws).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned))
            if (!rows.length) return null
            return (
              <section key={ws} aria-label={ws}>
                <GroupLabel>
                  <span className="inline-flex items-center gap-1.5">
                    <I name="folder" size={12} />
                    {ws}
                  </span>
                </GroupLabel>
                <ul className="flex flex-col gap-px">
                  {rows.map((s) => (
                    <li key={s.id} className={cx('group flex items-start gap-1 rounded-(--radius-sm) pe-1 hover:bg-muted', s.id === current && 'bg-muted')}>
                      <a
                        href="#"
                        aria-current={s.id === current ? 'page' : undefined}
                        data-active={s.id === current ? '' : undefined}
                        onClick={(e) => {
                          prevent(e)
                          setCurrent(s.id)
                        }}
                        className="flex min-w-0 flex-1 flex-col gap-1 py-1.5 ps-2 text-sm text-ink no-underline"
                      >
                        <span className="flex items-center gap-1.5">
                          {s.pinned && <I name="pin" size={12} className="text-ink-3" />}
                          <span className="min-w-0 flex-1 truncate">{s.title}</span>
                          <span className="shrink-0 text-xs text-ink-3">{s.when}</span>
                        </span>
                        <StatusLine s={s} />
                        {s.progress !== undefined && <MiniProgress value={s.progress} label={`${s.title} progress`} />}
                      </a>
                      <div className="pt-1.5">
                        <RowMenu title={s.title} pinned={s.pinned} onAction={act(s)} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
          {!shown.length && <p className="px-2 py-8 text-center text-sm text-ink-3">No sessions here.</p>}
        </div>
        <a href="#" onClick={prevent} data-part="Archive" className="flex h-9 items-center gap-2 border-t border-line px-4 text-sm text-ink-2 no-underline hover:bg-muted">
          <I name="archive" size={14} className="text-ink-3" />
          <span className="flex-1">Archived</span>
          <span className="text-xs tabular-nums text-ink-3">{items.filter((s) => s.archived).length + 14}</span>
        </a>
      </nav>
      {sel && <SessionDetail s={sel} onAnswer={() => patch(sel.id, { status: 'Running', note: 'Using ECB reference rates', progress: 20 })} />}
      <DeleteDialog title={deleting?.title} what="session" open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)} onConfirm={() => deleting && setItems((all) => all.filter((x) => x.id !== deleting.id))} />
      <FrameToasts toaster={toaster} />
    </div>
  )
}

function SessionDetail({ s, onAnswer }: { s: Session; onAnswer: () => void }) {
  const steps = ['Read November ledger export', 'Pull open purchase orders', 'Match lines to receipts', 'Draft journal entries', 'Post for review']
  const doneSteps = s.status === 'Done' ? steps.length : s.status === 'Needs input' ? 3 : s.progress ? Math.round((s.progress / 100) * steps.length) : 0
  return (
    <main className="hidden min-w-0 flex-1 flex-col bg-surface @md:flex">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{s.title}</h2>
        <Badge tone={S_STATUS[s.status].tone} icon={S_STATUS[s.status].icon}>
          {s.status}
        </Badge>
      </header>
      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm">
        <p className="text-xs text-ink-3">{s.ws} · started {s.when} ago</p>
        <ol className="mt-3 flex flex-col gap-2">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <I name={i < doneSteps ? 'checkCircle' : i === doneSteps ? 'circleHalf' : 'circle'} size={15} className={i <= doneSteps ? 'text-ink' : 'text-ink-3'} />
              <span className={i < doneSteps ? 'text-ink-2' : i === doneSteps ? 'font-medium' : 'text-ink-3'}>{step}</span>
            </li>
          ))}
        </ol>
        {s.status === 'Needs input' && (
          <div className="mt-4 rounded-(--radius) border border-line-strong bg-paper p-3">
            <p className="font-medium">{s.note}</p>
            <p className="mt-1 text-xs text-ink-2">The entries use 14 EUR and GBP invoices. Pick a source to continue.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Btn size="sm" variant="primary" onClick={onAnswer}>
                Use ECB rates
              </Btn>
              <Btn size="sm" onClick={onAnswer}>
                Use treasury desk
              </Btn>
            </div>
          </div>
        )}
        {s.status === 'Failed' && <p className="mt-4 rounded-(--radius) border border-line-strong p-3 text-ink-2">Stopped: {s.note}. Ask an admin for access, then retry.</p>}
      </div>
    </main>
  )
}

/* ── Variation: Messenger conversation list (mobile) ───────────────────── */

type Convo = { id: string; who: string; ai?: boolean; last: string; when: string; unread?: boolean; open?: boolean }

const CONVOS: Convo[] = [
  { id: 'm1', who: 'Billing assistant', ai: true, last: 'Your December invoice INV-20977 is ready to download.', when: '5m', unread: true, open: true },
  { id: 'm2', who: 'Sam Okafor', last: 'I’ve applied the credit to your next invoice.', when: '2h', open: true },
  { id: 'm3', who: 'Billing assistant', ai: true, last: 'You can add a PO number under Billing details.', when: 'Mon' },
  { id: 'm4', who: 'Dev Patel', last: 'Thanks — the SSO set-up is now complete.', when: 'Dec 9' },
  { id: 'm5', who: 'Billing assistant', ai: true, last: 'Seats are prorated from the day you add them.', when: 'Nov 28' },
]

function ConvoRow({ c, label }: { c: Convo; label?: boolean }) {
  return (
    <li>
      <a href="#" onClick={prevent} className="flex min-h-16 items-center gap-3 px-4 py-2.5 text-ink no-underline hover:bg-muted">
        {c.ai ? (
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft">
            <I name="sparkle" size={18} />
          </span>
        ) : (
          <Ava name={c.who} size="lg" />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className={cx('truncate text-sm', c.unread ? 'font-semibold' : 'font-medium')}>{c.who}</span>
            {label && <Badge tone={c.ai ? 'soft' : 'outline'}>{c.ai ? 'AI agent' : 'Support team'}</Badge>}
            <span className="ms-auto shrink-0 text-xs text-ink-3">{c.when}</span>
          </span>
          <span className={cx('mt-0.5 flex items-center gap-2 text-sm', c.unread ? 'text-ink' : 'text-ink-2')}>
            <span className="min-w-0 flex-1 truncate">{c.last}</span>
            {c.unread && <span className="inline-block size-2 shrink-0 rounded-full bg-accent" aria-label="Unread" />}
          </span>
        </span>
      </a>
    </li>
  )
}

export function MessengerConversationList() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="flex-1 text-base font-semibold">Messages</h2>
        <IconBtn label="Close messenger" icon="x" className="size-11" />
      </header>
      <ul data-part="Chat list" className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {CONVOS.map((c) => (
          <ConvoRow key={c.id} c={c} />
        ))}
      </ul>
      <div className="shrink-0 border-t border-line p-4">
        <Btn variant="primary" data-part="New chat button" className="h-11 w-full text-sm" icon="send">
          Send us a message
        </Btn>
        <p className="mt-2 text-center text-xs text-ink-3">We usually reply in a few minutes</p>
      </div>
    </div>
  )
}

/* ── Variant: ChatGPT sidebar (search dialog, projects, archived searchable) ── */

export function ChatgptSidebar() {
  const toaster = useFrameToaster()
  const list = useChatList(CHATS, toaster)
  const [searchOpen, setSearchOpen] = useState(false)
  const active = list.items.filter((c) => !c.archived)
  const projects = [...new Set(CHATS.map((c) => c.project).filter(Boolean))] as string[]
  const current = list.items.find((c) => c.id === list.current)
  const row = (c: Chat) => <ChatRow key={c.id} chat={c} active={c.id === list.current} onSelect={() => list.setCurrent(c.id)} onAction={list.act(c)} />
  const sidebarLink = 'flex h-8 w-full items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink'
  return (
    <div className="relative flex h-full min-h-0">
      <nav aria-label="Chats" data-part="Sidebar" className="flex w-full shrink-0 flex-col bg-muted @md:w-64">
        <div className="flex flex-col gap-px p-2">
          <a href="#" onClick={(e) => (prevent(e), list.setCurrent(''))} data-part="New chat button" className={sidebarLink}>
            <I name="edit" size={15} />
            <span className="flex-1">New chat</span>
          </a>
          <Dialog open={searchOpen} onOpenChange={setSearchOpen} modal="trap-focus">
            <DialogTrigger shortcut="mod+k" data-part="Search" className={cx(sidebarLink, 'text-start')}>
              <I name="search" size={15} />
              <span className="flex-1">Search chats</span>
              <DialogShortcut className="text-xs text-ink-3" />
            </DialogTrigger>
            <DialogBackdrop className={INLINE.backdrop} />
            {/* design-lint-ignore the palette sits near the top of the example frame */}
            <DialogContent inline className={cx(INLINE.center, 'top-6 bottom-auto max-h-96 w-[min(32rem,calc(100%-2rem))] gap-0 p-0')}>
              <DialogTitle className="sr-only">Search chats</DialogTitle>
              <Command
                onAction={(v) => {
                  list.setCurrent(v)
                  setSearchOpen(false)
                }}
                className="flex min-h-0 flex-col"
              >
                <div className="flex items-center gap-2 border-b border-line px-3">
                  <I name="search" size={15} className="text-ink-3" />
                  <CommandInput aria-label="Search chats" placeholder="Search titles and messages…" className="h-11 text-sm" />
                </div>
                <CommandList className="max-h-72 overflow-auto p-1.5">
                  <CommandEmpty className="px-3 py-6 text-center text-sm text-ink-3">No chats found.</CommandEmpty>
                  {[
                    ['Chats', list.items.filter((c) => !c.archived)],
                    ['Archived', list.items.filter((c) => c.archived)],
                  ].map(([label, rows]) => (
                    <CommandGroup key={label as string}>
                      <CommandGroupLabel className="px-2 pb-1 pt-2 text-xs font-medium text-ink-3">{label as string}</CommandGroupLabel>
                      {(rows as Chat[]).map((c) => (
                        <CommandItem key={c.id} value={c.id} label={c.title} keywords={[c.q, c.a]} className="flex min-h-9 items-center gap-2 rounded-(--radius-sm) px-2 py-1.5 text-sm data-highlighted:bg-muted">
                          <I name={c.archived ? 'archive' : 'message'} size={14} className="text-ink-3" />
                          <span className="min-w-0 flex-1 truncate">{c.title}</span>
                          <span className="shrink-0 text-xs text-ink-3">{c.when}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  ))}
                </CommandList>
              </Command>
            </DialogContent>
          </Dialog>
        </div>
        <div data-part="Chat list" className="min-h-0 flex-1 overflow-auto px-2 pb-2">
          <GroupLabel>Projects</GroupLabel>
          <ul>
            <li>
              <a href="#" onClick={prevent} className={sidebarLink}>
                <I name="plus" size={14} />
                New project
              </a>
            </li>
            {projects.map((p) => (
              <li key={p}>
                <a href="#" onClick={prevent} className={sidebarLink}>
                  <I name="folder" size={14} />
                  <span className="flex-1 truncate">{p}</span>
                </a>
              </li>
            ))}
          </ul>
          <GroupLabel>Chats</GroupLabel>
          <ul>{[...active.filter((c) => c.pinned), ...active.filter((c) => !c.pinned)].map(row)}</ul>
        </div>
        <div data-part="Archive" className="flex items-center gap-2 border-t border-line px-3 py-2 text-xs text-ink-3">
          <I name="archive" size={14} />
          <span className="flex-1">Archived chats are hidden here but still show up in search.</span>
        </div>
      </nav>
      <ChatView chat={current} className="hidden @md:flex" />
      {list.dialog}
      <FrameToasts toaster={toaster} />
    </div>
  )
}

/* ── Variant: VS Code agent sessions (group by, pin, archive as done) ──── */

const CODE_SESSIONS: Session[] = [
  { id: 'v1', ws: 'billing-service', title: 'Add VAT rounding to invoice totals', status: 'Running', note: 'Editing totals.ts', progress: 55, when: 'Today', added: 84, removed: 12, files: 3 },
  { id: 'v2', ws: 'billing-service', title: 'Fix proration for mid-month seat changes', status: 'Needs input', note: 'Waiting for you to approve a test run', when: 'Today', added: 41, removed: 19, files: 2, pinned: true },
  { id: 'v3', ws: 'procurement-portal', title: 'PO approval thresholds by cost centre', status: 'Done', note: 'Ready to review', when: 'Today', added: 142, removed: 37, files: 5 },
  { id: 'v4', ws: 'procurement-portal', title: 'Supplier onboarding form validation', status: 'Done', note: 'Ready to review', when: 'Yesterday', added: 63, removed: 8, files: 2 },
  { id: 'v5', ws: 'crm-sync', title: 'Retry failed account sync jobs', status: 'Failed', note: 'Tests failed: 2 of 48', when: 'Yesterday', added: 27, removed: 4, files: 1 },
  { id: 'v6', ws: 'crm-sync', title: 'Map industry codes to the new picklist', status: 'Done', note: 'Merged', when: 'Last week', added: 210, removed: 96, files: 7, archived: true },
]

export function VscodeSessionsList() {
  const [items, setItems] = useState(CODE_SESSIONS)
  const [groupBy, setGroupBy] = useState<string>('time')
  const [current, setCurrent] = useState('v2')
  const [q, setQ] = useState('')
  const patch = (id: string, p: Partial<Session>) => setItems((all) => all.map((s) => (s.id === id ? { ...s, ...p } : s)))
  const live = items.filter((s) => !s.archived && (!q || s.title.toLowerCase().includes(q.toLowerCase())))
  const done = items.filter((s) => s.archived)
  const keyOf = (s: Session) => (groupBy === 'time' ? s.when : s.ws)
  const groups = [...new Set(live.filter((s) => !s.pinned).map(keyOf))]
  const sel = items.find((s) => s.id === current)
  const row = (s: Session) => (
    <li key={s.id} className={cx('group flex items-start gap-1 rounded-(--radius-sm) pe-1 hover:bg-muted', s.id === current && 'bg-muted')}>
      <a
        href="#"
        aria-current={s.id === current ? 'page' : undefined}
        onClick={(e) => {
          prevent(e)
          setCurrent(s.id)
        }}
        className="flex min-w-0 flex-1 gap-2 py-1.5 ps-2 text-sm text-ink no-underline"
      >
        <I name={S_STATUS[s.status].icon} size={14} className={cx('mt-0.5', s.status === 'Running' && 'animate-pulse motion-reduce:animate-none')} />
        <span className="sr-only">{s.status}:</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate">{s.title}</span>
          <span className="flex gap-1.5 text-xs text-ink-3">
            <span className="truncate">{s.status === 'Needs input' || s.status === 'Failed' ? s.note : groupBy === 'time' ? s.ws : s.when}</span>
            <span className="ms-auto shrink-0 font-mono tabular-nums">
              +{s.added} −{s.removed}
            </span>
          </span>
        </span>
      </a>
      <span className="flex shrink-0 items-center pt-1 opacity-0 focus-within:opacity-100 group-hover:opacity-100">
        <IconBtn size="sm" label={s.pinned ? 'Unpin' : 'Pin'} icon="pin" className="size-6" onClick={() => patch(s.id, { pinned: !s.pinned })} />
        <IconBtn size="sm" label="Archive as done" icon="check" className="size-6" data-part="Archive" onClick={() => patch(s.id, { archived: true, pinned: false })} />
      </span>
    </li>
  )
  return (
    <div className="flex h-full min-h-0">
      <nav aria-label="Agent sessions" data-part="Sidebar" className="flex w-full shrink-0 flex-col border-e border-line bg-paper @md:w-72">
        <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line ps-3 pe-1">
          <h2 className="flex-1 text-xs font-semibold uppercase tracking-wide text-ink-2">Sessions</h2>
          <Menu>
            <MenuTrigger aria-label="Group sessions" className={btn('ghost', 'sm', 'w-max gap-1 px-1.5')}>
              {groupBy === 'time' ? 'By time' : 'By workspace'}
              <I name="chevronDown" size={12} />
            </MenuTrigger>
            <MenuContent className={MENU}>
              <MenuRadioGroup value={groupBy} onValueChange={(v) => setGroupBy(v as string)}>
                <MenuGroupLabel className="text-xs text-ink-3">Group by</MenuGroupLabel>
                {[
                  ['time', 'Time'],
                  ['workspace', 'Workspace'],
                ].map(([v, l]) => (
                  <MenuRadioItem key={v} value={v}>
                    <MenuItemIndicator>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    {l}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
          <IconBtn size="sm" label="New session" icon="plus" data-part="New chat button" />
        </div>
        <div className="p-2 pb-0">
          <SearchField value={q} onChange={setQ} placeholder="Filter sessions" />
        </div>
        <div data-part="Chat list" className="min-h-0 flex-1 overflow-auto p-2 pt-0">
          {live.some((s) => s.pinned) && (
            <>
              <GroupLabel>Pinned</GroupLabel>
              <ul>{live.filter((s) => s.pinned).map(row)}</ul>
            </>
          )}
          {groups.map((g) => (
            <section key={g} aria-label={g}>
              <GroupLabel>{g}</GroupLabel>
              <ul>{live.filter((s) => !s.pinned && keyOf(s) === g).map(row)}</ul>
            </section>
          ))}
        </div>
        <Collapsible className="border-t border-line p-2">
          <CollapsibleTrigger className="group flex h-7 w-full items-center gap-2 rounded-(--radius-sm) px-2 text-xs font-medium text-ink-2 hover:bg-muted">
            <I name="chevronRight" size={12} className="transition-transform group-data-open:rotate-90" />
            <span className="flex-1 text-start">Done</span>
            <span className="tabular-nums text-ink-3">{done.length}</span>
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <ul className="max-h-24 overflow-auto">
              {done.map((s) => (
                <li key={s.id} className="flex h-8 items-center gap-2 ps-2 text-sm text-ink-3">
                  <I name="checkCircle" size={14} />
                  <span className="min-w-0 flex-1 truncate">{s.title}</span>
                  <Btn size="sm" variant="ghost" onClick={() => patch(s.id, { archived: false })}>
                    Reopen
                  </Btn>
                </li>
              ))}
            </ul>
          </CollapsiblePanel>
        </Collapsible>
      </nav>
      {sel && (
        <main className="hidden min-w-0 flex-1 flex-col bg-surface @md:flex">
          <header className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-4">
            <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{sel.title}</h2>
            <span className="font-mono text-xs text-ink-3">{sel.ws}</span>
          </header>
          <div className="min-h-0 flex-1 space-y-3 overflow-auto p-4 text-sm">
            <p className="ms-auto max-w-sm rounded-(--radius) bg-muted px-3 py-2">{sel.title}. Keep the public API the same and add tests.</p>
            <p className="text-ink-2">
              Changed {sel.files} files <span className="font-mono text-xs">+{sel.added} −{sel.removed}</span>. {sel.note}.
            </p>
            {sel.status === 'Needs input' && (
              <div className="rounded-(--radius) border border-line-strong bg-paper p-3">
                <p className="font-medium">Run the billing test suite?</p>
                <p className="mt-1 font-mono text-xs text-ink-2">npm test -- proration</p>
                <div className="mt-3 flex gap-2">
                  <Btn size="sm" variant="primary" onClick={() => patch(sel.id, { status: 'Running', note: 'Running tests', progress: 70 })}>
                    Allow
                  </Btn>
                  <Btn size="sm">Skip</Btn>
                </div>
              </div>
            )}
            {sel.progress !== undefined && sel.status === 'Running' && <MiniProgress value={sel.progress} label="Session progress" />}
          </div>
          <div className="m-3 mt-0 flex h-10 items-center gap-2 rounded-(--radius) border border-line-strong px-3 text-sm text-ink-3">
            <span className="flex-1">Follow up on this session…</span>
            <Kbd>↵</Kbd>
          </div>
        </main>
      )}
    </div>
  )
}

/* ── Variant: Intercom Messenger Messages space (mobile) ──────────────── */

export function IntercomMessengerMessages() {
  const [space, setSpace] = useState('Messages')
  const spaces: [IconName, string][] = [
    ['home', 'Home'],
    ['message', 'Messages'],
    ['info', 'Help'],
  ]
  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex h-14 shrink-0 items-center justify-center border-b border-line px-4">
        <h2 className="text-base font-semibold">{space}</h2>
      </header>
      <div className="relative min-h-0 flex-1 overflow-auto">
        <ul data-part="Chat list" className="divide-y divide-line pb-24">
          {CONVOS.map((c) => (
            <ConvoRow key={c.id} c={c} label />
          ))}
        </ul>
        <div className="sticky bottom-3 flex justify-center">
          <Btn variant="primary" data-part="New chat button" className="h-11 rounded-full px-5 text-sm shadow-(--shadow-pop)" icon="message">
            Ask a question
          </Btn>
        </div>
      </div>
      <nav aria-label="Messenger spaces" data-part="Messenger spaces" className="grid shrink-0 grid-cols-3 border-t border-line">
        {spaces.map(([icon, l]) => (
          <a
            key={l}
            href="#"
            aria-current={space === l ? 'page' : undefined}
            data-active={space === l ? '' : undefined}
            onClick={(e) => {
              prevent(e)
              setSpace(l)
            }}
            className="flex h-14 flex-col items-center justify-center gap-0.5 text-xs text-ink-3 no-underline data-active:font-semibold data-active:text-ink"
          >
            <I name={icon} size={20} />
            {l}
          </a>
        ))}
      </nav>
    </div>
  )
}
