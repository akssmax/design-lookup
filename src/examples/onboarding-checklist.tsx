import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, AvaStack, Badge, Btn, Card, Glyph, I, IconBtn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import './skins/shopify.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Task = { id: string; title: string; detail: string; action: string; min: number; icon: IconName }

const TASKS: Task[] = [
  { id: 'details', title: 'Add your company details', detail: 'Your name, logo and time zone appear on every reply and on invoices.', action: 'Edit details', min: 2, icon: 'settings' },
  { id: 'inbox', title: 'Connect your support inbox', detail: 'Forward support@northwind.io so every customer email lands in one shared queue.', action: 'Connect inbox', min: 4, icon: 'mail' },
  { id: 'invite', title: 'Invite your team', detail: 'Teammates can pick up conversations, leave notes and see reports.', action: 'Invite teammates', min: 2, icon: 'users' },
  { id: 'widget', title: 'Add the chat widget to your site', detail: 'Paste one snippet before the closing body tag, or use the WordPress plugin.', action: 'Get the snippet', min: 3, icon: 'code' },
  { id: 'rule', title: 'Create your first routing rule', detail: 'Send billing questions to Sam and bug reports to the engineering queue.', action: 'Create rule', min: 5, icon: 'zap' },
]

function useTasks(initial: string[]) {
  const [done, setDone] = useState<string[]>(initial)
  const toggle = (id: string, on = !done.includes(id)) => setDone(on ? [...done, id] : done.filter((d) => d !== id))
  const next = TASKS.find((t) => !done.includes(t.id))
  return { done, toggle, next, count: done.length, total: TASKS.length }
}

function Bar({ value, label, className }: { value: number; label: string; className?: string }) {
  return (
    <Progress value={value} aria-label={label} data-part="Progress bar" className={className}>
      <ProgressTrack className="h-1.5 rounded-full bg-muted">
        <ProgressIndicator className="rounded-full bg-ink" />
      </ProgressTrack>
    </Progress>
  )
}

function TickBox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Checkbox aria-label={label} checked={checked} onCheckedChange={(v) => onChange(v === true)} className="size-5 rounded-full data-checked:border-ink data-checked:bg-ink data-checked:text-paper">
      <CheckboxIndicator>
        <I name="check" size={12} />
      </CheckboxIndicator>
    </Checkbox>
  )
}

/** Plain page chrome behind the checklist. */
function TopBar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
      <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
      {children}
    </div>
  )
}

const CONVERSATIONS = [
  ['Aiko Tanaka', 'Refund for duplicate charge', '2m'],
  ['Lena Novak', 'Can I change the billing email?', '14m'],
  ['Dev Patel', 'Export stuck at 90%', '1h'],
  ['Sam Okafor', 'SSO login loops after timeout', '2h'],
  ['Priya Raman', 'Feature request: dark mode for widget', '3h'],
  ['Jonas Weber', 'API rate limit on webhooks', '5h'],
  ['Maya Chen', 'Invoice shows wrong VAT number', '1d'],
  ['Tomás Ortega', 'How do I merge two contacts?', '1d'],
]

