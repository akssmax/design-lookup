/**
 * Confirm destructive action: undo first, then a confirm that names the action, then type-to-confirm for the rare,
 * catastrophic delete, and an inline bubble for row actions. Dialogs are the shared <Modal confirm>
 * (components/Dialog.tsx): role="alertdialog", focus on Cancel, rendered inside the frame.
 */
import { useMemo, useState } from 'react'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'
import type { KeyboardEvent, ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { DialogTrigger } from '@ui-sdk/react/dialog'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Popover, PopoverArrow, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Btn, I, IconBtn, Kbd, STATUS, btn, cx } from './_kit'
import { CancelButton, ConfirmInput, DestructiveButton, DialogBody, DialogFooter, DialogHeader, Modal, useDialog } from './components/Dialog'
import './skins/linear.css'
import './skins/carbon.css'
import './skins/primer.css'
import './skins/geist.css'
import './skins/ant.css'

type ExampleProps = { state?: string }
const opened = (state?: string) => state !== 'Closed'

/* ── Undo instead of confirm (and Linear's) ───────────────────────────── */

type Issue = { key: string; title: string; status: string; deleted?: string }

const ISSUE_ROWS = (team: string): Issue[] => [
  { key: `${team}-1301`, title: 'Rate-limit public search API', status: 'Todo' },
  { key: `${team}-1298`, title: 'Webhook retries ignore 429 responses', status: 'In progress' },
  { key: `${team}-1295`, title: 'Export audit log as CSV', status: 'Backlog' },
  { key: `${team}-1291`, title: 'Billing page shows stale plan after upgrade', status: 'In review' },
  { key: `${team}-1288`, title: 'Dark mode focus ring on tables', status: 'Todo' },
  { key: `${team}-1284`, title: 'Invite link expires too early', status: 'Backlog' },
]

/**
 * Delete acts at once. A status bar offers Undo (⌘Z / Ctrl+Z inside the frame) and the bin keeps items for 30 days,
 * so no "Are you sure?" is needed.
 */
function UndoDelete({ state, team, binName }: { state?: string; team: string; binName: string }) {
  const [rows, setRows] = useState(() => {
    const all = ISSUE_ROWS(team)
    if (state === 'List') return all
    all[0] = { ...all[0], deleted: 'Just now' }
    return all
  })
  const [last, setLast] = useState<string | null>(state === 'List' ? null : rows[0].key)
  const [view, setView] = useState<'list' | 'bin'>(state === 'Recently deleted' ? 'bin' : 'list')
  const live = rows.filter((r) => !r.deleted)
  const bin = rows.filter((r) => r.deleted)
  const remove = (key: string) => {
    setRows((all) => all.map((r) => (r.key === key ? { ...r, deleted: 'Just now' } : r)))
    setLast(key)
  }
  const restore = (key: string) => {
    setRows((all) => all.map((r) => (r.key === key ? { ...r, deleted: undefined } : r)))
    if (last === key) setLast(null)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && last) {
      e.preventDefault()
      restore(last)
    }
  }
  const lastRow = rows.find((r) => r.key === last && r.deleted)
  return (
    <Tabs value={view} onValueChange={(v) => setView(v as 'list' | 'bin')} onKeyDown={onKeyDown} className="relative flex h-full min-h-0 flex-col bg-surface">
      <TabsList aria-label="View" className="flex h-12 shrink-0 items-center gap-1 border-b border-line px-3">
        {(['list', 'bin'] as const).map((v) => (
          <TabsTab
            key={v}
            value={v}
            className="h-8 min-h-0 rounded-(--radius-sm) px-2.5 text-sm text-ink-2 hover:bg-muted data-selected:bg-muted data-selected:font-medium data-selected:text-ink"
          >
            {v === 'list' ? 'Issues' : `${binName} (${bin.length})`}
          </TabsTab>
        ))}
      </TabsList>
      <TabsPanel value="list" className="flex min-h-0 flex-1 flex-col">
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
          {live.map((r) => (
            <li
              key={r.key}
              tabIndex={0}
              aria-label={`${r.key} ${r.title}`}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Backspace') {
                  e.preventDefault()
                  remove(r.key)
                }
              }}
              className="group flex h-10 items-center gap-3 px-4 text-sm outline-none focus-visible:bg-muted"
            >
              <span className="w-20 shrink-0 text-xs text-ink-3 tabular-nums">{r.key}</span>
              <I name={STATUS[r.status]?.icon ?? 'circle'} size={14} className="text-ink-3" />
              <span className="min-w-0 flex-1 truncate text-ink">{r.title}</span>
              <IconBtn data-part="Destructive trigger" label="Delete issue" shortcut="⌘⌫" icon="trash" size="sm" onClick={() => remove(r.key)} />
            </li>
          ))}
        </ul>
      </TabsPanel>
      <TabsPanel value="bin" data-part="Undo path" className="min-h-0 flex-1 overflow-auto">
          <p data-part="Consequence text" className="border-b border-line px-4 py-2.5 text-xs text-ink-2">
            Deleted issues are removed for good after 30 days.
          </p>
          <ul className="divide-y divide-line">
            {bin.map((r) => (
              <li key={r.key} className="flex h-10 items-center gap-3 px-4 text-sm">
                <span className="w-20 shrink-0 text-xs text-ink-3 tabular-nums">{r.key}</span>
                <span className="min-w-0 flex-1 truncate text-ink-2">{r.title}</span>
                <span className="text-xs text-ink-3">Deleted {r.deleted}</span>
                <Btn size="sm" icon="restore" onClick={() => restore(r.key)}>
                  Restore
                </Btn>
              </li>
            ))}
            {!bin.length && <li className="px-4 py-6 text-center text-sm text-ink-3">Nothing deleted in the last 30 days.</li>}
          </ul>
      </TabsPanel>
      <div role="status" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
        {lastRow && view === 'list' && (
          <div data-part="Undo path" className="pointer-events-auto flex min-h-11 items-center gap-3 rounded-(--radius) bg-ink py-1.5 ps-4 pe-1.5 text-sm text-paper shadow-(--shadow-pop)">
            <span>
              {lastRow.key} deleted. You can restore it from {binName} for 30 days.
            </span>
            <Button onClick={() => restore(lastRow.key)} className="flex h-8 min-h-0 w-max shrink-0 items-center gap-1.5 rounded-(--radius-sm) border-0 bg-transparent px-2 font-semibold text-paper hover:bg-ink-2">
              Undo <Kbd className="border-ink-2 bg-transparent text-paper">⌘Z</Kbd>
            </Button>
          </div>
        )}
      </div>
    </Tabs>
  )
}

