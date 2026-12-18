/**
 * Modal dialog: every example is the shared <Modal> (components/Dialog.tsx) over a small page, with its own content
 * and a system's skin. The dialog renders inside the frame, so it can be shown open in a card thumbnail.
 */
import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { DialogClose, DialogTrigger } from '@ui-sdk/react/dialog'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Textarea } from '@ui-sdk/react/textarea'
import { Input } from '@ui-sdk/react/input'
import { Button } from '@ui-sdk/react/button'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Badge, Btn, I, ISSUES, IconBtn, Kbd, STATUS, btn, cx } from './_kit'
import type { IconName } from './_kit'
import { CancelButton, DialogBody, DialogFooter, DialogHeader, Modal, TextField, useDialog } from './components/Dialog'
import { useExampleTable } from './components/useExampleTable'
import { SortHeader } from './components/SortHeader'
import type { Row } from './data-table/rows'
import './skins/carbon.css'
import './skins/atlassian.css'
import './skins/linear.css'
import './skins/material.css'
import './skins/shadcn.css'

type ExampleProps = { state?: string }
const opened = (state?: string) => state !== 'Closed'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Opt = { value: string; label: string }

function Choice({ label, items, defaultValue, hideLabel, className }: { label: string; items: Opt[]; defaultValue: string; hideLabel?: boolean; className?: string }) {
  return (
    <Field className={cx('flex flex-col gap-1.5', className)}>
      <FieldLabel className={hideLabel ? 'sr-only' : 'text-xs font-medium text-ink-2'}>{label}</FieldLabel>
      <Select items={items} defaultValue={defaultValue}>
        <SelectTrigger className="flex h-8 w-full items-center justify-between gap-2 text-sm">
          <SelectValue />
          <I name="chevronDown" size={14} className="text-ink-3" />
        </SelectTrigger>
        <SelectContent>
          {items.map((o) => (
            <SelectItem key={o.value} value={o.value} className="text-sm">
              {o.label}
              <SelectItemIndicator>
                <I name="check" size={14} />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

function Notes({ label, rows = 3, defaultValue, placeholder }: { label: string; rows?: number; defaultValue?: string; placeholder?: string }) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className="text-xs font-medium text-ink-2">{label}</FieldLabel>
      <Textarea rows={rows} defaultValue={defaultValue} placeholder={placeholder} className="w-full text-sm" />
    </Field>
  )
}

/** A page title bar and a plain list: the context the dialog sits over. */
function ListPage({ title, meta, action, rows }: { title: string; meta?: string; action: ReactNode; rows: ReactNode[] }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {meta && <span className="text-xs text-ink-3">{meta}</span>}
        <span className="flex-1" />
        {action}
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">{rows}</ul>
    </div>
  )
}

const LEADS: Opt[] = [
  { value: 'maya', label: 'Maya Chen' },
  { value: 'jonas', label: 'Jonas Weber' },
  { value: 'priya', label: 'Priya Raman' },
]

/* ── Variation: Form dialog ───────────────────────────────────────────── */

const PROJECTS = ['Holiday campaign', 'Mobile checkout', 'Partner portal', 'Q1 pricing review', 'Help centre refresh', 'Warehouse scanner app']

/** Variation: Form dialog. A short create form; Cancel and one primary action named after the task. */
export function FormDialog({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [projects, setProjects] = useState(PROJECTS)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = String(new FormData(e.currentTarget).get('name') || 'Untitled project')
    setProjects((p) => [name, ...p])
    dialog.setOpen(false)
  }
  return (
    <div className="relative h-full overflow-hidden">
      <Modal
        state={dialog}
        page={
          <ListPage
            title="Projects"
            meta={`${projects.length} active`}
            action={<DialogTrigger className={btn('primary', 'sm')}>New project</DialogTrigger>}
            rows={projects.map((p) => (
              <li key={p} className="flex h-10 items-center gap-3 px-4 text-sm text-ink">
                <I name="folder" className="text-ink-3" />
                {p}
              </li>
            ))}
          />
        }
      >
        <DialogHeader title="New project" description="Projects group issues, docs and the people working on them." />
        <form onSubmit={submit} className="flex min-h-0 flex-col">
          <DialogBody>
            <TextField label="Name" name="name" defaultValue="Spring launch" required />
            <Choice label="Lead" items={LEADS} defaultValue="maya" />
            <Notes label="Description (optional)" placeholder="What is this project for?" />
          </DialogBody>
          <DialogFooter>
            <CancelButton />
            <Btn type="submit" variant="primary">
              Create project
            </Btn>
          </DialogFooter>
        </form>
      </Modal>
    </div>
  )
}

/* ── Variation: Large create modal (and Linear's) ─────────────────────── */

const STATUSES: Opt[] = ['Backlog', 'Todo', 'In progress'].map((s) => ({ value: s, label: s }))
const PRIORITIES: Opt[] = ['No priority', 'Urgent', 'High', 'Medium', 'Low'].map((s) => ({ value: s, label: s }))
const PEOPLE: Opt[] = [{ value: 'none', label: 'Assignee' }, ...LEADS]

function PropChip({ label, items, defaultValue }: { label: string; items: Opt[]; defaultValue: string }) {
  return (
    <Select items={items} defaultValue={defaultValue}>
      <SelectTrigger aria-label={label} className="flex h-7 w-auto min-w-0 items-center gap-1.5 rounded-(--radius-sm) border border-line px-2 text-xs text-ink-2 hover:bg-muted">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((o) => (
          <SelectItem key={o.value} value={o.value} className="text-sm">
            {o.label}
            <SelectItemIndicator>
              <I name="check" size={14} />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/**
 * A wide create dialog: big title field, description, property chips, Create more. Closing keeps what was typed as a
 * draft, so an accidental Escape loses nothing. C opens it from anywhere in the frame.
 */
function CreateIssue({ state, team, expand }: { state?: string; team: string; expand?: boolean }) {
  const dialog = useDialog(opened(state))
  const [issues, setIssues] = useState<{ key: string; title: string; status: string }[]>(() => ISSUES.slice(0, 8).map((i) => ({ key: i.key.replace('NW', team), title: i.title, status: i.status })))
  const [title, setTitle] = useState(opened(state) ? 'Retry failed webhooks with backoff' : '')
  const [more, setMore] = useState(false)
  const [n, setN] = useState(483)
  useKey('c', () => dialog.setOpen(true), !dialog.open)
  const create = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setIssues((all) => [{ key: `${team}-${n}`, title: title.trim(), status: 'Backlog' }, ...all])
    setN(n + 1)
    setTitle('')
    if (!more) dialog.setOpen(false)
  }
  const draft = !dialog.open && title.trim() !== ''
  return (
    <div className="relative h-full overflow-hidden">
      <Modal
        state={dialog}
        size="lg"
        initialFocus='[aria-label="Issue title"]'
        page={
          <ListPage
            title="Issues"
            meta={`${issues.length} open`}
            action={
              <DialogTrigger className={btn('outline', 'sm')}>
                <I name="plus" size={14} />
                {draft ? 'Resume draft' : 'New issue'}
                <Kbd className="ms-1">C</Kbd>
              </DialogTrigger>
            }
            rows={issues.map((i) => (
              <li key={i.key} className="flex h-9 items-center gap-3 px-4 text-sm">
                <span className="w-16 shrink-0 text-xs text-ink-3 tabular-nums">{i.key}</span>
                <I name={STATUS[i.status]?.icon ?? 'circle'} size={14} className="text-ink-3" />
                <span className="min-w-0 flex-1 truncate text-ink">{i.title}</span>
              </li>
            ))}
          />
        }
      >
        <DialogHeader
          title={
            <span className="inline-flex items-center gap-1.5 text-sm">
              <Badge tone="outline">{team}</Badge>
              <I name="chevronRight" size={12} className="text-ink-3" />
              New issue
            </span>
          }
        >
          {expand && <IconBtn label="Expand" icon="expand" size="sm" />}
        </DialogHeader>
        <form onSubmit={create} className="flex min-h-0 flex-col">
          <DialogBody className="gap-2 pt-1">
            <Input
              aria-label="Issue title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Issue title"
              className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-lg font-semibold text-ink shadow-none outline-none placeholder:text-ink-3"
            />
            <Textarea
              aria-label="Description"
              rows={4}
              placeholder="Add description…"
              className="min-h-0 w-full resize-none rounded-none border-0 bg-transparent p-0 text-sm text-ink-2 shadow-none outline-none placeholder:text-ink-3"
            />
            <div className="flex flex-wrap gap-1.5 pt-2">
              <PropChip label="Status" items={STATUSES} defaultValue="Backlog" />
              <PropChip label="Priority" items={PRIORITIES} defaultValue="High" />
              <PropChip label="Assignee" items={PEOPLE} defaultValue="maya" />
            </div>
          </DialogBody>
          <DialogFooter className="border-t border-line pt-3">
            <IconBtn label="Attach files" icon="paperclip" size="sm" />
            <span className="flex-1" />
            <label className="flex items-center gap-2 text-xs text-ink-2">
              <Switch checked={more} onCheckedChange={setMore}>
                <SwitchThumb />
              </Switch>
              Create more
            </label>
            <Btn type="submit" variant="primary" disabled={!title.trim()}>
              Create issue
            </Btn>
          </DialogFooter>
        </form>
      </Modal>
    </div>
  )
}

/** A single-letter shortcut inside the frame, ignored while typing in a field. */
function useKey(key: string, run: () => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const on = (e: KeyboardEvent) => {
      const t = e.target instanceof Element ? e.target : null
      if (e.key !== key || e.metaKey || e.ctrlKey || e.altKey || t?.closest('input, textarea, select, [contenteditable]')) return
      e.preventDefault()
      run()
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })
}

/** Variation: Large create modal. Title first, properties as chips, and a draft kept on close. */
export function LargeCreateModal({ state }: ExampleProps) {
  return <CreateIssue state={state} team="NW" />
}

/* ── Variation: Full-screen dialog (and Material's) ───────────────────── */

const EVENTS: [string, string, string][] = [
  ['09:00', 'Stand-up', 'Room 2A'],
  ['10:30', 'Design review', 'Room 4B'],
  ['13:00', 'Lunch with Priya', 'Café Nord'],
  ['15:00', 'Quarterly planning', 'Video call'],
]

/**
 * Fills a phone screen: close on the left, the title, Save on the right. With `askToDiscard`, closing a changed form
 * asks first.
 */
function NewEvent({ state, askToDiscard }: { state?: string; askToDiscard?: boolean }) {
  const dialog = useDialog(opened(state))
  const ask = useDialog(false)
  const [events, setEvents] = useState(EVENTS)
  const [dirty, setDirty] = useState(false)
  const close = () => (askToDiscard && dirty ? ask.setOpen(true) : dialog.setOpen(false))
  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const title = String(new FormData(e.currentTarget).get('title') || 'New event')
    setEvents((all) => [...all, ['16:30', title, 'Room 4B']])
    setDirty(false)
    dialog.setOpen(false)
  }
  return (
    <div className="relative h-full overflow-hidden">
      <Modal
        state={dialog}
        size="full"
        initialFocus='[name="title"]'
        dismissible={!(askToDiscard && dirty)}
        onDismissAttempt={close}
        page={
          <div className="flex h-full flex-col bg-paper">
            <div className="flex h-14 shrink-0 items-center px-4 text-lg font-semibold text-ink">Today</div>
            <ul className="flex-1 space-y-2 overflow-auto px-3">
              {events.map(([time, what, where]) => (
                <li key={time + what} className="flex gap-3 rounded-(--radius) bg-surface p-3 text-sm">
                  <span className="w-11 shrink-0 tabular-nums text-ink-3">{time}</span>
                  <span className="min-w-0">
                    <span className="block font-medium text-ink">{what}</span>
                    <span className="block text-xs text-ink-3">{where}</span>
                  </span>
                </li>
              ))}
            </ul>
            <DialogTrigger aria-label="New event" className="absolute end-4 bottom-4 grid size-14 place-items-center rounded-(--radius) bg-accent text-(--accent-ink) shadow-(--shadow-pop)">
              <I name="plus" size={24} />
            </DialogTrigger>
          </div>
        }
      >
        <form onSubmit={save} onChange={() => setDirty(true)} className="flex h-full min-h-0 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-1 px-1">
            {askToDiscard ? (
              <Button
                type="button"
                data-part="Close button"
                aria-label="Close"
                onClick={close}
                className="grid size-11 min-h-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-2 hover:bg-muted"
              >
                <I name="x" size={20} />
              </Button>
            ) : (
              <DialogClose data-part="Close button" aria-label="Close" className="grid size-11 min-h-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-2 hover:bg-muted">
                <I name="x" size={20} />
              </DialogClose>
            )}
            <DialogHeader title="New event" close={false} className="flex-1 p-0" />
            <div data-part="Footer actions" className="pe-2">
              <Button type="submit" className="h-10 rounded-full border-0 bg-transparent px-3 text-sm font-semibold text-accent hover:bg-accent-soft">
                Save
              </Button>
            </div>
          </div>
          <DialogBody className="pb-6">
            <TextField label="Title" name="title" defaultValue="Design review" />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Starts" defaultValue="Thu, 16:30" />
              <TextField label="Ends" defaultValue="Thu, 17:30" />
            </div>
            <label className="flex items-center justify-between text-sm text-ink">
              All day
              <Switch>
                <SwitchThumb />
              </Switch>
            </label>
            <TextField label="Location" defaultValue="Room 4B" />
            <TextField label="Guests" placeholder="Add people" />
            <Notes label="Notes" rows={2} />
          </DialogBody>
        </form>
        {askToDiscard && (
          <Modal state={ask} size="sm" confirm page={null}>
            <DialogHeader title="Discard this event?" description="Your changes won't be saved." close={false} />
            <DialogFooter>
              <CancelButton>Keep editing</CancelButton>
              <DialogClose
                action={() => {
                  setDirty(false)
                  dialog.setOpen(false)
                }}
                className={btn('primary')}
              >
                Discard
              </DialogClose>
            </DialogFooter>
          </Modal>
        )}
      </Modal>
    </div>
  )
}

/** Variation: Full-screen dialog. On a phone the task gets the whole screen; Save sits in the top bar. */
export function FullScreenDialog({ state }: ExampleProps) {
  return <NewEvent state={state} />
}

/* ── Variants: system skins ───────────────────────────────────────────── */

const GROUPS: Row[] = [
  ['admins', 4, 6, 'Mar 2, 2026'],
  ['billing-viewers', 12, 2, 'Apr 18, 2026'],
  ['data-engineers', 9, 5, 'Jun 1, 2026'],
  ['support-tier-2', 21, 3, 'Sep 9, 2026'],
].map(([group, members, policies, created]) => ({ id: String(group), group, members, policies, created }))
const GROUP_COLS: [string, string][] = [
  ['group', 'Group'],
  ['members', 'Members'],
  ['policies', 'Policies'],
  ['created', 'Created'],
]
const GROUP_KEYS = GROUP_COLS.map(([key]) => ({ key }))

/** Variant: Carbon transactional modal. Label over the title, full-width fields, full-bleed footer buttons. */
export function CarbonFormModal({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const t = useExampleTable(GROUPS, { columns: GROUP_KEYS })
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const group = String(new FormData(e.currentTarget).get('name') || 'new-group')
    t.add({ id: `${group}-${t.data.length}`, group, members: 0, policies: 0, created: 'Dec 17, 2026' })
    dialog.setOpen(false)
  }
  return (
    <div data-skin="carbon" className="relative h-full overflow-hidden bg-paper">
      <Modal
        state={dialog}
        page={
          <div className="flex h-full flex-col">
            <div className="flex h-12 shrink-0 items-center bg-(--nav-bar-bg) px-4 text-sm text-(--nav-header-ink)">
              Northwind <span className="ms-1 font-semibold">cloud</span>
            </div>
            <div className="flex items-end justify-between px-6 pt-6 pb-4">
              <div>
                <p className="text-xs text-ink-3">Manage › Access</p>
                <h2 className="text-xl text-ink">Access groups</h2>
              </div>
              <DialogTrigger className={btn('primary', 'md', 'h-10 rounded-none px-4')}>
                Create access group
                <I name="plus" />
              </DialogTrigger>
            </div>
            <table className="mx-6 text-sm">
              <thead className="bg-muted text-start text-ink">
                <tr>
                  {GROUP_COLS.map(([k, h]) => (
                    <SortHeader key={k} t={t} k={k} label={h} className="h-10 px-4 font-semibold" />
                  ))}
                </tr>
              </thead>
              <tbody className="bg-surface">
                {t.shown.map((r) => (
                  <tr key={r.id} className="h-10 border-b border-line text-ink-2">
                    <td className="px-4 text-ink">{r.group}</td>
                    <td className="px-4 tabular-nums">{r.members}</td>
                    <td className="px-4 tabular-nums">{r.policies}</td>
                    <td className="px-4">{r.created}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        }
        className="rounded-none border-0"
      >
        <DialogHeader eyebrow="Account resources" title="Create access group" className="pt-5" />
        <form onSubmit={submit} className="flex min-h-0 flex-col">
          <DialogBody>
            <TextField label="Name" name="name" defaultValue="finance-approvers" className="rounded-none border-0 border-b bg-muted" />
            <TextField label="Description (optional)" className="rounded-none border-0 border-b bg-muted" />
            <Choice label="Region" items={['eu-de', 'us-south', 'jp-tok'].map((r) => ({ value: r, label: r }))} defaultValue="eu-de" />
          </DialogBody>
          <DialogFooter bleed>
            <CancelButton variant="ghost" className="bg-(--ft-secondary)! text-(--ft-secondary-ink)! hover:opacity-90" />
            <Btn type="submit" variant="primary">
              Create
            </Btn>
          </DialogFooter>
        </form>
      </Modal>
    </div>
  )
}

const SPRINT: [string, string, IconName][] = [
  ['PAY-311', 'Refund to original card', 'checkCircle'],
  ['PAY-318', 'Invoice PDF footer overlaps', 'checkCircle'],
  ['PAY-322', 'Retry declined SEPA debits', 'circleHalf'],
  ['PAY-327', '3-D Secure fallback copy', 'circle'],
  ['PAY-330', 'Currency rounding on payouts', 'circle'],
]

/** Variant: Atlassian modal dialog. Title, an always-present close, focus starting on close, Cancel and primary. */
export function AtlassianModalDialog({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [done, setDone] = useState(false)
  return (
    <div data-skin="atlassian" className="relative h-full overflow-hidden bg-surface">
      <Modal
        state={dialog}
        initialFocus='[data-part="Close button"]'
        page={
          <div className="flex h-full flex-col">
            <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4 text-sm">
              <span className="font-semibold text-ink">Northwind</span>
              <span className="text-ink-3">Payments</span>
            </div>
            <div className="flex items-center gap-3 px-6 pt-5 pb-3">
              <h2 className="text-xl font-semibold text-ink">PAY Sprint 42</h2>
              <span className="flex-1" />
              {done ? <Badge tone="neutral">Completed</Badge> : <DialogTrigger className={btn('outline', 'sm')}>Complete sprint</DialogTrigger>}
            </div>
            <ul className="mx-6 flex flex-col gap-1">
              {SPRINT.map(([k, t, icon]) => (
                <li key={k} className="flex h-10 items-center gap-3 rounded-(--radius-sm) border border-line bg-surface px-3 text-sm">
                  <I name={icon} size={14} className="text-ink-3" />
                  <span className="w-16 text-xs text-ink-3">{k}</span>
                  <span className="text-ink">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <DialogHeader title="Complete Sprint 42" className="pt-5" />
        <DialogBody>
          <p className="text-sm text-ink">This sprint has 18 done and 4 open work items.</p>
          <Choice label="Move open work items to" items={['Sprint 43', 'Backlog', 'New sprint'].map((s) => ({ value: s, label: s }))} defaultValue="Sprint 43" />
        </DialogBody>
        <DialogFooter>
          <CancelButton variant="ghost" />
          <DialogClose action={() => setDone(true)} className={btn('primary')}>
            Complete sprint
          </DialogClose>
        </DialogFooter>
      </Modal>
    </div>
  )
}

/** Variant: Linear create issue. C anywhere, an Expand control, Create more, and a draft kept on Escape. */
export function LinearCreateIssue({ state }: ExampleProps) {
  return (
    <div data-skin="linear" className="h-full bg-paper">
      <CreateIssue state={state} team="ENG" expand />
    </div>
  )
}

/** Variant: Material 3 full-screen dialog. Close and Save in the top bar; closing with changes asks to discard. */
export function MaterialFullScreenDialog({ state }: ExampleProps) {
  return (
    <div data-skin="material" className="h-full bg-paper">
      <NewEvent state={state} askToDiscard />
    </div>
  )
}

/** Variant: shadcn/ui dialog. Title, description and close; long content scrolls while the footer stays. */
export function ShadcnDialog({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [name, setName] = useState('Ana Ruiz')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setName(String(new FormData(e.currentTarget).get('name') || name))
    dialog.setOpen(false)
  }
  return (
    <div data-skin="shadcn" className="relative h-96 w-full overflow-hidden bg-surface">
      <Modal
        state={dialog}
        size="sm"
        page={
          <div className="grid h-full place-items-center">
            <div className="flex flex-col items-center gap-3 text-sm text-ink-2">
              <span>
                Signed in as <strong className="text-ink">{name}</strong>
              </span>
              <DialogTrigger className={btn('outline')}>Edit profile</DialogTrigger>
            </div>
          </div>
        }
      >
        <DialogHeader title="Edit profile" description="Change your name and handle, then save." />
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <DialogBody>
            <TextField label="Name" name="name" defaultValue={name} />
            <TextField label="Username" defaultValue="@anaruiz" />
            <Notes label="Bio" rows={2} defaultValue="Product designer in Lisbon." />
            <TextField label="Website" defaultValue="anaruiz.design" />
            <TextField label="Location" defaultValue="Lisbon, Portugal" />
          </DialogBody>
          <DialogFooter className="border-t border-line">
            <CancelButton />
            <Btn type="submit" variant="primary">
              Save changes
            </Btn>
          </DialogFooter>
        </form>
      </Modal>
    </div>
  )
}
