import { useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input } from '@ui-sdk/react/input'
import { Ava, Btn, I, IconBtn, Tip, cx, prevent } from '../_kit'
import { Tabs } from '@ui-sdk/react/tabs'
import { CuCard, CuFrame, CuLocationHeader, CuViewsBar } from '../components/clickup'
import type { CuView } from '../components/clickup'
import { CANDIDATES, Chip, Due, EXP_C, Flag, LIST, STATUSES, StatusIcon, StatusPill } from '../_clickup'
import type { Candidate, StatusName } from '../_clickup'

/* ── Location header and toolbar ──────────────────────────────────────── */

const VIEWS: CuView[] = [
  { value: 'list', label: 'List', icon: 'list' },
  { value: 'board', label: 'Board', icon: 'kanbanBoard' },
  { value: 'table', label: 'Table', icon: 'table' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
  { value: 'gantt', label: 'Gantt', icon: 'timeline' },
]

/** The chrome's location header and views bar; the list is the only view these examples show. */
export function CuLocation({ view = 'list', end }: { view?: string; end?: ReactNode }) {
  return (
    <>
      <CuLocationHeader crumbs={['Northwind', 'People']} title={LIST}>
        {end}
      </CuLocationHeader>
      <Tabs value={view}>
        <CuViewsBar views={VIEWS} shown={5} />
      </Tabs>
    </>
  )
}

export function CuToolbar({ onAdd }: { onAdd?: () => void }) {
  return (
    <div className="flex h-10 min-w-0 shrink-0 items-center gap-1 border-b border-line px-3">
      <Btn variant="outline" size="sm" icon="layers">
        <span className="hidden @md:inline">Group:</span> Status
      </Btn>
      <span className="hidden @xl:contents"><Btn variant="ghost" size="sm" icon="list">
        Subtasks
      </Btn></span>
      <span className="hidden @3xl:contents"><Btn variant="ghost" size="sm" icon="sliders">
        Columns
      </Btn></span>
      <div className="ms-auto flex items-center gap-1">
        <span className="hidden @lg:contents"><Btn variant="ghost" size="sm" icon="filter">
          Filter
        </Btn></span>
        <IconBtn label="Search tasks" icon="search" size="sm" />
        <Btn variant="primary" size="sm" icon="plus" onClick={onAdd}>
          Add task
        </Btn>
      </div>
    </div>
  )
}

/* ── Grouped list ─────────────────────────────────────────────────────── */

// columns hide from the right as the frame narrows: due date always, then assignee, priority, experience, CV
const COL = {
  owner: 'hidden w-36 @2xl:flex',
  due: 'w-20 flex',
  priority: 'hidden w-24 @3xl:flex',
  exp: 'hidden w-24 @4xl:flex',
  cv: 'hidden w-48 @5xl:flex',
}

function Check({ label, checked, onChange, className, ...rest }: { label: string; checked: boolean | 'indeterminate'; onChange: (c: boolean) => void; className?: string; 'data-part'?: string }) {
  return (
    <Checkbox aria-label={label} checked={checked} onCheckedChange={(c) => onChange(c === true)} className={cx('size-4', className)} {...rest}>
      <CheckboxIndicator>{(s: { indeterminate?: boolean }) => <I name={s.indeterminate ? 'minus' : 'check'} size={12} strokeWidth={2} />}</CheckboxIndicator>
    </Checkbox>
  )
}

export type ListProps = {
  rows?: Candidate[]
  /** row checkboxes in the gutter and a select-all per group */
  selected?: string[]
  onSelected?: (ids: string[]) => void
  /** trailing control on each row, e.g. a row menu */
  rowEnd?: (c: Candidate) => ReactNode
  /** wraps each row, e.g. in a context-menu area */
  rowWrap?: (c: Candidate, row: ReactNode) => ReactNode
  onAdd?: (status: StatusName, name: string) => void
  /** statuses whose groups start collapsed */
  collapsed?: StatusName[]
}

export function CuGroupedList({ rows = CANDIDATES, selected, onSelected, rowEnd, rowWrap, onAdd, collapsed = ['Hired', 'Declined'] }: ListProps) {
  const select = !!onSelected
  const sel = new Set(selected ?? [])
  const any = sel.size > 0
  const setMany = (ids: string[], on: boolean) => onSelected?.(on ? [...new Set([...sel, ...ids])] : [...sel].filter((x) => !ids.includes(x)))
  return (
    <div role="table" aria-label={`${LIST}, grouped by status`} className="min-h-0 flex-1 overflow-auto pb-16">
      <div role="row" className="sticky top-0 z-10 flex h-8 items-center gap-2 border-b border-line bg-surface ps-2 pe-3 text-xs font-medium text-ink-3">
        <span aria-hidden="true" className="w-5" />
        <span role="columnheader" className="min-w-0 flex-1">
          Name
        </span>
        <span role="columnheader" className={COL.owner}>
          Assignee
        </span>
        <span role="columnheader" className={COL.due}>
          Due date
        </span>
        <span role="columnheader" className={COL.priority}>
          Priority
        </span>
        <span role="columnheader" className={COL.exp}>
          Experience
        </span>
        <span role="columnheader" className={COL.cv}>
          CV
        </span>
        <span role="columnheader" className="w-7">
          <IconBtn label="Add column" icon="plus" size="sm" className="size-6" />
        </span>
      </div>
      {STATUSES.map((s) => {
        const items = rows.filter((r) => r.status === s.name)
        if (!items.length && s.closed) return null
        const ids = items.map((r) => r.id)
        const n = ids.filter((id) => sel.has(id)).length
        return (
          <Collapsible key={s.name} defaultOpen={!collapsed.includes(s.name)} role="rowgroup" aria-label={s.name} className="group/g border-b border-line last:border-b-0">
            <div role="row" data-part="Status group header" className="group/h flex h-10 items-center gap-1.5 ps-2 pe-3">
              <span className="grid w-5 place-items-center">
                {select && items.length > 0 && (
                  <Check
                    label={`Select all ${s.name}`}
                    checked={n === 0 ? false : n === ids.length ? true : 'indeterminate'}
                    onChange={(c) => setMany(ids, c)}
                    className={cx(!any && 'opacity-0 group-hover/h:opacity-100 focus-visible:opacity-100')}
                    data-part="Group select-all"
                  />
                )}
              </span>
              <CollapsibleTrigger aria-label={`${s.name}, ${items.length} candidates`} className="flex items-center gap-1.5 rounded-(--radius-sm) p-0.5 text-ink-3 hover:bg-muted">
                <I name="chevronRight" size={14} className="transition-transform group-data-open/g:rotate-90" />
                <StatusPill name={s.name} />
                <span className="px-1 text-xs font-medium text-ink-3">
                  {items.length}
                </span>
              </CollapsibleTrigger>
              <span className="opacity-0 transition-opacity group-hover/h:opacity-100 group-focus-within/h:opacity-100">
                <IconBtn label={`More for ${s.name}`} icon="more" size="sm" className="size-6" />
              </span>
            </div>
            <CollapsiblePanel>
              {items.map((c) => {
                const row = <Row key={c.id} c={c} select={select} checked={sel.has(c.id)} showCheck={any} onCheck={(on) => setMany([c.id], on)} end={rowEnd?.(c)} />
                return rowWrap ? <div key={c.id}>{rowWrap(c, row)}</div> : row
              })}
              <AddRow status={s.name} onAdd={onAdd} />
            </CollapsiblePanel>
          </Collapsible>
        )
      })}
    </div>
  )
}

function Row({ c, select, checked, showCheck, onCheck, end }: { c: Candidate; select: boolean; checked: boolean; showCheck: boolean; onCheck: (on: boolean) => void; end?: ReactNode }) {
  return (
    <div role="row" data-part="Task row" data-selected={checked ? '' : undefined} className="group/r flex h-9 items-center gap-2 border-t border-line ps-2 pe-3 hover:bg-(--cu-hover) data-selected:bg-accent-soft">
      <span className="grid w-5 place-items-center">
        {select && (
          <Check
            label={`Select ${c.name}`}
            checked={checked}
            onChange={onCheck}
            data-part="Row checkbox"
            className={cx(!showCheck && 'opacity-0 group-hover/r:opacity-100 focus-visible:opacity-100')}
          />
        )}
      </span>
      <span role="cell" className="flex min-w-0 flex-1 items-center gap-2">
        <StatusIcon name={c.status} size={14} />
        <a href="#" onClick={prevent} className="min-w-0 truncate text-sm text-ink hover:underline">
          {c.name}
        </a>
        <span className="hidden @xl:contents">
          <Chip c="grey" data-part="Tag chip">{c.role}</Chip>
        </span>
        {c.subtasks && (
          <Tip label={`${c.subtasks} subtasks`}>
            <a
              href="#"
              onClick={prevent}
              data-part="Subtask count"
              aria-label={`${c.subtasks} subtasks`}
              className="inline-flex h-5 shrink-0 items-center gap-0.5 rounded-(--radius-sm) border-0 bg-transparent px-1 text-xs text-ink-3 hover:bg-muted"
            >
              <I name="git" size={12} />
              {c.subtasks}
            </a>
          </Tip>
        )}
        {end && <span className="ms-auto opacity-0 transition-opacity group-hover/r:opacity-100 group-focus-within/r:opacity-100 has-data-open:opacity-100">{end}</span>}
      </span>
      <span role="cell" className={cx(COL.owner, 'items-center gap-1.5 text-xs text-ink-2')}>
        <Ava name={c.owner} size="xs" />
        <span className="truncate">{c.owner}</span>
      </span>
      <span role="cell" className={cx(COL.due, 'items-center')}>
        <Due c={c} data-part={c.overdue ? 'Overdue date' : undefined} />
      </span>
      <span role="cell" className={cx(COL.priority, 'items-center')}>
        <Flag level={c.priority} />
      </span>
      <span role="cell" className={cx(COL.exp, 'items-center')}>
        <Chip c={EXP_C[c.exp]} data-part="Label chip">{c.exp}</Chip>
      </span>
      <span role="cell" className={cx(COL.cv, 'min-w-0 items-center gap-1 text-xs')}>
        <I name="link" size={12} className="shrink-0 text-ink-3" />
        <a href="#" onClick={prevent} className="truncate text-(--cu-link) hover:underline">
          {c.cv}
        </a>
      </span>
      <span className="w-7" />
    </div>
  )
}

function AddRow({ status, onAdd }: { status: StatusName; onAdd?: (status: StatusName, name: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  if (editing && onAdd)
    return (
      <div className="flex h-9 items-center gap-2 border-t border-line ps-2 pe-3">
        <span aria-hidden="true" className="w-5" />
        <StatusIcon name={status} size={14} />
        <Input
          autoFocus
          aria-label={`New candidate in ${status}`}
          placeholder="Candidate name, press Enter to save"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && name.trim()) {
              onAdd(status, name.trim())
              setName('')
            }
            if (e.key === 'Escape') setEditing(false)
          }}
          onBlur={() => setEditing(false)}
          className="h-7 min-w-0 flex-1 text-sm"
        />
      </div>
    )
  return (
    <div className="flex h-9 items-center border-t border-line ps-8 pe-3">
      <Btn variant="ghost" size="sm" icon="plus" data-part="Add task row" onClick={() => setEditing(true)} className="text-ink-3">
        Add task
      </Btn>
    </div>
  )
}

/** Adds typed candidates to a group, so "Add task" works in every example. */
export function useRows(initial = CANDIDATES) {
  const [rows, setRows] = useState(initial)
  const add = (status: StatusName, name: string) =>
    setRows((r) => [...r, { ...initial[0], id: `NW-${300 + r.length}`, name, status, overdue: false, due: 'Dec 30', subtasks: undefined, owner: 'Maya Chen', cv: 'No file yet' }])
  return [rows, setRows, add] as const
}

/** The content card on the grey app frame. */
/* ── Example: populated grouped list ──────────────────────────────────── */

export function ClickupGroupedList() {
  const [rows, , add] = useRows()
  return (
    <CuGroupedFrame>
      <CuGroupedList rows={rows} onAdd={add} />
    </CuGroupedFrame>
  )
}

export function CuGroupedFrame({ children, end }: { children: ReactNode; end?: ReactNode }) {
  return (
    <CuFrame className="@container p-1.5 text-sm">
      <CuCard>
        <CuLocation end={end} />
        <CuToolbar />
        {children}
      </CuCard>
    </CuFrame>
  )
}
