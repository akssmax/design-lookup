/* Airtable grid view: a view bar (Hide fields, Filter with Where/and/or conditions, Group, Sort with several levels,
   Color, Row height, Share view, search), the primary field frozen, field-type icons, a + column to add a field,
   an Add record button, grouped records with counts, a summary bar and the arrow-key grid. */
import { useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { DataTable, DataTableEditor, DataTableSheet } from '../components/DataTable'
import type { Col, Row, TableApi } from '../components/DataTable'
import { compare } from '../components/useExampleTable'
import { roadmap } from './rows'
import { Btn, I, IconBtn, btn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { tone } from './_shared'
import type { P } from './_shared'
import '../skins/airtable.css'

type Kind = 'text' | 'select' | 'number'
const rmTone = tone({ 'In progress': 'info', Planned: 'neutral', Shipped: 'success' })
const prioTone = tone({ High: 'critical', Medium: 'warning', Low: 'neutral' })
const BASE: Col[] = [
  { key: 'feature', label: 'Feature', icon: 'edit', width: '14rem', freeze: 'start', primary: true, edit: true },
  { key: 'status', label: 'Status', icon: 'circleDot', width: '9rem', cell: rmTone('status') },
  { key: 'priority', label: 'Priority', icon: 'circleDot', width: '8rem', cell: prioTone('priority') },
  { key: 'owner', label: 'Owner', icon: 'user', width: '8rem', edit: true },
  { key: 'quarter', label: 'Target', icon: 'circleDot', width: '8rem' },
  { key: 'effort', label: 'Effort (pts)', icon: 'hash', width: '8rem', align: 'end', edit: true, total: (r) => `Sum ${r.reduce((n, x) => n + (Number(x.effort) || 0), 0)}` },
]
const KIND: Record<string, Kind> = { feature: 'text', status: 'select', priority: 'select', owner: 'text', quarter: 'select', effort: 'number' }
const OPTIONS: Record<string, string[]> = {
  status: ['Planned', 'In progress', 'Shipped'],
  priority: ['High', 'Medium', 'Low'],
  quarter: ['Q1 2027', 'Q2 2027', 'Q3 2027', 'Q4 2027'],
}
const OPS: Record<Kind, string[]> = {
  text: ['contains', 'does not contain', 'is', 'is not', 'is empty', 'is not empty'],
  select: ['is', 'is not', 'is empty', 'is not empty'],
  number: ['=', '≠', '<', '>', 'is empty', 'is not empty'],
}
const NEEDS_NO_VALUE = ['is empty', 'is not empty']
type Cond = { id: number; field: string; op: string; value: string }
type SortRule = { id: number; field: string; desc: boolean }

/** One condition against one row; a condition still waiting for a value matches everything. */
function test(row: Row, c: Cond) {
  const raw = row[c.field]
  const v = String(raw ?? '').trim()
  if (c.op === 'is empty') return v === ''
  if (c.op === 'is not empty') return v !== ''
  const q = c.value.trim()
  if (!q) return true
  const lv = v.toLowerCase()
  const lq = q.toLowerCase()
  switch (c.op) {
    case 'contains':
      return lv.includes(lq)
    case 'does not contain':
      return !lv.includes(lq)
    case 'is':
      return lv === lq
    case 'is not':
      return lv !== lq
    case '=':
      return compare(raw, q) === 0
    case '≠':
      return compare(raw, q) !== 0
    case '<':
      return compare(raw, q) < 0
    default:
      return compare(raw, q) > 0
  }
}

// design-lint-ignore row heights are Airtable's four steps (short, medium, tall, extra tall)
const HEIGHTS: [string, string, string][] = [
  ['short', 'Short', ''],
  ['medium', 'Medium', '[--dt-row:3.5rem]!'],
  ['tall', 'Tall', '[--dt-row:5rem]!'],
  ['extra', 'Extra tall', '[--dt-row:7rem]!'],
]
const POP = 'flex flex-col gap-3 rounded-(--radius) border border-line bg-surface p-3 text-sm text-ink shadow-(--shadow-pop)'
const fieldInput = 'h-8 w-full min-w-0 rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-sm text-ink'

function Pick({ name, value, options, onChange, className }: { name: string; value: string; options: [string, string][]; onChange: (v: string) => void; className?: string }) {
  return (
    <Select value={value} onValueChange={(v) => onChange(String(v))}>
      <SelectTrigger aria-label={name} className={btn('outline', 'md', cx('justify-between font-normal', className))}>
        <SelectValue className="flex-1 truncate text-start" />
        <I name="chevronDown" size={14} className="text-ink-3" />
      </SelectTrigger>
      <SelectContent className="min-w-36 text-sm">
        {options.map(([v, l]) => (
          <SelectItem key={v} value={v}>
            {l}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** A view bar button that opens a popover; tinted while its setting is on. */
function BarPop({ icon, label, on, children, wide }: { icon: IconName; label: string; on?: boolean; children: ReactNode; wide?: boolean }) {
  return (
    <Popover>
      <ToolbarButton
        render={<PopoverTrigger />}
        aria-label={label}
        data-nav-plain=""
        className={cx('inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', on ? 'bg-(--ft-active) text-(--ft-active-ink)' : 'text-ink-2 hover:bg-muted')}
      >
        <I name={icon} size={16} />
        <span className="hidden @2xl:inline">{label}</span>
      </ToolbarButton>
      {/* design-lint-ignore popover widths are relative to the frame so they fit a phone */}
      <PopoverContent align="start" sideOffset={6} className={cx(POP, 'max-w-none', wide ? 'w-[min(36rem,calc(100vw-2rem))]' : 'w-[min(18rem,calc(100vw-2rem))]')}>
        {children}
      </PopoverContent>
    </Popover>
  )
}

const radio = (items: [string, string][]) =>
  items.map(([v, l]) => (
    <MenuRadioItem key={v} value={v}>
      <MenuItemIndicator keepMounted>
        <I name="check" size={14} />
      </MenuItemIndicator>
      {l}
    </MenuRadioItem>
  ))

export function AirtableGrid({ state }: P) {
  const [fields, setFields] = useState<Col[]>(BASE)
  const [kinds, setKinds] = useState<Record<string, Kind>>(KIND)
  const [hidden, setHidden] = useState<string[]>([])
  const [findField, setFindField] = useState('')
  const [conds, setConds] = useState<Cond[]>([])
  const [conj, setConj] = useState<'and' | 'or'>('and')
  const [sorts, setSorts] = useState<SortRule[]>([])
  const [groupKey, setGroupKey] = useState('status')
  const [color, setColor] = useState('')
  const [height, setHeight] = useState('short')
  const [newField, setNewField] = useState({ name: '', kind: 'text' as Kind })
  const [addOpen, setAddOpen] = useState(false)
  const tRef = useRef<TableApi | null>(null)

  const label = (key: string) => fields.find((f) => f.key === key)?.label ?? key
  const active = conds.filter((c) => NEEDS_NO_VALUE.includes(c.op) || c.value.trim())
  const where = useCallback(
    (r: Row) => (active.length === 0 ? true : conj === 'and' ? active.every((c) => test(r, c)) : active.some((c) => test(r, c))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(active), conj],
  )
  const fieldOptions = fields.map((f) => [f.key, f.label] as [string, string])
  const others = fields.filter((f) => !f.primary)
  const hiddenCount = hidden.length
  const applySorts = (t: TableApi, next: SortRule[]) => {
    setSorts(next)
    t.table.setSorting(next.map((s) => ({ id: s.field, desc: s.desc })))
  }
  const newCond = (): Cond => ({ id: Date.now(), field: 'status', op: 'is', value: '' })

  const viewBar = (t: TableApi) => {
    tRef.current = t
    return (
      <div data-part="Table toolbar" className="flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b border-line px-2">
        <span className="inline-flex h-8 shrink-0 items-center gap-1.5 px-2 text-sm font-semibold">
          <I name="grid" size={16} className="text-accent" />
          Grid view
        </span>
        <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-line" />
        <Toolbar aria-label="View options" className="flex shrink-0 items-center gap-0.5">
          <BarPop icon="eye" label={hiddenCount ? `${hiddenCount} hidden field${hiddenCount > 1 ? 's' : ''}` : 'Hide fields'} on={hiddenCount > 0}>
            <PopoverTitle className="sr-only">Hide fields</PopoverTitle>
            <Input aria-label="Find a field" placeholder="Find a field" value={findField} onChange={(e) => setFindField(e.currentTarget.value)} className={fieldInput} />
            <ul className="flex max-h-48 flex-col gap-1 overflow-y-auto">
              {others
                .filter((f) => f.label.toLowerCase().includes(findField.trim().toLowerCase()))
                .map((f) => (
                  <li key={f.key}>
                    <label className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-1 hover:bg-muted">
                      <Switch checked={!hidden.includes(f.key)} onCheckedChange={(on) => setHidden((h) => (on ? h.filter((k) => k !== f.key) : [...h, f.key]))}>
                        <SwitchThumb />
                      </Switch>
                      <I name={f.icon ?? 'edit'} size={14} className="text-ink-3" />
                      {f.label}
                    </label>
                  </li>
                ))}
            </ul>
            <div className="grid grid-cols-2 gap-2">
              <Btn size="sm" onClick={() => setHidden(others.map((f) => f.key))}>
                Hide all
              </Btn>
              <Btn size="sm" onClick={() => setHidden([])}>
                Show all
              </Btn>
            </div>
          </BarPop>

          <BarPop icon="filter" label={active.length ? `Filtered by ${active.length} field${active.length > 1 ? 's' : ''}` : 'Filter'} on={active.length > 0} wide>
            <PopoverTitle className="text-xs text-ink-3">{conds.length ? 'In this view, show records' : 'No filter conditions are applied to this view'}</PopoverTitle>
            <ul className="flex flex-col gap-2">
              {conds.map((c, i) => {
                const kind = kinds[c.field] ?? 'text'
                const set = (patch: Partial<Cond>) => setConds((cs) => cs.map((x) => (x.id === c.id ? { ...x, ...patch } : x)))
                return (
                  <li key={c.id} className="flex flex-wrap items-center gap-2">
                    {i === 0 ? (
                      <span className="w-16 px-1 text-ink-3">Where</span>
                    ) : i === 1 ? (
                      <Pick
                        name="And or or"
                        value={conj}
                        options={[
                          ['and', 'and'],
                          ['or', 'or'],
                        ]}
                        onChange={(v) => setConj(v as 'and' | 'or')}
                        className="w-16 px-2"
                      />
                    ) : (
                      <span className="w-16 px-1 text-ink-3">{conj}</span>
                    )}
                    <Pick name="Field" value={c.field} options={fieldOptions} onChange={(field) => set({ field, op: OPS[kinds[field] ?? 'text'][0], value: '' })} className="min-w-28 flex-1" />
                    <Pick name="Operator" value={c.op} options={OPS[kind].map((o) => [o, o])} onChange={(op) => set({ op })} className="w-36" />
                    {NEEDS_NO_VALUE.includes(c.op) ? (
                      <span aria-hidden="true" className="min-w-28 flex-1" />
                    ) : kind === 'select' ? (
                      <Pick
                        name="Value"
                        value={c.value}
                        options={[['', 'Select an option'], ...OPTIONS[c.field].map((o) => [o, o] as [string, string])]}
                        onChange={(value) => set({ value })}
                        className="min-w-28 flex-1"
                      />
                    ) : (
                      <Input
                        aria-label="Value"
                        inputMode={kind === 'number' ? 'decimal' : undefined}
                        placeholder="Enter a value"
                        value={c.value}
                        onChange={(e) => set({ value: e.currentTarget.value })}
                        className={cx(fieldInput, 'min-w-28 flex-1 basis-0')}
                      />
                    )}
                    <IconBtn label="Remove condition" icon="trash" size="sm" onClick={() => setConds((cs) => cs.filter((x) => x.id !== c.id))} />
                  </li>
                )
              })}
            </ul>
            <span className="flex gap-2">
              <Btn variant="ghost" size="sm" icon="plus" className="text-accent" onClick={() => setConds((cs) => [...cs, newCond()])}>
                Add condition
              </Btn>
              {conds.length > 0 && (
                <Btn variant="ghost" size="sm" className="ms-auto" onClick={() => setConds([])}>
                  Clear all
                </Btn>
              )}
            </span>
          </BarPop>

          <BarPop icon="list" label={groupKey ? 'Grouped by 1 field' : 'Group'} on={!!groupKey}>
            <PopoverTitle className="text-xs text-ink-3">Group by</PopoverTitle>
            {groupKey ? (
              <span className="flex items-center gap-2">
                <Pick name="Group by field" value={groupKey} options={fieldOptions.filter(([k]) => k !== 'feature')} onChange={setGroupKey} className="flex-1" />
                <IconBtn label="Remove grouping" icon="x" size="sm" onClick={() => setGroupKey('')} />
              </span>
            ) : (
              <Pick name="Pick a field to group by" value="" options={[['', 'Pick a field…'], ...fieldOptions.filter(([k]) => k !== 'feature')]} onChange={setGroupKey} />
            )}
            <p className="text-xs text-ink-3">Click a group header to collapse it.</p>
          </BarPop>

          <BarPop icon="sort" label={sorts.length ? `Sorted by ${sorts.length} field${sorts.length > 1 ? 's' : ''}` : 'Sort'} on={sorts.length > 0}>
            <PopoverTitle className="text-xs text-ink-3">Sort by</PopoverTitle>
            <ul className="flex flex-col gap-2">
              {sorts.map((s) => {
                const kind = kinds[s.field] ?? 'text'
                const set = (patch: Partial<SortRule>) =>
                  applySorts(
                    t,
                    sorts.map((x) => (x.id === s.id ? { ...x, ...patch } : x)),
                  )
                return (
                  <li key={s.id} className="flex items-center gap-2">
                    <Pick name="Sort field" value={s.field} options={fieldOptions} onChange={(field) => set({ field })} className="min-w-0 flex-1" />
                    <Pick
                      name="Direction"
                      value={s.desc ? 'desc' : 'asc'}
                      options={
                        kind === 'number'
                          ? [
                              ['asc', '1 → 9'],
                              ['desc', '9 → 1'],
                            ]
                          : [
                              ['asc', 'A → Z'],
                              ['desc', 'Z → A'],
                            ]
                      }
                      onChange={(d) => set({ desc: d === 'desc' })}
                      className="w-24"
                    />
                    <IconBtn
                      label="Remove sort"
                      icon="x"
                      size="sm"
                      onClick={() =>
                        applySorts(
                          t,
                          sorts.filter((x) => x.id !== s.id),
                        )
                      }
                    />
                  </li>
                )
              })}
            </ul>
            <Btn
              variant="ghost"
              size="sm"
              icon="plus"
              className="self-start text-accent"
              disabled={sorts.length >= fields.length}
              onClick={() => applySorts(t, [...sorts, { id: Date.now(), field: fields.find((f) => !sorts.some((s) => s.field === f.key))!.key, desc: false }])}
            >
              {sorts.length ? 'Add another sort' : 'Pick a field to sort by'}
            </Btn>
          </BarPop>

          <Menu>
            <ToolbarButton
              render={<MenuTrigger />}
              aria-label={color ? `Colored by ${label(color).toLowerCase()}` : 'Color'}
              data-nav-plain=""
              className={cx('inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', color ? 'bg-(--ft-active) text-(--ft-active-ink)' : 'text-ink-2 hover:bg-muted')}
            >
              <I name="circleHalf" size={16} />
              <span className="hidden @2xl:inline">{color ? `Colored by ${label(color).toLowerCase()}` : 'Color'}</span>
            </ToolbarButton>
            <MenuContent className="min-w-44">
              <MenuRadioGroup name="color" value={color} onValueChange={(v: string) => setColor(v)}>
                {radio([
                  ['', 'No color'],
                  ['priority', 'Select field: Priority'],
                  ['status', 'Select field: Status'],
                ])}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>

          <Menu>
            <ToolbarButton render={<MenuTrigger />} aria-label="Row height" data-nav-plain="" className="grid size-8! shrink-0 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
              <I name="menu" size={16} />
            </ToolbarButton>
            <MenuContent className="min-w-40">
              <MenuRadioGroup name="height" value={height} onValueChange={(v: string) => setHeight(v)}>
                {radio(HEIGHTS.map(([v, l]) => [v, l]))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>

          <ToolbarButton
            aria-label="Share view"
            data-nav-plain=""
            onClick={() =>
              navigator.clipboard?.writeText(window.location.href).then(
                () => t.notify('Link to this view copied'),
                () => t.notify('Could not copy — copy the address bar instead'),
              )
            }
            className="inline-flex! h-8! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm text-ink-2 hover:bg-muted"
          >
            <I name="link" size={16} />
            <span className="hidden @2xl:inline">Share view</span>
          </ToolbarButton>
        </Toolbar>
        <Popover>
          <PopoverTrigger
            aria-label="Search in view"
            className={cx('ms-auto grid size-8 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent hover:bg-muted', t.query ? 'text-accent' : 'text-ink-2')}
          >
            <I name="search" size={16} />
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={6} className={cx(POP, 'w-64')}>
            <PopoverTitle className="sr-only">Search in view</PopoverTitle>
            <Input autoFocus type="search" aria-label="Find in view" placeholder="Find in view" value={t.query} onChange={(e) => t.setQuery(e.currentTarget.value)} className={fieldInput} />
            <span className="text-xs text-ink-3">{t.query ? `${t.shown.length} matching record${t.shown.length === 1 ? '' : 's'}` : 'Type to search every field'}</span>
          </PopoverContent>
        </Popover>
      </div>
    )
  }

  const addRecord = () => {
    const t = tRef.current
    if (!t) return
    const id = `r-new-${Date.now()}`
    const firstGroup = groupKey && OPTIONS[groupKey] ? OPTIONS[groupKey][0] : ''
    // Like Airtable, a new record takes the values the filter asks for, so it shows up in this view.
    const fromFilter = conj === 'and' ? Object.fromEntries(active.filter((c) => c.op === 'is' || c.op === '=').map((c) => [c.field, kinds[c.field] === 'number' ? Number(c.value) : c.value])) : {}
    const row: Row = {
      id,
      feature: 'Untitled',
      status: 'Planned',
      priority: 'Medium',
      owner: '',
      quarter: 'Q4 2027',
      effort: 0,
      ...(groupKey && firstGroup ? { [groupKey]: firstGroup } : {}),
      ...fromFilter,
    }
    t.add(row, t.data.length)
    if (where(row)) t.edit(id, 'feature')
    else t.notify('Record added; the filter hides it in this view')
  }

  return (
    <div data-skin="airtable" className="relative flex h-full w-full flex-col">
      <DataTable
        editor={DataTableEditor}
        skin="airtable"
        label="Product roadmap, grid view"
        className={HEIGHTS.find(([v]) => v === height)?.[2]}
        top={viewBar}
        columns={fields.filter((c) => !hidden.includes(c.key))}
        rows={roadmap}
        where={where}
        state={state}
        grid={DataTableSheet}
        numbers
        groupBy={groupKey || undefined}
        summary
        resize
        rowTone={
          color === 'priority'
            ? (r) => (({ High: 'critical', Medium: 'warning', Low: 'neutral' }) as const)[String(r.priority) as 'High']
            : color === 'status'
              ? (r) => (({ 'In progress': 'info', Planned: 'neutral', Shipped: 'success' }) as const)[String(r.status) as 'Planned']
              : undefined
        }
        lines="all"
        tail={
          <Btn data-part="Add record" size="sm" variant="ghost" icon="plus" onClick={addRecord}>
            Add record
          </Btn>
        }
        headEnd={
          <Popover open={addOpen} onOpenChange={setAddOpen}>
            <PopoverTrigger aria-label="Add field" data-part="Add field" className="grid h-(--dt-head) w-10 place-items-center border-0 border-s border-line bg-transparent text-ink-2 hover:bg-muted">
              <I name="plus" size={16} />
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={4} className={cx(POP, 'w-64')}>
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  const key = `f${Date.now()}`
                  const name = newField.name.trim() || 'Field'
                  const number = newField.kind === 'number'
                  setFields((f) => [
                    ...f,
                    {
                      key,
                      label: name,
                      icon: number ? 'hash' : 'edit',
                      width: '9rem',
                      edit: true,
                      align: number ? 'end' : undefined,
                      total: number ? (r) => `Sum ${r.reduce((n, x) => n + (Number(x[key]) || 0), 0)}` : undefined,
                    },
                  ])
                  setKinds((k) => ({ ...k, [key]: newField.kind }))
                  setNewField({ name: '', kind: 'text' })
                  setAddOpen(false)
                  tRef.current?.notify(`Field "${name}" added`)
                }}
              >
                <PopoverTitle className="text-xs text-ink-3">Add a field</PopoverTitle>
                <Input
                  autoFocus
                  aria-label="Field name"
                  placeholder="Field name (optional)"
                  value={newField.name}
                  onChange={(e) => setNewField({ ...newField, name: e.currentTarget.value })}
                  className={fieldInput}
                />
                <Pick
                  name="Field type"
                  value={newField.kind}
                  options={[
                    ['text', 'Single line text'],
                    ['number', 'Number'],
                  ]}
                  onChange={(kind) => setNewField({ ...newField, kind: kind as Kind })}
                />
                <span className="flex justify-end gap-2">
                  <Btn size="sm" variant="ghost" onClick={() => setAddOpen(false)}>
                    Cancel
                  </Btn>
                  <Btn size="sm" variant="primary" type="submit">
                    Create field
                  </Btn>
                </span>
              </form>
            </PopoverContent>
          </Popover>
        }
        empty="No records match the filter conditions."
      />
    </div>
  )
}