/** Variation: Undo instead of confirm. Delete happens at once; Undo and a 30-day bin make it safe. */
export function UndoInsteadOfConfirm({ state }: ExampleProps) {
  return <UndoDelete state={state} team="NW" binName="Recently deleted" />
}

/** Variant: Linear delete, undo or restore. ⌘⌫ deletes, ⌘Z undoes, and the team archive keeps deleted issues 30 days. */
export function LinearDeleteUndo({ state }: ExampleProps) {
  return (
    <div data-skin="linear" className="h-full bg-paper">
      <UndoDelete state={state} team="ENG" binName="Archive › Deleted" />
    </div>
  )
}

/* ── shared page bits ─────────────────────────────────────────────────── */

type Cells = string[]
const hideMid = (i: number) => (i === 1 || i === 2) && '@max-md:hidden'

/** A plain table whose last cell holds each row's destructive trigger. */
function RowsTable({ head, rows, action, className }: { head: string[]; rows: Cells[]; action: (row: Cells) => ReactNode; className?: string }) {
  const data = useMemo<Row[]>(() => rows.map((r) => ({ id: r[0], ...Object.fromEntries(r.map((c, i) => [`c${i}`, c])) })), [rows])
  const t = useExampleTable(data)
  const byId = new Map(rows.map((r) => [r[0], r]))
  return (
    <table className={cx('w-full text-sm', className)}>
      <thead>
        <tr className="border-b border-line text-start text-xs text-ink-2">
          {head.map((h, i) => (
            <th key={h} scope="col" className={cx('h-9 px-4 text-start align-middle font-medium', hideMid(i))}>
              {h}
            </th>
          ))}
          <th scope="col" className="w-24 px-4">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {t.paged.map((r) => (
          <tr key={r.id} className="h-11 border-b border-line text-ink-2">
            {head.map((h, i) => (
              <td key={h} className={cx('px-4 align-middle', i === 0 && 'text-ink', hideMid(i))}>
                {r[`c${i}`]}
              </td>
            ))}
            <td className="relative px-4 text-end align-middle">{action(byId.get(r.id) ?? [])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ── Variation: Confirm dialog ────────────────────────────────────────── */

const FILES = [
  ['Q3 forecast.xlsx', 'Maya Chen', '2.4 MB', 'Shared with 12'],
  ['Board deck draft.pdf', 'Jonas Weber', '8.1 MB', 'Only you'],
  ['Vendor contracts 2026.zip', 'Priya Raman', '41 MB', 'Shared with 3'],
  ['Hiring plan.docx', 'Maya Chen', '220 KB', 'Shared with 5'],
  ['Payroll export Nov.csv', 'Jonas Weber', '96 KB', 'Only you'],
  ['Audit findings 2026.pdf', 'Priya Raman', '3.7 MB', 'Shared with 8'],
]

/** Variation: Confirm dialog. One question that names the file and says what is lost; Cancel has focus. */
export function ConfirmDialog({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [files, setFiles] = useState(FILES)
  const [target, setTarget] = useState(FILES[0])
  return (
    <div className="relative h-full overflow-hidden bg-surface">
      <Modal
        state={dialog}
        size="sm"
        confirm
        page={
          <div className="flex h-full flex-col">
            <div className="flex h-12 shrink-0 items-center border-b border-line px-4 text-sm font-semibold text-ink">Finance › Shared files</div>
            <RowsTable
              head={['Name', 'Owner', 'Size', 'Access']}
              rows={files}
              action={(r) => (
                <DialogTrigger data-part="Destructive trigger" onClick={() => setTarget(r)} className={btn('ghost', 'sm')}>
                  <I name="trash" size={14} />
                  Delete
                </DialogTrigger>
              )}
            />
          </div>
        }
      >
        <DialogHeader
          title={`Delete “${target[0]}”?`}
          descriptionPart="Consequence text"
          description={`It’s removed for everyone it’s ${target[3] === 'Only you' ? 'visible to' : target[3].toLowerCase()}. This can’t be undone.`}
          close={false}
        />
        <DialogFooter>
          <CancelButton />
          <DestructiveButton onConfirm={() => setFiles((f) => f.filter((x) => x !== target))}>Delete file</DestructiveButton>
        </DialogFooter>
      </Modal>
    </div>
  )
}

/* ── Variation: Type to confirm ───────────────────────────────────────── */

/** Variation: Type to confirm. The rare, unrecoverable delete; typing the exact name unlocks the button. */
export function TypeToConfirm({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [typed, setTyped] = useState('')
  const [gone, setGone] = useState(false)
  const name = 'northwind-ops'
  return (
    <div className="relative h-full overflow-hidden bg-paper">
      <Modal
        state={dialog}
        size="sm"
        confirm
        page={
          <div className="mx-auto flex h-full max-w-2xl flex-col gap-4 overflow-auto p-6">
            <h2 className="text-lg font-semibold text-ink">Workspace settings</h2>
            <section className="rounded-(--radius) border border-line bg-surface p-4 text-sm">
              <p className="font-medium text-ink">Workspace name</p>
              <p className="text-ink-2">{name}</p>
            </section>
            <section className="flex items-center gap-4 rounded-(--radius) border border-(--tone-critical-solid) bg-surface p-4 text-sm">
              <div className="flex-1">
                <p className="font-medium text-ink">Delete workspace</p>
                <p className="text-ink-2">{gone ? 'Scheduled for deletion. Contact support within 24 hours to stop it.' : 'Removes every project, member and file. This can’t be undone.'}</p>
              </div>
              <DialogTrigger data-part="Destructive trigger" disabled={gone} onClick={() => setTyped('')} className={btn('danger')}>
                Delete workspace…
              </DialogTrigger>
            </section>
          </div>
        }
      >
        <DialogHeader title={`Delete ${name}?`} close={false} />
        <DialogBody className="pt-0">
          <p data-part="Consequence text" className="text-sm text-ink-2">
            All 14 projects, 38 members’ access and 2,310 files go with it. Billing stops today.
          </p>
          <ConfirmInput expect={name} value={typed} onValueChange={setTyped} />
        </DialogBody>
        <DialogFooter>
          <CancelButton />
          <DestructiveButton disabled={typed !== name} onConfirm={() => setGone(true)}>
            Delete workspace
          </DestructiveButton>
        </DialogFooter>
      </Modal>
    </div>
  )
}

/* ── Inline confirm (and Ant Design's Popconfirm) ─────────────────────── */

const SUPPLIERS = [
  ['Kestrel Metals', 'Poland', 'Steel', '2'],
  ['Brightwell Packaging', 'Netherlands', 'Packaging', '1'],
  ['Osaka Fasteners', 'Japan', 'Hardware', '4'],
  ['Lumen Coatings', 'Portugal', 'Chemicals', '0'],
]

/**
 * A small bubble over the row's Delete link asks once, then the row goes. Rendered in place (`inline`) above the
 * trigger so it stays in the frame; Cancel has focus.
 */
function RowConfirm({ name, contracts, onConfirm, defaultOpen, ant }: { name: string; contracts: string; onConfirm: () => void; defaultOpen?: boolean; ant?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  const [byUser, setByUser] = useState(false)
  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        if (o) setByUser(true)
        setOpen(o)
      }}
    >
      <PopoverTrigger data-part="Destructive trigger" className={ant ? 'text-sm text-(--tone-critical-solid) hover:underline' : btn('ghost', 'sm')}>
        Delete
      </PopoverTrigger>
      <PopoverContent
        inline
        initialFocus={byUser ? '[data-cancel]' : 'none'}
        data-part-also="Dialog"
        className="absolute end-2 start-auto top-full bottom-auto z-20 m-0 mt-2 flex w-72 flex-col gap-1 p-3 text-start shadow-(--shadow-pop)"
      >
        <PopoverArrow data-side="bottom" className="end-6 start-auto top-auto bottom-full" />
        <div className="flex gap-2">
          <I name={ant ? 'alert' : 'trash'} className={ant ? 'mt-0.5 text-(--tone-warning-ink)' : 'mt-0.5 text-ink-2'} />
          <div>
            <PopoverTitle className="text-sm font-semibold text-ink">{ant ? `Delete supplier ${name}?` : `Remove ${name}?`}</PopoverTitle>
            <PopoverDescription data-part="Consequence text" className="text-sm text-ink-2">
              {contracts === '0' ? 'No open contracts are affected.' : `${contracts} open contract${contracts === '1' ? '' : 's'} will be unlinked.`}
            </PopoverDescription>
          </div>
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <PopoverClose data-cancel="" data-part="Cancel button" className={btn('outline', 'sm')}>
            Cancel
          </PopoverClose>
          <PopoverClose data-part="Destructive button" onClick={onConfirm} className={btn('danger', 'sm')}>
            {ant ? 'Delete' : 'Remove'}
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function SuppliersPage({ state, ant }: { state?: string; ant?: boolean }) {
  const [rows, setRows] = useState(SUPPLIERS)
  return (
    <div className="flex h-full flex-col overflow-hidden bg-surface">
      <div className="flex h-12 shrink-0 items-center border-b border-line px-4 text-sm font-semibold text-ink">Suppliers</div>
      <RowsTable
        head={['Name', 'Country', 'Category', 'Contracts']}
        rows={rows}
        action={(r) => <RowConfirm name={r[0]} contracts={r[3]} ant={ant} defaultOpen={opened(state) && r === rows[0]} onConfirm={() => setRows((all) => all.filter((x) => x !== r))} />}
      />
    </div>
  )
}

/** Variation: Inline confirm. A bubble anchored to the row's Delete asks once; nothing else on the page is blocked. */
export function InlineConfirm({ state }: ExampleProps) {
  return <SuppliersPage state={state} />
}

/** Variant: Ant Design Popconfirm. Warning icon, title and description, Cancel and a danger button named Delete. */
export function AntPopconfirm({ state }: ExampleProps) {
  return (
    <div data-skin="ant" className="h-full">
      <SuppliersPage state={state} ant />
    </div>
  )
}

/* ── Variant: Carbon danger modal ─────────────────────────────────────── */

const BUCKETS = [
  ['logs-eu-archive', 'eu-de', '48,210', '1.2 TB'],
  ['invoices-2026', 'eu-de', '9,804', '31 GB'],
  ['ml-training-sets', 'us-south', '1,120', '6.4 TB'],
  ['static-site', 'eu-gb', '412', '210 MB'],
]

/** Variant: Carbon danger modal. The title names item and action; a full-bleed red button repeats the verb. */
export function CarbonDangerModal({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const [rows, setRows] = useState(BUCKETS)
  const [target, setTarget] = useState(BUCKETS[0])
  return (
    <div data-skin="carbon" className="relative h-full overflow-hidden bg-paper">
      <Modal
        state={dialog}
        confirm
        className="rounded-none border-0"
        page={
          <div className="flex h-full flex-col">
            <div className="flex h-12 shrink-0 items-center bg-(--nav-bar-bg) px-4 text-sm text-(--nav-header-ink)">
              Northwind <span className="ms-1 font-semibold">cloud</span>
            </div>
            <h2 className="px-6 pt-6 pb-4 text-xl text-ink">Object storage</h2>
            <div className="mx-6 bg-surface">
              <RowsTable
                head={['Bucket', 'Region', 'Objects', 'Size']}
                rows={rows}
                action={(r) => (
                  <DialogTrigger data-part="Destructive trigger" onClick={() => setTarget(r)} className={btn('ghost', 'sm', 'rounded-none')}>
                    Delete
                  </DialogTrigger>
                )}
              />
            </div>
          </div>
        }
      >
        <DialogHeader
          eyebrow="Object storage"
          title={`Delete bucket ${target[0]}?`}
          descriptionPart="Consequence text"
          description={`All ${target[2]} objects in this bucket will be deleted. This cannot be undone.`}
          className="pt-5 pb-6"
        />
        <DialogFooter bleed className="mt-0">
          <CancelButton variant="ghost" className="bg-(--ft-secondary)! text-(--ft-secondary-ink)! hover:opacity-90" />
          <DestructiveButton onConfirm={() => setRows((all) => all.filter((x) => x !== target))}>Delete bucket</DestructiveButton>
        </DialogFooter>
      </Modal>
    </div>
  )
}

/* ── Variant: GitHub delete repository ────────────────────────────────── */

const ZONE: [string, string, string][] = [
  ['Change repository visibility', 'This repository is currently private.', 'Change visibility'],
  ['Transfer ownership', 'Move this repository to another user or organisation.', 'Transfer'],
  ['Archive this repository', 'Make it read-only for everyone.', 'Archive this repository'],
]

/** Variant: GitHub delete repository. Danger Zone ends settings; two acknowledgements, then type the full name. */
export function GithubDeleteRepository({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const repo = 'northwind/payments-api'
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState('')
  const [gone, setGone] = useState(false)
  return (
    <div data-skin="primer" className="relative h-full overflow-hidden bg-surface">
      <Modal
        state={{ ...dialog, setOpen: (o) => (o && (setStep(0), setTyped('')), dialog.setOpen(o)) }}
        size="sm"
        confirm
        page={
          <div className="mx-auto flex h-full max-w-3xl flex-col gap-3 overflow-auto p-6">
            <h2 className="text-xl font-semibold text-ink">Danger Zone</h2>
            <ul className="divide-y divide-line rounded-(--radius) border border-(--tone-critical-solid) text-sm">
              {ZONE.map(([t, d, a]) => (
                <li key={t} className="flex items-center gap-4 p-4">
                  <div className="flex-1">
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="text-ink-2">{d}</p>
                  </div>
                  <Btn size="sm" className="text-(--tone-critical-solid)">
                    {a}
                  </Btn>
                </li>
              ))}
              <li className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <p className="font-semibold text-ink">Delete this repository</p>
                  <p className="text-ink-2">{gone ? 'Deleted. Restore it from your organisation settings within 90 days.' : 'Once you delete a repository, there is no going back.'}</p>
                </div>
                <DialogTrigger data-part="Destructive trigger" disabled={gone} className={btn('outline', 'sm', 'text-(--tone-critical-solid)')}>
                  Delete this repository
                </DialogTrigger>
              </li>
            </ul>
          </div>
        }
      >
        <DialogHeader title={`Delete ${repo}`} close="Close" />
        <DialogBody className="border-t border-line pt-4">
          {step < 2 ? (
            <div data-part="Consequence text" className="flex flex-col items-center gap-2 text-center text-sm text-ink-2">
              <I name="git" size={24} className="text-ink-3" />
              <p className="font-semibold text-ink">{repo}</p>
              <p>142 stars · 38 watchers</p>
              {step === 1 && (
                <ul className="mt-2 w-full list-disc space-y-1 rounded-(--radius-sm) bg-(--tone-warning-bg) p-3 ps-6 text-start text-(--tone-warning-ink)">
                  <li>This permanently deletes the repository, wiki, issues, comments, packages, secrets and team permissions.</li>
                  <li>Forks stay, but lose their link to this repository.</li>
                </ul>
              )}
            </div>
          ) : (
            <ConfirmInput autoFocus expect={repo} value={typed} onValueChange={setTyped} label={<>To confirm, type “{repo}” in the box below</>} />
          )}
        </DialogBody>
        <div className="px-5 pt-2 pb-4">
          {step < 2 ? (
            <Btn data-cancel="" onClick={() => setStep(step + 1)} className="w-full text-(--tone-critical-solid)">
              {step === 0 ? 'I want to delete this repository' : 'I have read and understand these effects'}
            </Btn>
          ) : (
            <DestructiveButton disabled={typed !== repo} onConfirm={() => setGone(true)} className="w-full">
              Delete this repository
            </DestructiveButton>
          )}
        </div>
      </Modal>
    </div>
  )
}

/* ── Variant: Vercel delete project ───────────────────────────────────── */

/** Variant: Vercel delete project. The last settings section; the dialog asks for the name and a fixed phrase. */
export function VercelDeleteProject({ state }: ExampleProps) {
  const dialog = useDialog(opened(state))
  const name = 'storefront-web'
  const phrase = 'delete my project'
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [gone, setGone] = useState(false)
  return (
    <div data-skin="geist" className="relative h-full overflow-hidden bg-paper">
      <Modal
        state={dialog}
        size="sm"
        confirm
        page={
          <div className="flex h-full">
            <nav aria-label="Settings" className="flex w-44 shrink-0 flex-col gap-0.5 p-4 text-sm">
              {['General', 'Domains', 'Environment Variables', 'Git', 'Security'].map((s, i) => (
                <span key={s} className={cx('rounded-(--radius-sm) px-2 py-1.5', i === 0 ? 'bg-muted font-medium text-ink' : 'text-ink-2')}>
                  {s}
                </span>
              ))}
            </nav>
            <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-auto p-4">
              <section className="rounded-(--radius) border border-line bg-surface text-sm">
                <div className="p-4">
                  <p className="font-semibold text-ink">Pause Project</p>
                  <p className="text-ink-2">Stop serving traffic without deleting anything.</p>
                </div>
                <div className="flex justify-end border-t border-line bg-muted px-4 py-2.5">
                  <Btn size="sm">Pause Project</Btn>
                </div>
              </section>
              <section className="rounded-(--radius) border border-(--tone-critical-solid) bg-surface text-sm">
                <div className="p-4">
                  <p className="font-semibold text-ink">Delete Project</p>
                  <p className="text-ink-2">{gone ? `${name} was deleted.` : 'Permanently removes this project, its deployments and its settings. Move domains you want to keep first.'}</p>
                </div>
                <div className="flex justify-end border-t border-(--tone-critical-solid) bg-(--tone-critical-bg) px-4 py-2.5">
                  <DialogTrigger
                    data-part="Destructive trigger"
                    disabled={gone}
                    onClick={() => {
                      setA('')
                      setB('')
                    }}
                    className={btn('danger', 'sm')}
                  >
                    Delete
                  </DialogTrigger>
                </div>
              </section>
            </div>
          </div>
        }
      >
        <DialogHeader title="Delete Project" descriptionPart="Consequence text" description={`${name}, its deployments, domains, environment variables and settings are deleted.`} close={false} />
        <DialogBody>
          <p className="rounded-(--radius-sm) bg-(--tone-critical-bg) px-3 py-2 text-sm text-(--tone-critical-ink)">This action is not reversible. Please be certain.</p>
          <ConfirmInput
            expect={name}
            value={a}
            onValueChange={setA}
            label={
              <>
                {/* design-lint-ignore an exact string to retype, shown like code */}
                Enter the project name <strong className="font-mono text-ink">{name}</strong> to continue:
              </>
            }
          />
          <ConfirmInput
            expect={phrase}
            value={b}
            onValueChange={setB}
            label={
              <>
                {/* design-lint-ignore an exact string to retype, shown like code */}
                To verify, type <strong className="font-mono text-ink">{phrase}</strong> below:
              </>
            }
          />
        </DialogBody>
        <DialogFooter className="border-t border-line bg-muted pb-3">
          <CancelButton className="me-auto" />
          <DestructiveButton disabled={a !== name || b !== phrase} onConfirm={() => setGone(true)}>
            Continue
          </DestructiveButton>
        </DialogFooter>
      </Modal>
    </div>
  )
}
