/* Stripe invoices: status tabs with counts, filter chips (Created, Due date, Amount, Customer, Status) that each open
   a small popover with Apply, Edit columns, a CSV Export, bulk actions on selection, a menu on every row, Create
   invoice, and "Viewing 1–20 of N results" with Previous and Next. */
import { useCallback, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Button } from '@ui-sdk/react/button'
import { DataTable, DataTableToolbar, PagerSimple } from '../components/DataTable'
import type { Col, Row } from '../components/DataTable'
import { downloadCsv, invoices } from './rows'
import { Btn, I, INLINE, btn, cx } from '../_kit'
import { tone } from './_shared'
import type { P } from './_shared'
import '../skins/stripe.css'

const invTone = tone({ Paid: 'success', Open: 'info', 'Past due': 'warning', Draft: 'neutral', Void: 'neutral', Uncollectible: 'critical' })
const invoiceCols: Col[] = [
  {
    key: 'amount',
    label: 'Amount',
    align: 'end',
    sort: true,
    primary: true,
    width: '8rem',
    cell: (r) => (
      <span className="tabular-nums">
        <span className="font-semibold text-ink">{r.amount}</span> <span className="text-xs text-ink-3">USD</span>
      </span>
    ),
  },
  { key: 'status', label: 'Status', cell: invTone('status'), width: '8rem' },
  { key: 'number', label: 'Invoice number', hide: 'compact' },
  { key: 'email', label: 'Customer email', hide: 'compact' },
  { key: 'due', label: 'Due', sort: true, hide: 'medium' },
  { key: 'created', label: 'Created', sort: true, hide: 'medium' },
]
const STATUSES = ['Draft', 'Open', 'Past due', 'Paid', 'Void', 'Uncollectible']
const TABS: [string, (r: Row) => boolean][] = [
  ['All', () => true],
  ['Draft', (r) => r.status === 'Draft'],
  ['Outstanding', (r) => r.status === 'Open' || r.status === 'Past due'],
  ['Past due', (r) => r.status === 'Past due'],
  ['Paid', (r) => r.status === 'Paid'],
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** "Mar 12" or "2027-03-12" as a comparable month-and-day number. */
const dayNum = (s: string) => {
  const iso = /^\d{4}-(\d{2})-(\d{2})$/.exec(s)
  if (iso) return Number(iso[1]) * 100 + Number(iso[2])
  const [m, d] = s.split(' ')
  return (MONTHS.indexOf(m) + 1) * 100 + Number(d)
}
const short = (iso: string) => (iso ? `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}` : '…')
const amountOf = (r: Row) => Number(String(r.amount).replace(/[$,]/g, ''))

/** One chip's setting: an operator and up to two values, or a list of statuses. */
type F = { op: string; a: string; b: string; list: string[] }
const EMPTY: F = { op: '', a: '', b: '', list: [] }
type Chip = { key: string; label: string; ops?: string[]; kind: 'date' | 'number' | 'text' | 'list'; start: F; test: (r: Row, f: F) => boolean; summary: (f: F) => string }

const dateTest = (key: string) => (r: Row, f: F) => {
  const v = dayNum(String(r[key]))
  const a = dayNum(f.a)
  if (f.op === 'is on or after') return v >= a
  if (f.op === 'is before or on') return v <= a
  if (f.op === 'is equal to') return v === a
  return v >= a && v <= dayNum(f.b || f.a)
}
const dateSummary = (f: F) => (f.op === 'is between' ? `${short(f.a)} – ${short(f.b)}` : `${f.op.replace('is ', '')} ${short(f.a)}`)
const DATE_OPS = ['is between', 'is on or after', 'is before or on', 'is equal to']
const CHIPS: Chip[] = [
  { key: 'created', label: 'Created', kind: 'date', ops: DATE_OPS, start: { ...EMPTY, op: 'is between', a: '2027-03-15', b: '2027-03-31' }, test: dateTest('created'), summary: dateSummary },
  { key: 'due', label: 'Due date', kind: 'date', ops: DATE_OPS, start: { ...EMPTY, op: 'is on or after', a: '2027-04-15' }, test: dateTest('due'), summary: dateSummary },
  {
    key: 'amount',
    label: 'Amount',
    kind: 'number',
    ops: ['is equal to', 'is between', 'is greater than', 'is less than'],
    start: { ...EMPTY, op: 'is greater than', a: '500' },
    test: (r, f) => {
      const v = amountOf(r)
      const a = Number(f.a) || 0
      if (f.op === 'is equal to') return v === a
      if (f.op === 'is greater than') return v > a
      if (f.op === 'is less than') return v < a
      return v >= a && v <= (Number(f.b) || a)
    },
    summary: (f) => (f.op === 'is between' ? `$${f.a}–$${f.b}` : `${f.op.replace('is ', '').replace('equal to', '=')} $${f.a}`),
  },
  { key: 'customer', label: 'Customer', kind: 'text', start: EMPTY, test: (r, f) => String(r.email).toLowerCase().includes(f.a.trim().toLowerCase()), summary: (f) => f.a },
  { key: 'status', label: 'Status', kind: 'list', start: EMPTY, test: (r, f) => f.list.includes(String(r.status)), summary: (f) => (f.list.length > 2 ? `${f.list.length} statuses` : f.list.join(', ')) },
]
const field = 'h-8 w-full min-w-0 rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-sm text-ink'

function Pick({ name, value, options, onChange }: { name: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={(v) => onChange(String(v))}>
      <SelectTrigger aria-label={name} className={btn('outline', 'md', 'w-full justify-between font-normal')}>
        <SelectValue className="flex-1 truncate text-start" />
        <I name="chevronDown" size={14} className="text-ink-3" />
      </SelectTrigger>
      <SelectContent className="min-w-40 text-sm">
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** A filter chip: dashed with a plus when empty; solid with its value and a clear button once applied. Opens a popover with Apply. */
function FilterChip({ chip, value, onApply }: { chip: Chip; value?: F; onApply: (f: F | undefined) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<F>(chip.start)
  const set = (patch: Partial<F>) => setDraft((d) => ({ ...d, ...patch }))
  const ready = chip.kind === 'list' ? draft.list.length > 0 : !!draft.a.trim() && (draft.op !== 'is between' || !!draft.b.trim())
  const input = (k: 'a' | 'b', label: string) => (
    <Input
      aria-label={label}
      type={chip.kind === 'date' ? 'date' : 'text'}
      inputMode={chip.kind === 'number' ? 'decimal' : undefined}
      placeholder={chip.kind === 'number' ? '0.00' : chip.kind === 'text' ? 'Email contains…' : undefined}
      value={draft[k]}
      onChange={(e) => set({ [k]: e.currentTarget.value })}
      className={field}
    />
  )
  let body: ReactNode
  if (chip.kind === 'list')
    body = (
      // Its own group, so the table's row-selection group doesn't claim these checkboxes.
      <CheckboxGroup aria-label="Statuses" value={draft.list} onValueChange={(list: string[]) => set({ list })} className="flex flex-col gap-2">
        {STATUSES.map((s) => (
          <label key={s} className="flex items-center gap-2">
            <Checkbox value={s} className="size-4">
              <CheckboxIndicator>
                <I name="check" size={12} />
              </CheckboxIndicator>
            </Checkbox>
            {s}
          </label>
        ))}
      </CheckboxGroup>
    )
  else
    body = (
      <>
        {chip.ops && <Pick name={`${chip.label} condition`} value={draft.op} options={chip.ops} onChange={(op) => set({ op })} />}
        <span className={cx('flex gap-2', chip.kind === 'date' ? 'flex-col' : 'items-center')}>
          {chip.kind === 'number' && <span className="text-ink-3">$</span>}
          {input('a', draft.op === 'is between' ? 'From' : chip.label)}
          {draft.op === 'is between' && (
            <>
              <span className="shrink-0 text-xs text-ink-3">and</span>
              {input('b', 'To')}
            </>
          )}
        </span>
      </>
    )

  const applied = !!value
  return (
    <span
      className={cx(
        'inline-flex h-7 shrink-0 items-center rounded-full border text-xs font-medium',
        applied ? 'border-line-strong bg-surface text-ink' : 'border-dashed border-line-strong text-ink-2 hover:bg-muted',
      )}
    >
      {applied ? (
        <Button data-nav-plain="" aria-label={`Clear ${chip.label} filter`} onClick={() => onApply(undefined)} className="grid size-7! place-items-center rounded-full border-0 bg-transparent text-ink-3 hover:text-ink">
          <I name="xCircle" size={14} />
        </Button>
      ) : null}
      <Popover
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (o) setDraft(value ?? chip.start)
        }}
      >
        <PopoverTrigger data-nav-plain="" className={cx('inline-flex h-7 items-center gap-1 rounded-full border-0 bg-transparent pe-2.5', applied ? 'ps-0' : 'ps-2')}>
          {!applied && <I name="plus" size={12} />}
          {chip.label}
          {applied && (
            <>
              <span aria-hidden="true" className="mx-1 h-3 w-px bg-line-strong" />
              <span className="max-w-40 truncate text-accent">{chip.summary(value)}</span>
              <I name="chevronDown" size={12} className="text-ink-3" />
            </>
          )}
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={6} className="flex w-64 flex-col gap-3 rounded-(--radius) border border-line bg-surface p-3 text-sm text-ink shadow-(--shadow-pop)">
          <form
            className="flex flex-col gap-3"
            onSubmit={(e: FormEvent) => {
              e.preventDefault()
              onApply(draft)
              setOpen(false)
            }}
          >
            <PopoverTitle className="font-semibold">Filter by {chip.label.toLowerCase()}</PopoverTitle>
            {body}
            <Btn type="submit" variant="primary" disabled={!ready} className="w-full">
              Apply
            </Btn>
          </form>
        </PopoverContent>
      </Popover>
    </span>
  )
}

export function StripeInvoices({ state }: P) {
  const [tab, setTab] = useState('All')
  const [chosen, setChosen] = useState<Record<string, F | undefined>>({})
  const [cols, setCols] = useState(invoiceCols.map((c) => c.key))
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState({ email: '', amount: '' })
  const where = useCallback((r: Row) => TABS.find(([x]) => x === tab)![1](r) && CHIPS.every((c) => !chosen[c.key] || c.test(r, chosen[c.key]!)), [tab, chosen])
  const applied = Object.values(chosen).filter(Boolean).length
  const shownCols = invoiceCols.filter((c) => cols.includes(c.key))
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="stripe"
      label="Invoices"
      top={(t) => (
        <div className="flex shrink-0 flex-col gap-3 px-4 pt-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-ink">Invoices</h2>
            <Btn
              variant="primary"
              icon="plus"
              onClick={() => {
                setDraft({ email: '', amount: '' })
                setCreating(true)
              }}
            >
              Create invoice
            </Btn>
          </div>
          <Tabs value={tab} onValueChange={(v: string | null) => v && setTab(v)}>
            <TabsList
              data-part="Status tabs"
              aria-label="Invoice status"
              // design-lint-ignore one-off card grid: as many 7.5rem status cards as fit
              className="flex flex-wrap gap-1 @md:grid @md:grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] @md:gap-2"
            >
              {TABS.map(([x, test]) => (
                <TabsTab
                  key={x}
                  value={x}
                  data-nav-plain=""
                  // design-lint-ignore 2px selected border without shifting layout
                  className="flex! h-7! items-center! gap-1.5 rounded-(--radius) border border-line px-2.5! text-start text-sm text-ink-3 hover:border-line-strong data-selected:border-accent data-selected:text-accent data-selected:shadow-[inset_0_0_0_1px_var(--accent)] @md:h-auto! @md:flex-col! @md:items-start! @md:gap-0.5 @md:px-3! @md:py-2!"
                >
                  {x}
                  <span className="font-semibold text-ink @md:text-base">{t.data.filter(test).length}</span>
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
          <Dialog open={creating} onOpenChange={setCreating} modal="trap-focus">
            <DialogBackdrop className={INLINE.backdrop} />
            <DialogContent inline className={cx(INLINE.center, 'flex flex-col rounded-(--radius) border border-line bg-surface')}>
              <form
                className="flex flex-col gap-4"
                onSubmit={(e: FormEvent) => {
                  e.preventDefault()
                  const amount = Number(draft.amount.replace(/[$,]/g, '')) || 0
                  const id = `i-new-${t.data.length}`
                  t.add({ id, amount: `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, status: 'Draft', number: `DRAFT-${t.data.length + 1}`, email: draft.email.trim() || 'new@customer.test', due: 'Apr 30', created: 'Apr 1' })
                  setTab('Draft')
                  setChosen({})
                  setCreating(false)
                  t.notify('Draft invoice created')
                }}
              >
                <DialogTitle className="text-base font-semibold text-ink">Create invoice</DialogTitle>
                <label className="flex flex-col gap-1 text-xs text-ink-3">
                  Customer email
                  <Input autoFocus type="email" required value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.currentTarget.value })} placeholder="name@company.test" className={field} />
                </label>
                <label className="flex flex-col gap-1 text-xs text-ink-3">
                  Amount (USD)
                  <Input inputMode="decimal" required value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.currentTarget.value })} placeholder="250.00" className={field} />
                </label>
                <div className="flex justify-end gap-2">
                  <DialogClose className={btn('outline')}>Cancel</DialogClose>
                  <Btn type="submit" variant="primary">
                    Save as draft
                  </Btn>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      )}
      lead={(t) => (
        <>
          <div data-part="Filter chips" className="-mx-1 flex w-full min-w-0 items-center gap-2 overflow-x-auto px-1 py-0.5 @2xl:mx-0 @2xl:w-auto @2xl:flex-1 @2xl:flex-wrap @2xl:overflow-visible @2xl:px-0">
            {CHIPS.map((c) => (
              <FilterChip key={c.key} chip={c} value={chosen[c.key]} onApply={(f) => setChosen((x) => ({ ...x, [c.key]: f }))} />
            ))}
            {applied > 0 && (
              <Btn variant="ghost" size="sm" className="text-accent" onClick={() => setChosen({})}>
                Clear filters
              </Btn>
            )}
          </div>
          <span className="ms-auto flex items-center gap-2">
            <Menu onCheckedChange={(on, d) => setCols((x) => (on ? [...x, String(d.value)] : x.filter((k) => k !== d.value)))}>
              <MenuTrigger className={btn('outline', 'sm')}>
                <I name="sliders" size={14} />
                Edit columns
              </MenuTrigger>
              <MenuContent className="min-w-48">
                {invoiceCols.slice(2).map((c) => (
                  <MenuCheckboxItem key={c.key} value={c.key} checked={cols.includes(c.key)}>
                    <MenuItemIndicator keepMounted>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    {c.label}
                  </MenuCheckboxItem>
                ))}
              </MenuContent>
            </Menu>
            <Btn
              size="sm"
              icon="download"
              onClick={() => {
                downloadCsv('invoices.csv', t.shown, shownCols)
                t.notify(`Exported ${t.shown.length} invoices as CSV`)
              }}
            >
              Export
            </Btn>
          </span>
        </>
      )}
      columns={shownCols}
      rows={invoices}
      where={where}
      state={state}
      select
      batch={['Mark as paid', 'Void', 'Export', 'Delete']}
      noun={['invoice', 'invoices']}
      rowMenu={['Copy invoice ID', 'Duplicate invoice', 'View customer’s invoices', 'Mark as paid', 'Void invoice', 'Delete invoice']}
      onAction={(a, ids, t) => {
        const n = `${ids.length} invoice${ids.length === 1 ? '' : 's'}`
        const row = t.data.find((r) => r.id === ids[0])
        if (a === 'Mark as paid' || a === 'Void' || a === 'Void invoice') {
          t.update(ids, { status: a === 'Mark as paid' ? 'Paid' : 'Void' })
          t.setSelected([])
          return `${n} ${a === 'Mark as paid' ? 'marked as paid' : 'voided'}`
        }
        if (!row) return
        if (a === 'Copy invoice ID') {
          navigator.clipboard?.writeText(String(row.number)).then(
            () => t.notify(`Copied ${row.number}`),
            () => t.notify('Could not copy the invoice ID'),
          )
          return
        }
        if (a === 'View customer’s invoices') {
          setTab('All')
          setChosen({ customer: { ...EMPTY, a: String(row.email) } })
          return `Showing invoices for ${row.email}`
        }
        if (a === 'Duplicate invoice') {
          const i = t.data.findIndex((r) => r.id === row.id)
          t.add({ ...row, id: `${row.id}-copy${t.data.length}`, status: 'Draft', number: `${String(row.number).slice(0, 9)}-DRAFT` }, i + 1)
          return 'Invoice duplicated as a draft'
        }
      }}
      pager={PagerSimple}
      pageSize={20}
      empty="No invoices match these filters."
    />
  )
}
