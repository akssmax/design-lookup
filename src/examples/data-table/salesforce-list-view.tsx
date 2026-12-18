/* Salesforce Lightning list view: object header with a list view picker, list view controls, a Filters side panel
   (Show me plus field filters, Add Filter, Remove All, Save), a charts panel, refresh, search, a status line,
   sortable and resizable columns, inline edit with a Save bar, and a menu on every row. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { DataTable, DataTableEditor, DataTableToolbar } from '../components/DataTable'
import type { Col, Row, TableApi } from '../components/DataTable'
import { compare } from '../components/useExampleTable'
import { opportunities } from './rows'
import { Btn, I, IconBtn, INLINE, btn, cx } from '../_kit'
import type { P } from './_shared'
import '../skins/salesforce.css'

const ME = 'mokafor'
const oppCols: Col[] = [
  { key: 'name', label: 'Opportunity Name', primary: true, sort: true },
  {
    key: 'account',
    label: 'Account Name',
    sort: true,
    hide: 'compact',
    cell: (r) => (
      <a href="#" onClick={(e) => e.preventDefault()} data-dt-target="" className="text-(--dt-link) hover:underline">
        {r.account}
      </a>
    ),
  },
  { key: 'stage', label: 'Stage', edit: true, sort: true, hide: 'compact' },
  { key: 'close', label: 'Close Date', edit: true, sort: true, hide: 'medium' },
  { key: 'amount', label: 'Amount', edit: true, align: 'end', sort: true },
  { key: 'owner', label: 'Owner Alias', lock: true, hide: 'medium' },
]
const label = (key: string) => oppCols.find((c) => c.key === key)?.label ?? key
const STAGES = ['Prospecting', 'Qualification', 'Needs Analysis', 'Proposal', 'Negotiation', 'Closed Won']
const OWNERS = ['mokafor', 'jlind', 'cmoreau', 'dhadd']
const CHOICES: Record<string, string[]> = { stage: STAGES, owner: OWNERS }
const OPS = ['equals', 'not equal to', 'contains', 'greater than', 'less than']

type Cond = { id: number; field: string; op: string; value: string }
type View = { name: string; mine: boolean; conds: Cond[]; recent?: boolean; custom?: boolean }
const BUILT_IN: View[] = [
  { name: 'Recently Viewed', mine: false, conds: [], recent: true },
  { name: 'All Opportunities', mine: false, conds: [] },
  { name: 'My Opportunities', mine: true, conds: [] },
  { name: 'Closing Next Quarter', mine: false, conds: [{ id: 1, field: 'close', op: 'greater than', value: '6/30/2027' }] },
]
const RECENT = new Set(opportunities.slice(0, 6).map((o) => o.id))

/** One filter against one row; a filter with no value is ignored. */
function test(row: Row, c: Cond) {
  const v = String(row[c.field] ?? '')
  const q = c.value.trim()
  if (!q) return true
  const same = compare(row[c.field], q) === 0 || v.toLowerCase() === q.toLowerCase()
  if (c.op === 'equals') return same
  if (c.op === 'not equal to') return !same
  if (c.op === 'contains') return v.toLowerCase().includes(q.toLowerCase())
  if (c.op === 'greater than') return compare(row[c.field], q) > 0
  return compare(row[c.field], q) < 0
}
const amountOf = (r: Row) => Number(String(r.amount).replace(/[$,]/g, ''))

/* ── Small parts ─────────────────────────────────────────────────────── */