function ConversationList({ count = 8 }: { count?: number }) {
  return (
    <ul className="divide-y divide-line">
      {CONVERSATIONS.slice(0, count).map(([n, s, t]) => (
        <li key={s} className="flex h-11 items-center gap-2.5 px-4 text-sm">
          <Ava name={n} size="xs" />
          <span className="hidden w-28 shrink-0 truncate font-medium @sm:inline">{n}</span>
          <span className="min-w-0 flex-1 truncate text-ink-2">{s}</span>
          <span className="text-xs text-ink-3">{t}</span>
        </li>
      ))}
    </ul>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Home page card. A card at the top of Home; each row expands to a short detail and one action. */
export function HomePageCard() {
  const t = useTasks(['details', 'inbox'])
  const [open, setOpen] = useState<string[]>([t.next?.id ?? ''])
  const [hidden, setHidden] = useState(false)
  const finish = (id: string) => {
    t.toggle(id, true)
    const n = TASKS.find((x) => x.id !== id && !t.done.includes(x.id))
    setOpen(n ? [n.id] : [])
  }
  return (
    <div className="flex h-full flex-col bg-paper">
      <TopBar title="Home">
        <IconBtn label="Search" icon="search" size="sm" />
        <Ava name="Maya Chen" size="xs" />
      </TopBar>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {hidden ? (
            <p className="flex items-center gap-2 text-sm text-ink-2">
              <I name="checkCircle" className="text-ink-3" /> Setup guide hidden.
              <a href="#" onClick={(e) => { prevent(e); setHidden(false) }} className="text-ink">Show it again</a>
            </p>
          ) : (
            <Card className="overflow-hidden">
              <div data-part="Checklist header" className="flex items-start gap-3 px-4 pt-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold">Set up your help desk</h3>
                  <p className="text-sm text-ink-2">
                    {t.count} of {t.total} tasks complete
                  </p>
                </div>
                <IconBtn data-part="Dismiss control" label="Hide setup guide" icon="x" size="sm" onClick={() => setHidden(true)} />
              </div>
              <Bar value={(t.count / t.total) * 100} label="Setup progress" className="px-4 pt-3 pb-2" />
              <Accordion value={open} onValueChange={(v) => setOpen(v as string[])} collapsible className="max-w-none border-t-0">
                {TASKS.map((x) => {
                  const done = t.done.includes(x.id)
                  return (
                    <AccordionItem key={x.id} value={x.id} data-part="Task rows" className="border-t border-b-0 border-line">
                      <AccordionHeader className="flex items-center gap-3 px-4">
                        <TickBox checked={done} onChange={(v) => t.toggle(x.id, v)} label={`Mark "${x.title}" done`} />
                        <AccordionTrigger className={cx('min-h-10 flex-1 text-sm', done ? 'font-normal text-ink-3 line-through' : 'font-medium')}>{x.title}</AccordionTrigger>
                      </AccordionHeader>
                      <AccordionPanel data-part="Expanded task detail" className="ps-12 pe-4 pb-3 text-sm text-ink-2">
                        <p className="mb-2.5">{x.detail}</p>
                        <div className="flex items-center gap-3">
                          <Btn data-part="Task action" size="sm" variant="primary" onClick={() => finish(x.id)}>
                            {x.action}
                          </Btn>
                          <span className="text-xs text-ink-3">About {x.min} min</span>
                        </div>
                      </AccordionPanel>
                    </AccordionItem>
                  )
                })}
              </Accordion>
            </Card>
          )}
          <div className="grid grid-cols-2 gap-3 @md:grid-cols-3">
            {[
              ['Open conversations', '12'],
              ['First reply time', '1h 42m'],
              ['Satisfaction', '94%'],
            ].map(([k, v]) => (
              <Card key={k} className="p-3 last:hidden @md:last:block">
                <p className="text-xs text-ink-3">{k}</p>
                <p className="text-xl font-semibold tabular-nums">{v}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Variation: Floating launcher. A corner pill shows progress and opens the checklist over any page. */
export function FloatingLauncher() {
  const t = useTasks(['details', 'inbox'])
  return (
    <div className="relative flex h-full flex-col bg-surface">
      <TopBar title="Inbox · All conversations">
        <Badge tone="neutral">8 open</Badge>
      </TopBar>
      <div className="min-h-0 flex-1 overflow-auto">
        <ConversationList />
      </div>
{/* design-lint-ignore keeps the card inside the example frame */}
      <Collapsible defaultOpen className="absolute end-4 bottom-4 z-10 flex w-72 max-w-[calc(100%-2rem)] flex-col items-end gap-2">
        <CollapsiblePanel className="w-full">
          <Card className="overflow-hidden shadow-(--shadow-pop)">
            <div data-part="Checklist header" className="px-3 pt-3">
              <p className="text-sm font-semibold">Get started</p>
              <p className="text-xs text-ink-3">
                {t.count} of {t.total} done · about {TASKS.filter((x) => !t.done.includes(x.id)).reduce((a, x) => a + x.min, 0)} min left
              </p>
            </div>
            <Bar value={(t.count / t.total) * 100} label="Setup progress" className="px-3 pt-2 pb-2" />
            <ul className="max-h-56 overflow-auto border-t border-line py-1">
              {TASKS.map((x) => {
                const done = t.done.includes(x.id)
                const isNext = t.next?.id === x.id
                return (
                  <li key={x.id} data-part="Task rows" className={cx('px-3 py-1.5', isNext && 'bg-muted')}>
                    <div className="flex items-center gap-2 text-sm">
                      <I name={done ? 'checkCircle' : 'circle'} className={done ? 'text-ink' : 'text-ink-3'} />
                      <span className={cx('min-w-0 flex-1 truncate', done ? 'text-ink-3 line-through' : isNext && 'font-medium')}>
                        {x.title}
                        <span className="sr-only">{done ? ', done' : ', to do'}</span>
                      </span>
                    </div>
                    {isNext && (
                      <div data-part="Expanded task detail" className="ps-6 pt-1 text-xs text-ink-2">
                        <p className="mb-2">{x.detail}</p>
                        <Btn data-part="Task action" size="sm" variant="primary" onClick={() => t.toggle(x.id, true)}>
                          {x.action}
                        </Btn>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        </CollapsiblePanel>
        <CollapsibleTrigger data-part="Dismiss control" className="flex h-9 min-h-9 items-center gap-2 rounded-full bg-ink px-3 text-sm font-medium text-paper shadow-(--shadow-pop) after:hidden">
          <I name="sparkle" size={14} />
          Get started
          <span className="rounded-full bg-paper/20 px-1.5 text-xs tabular-nums">
            {t.count}/{t.total}
          </span>
          <I name="chevronUp" size={14} className="transition-transform in-data-open:rotate-180" />
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}

type TeamTask = { id: string; title: string; owner: string; due: string; phase: string; done: boolean; note: string }

const ROLLOUT: TeamTask[] = [
  { id: 'a', phase: 'Prepare', title: 'Agree on SLA targets per plan', owner: 'Tomás Ortega', due: 'Dec 4', done: true, note: 'Pro: first reply in 4 business hours. Enterprise: 1 hour, around the clock.' },
  { id: 'b', phase: 'Prepare', title: 'Migrate macros from the old tool', owner: 'Sam Okafor', due: 'Dec 9', done: true, note: '64 macros moved, 11 retired as duplicates.' },
  { id: 'c', phase: 'Prepare', title: 'Set up SSO for agents', owner: 'Jonas Weber', due: 'Dec 12', done: false, note: 'Waiting on the identity team to add the app to the directory.' },
  { id: 'd', phase: 'Launch', title: 'Point support@ at the new inbox', owner: 'Lena Novak', due: 'Dec 18', done: false, note: 'Switch the MX forward on Thursday morning, after the Wednesday release.' },
  { id: 'e', phase: 'Launch', title: 'Train tier-1 agents', owner: 'Sam Okafor', due: 'Dec 19', done: false, note: 'Two 45-minute sessions, recorded for the APAC shift.' },
  { id: 'f', phase: 'Launch', title: 'Publish the new help center', owner: 'Maya Chen', due: 'Dec 20', done: false, note: '142 articles imported; 18 need new screenshots.' },
  { id: 'g', phase: 'Follow up', title: 'Review first-week CSAT', owner: 'Aiko Tanaka', due: 'Jan 6', done: false, note: 'Compare against the 91% baseline from November.' },
  { id: 'h', phase: 'Follow up', title: 'Retire the old tool', owner: 'Dev Patel', due: 'Jan 15', done: false, note: 'Export history to the archive bucket first.' },
]

function useRollout() {
  const [tasks, setTasks] = useState(ROLLOUT)
  const [hideDone, setHideDone] = useState(false)
  const toggle = (id: string, done: boolean) => setTasks(tasks.map((x) => (x.id === id ? { ...x, done } : x)))
  const count = tasks.filter((x) => x.done).length
  return { tasks, toggle, count, hideDone, setHideDone }
}

function HideDoneSwitch({ on, set }: { on: boolean; set: (v: boolean) => void }) {
  return (
    <label data-part="Dismiss control" className="flex items-center gap-2 text-xs text-ink-2">
      <Switch checked={on} onCheckedChange={set}>
        <SwitchThumb />
      </Switch>
      <span className="hidden @sm:inline">Hide completed</span>
      <span className="sr-only @sm:hidden">Hide completed</span>
    </label>
  )
}

/** Variation: Team checklist page. A rollout split into phases, each task with an owner, due date and status. */
export function TeamChecklistPage() {
  const r = useRollout()
  const phases = [...new Set(r.tasks.map((x) => x.phase))]
  return (
    <div className="flex h-full flex-col bg-surface">
      <div data-part="Checklist header" className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-line px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-ink-3">Checklists</p>
          <h2 className="truncate text-base font-semibold">New help desk rollout</h2>
        </div>
        <AvaStack names={['Tomás Ortega', 'Sam Okafor', 'Jonas Weber', 'Lena Novak', 'Maya Chen']} max={3} size="xs" />
        <HideDoneSwitch on={r.hideDone} set={r.setHideDone} />
        <Btn size="sm" icon="plus">Add task</Btn>
        <div className="flex w-full items-center gap-3">
          <Bar value={(r.count / r.tasks.length) * 100} label="Rollout progress" className="flex-1" />
          <span className="text-xs text-ink-2 tabular-nums">
            {r.count} of {r.tasks.length} done
          </span>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        {phases.map((ph) => {
          const rows = r.tasks.filter((x) => x.phase === ph && !(r.hideDone && x.done))
          return (
            <section key={ph}>
              <h3 className="sticky top-0 z-1 flex h-8 items-center gap-2 border-b border-line bg-paper px-4 text-xs font-medium text-ink-2">
                {ph}
                <span className="text-ink-3">{r.tasks.filter((x) => x.phase === ph && x.done).length}/{r.tasks.filter((x) => x.phase === ph).length}</span>
              </h3>
              <ul className="divide-y divide-line">
                {rows.map((x) => (
                  <li key={x.id} data-part="Task rows" className="flex h-10 items-center gap-3 px-4 text-sm">
                    <TickBox checked={x.done} onChange={(v) => r.toggle(x.id, v)} label={`Mark "${x.title}" done`} />
                    <a data-part="Task action" href="#" onClick={prevent} className={cx('min-w-0 flex-1 truncate no-underline hover:underline', x.done ? 'text-ink-3 line-through' : 'text-ink')}>
                      {x.title}
                    </a>
                    <span className="hidden w-32 items-center gap-1.5 text-xs text-ink-2 @lg:flex">
                      <Ava name={x.owner} size="xs" />
                      <span className="truncate">{x.owner}</span>
                    </span>
                    <span className="@lg:hidden"><Ava name={x.owner} size="xs" /></span>
                    <span className="hidden w-14 text-xs text-ink-3 @sm:inline">{x.due}</span>
                    <Badge tone={x.done ? 'strong' : x.due === 'Dec 12' ? 'accent' : 'outline'} icon={x.done ? 'check' : x.due === 'Dec 12' ? 'alert' : undefined} className="@max-md:hidden">
                      {x.done ? 'Done' : x.due === 'Dec 12' ? 'Overdue' : 'To do'}
                    </Badge>
                  </li>
                ))}
                {rows.length === 0 && <li className="px-4 py-2 text-xs text-ink-3">All done in this phase.</li>}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Shopify admin: a home-page card with collapse and dismiss; each step expands to a heading, text, illustration and one action. */
export function ShopifyAdminSetupGuide() {
  const t = useTasks(['details', 'inbox'])
  const [open, setOpen] = useState<string[]>(['invite'])
  const [collapsed, setCollapsed] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [pending, setPending] = useState<string | null>(null)
  const act = (id: string) => {
    setPending(id)
    setTimeout(() => {
      setPending(null)
      t.toggle(id, true)
      const n = TASKS.find((x) => x.id !== id && !t.done.includes(x.id))
      setOpen(n ? [n.id] : [])
    }, 600)
  }
  return (
    <div data-skin="shopify" className="flex h-full flex-col bg-paper">
      <TopBar title="Home" />
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {hidden ? (
          <p className="text-sm text-ink-2">
            Setup guide dismissed. <a href="#" onClick={(e) => { prevent(e); setHidden(false) }}>Undo</a>
          </p>
        ) : (
          <Card className="mx-auto max-w-2xl overflow-hidden shadow-(--shadow-pop)">
            <div data-part="Checklist header" className="flex items-start gap-2 p-4 pb-2">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">Setup guide</h3>
                <p className="text-sm text-ink-2">Use this guide to get your help desk ready for customers.</p>
              </div>
              <Menu>
                <MenuTrigger aria-label="More actions" className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
                  <I name="more" />
                </MenuTrigger>
                <MenuContent className="min-w-44">
                  <MenuItem data-part="Dismiss control" onClick={() => setHidden(true)}>Dismiss guide</MenuItem>
                </MenuContent>
              </Menu>
              <IconBtn label={collapsed ? 'Expand guide' : 'Collapse guide'} icon={collapsed ? 'chevronDown' : 'chevronUp'} size="sm" aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)} />
            </div>
            <div className="flex items-center gap-3 px-4 pb-3">
              <span className="text-xs text-ink-2 tabular-nums">
                {t.count} of {t.total} tasks completed
              </span>
              <Bar value={(t.count / t.total) * 100} label="Setup progress" className="max-w-40 flex-1" />
            </div>
            {!collapsed && (
              <Accordion value={open} onValueChange={(v) => setOpen(v as string[])} className="max-w-none border-t-0 px-2 pb-2">
                {TASKS.map((x) => {
                  const done = t.done.includes(x.id)
                  return (
                    <AccordionItem key={x.id} value={x.id} data-part="Task rows" className="rounded-(--radius) border-b-0 data-open:bg-muted">
                      <AccordionHeader className="flex items-center gap-2 px-2">
                        <Button
                          aria-label={done ? `Mark "${x.title}" not done` : `Mark "${x.title}" done`}
                          aria-pressed={done}
                          onClick={() => t.toggle(x.id)}
                          className="grid size-6 min-h-0 min-w-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-3 hover:text-ink"
                        >
                          <I name={done ? 'checkCircle' : 'circleDashed'} size={20} className={done ? 'text-ink' : ''} />
                        </Button>
                        <AccordionTrigger className="min-h-9 flex-1 text-sm font-medium after:hidden">{x.title}</AccordionTrigger>
                      </AccordionHeader>
                      <AccordionPanel data-part="Expanded task detail" className="flex gap-4 ps-10 pe-3 pb-3">
                        <div className="min-w-0 flex-1 text-sm text-ink-2">
                          <p className="mb-3">{x.detail}</p>
                          <Btn data-part="Task action" size="sm" variant="solid" disabled={pending === x.id} onClick={() => act(x.id)}>
                            {pending === x.id ? 'Checking…' : x.action}
                          </Btn>
                        </div>
                        <Glyph icon={x.icon} className="hidden size-20 @md:grid" />
                      </AccordionPanel>
                    </AccordionItem>
                  )
                })}
              </Accordion>
            )}
          </Card>
        )}
        <div className="mx-auto mt-4 grid max-w-2xl grid-cols-2 gap-3 @md:grid-cols-3">
          {[
            ['Conversations today', '38'],
            ['Median first reply', '52m'],
            ['Resolved', '31'],
          ].map(([k, v]) => (
            <Card key={k} className="p-3 last:hidden @md:last:block">
              <p className="text-xs text-ink-3">{k}</p>
              <p className="text-xl font-semibold tabular-nums">{v}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

const GUIDES = [
  { id: 'pay', title: 'Get paid', tasks: ['Choose a payout account', 'Set your tax region', 'Test a checkout'], done: 2 },
  { id: 'catalog', title: 'Add your products', tasks: ['Add a product', 'Upload photos', 'Set inventory', 'Create a collection'], done: 1 },
  { id: 'launch', title: 'Launch your store', tasks: ['Pick a theme', 'Add a domain', 'Remove the password page'], done: 0 },
]

/** Shopify: guide cards on Home, each with tasks done and the next task, plus a way to ask for help. */
export function ShopifyHomeSetup() {
  const [guides, setGuides] = useState(GUIDES)
  const shown = guides
  return (
    <div className="flex h-full flex-col bg-paper">
      <TopBar title="Home">
        <Btn size="sm" variant="ghost" icon="sparkle">Ask for help</Btn>
      </TopBar>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div className="mb-3 flex items-baseline gap-2">
          <h3 data-part="Checklist header" className="text-base font-semibold">Good morning, Maya</h3>
          <span className="text-sm text-ink-3">Here's what's left before you open Northwind Goods.</span>
        </div>
        <div className="grid gap-3 @md:grid-cols-2 @xl:grid-cols-3">
          {shown.map((g) => {
            const next = g.tasks[g.done]
            const complete = g.done >= g.tasks.length
            return (
              <Card key={g.id} className="flex flex-col gap-2 p-3">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{g.title}</p>
                    <p className="text-xs text-ink-3 tabular-nums">
                      {g.done} of {g.tasks.length} tasks done
                    </p>
                  </div>
                  <IconBtn data-part="Dismiss control" size="sm" label={`Dismiss ${g.title}`} icon="x" onClick={() => setGuides(guides.filter((x) => x.id !== g.id))} />
                </div>
                <Bar value={(g.done / g.tasks.length) * 100} label={`${g.title} progress`} />
                <ul className="flex flex-col gap-1 text-xs text-ink-2">
                  {g.tasks.map((task, i) => (
                    <li key={task} data-part="Task rows" className={cx('flex items-center gap-1.5', i < g.done && 'text-ink-3 line-through', i === g.done && 'font-medium text-ink')}>
                      <I name={i < g.done ? 'checkCircle' : i === g.done ? 'arrowRight' : 'circle'} size={12} />
                      {task}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-1">
                  {complete ? (
                    <Badge tone="strong" icon="check">Done</Badge>
                  ) : (
                    <Btn data-part="Task action" size="sm" onClick={() => setGuides(guides.map((x) => (x.id === g.id ? { ...x, done: x.done + 1 } : x)))}>
                      {next}
                    </Btn>
                  )}
                </div>
              </Card>
            )
          })}
          {shown.length === 0 && (
            <Card className="p-3 text-sm text-ink-2">
              All guides dismissed. <a href="#" onClick={(e) => { prevent(e); setGuides(GUIDES) }}>Bring them back</a>
            </Card>
          )}
        </div>
        <h3 className="mt-6 mb-2 text-sm font-semibold">Store preview</h3>
        <Card className="divide-y divide-line">
          {[
            ['Online store', 'Password protected until launch', 'lock'],
            ['Payments', 'Test mode · payouts every 2 days', 'card'],
            ['Shipping', 'Flat rate · free over $75', 'truck'],
          ].map(([k, v, ic]) => (
            <div key={k} className="flex items-center gap-3 px-3 py-2.5 text-sm">
              <I name={ic as IconName} className="text-ink-3" />
              <span className="w-28 shrink-0 font-medium">{k}</span>
              <span className="min-w-0 flex-1 truncate text-ink-2">{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

/** Intercom: the checklist lives in a Tasks space of the corner messenger; finishing a step opens the next. */
export function IntercomMessengerTasks() {
  const t = useTasks(['details'])
  const [open, setOpen] = useState(true)
  const [expanded, setExpanded] = useState<string | null>('inbox')
  const left = TASKS.filter((x) => !t.done.includes(x.id)).reduce((a, x) => a + x.min, 0)
  const complete = (id: string) => {
    t.toggle(id, true)
    setExpanded(TASKS.find((x) => x.id !== id && !t.done.includes(x.id))?.id ?? null)
  }
  return (
    <div className="relative h-full bg-paper">
      <div className="flex h-full flex-col">
        <TopBar title="Northwind Desk · Conversations" />
        <div className="min-h-0 flex-1 overflow-auto bg-surface">
          <ConversationList />
        </div>
      </div>
{/* design-lint-ignore keeps the card inside the example frame */}
      <Collapsible open={open} onOpenChange={setOpen} className="absolute end-4 bottom-4 z-10 flex w-80 max-w-[calc(100%-2rem)] flex-col items-end gap-2">
        <CollapsiblePanel className="w-full">
          <Card className="flex h-80 flex-col overflow-hidden shadow-(--shadow-pop)">
            <Tabs defaultValue="tasks" className="flex min-h-0 flex-1 flex-col">
              <TabsPanel value="home" className="flex-1 p-4 text-sm text-ink-2">Hi Maya — ask us anything, or keep setting up from Tasks.</TabsPanel>
              <TabsPanel value="messages" className="flex-1 p-4 text-sm text-ink-2">No conversations yet.</TabsPanel>
              <TabsPanel value="tasks" className="flex min-h-0 flex-1 flex-col">
                <div data-part="Checklist header" className="bg-ink px-4 pt-3 pb-3 text-paper">
                  <p className="text-sm font-semibold">Get set up</p>
                  <p className="text-xs opacity-80">
                    {t.total - t.count} steps · about {left} min left
                  </p>
                  <Progress value={(t.count / t.total) * 100} aria-label="Setup progress" data-part="Progress bar" className="mt-2">
                    <ProgressTrack className="h-1 rounded-full bg-paper/25">
                      <ProgressIndicator className="rounded-full bg-paper" />
                    </ProgressTrack>
                  </Progress>
                </div>
                <ol className="min-h-0 flex-1 overflow-auto p-2">
                  {TASKS.map((x, i) => {
                    const done = t.done.includes(x.id)
                    const isOpen = expanded === x.id && !done
                    return (
                      <li key={x.id} data-part="Task rows" className={cx('rounded-(--radius)', isOpen && 'border border-line bg-surface')}>
                        <Button
                          aria-expanded={isOpen}
                          onClick={() => setExpanded(isOpen ? null : x.id)}
                          className="flex h-auto min-h-9 w-full justify-start gap-2 border-0 bg-transparent px-2 py-1.5 text-start text-sm font-normal hover:bg-muted"
                        >
                          <span className={cx('grid size-5 shrink-0 place-items-center rounded-full border text-xs', done ? 'border-ink bg-ink text-paper' : 'border-line-strong text-ink-3')}>
                            {done ? <I name="check" size={12} /> : i + 1}
                          </span>
                          <span className={cx('min-w-0 flex-1 truncate', done && 'text-ink-3 line-through')}>
                            {x.title}
                            {done && <span className="sr-only">, done</span>}
                          </span>
                          <span className="text-xs text-ink-3">{x.min} min</span>
                        </Button>
                        {isOpen && (
                          <div data-part="Expanded task detail" className="px-2 pb-2 ps-10 text-xs text-ink-2">
                            <p className="mb-2">{x.detail}</p>
                            <Btn data-part="Task action" size="sm" variant="primary" onClick={() => complete(x.id)}>
                              {x.action}
                            </Btn>
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </TabsPanel>
              <TabsList aria-label="Messenger" className="flex shrink-0 border-t border-line">
                {(
                  [
                    ['home', 'Home', 'home'],
                    ['messages', 'Messages', 'message'],
                    ['tasks', 'Tasks', 'list'],
                  ] as const
                ).map(([v, l, ic]) => (
                  <TabsTab key={v} value={v} className="flex h-12 flex-1 flex-col items-center justify-center gap-0.5 text-xs text-ink-3 data-selected:font-semibold data-selected:text-ink">
                    <I name={ic} size={16} />
                    {l}
                  </TabsTab>
                ))}
              </TabsList>
            </Tabs>
          </Card>
        </CollapsiblePanel>
        <CollapsibleTrigger data-part="Launcher button" aria-label={open ? 'Close messenger' : 'Open messenger'} className="grid size-12 min-h-12 place-content-center rounded-full bg-ink p-0 text-paper shadow-(--shadow-pop) after:hidden">
          <I name={open ? 'chevronDown' : 'message'} size={22} />
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}

/** HubSpot: a Checklists page with a list of checklists, assignable tasks with due dates, hide-completed and a details panel. */
export function HubspotChecklists() {
  const r = useRollout()
  const [sel, setSel] = useState('d')
  const [list, setList] = useState('New help desk rollout')
  const task = r.tasks.find((x) => x.id === sel)
  const rows = r.tasks.filter((x) => !(r.hideDone && x.done))
  const lists: [string, string][] = [
    ['New help desk rollout', `${r.count}/${r.tasks.length}`],
    ['Q1 hiring – support', '3/9'],
    ['SOC 2 evidence', '12/20'],
    ['Holiday coverage', '5/5'],
  ]
  return (
    <div className="flex h-full bg-surface">
      <nav aria-label="Checklists" className="hidden w-48 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @lg:flex">
        <p className="px-2 pt-1 pb-2 text-xs font-medium text-ink-3">Checklists</p>
        {lists.map(([l, c]) => (
          <a
            key={l}
            href="#"
            aria-current={list === l ? 'page' : undefined}
            data-active={list === l ? '' : undefined}
            onClick={(e) => { prevent(e); setList(l) }}
            className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
          >
            <span className="min-w-0 flex-1 truncate">{l}</span>
            <span className="text-xs text-ink-3 tabular-nums">{c}</span>
          </a>
        ))}
        <Btn size="sm" variant="ghost" icon="plus" className="mt-1 justify-start">From template</Btn>
      </nav>
      <section className="flex min-w-0 flex-1 flex-col">
        <div data-part="Checklist header" className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-2.5">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{list}</h2>
          <HideDoneSwitch on={r.hideDone} set={r.setHideDone} />
          <div className="flex w-full items-center gap-2">
            <Bar value={(r.count / r.tasks.length) * 100} label="Checklist progress" className="flex-1" />
            <span className="text-xs text-ink-2 tabular-nums">{Math.round((r.count / r.tasks.length) * 100)}%</span>
          </div>
        </div>
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
          {rows.map((x) => (
            <li key={x.id} data-part="Task rows" data-active={sel === x.id ? '' : undefined} className="flex h-10 items-center gap-2.5 px-4 text-sm data-active:bg-muted">
              <TickBox checked={x.done} onChange={(v) => r.toggle(x.id, v)} label={`Mark "${x.title}" done`} />
              <a href="#" aria-current={sel === x.id ? 'true' : undefined} onClick={(e) => { prevent(e); setSel(x.id) }} className={cx('min-w-0 flex-1 truncate no-underline hover:underline', x.done ? 'text-ink-3 line-through' : 'text-ink')}>
                {x.title}
              </a>
              <Ava name={x.owner} size="xs" />
              <span className="hidden w-12 text-xs text-ink-3 @sm:inline">{x.due}</span>
            </li>
          ))}
        </ul>
      </section>
      {task && (
        <aside data-part="Expanded task detail" aria-label="Task details" className="hidden w-64 shrink-0 flex-col gap-3 border-s border-line p-4 @xl:flex">
          <p className="text-xs text-ink-3">{task.phase}</p>
          <h3 className="text-sm font-semibold">{task.title}</h3>
          <dl className="grid grid-cols-3 gap-y-2 text-sm">
            <dt className="text-ink-3">Owner</dt>
            <dd className="col-span-2 flex items-center gap-1.5"><Ava name={task.owner} size="xs" />{task.owner}</dd>
            <dt className="text-ink-3">Due</dt>
            <dd className="col-span-2">{task.due}, 2026</dd>
            <dt className="text-ink-3">Status</dt>
            <dd className="col-span-2">{task.done ? 'Completed' : 'Not started'}</dd>
          </dl>
          <p className="text-sm text-ink-2">{task.note}</p>
          <Btn data-part="Task action" variant={task.done ? 'outline' : 'primary'} icon={task.done ? 'refresh' : 'check'} className="self-start" onClick={() => r.toggle(task.id, !task.done)}>
            {task.done ? 'Reopen task' : 'Mark complete'}
          </Btn>
        </aside>
      )}
    </div>
  )
}