function Pick({ name, value, options, onChange }: { name: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={(v) => onChange(String(v))}>
      <SelectTrigger aria-label={name} className={btn('outline', 'md', 'w-full justify-between font-normal')}>
        <SelectValue className="flex-1 truncate text-start" />
        <I name="chevronDown" size={14} className="text-ink-3" />
      </SelectTrigger>
      <SelectContent className="min-w-40 text-sm">
        {options.map(([v, l]) => (
          <SelectItem key={v} value={v}>
            {l}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Field({ name, children }: { name: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-xs text-ink-3">
      {name}
      {children}
    </label>
  )
}

const inputClass = 'h-8 w-full rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-sm text-ink'

/** A small modal form inside the frame: title, fields, Cancel and one primary action. */
function FormDialog({ open, onOpenChange, title, submit, onSubmit, children }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; submit: string; onSubmit: () => void; children: ReactNode }) {
  const opened = useRef(0)
  useEffect(() => {
    if (open) opened.current = performance.now()
  }, [open])
  return (
    <Dialog
      open={open}
      onOpenChange={(o, d) => {
        // A dialog opened from a menu item gets the tail of that same click as an outside press; ignore it.
        if (!o && d.reason === 'outside-press' && performance.now() - opened.current < 400) return d.cancel()
        onOpenChange(o)
      }}
      modal="trap-focus"
    >
      <DialogBackdrop className={INLINE.backdrop} />
      <DialogContent inline className={cx(INLINE.center, 'flex flex-col rounded-(--radius) border border-line bg-surface')}>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e: FormEvent) => {
            e.preventDefault()
            onSubmit()
            onOpenChange(false)
          }}
        >
          <DialogTitle className="text-base font-semibold text-ink">{title}</DialogTitle>
          {children}
          <div className="flex justify-end gap-2">
            <DialogClose className={btn('outline')}>Cancel</DialogClose>
            <Btn type="submit" variant="primary">
              {submit}
            </Btn>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** One filter in the panel: a card that opens a small editor for field, operator and value. */
function FilterCard({ cond, open, onOpen, onChange, onRemove }: { cond: Cond; open: boolean; onOpen: (o: boolean) => void; onChange: (c: Cond) => void; onRemove: () => void }) {
  return (
    <li className="flex items-stretch rounded-(--radius-sm) border border-line bg-surface hover:border-line-strong">
      <Popover open={open} onOpenChange={onOpen}>
        <PopoverTrigger data-nav-plain="" className="flex min-w-0 flex-1 flex-col items-start gap-0.5 rounded-(--radius-sm) border-0 bg-transparent px-3 py-2 text-start">
          <span className="text-xs text-ink-3">{label(cond.field)}</span>
          <span className="truncate text-sm text-ink">
            {cond.op} {cond.value ? <b className="font-semibold">{cond.value}</b> : <i className="text-ink-3">no value yet</i>}
          </span>
        </PopoverTrigger>
        <PopoverContent side="left" align="start" sideOffset={8} className="flex w-64 flex-col gap-3 rounded-(--radius) border border-line bg-surface p-3 shadow-(--shadow-pop)">
          <PopoverTitle className="text-sm font-semibold text-ink">Edit filter</PopoverTitle>
          <Field name="Field">
            <Pick name="Field" value={cond.field} options={oppCols.map((c) => [c.key, c.label])} onChange={(field) => onChange({ ...cond, field })} />
          </Field>
          <Field name="Operator">
            <Pick name="Operator" value={cond.op} options={OPS.map((o) => [o, o])} onChange={(op) => onChange({ ...cond, op })} />
          </Field>
          <Field name="Value">
            {CHOICES[cond.field] && (cond.op === 'equals' || cond.op === 'not equal to') ? (
              <Pick name="Value" value={cond.value} options={CHOICES[cond.field].map((v) => [v, v])} onChange={(value) => onChange({ ...cond, value })} />
            ) : (
              <Input autoFocus value={cond.value} onChange={(e) => onChange({ ...cond, value: e.currentTarget.value })} placeholder={cond.field === 'close' ? '9/30/2027' : 'Value'} className={inputClass} />
            )}
          </Field>
          <Btn variant="primary" className="self-end" onClick={() => onOpen(false)}>
            Done
          </Btn>
        </PopoverContent>
      </Popover>
      <IconBtn label={`Remove filter ${label(cond.field)}`} icon="x" size="sm" className="m-1" onClick={onRemove} />
    </li>
  )
}

/** Amount by stage for the rows in view. */
function StageChart({ rows }: { rows: Row[] }) {
  const stages = STAGES.filter((s) => rows.some((r) => r.stage === s))
  const sums = stages.map((st) => rows.filter((r) => r.stage === st).reduce((n, r) => n + amountOf(r), 0))
  const max = Math.max(1, ...sums)
  return (
    <figure data-part="List view chart" className="flex flex-col gap-2 p-4 text-xs">
      <figcaption className="font-semibold text-ink">Sum of Amount by Stage</figcaption>
      {stages.length === 0 && <p className="text-ink-3">No items to chart.</p>}
      {stages.map((st, i) => (
        <span key={st} className="flex flex-col gap-1">
          <span className="flex justify-between gap-2 text-ink-3">
            {st}
            <span className="text-ink-2 tabular-nums">${Math.round(sums[i] / 1000)}k</span>
          </span>
          <span className="h-2 rounded-full bg-accent" style={{ width: `${(sums[i] / max) * 100}%` }} />
        </span>
      ))}
    </figure>
  )
}

/* ── List view ───────────────────────────────────────────────────────── */

type Dlg = null | { kind: 'new-record' } | { kind: 'new-view' | 'clone' | 'rename'; name: string } | { kind: 'fields' } | { kind: 'owner'; ids: string[]; owner: string }

export function SalesforceListView({ state }: P) {
  const [views, setViews] = useState<View[]>(BUILT_IN)
  const [viewName, setViewName] = useState('All Opportunities')
  const view = views.find((v) => v.name === viewName) ?? views[1]
  const [panel, setPanel] = useState<'filters' | 'charts' | null>(null)
  const [draft, setDraft] = useState<View | null>(null)
  const [editing, setEditing] = useState<number | null>(null)
  const [dlg, setDlgState] = useState<Dlg>(null)
  // The last dialog stays in state while it animates out, so its title doesn't change on the way.
  const [dlgOpen, setDlgOpen] = useState(false)
  const setDlg = (d: Dlg | ((d: Dlg) => Dlg)) => {
    if (d === null) return setDlgOpen(false)
    setDlgState(d)
    if (typeof d !== 'function') setDlgOpen(true)
  }
  const [form, setForm] = useState({ name: '', account: 'Halcyon Freight', amount: '', stage: 'Prospecting' })

  // The panel applies changes at once; Save keeps them on the view, Cancel puts the view back.
  const live = draft ?? view
  const where = useCallback(
    (o: Row) => (!live.mine || o.owner === ME) && (!live.recent || RECENT.has(o.id) || o.id.startsWith('y-new')) && live.conds.every((c) => test(o, c)),
    [live],
  )
  const dirty = draft !== null
  const edit = (patch: Partial<View>) => setDraft({ ...live, ...patch })
  const save = () => {
    if (!draft) return
    setViews((vs) => vs.map((v) => (v.name === view.name ? { ...draft, name: v.name } : v)))
    setDraft(null)
  }
  const cancel = () => {
    setDraft(null)
    setEditing(null)
  }
  const pickView = (name: string) => {
    setViewName(name)
    setDraft(null)
  }
  const filterCount = live.conds.filter((c) => c.value.trim()).length + (live.mine ? 1 : 0)
  const filteredBy = [live.mine ? 'My opportunities' : 'All opportunities', ...live.conds.filter((c) => c.value.trim()).map((c) => label(c.field))].join(', ')

  const toggle = (p: 'filters' | 'charts') => setPanel((cur) => (cur === p ? null : p))
  const nameInput = (dlg && 'name' in dlg ? dlg.name : '') as string
  const setName = (name: string) => setDlg((d) => (d && 'name' in d ? { ...d, name } : d))
  const unique = (name: string) => {
    let n = name.trim() || 'New List View'
    while (views.some((v) => v.name === n)) n = `${n} (2)`
    return n
  }

  /** Header and dialogs; they get the table so New, Change Owner and Select Fields act on it. */
  const header = (t: TableApi) => (
    <div className="flex shrink-0 flex-wrap items-center gap-3 bg-paper px-4 pt-3 pb-1">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-(--radius-sm) bg-accent text-(--accent-ink)">
        <I name="target" size={20} />
      </span>
      <div className="me-auto min-w-0">
        <p className="text-xs text-ink-3">Opportunities</p>
        <Menu>
          <MenuTrigger data-part="List view picker" data-nav-plain="" className="inline-flex! h-8! max-w-full items-center gap-1 rounded-(--radius-sm) px-1! text-lg font-semibold hover:bg-muted">
            <span className="truncate">{view.name}</span>
            <I name="chevronDown" size={16} />
          </MenuTrigger>
          <MenuContent className="min-w-56">
            <MenuRadioGroup name="view" value={view.name} onValueChange={(v: string) => pickView(v)}>
              <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">List views</MenuGroupLabel>
              {views.map((v) => (
                <MenuRadioItem key={v.name} value={v.name}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  {v.name}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </div>
      <span className="flex">
        <Btn className="rounded-e-none" onClick={() => setDlg({ kind: 'new-record' })}>
          New
        </Btn>
        <Btn className="-ms-px rounded-s-none" disabled={t.selected.length === 0} onClick={() => setDlg({ kind: 'owner', ids: t.selected, owner: ME })}>
          Change Owner
        </Btn>
      </span>

      <FormDialog
        open={dlgOpen && dlg?.kind === 'new-record'}
        onOpenChange={(o) => !o && setDlg(null)}
        title="New Opportunity"
        submit="Save"
        onSubmit={() => {
          const name = form.name.trim() || `${form.account} – New seats`
          const amount = Number(form.amount.replace(/[$,]/g, '')) || 0
          t.add({ id: `y-new-${t.data.length}`, name, account: form.account, stage: form.stage, close: '12/31/2027', amount: `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, owner: ME })
          t.notify(`Opportunity "${name}" was created`)
          setForm((f) => ({ ...f, name: '', amount: '' }))
        }}
      >
        <Field name="Opportunity Name">
          <Input autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.currentTarget.value })} placeholder="Halcyon Freight – New seats" className={inputClass} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field name="Account Name">
            <Pick name="Account Name" value={form.account} options={[...new Set(opportunities.map((o) => String(o.account)))].map((a) => [a, a])} onChange={(account) => setForm({ ...form, account })} />
          </Field>
          <Field name="Stage">
            <Pick name="Stage" value={form.stage} options={STAGES.map((s) => [s, s])} onChange={(stage) => setForm({ ...form, stage })} />
          </Field>
        </div>
        <Field name="Amount">
          <Input inputMode="decimal" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.currentTarget.value })} placeholder="25000" className={inputClass} />
        </Field>
      </FormDialog>

      <FormDialog
        open={dlgOpen && dlg?.kind === 'owner'}
        onOpenChange={(o) => !o && setDlg(null)}
        title={`Change Owner (${dlg?.kind === 'owner' ? dlg.ids.length : 0})`}
        submit="Change Owner"
        onSubmit={() => {
          if (dlg?.kind !== 'owner') return
          t.update(dlg.ids, { owner: dlg.owner })
          t.setSelected([])
          t.notify(`${dlg.ids.length} ${dlg.ids.length === 1 ? 'opportunity' : 'opportunities'} now owned by ${dlg.owner}`)
        }}
      >
        <Field name="New owner">
          <Pick name="New owner" value={dlg?.kind === 'owner' ? dlg.owner : ME} options={OWNERS.map((o) => [o, o])} onChange={(owner) => setDlg((d) => (d?.kind === 'owner' ? { ...d, owner } : d))} />
        </Field>
      </FormDialog>
    </div>
  )

  const controls = (t: TableApi) => {
    const sortCol = t.sort ? label(t.sort.key) : null
    return (
      <>
        <p aria-live="polite" className="w-full min-w-0 text-xs text-ink-3 @3xl:me-auto @3xl:w-auto @3xl:flex-1">
          {t.shown.length} items{t.selected.length ? ` • ${t.selected.length} selected` : ''} • {sortCol ? `Sorted by ${sortCol}` : 'Not sorted'}
          {filterCount > 0 && ` • Filtered by ${filteredBy}`} • Updated a few seconds ago
        </p>
        <label className="relative flex min-w-0 flex-1 items-center @2xl:w-56 @2xl:flex-none">
          <I name="search" size={14} className="pointer-events-none absolute start-2.5 text-ink-3" />
          <Input type="search" aria-label="Search this list" placeholder="Search this list..." value={t.query} onChange={(e) => t.setQuery(e.currentTarget.value)} className="h-8 w-full rounded-(--radius-sm) border border-line-strong bg-surface ps-8 text-sm" />
        </label>
        <span className="flex items-center gap-1">
          <Menu
            onAction={(a: string) => {
              if (a === 'new') setDlg({ kind: 'new-view', name: '' })
              if (a === 'clone') setDlg({ kind: 'clone', name: `${view.name} (copy)` })
              if (a === 'rename') setDlg({ kind: 'rename', name: view.name })
              if (a === 'fields') setDlg({ kind: 'fields' })
              if (a === 'filters') setPanel('filters')
              if (a === 'widths') {
                t.table.resetColumnSizing(true)
                t.notify('Column widths reset')
              }
              if (a === 'delete') {
                setViews((vs) => vs.filter((v) => v.name !== view.name))
                pickView('All Opportunities')
                t.notify(`"${view.name}" was deleted`)
              }
            }}
          >
            <MenuTrigger aria-label="List View Controls" data-part="List view controls" className={btn('outline', 'md', 'w-12 px-0')}>
              <I name="settings" size={16} />
              <I name="chevronDown" size={12} />
            </MenuTrigger>
            <MenuContent className="min-w-52">
              <MenuGroup>
                <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">List View Controls</MenuGroupLabel>
                <MenuItem value="new">New</MenuItem>
                <MenuItem value="clone">Clone</MenuItem>
                <MenuItem value="rename" disabled={!view.custom}>
                  Rename
                </MenuItem>
                <MenuSeparator className="my-1 h-px bg-line" />
                <MenuItem value="fields">Select Fields to Display</MenuItem>
                <MenuItem value="filters">Edit List Filters</MenuItem>
                <MenuItem value="widths">Reset Column Widths</MenuItem>
                <MenuSeparator className="my-1 h-px bg-line" />
                <MenuItem value="delete" disabled={!view.custom}>
                  Delete
                </MenuItem>
              </MenuGroup>
            </MenuContent>
          </Menu>
          <IconBtn
            label="Refresh"
            icon="refresh"
            className="border-line-strong bg-surface"
            onClick={() => {
              t.reset()
              t.notify('List refreshed')
            }}
          />
          <IconBtn label={panel === 'charts' ? 'Hide charts' : 'Show charts'} icon="chartBar" aria-pressed={panel === 'charts'} className={cx('border-line-strong bg-surface', panel === 'charts' && 'border-accent! text-accent!')} onClick={() => toggle('charts')} />
          <IconBtn label={panel === 'filters' ? 'Hide filters' : 'Show filters'} icon="filter" aria-pressed={panel === 'filters'} className={cx('border-line-strong bg-surface', panel === 'filters' && 'border-accent! text-accent!')} onClick={() => toggle('filters')} />
        </span>

        <FormDialog
          open={dlgOpen && (dlg?.kind === 'new-view' || dlg?.kind === 'clone' || dlg?.kind === 'rename')}
          onOpenChange={(o) => !o && setDlg(null)}
          title={dlg?.kind === 'rename' ? 'Rename List View' : dlg?.kind === 'clone' ? 'Clone List View' : 'New List View'}
          submit="Save"
          onSubmit={() => {
            if (!dlg || !('name' in dlg)) return
            if (dlg.kind === 'rename') {
              const n = nameInput.trim() === view.name ? view.name : unique(nameInput)
              setViews((vs) => vs.map((v) => (v.name === view.name ? { ...v, name: n } : v)))
              setViewName(n)
              return
            }
            const n = unique(nameInput)
            const base: View = dlg.kind === 'clone' ? { ...live } : { name: n, mine: false, conds: [] }
            setViews((vs) => [...vs, { ...base, name: n, custom: true, recent: false }])
            pickView(n)
            if (dlg.kind === 'new-view') setPanel('filters')
            t.notify(`List view "${n}" was created`)
          }}
        >
          <Field name="List Name">
            <Input autoFocus required value={nameInput} onChange={(e) => setName(e.currentTarget.value)} className={inputClass} />
          </Field>
        </FormDialog>

        <FormDialog open={dlgOpen && dlg?.kind === 'fields'} onOpenChange={(o) => !o && setDlg(null)} title="Select Fields to Display" submit="Done" onSubmit={() => {}}>
          <ul className="flex flex-col gap-2">
            {oppCols.map((c) => (
              <li key={c.key}>
                <label className="flex items-center gap-2 text-sm text-ink">
                  {/* A switch, not a checkbox: the table's selection group would claim a checkbox here. */}
                  <Switch checked={!t.hidden.includes(c.key)} disabled={c.primary} onCheckedChange={(on) => t.setColumnVisible(c.key, on)}>
                    <SwitchThumb />
                  </Switch>
                  {c.label}
                </label>
              </li>
            ))}
          </ul>
        </FormDialog>
      </>
    )
  }

  const filtersPanel = (
    <>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-3">
        <section className="flex flex-col gap-2">
          <Popover>
            <PopoverTrigger data-nav-plain="" className="flex flex-col items-start gap-0.5 rounded-(--radius-sm) border border-line bg-surface px-3 py-2 text-start hover:border-line-strong">
              <span className="text-xs text-ink-3">Filter by Owner</span>
              <span className="text-sm text-ink">{live.mine ? 'My opportunities' : 'All opportunities'}</span>
            </PopoverTrigger>
            <PopoverContent side="left" align="start" sideOffset={8} className="flex w-56 flex-col gap-2 rounded-(--radius) border border-line bg-surface p-3 shadow-(--shadow-pop)">
              <PopoverTitle className="text-sm font-semibold text-ink">Show Me</PopoverTitle>
              <RadioGroup value={live.mine ? 'mine' : 'all'} onValueChange={(v) => edit({ mine: v === 'mine' })} className="flex flex-col gap-2 text-sm text-ink">
                {[
                  ['all', 'All opportunities'],
                  ['mine', 'My opportunities'],
                ].map(([v, l]) => (
                  <label key={v} className="flex items-center gap-2">
                    <Radio value={v}>
                      <RadioIndicator />
                    </Radio>
                    {l}
                  </label>
                ))}
              </RadioGroup>
            </PopoverContent>
          </Popover>
        </section>
        <section className="flex flex-col gap-2">
          <h4 className="text-xs font-semibold text-ink-3">Matching all of these filters</h4>
          {live.conds.length === 0 && <p className="text-xs text-ink-3">No field filters yet.</p>}
          <ul className="flex flex-col gap-2">
            {live.conds.map((c) => (
              <FilterCard
                key={c.id}
                cond={c}
                open={editing === c.id}
                onOpen={(o) => setEditing(o ? c.id : null)}
                onChange={(next) => edit({ conds: live.conds.map((x) => (x.id === c.id ? next : x)) })}
                onRemove={() => edit({ conds: live.conds.filter((x) => x.id !== c.id) })}
              />
            ))}
          </ul>
          <div className="flex items-center justify-between">
            <Btn
              variant="ghost"
              size="sm"
              icon="plus"
              className="text-accent"
              onClick={() => {
                const id = Date.now()
                edit({ conds: [...live.conds, { id, field: 'stage', op: 'equals', value: 'Proposal' }] })
                setEditing(id)
              }}
            >
              Add Filter
            </Btn>
            <Btn variant="ghost" size="sm" className="text-accent" disabled={live.conds.length === 0 && !live.mine} onClick={() => edit({ conds: [], mine: false })}>
              Remove All
            </Btn>
          </div>
        </section>
      </div>
      {dirty && (
        <footer className="flex shrink-0 justify-end gap-2 border-t border-line bg-muted px-3 py-2">
          <Btn onClick={cancel}>Cancel</Btn>
          <Btn variant="primary" onClick={save}>
            Save
          </Btn>
        </footer>
      )}
    </>
  )

  // The chart reads the same filtered rows the table shows.
  const chartRows = useMemo(() => opportunities.filter(where), [where])

  return (
    <div data-skin="salesforce" className="@container relative flex h-full w-full overflow-hidden bg-paper">
      <DataTable
        toolbar={DataTableToolbar}
        editor={DataTableEditor}
        skin="salesforce"
        label={view.name}
        className="min-w-0 flex-1"
        top={header}
        lead={controls}
        batch={['Delete', 'Change Owner']}
        noun={['opportunity', 'opportunities']}
        onAction={(a, ids, t) => {
          if (a === 'Edit') t.edit(ids[0], 'stage')
          if (a === 'Change Owner') setDlg({ kind: 'owner', ids, owner: ME })
        }}
        rowMenu={['Edit', 'Change Owner', 'Delete']}
        initialSort={{ key: 'close', dir: 'ascending' }}
        columns={oppCols}
        rows={opportunities}
        where={where}
        outerFilters={{ count: filterCount, clear: () => edit({ conds: [], mine: false }) }}
        state={state}
        select
        rowLink
        resize
        lines="all"
        empty="No items to display. Change the filters or search."
      />
      {panel && (
        <aside
          aria-label={panel === 'filters' ? 'Filters' : 'Charts'}
          data-part={panel === 'filters' ? 'Filters panel' : 'Charts panel'}
          className="absolute inset-y-0 end-0 z-30 flex w-full max-w-80 flex-col border-s border-line bg-surface shadow-(--shadow-pop) @2xl:static @2xl:w-72 @2xl:shadow-none"
        >
          <header className="flex h-11 shrink-0 items-center justify-between border-b border-line ps-3 pe-1">
            <h3 className="text-sm font-semibold text-ink">{panel === 'filters' ? 'Filters' : 'Charts'}</h3>
            <IconBtn label={`Close ${panel}`} icon="x" size="sm" onClick={() => setPanel(null)} />
          </header>
          {panel === 'filters' ? filtersPanel : <StageChart rows={chartRows} />}
        </aside>
      )}
    </div>
  )
}
