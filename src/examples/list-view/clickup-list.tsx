import { useState } from 'react'
import type { ReactNode } from 'react'
import { useTable } from '@tanstack/react-table'
import type { ExpandedState, RowSelectionState, SortingState, Updater } from '@tanstack/react-table'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Btn, I, IconBtn, Tip, btn, cx, prevent } from '../_kit'
import { CuBulkBar, CuCheck, CuSortButton, PRIORITY_ORDER, ariaSort, cuColumns, cuFeatures, dueKey, openGroups, setIds } from '../components/cuTable'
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

export function CuToolbar({
  onAdd,
  query,
  onQuery,
  statuses,
  onStatuses,
}: {
  onAdd?: () => void
  query?: string
  onQuery?: (q: string) => void
  statuses?: StatusName[]
  onStatuses?: (s: StatusName[]) => void
}) {
  const on = statuses ?? []
  return (
    <div className="flex h-10 min-w-0 shrink-0 items-center gap-1 border-b border-line px-3">
      <Btn variant="outline" size="sm" icon="layers">
        <span className="hidden @md:inline">Group:</span> Status
      </Btn>
      <span className="hidden @xl:contents">
        <Btn variant="ghost" size="sm" icon="list">
          Subtasks
        </Btn>
      </span>
      <span className="hidden @3xl:contents">
        <Btn variant="ghost" size="sm" icon="sliders">
          Columns
        </Btn>
      </span>
      <div className="ms-auto flex items-center gap-1">
        {onStatuses ? (
          <Menu>
            <MenuTrigger aria-label={on.length ? `Filter, ${on.length} active` : 'Filter'} className={btn(on.length ? 'outline' : 'ghost', 'sm')}>
              <I name="filter" size={14} />
              <span className="hidden @lg:inline">Filter</span>
              {on.length > 0 && <span className="tabular-nums">{on.length}</span>}
            </MenuTrigger>
            <MenuContent align="end" className="min-w-44">
              <MenuGroup>
                <MenuGroupLabel>Status</MenuGroupLabel>
                {STATUSES.map((st) => (
                  <MenuCheckboxItem
                    key={st.name}
                    value={st.name}
                    checked={on.includes(st.name)}
                    closeOnSelect={false}
                    onCheckedChange={(c) => onStatuses(c ? [...on, st.name] : on.filter((x) => x !== st.name))}
                  >
                    <MenuItemIndicator keepMounted>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    {st.name}
                  </MenuCheckboxItem>
                ))}
              </MenuGroup>
              {on.length > 0 && (
                <>
                  <MenuSeparator />
                  <MenuItem onClick={() => onStatuses([])}>Clear filter</MenuItem>
                </>
              )}
            </MenuContent>
          </Menu>
        ) : (
          <span className="hidden @lg:contents">
            <Btn variant="ghost" size="sm" icon="filter">
              Filter
            </Btn>
          </span>
        )}
        {onQuery ? (
          <Input aria-label="Search tasks" placeholder="Search tasks…" value={query ?? ''} onValueChange={onQuery} className="h-7 w-28 text-xs @md:w-44" />
        ) : (
          <IconBtn label="Search tasks" icon="search" size="sm" />
        )}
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

const LC = cuColumns<Candidate>()
const LIST_COLUMNS = LC.columns([
  LC.accessor('name', { header: 'Name', sortFn: 'alphanumeric', filterFn: 'includesString' }),
  LC.accessor('status', { header: 'Status', filterFn: 'arrIncludesSome' }),
  LC.accessor('owner', { header: 'Assignee', sortFn: 'text' }),
  LC.accessor((c) => dueKey(c.due), { id: 'due', header: 'Due date', sortFn: 'basic', sortDescFirst: false, sortUndefined: 'last' }),
  LC.accessor((c) => PRIORITY_ORDER.indexOf(c.priority), { id: 'priority', header: 'Priority', sortFn: 'basic', sortDescFirst: false }),
  LC.accessor('exp', { header: 'Experience', sortFn: 'alphanumeric' }),
  LC.accessor('cv', { header: 'CV', enableSorting: false }),
])
const ORDER = STATUSES.map((s) => s.name)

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
  /** name search and status filter, applied as TanStack column filters */
  query?: string
  statuses?: StatusName[]
}

/** Grouped by status through TanStack Table: grouping, collapse (expanded state), sorting, filters and selection. */
export function CuGroupedList({ rows = CANDIDATES, selected, onSelected, rowEnd, rowWrap, onAdd, collapsed = ['Hired', 'Declined'], query = '', statuses = [] }: ListProps) {
  const select = !!onSelected
  const [sorting, setSorting] = useState<SortingState>([])
  const [expanded, setExpanded] = useState<ExpandedState>(() => openGroups('status', ORDER, collapsed))
  const rowSelection: RowSelectionState = Object.fromEntries((selected ?? []).map((id) => [id, true as const]))
  const columnFilters = [...(query.trim() ? [{ id: 'name', value: query.trim() }] : []), ...(statuses.length ? [{ id: 'status', value: statuses }] : [])]
  const table = useTable({
    features: cuFeatures,
    columns: LIST_COLUMNS,
    data: rows,
    getRowId: (c) => c.id,
    initialState: { grouping: ['status'] },
    state: { sorting, expanded, rowSelection, columnFilters },
    onSortingChange: setSorting,
    onExpandedChange: setExpanded,
    onRowSelectionChange: (u: Updater<RowSelectionState>) => onSelected?.(Object.keys(typeof u === 'function' ? u(rowSelection) : u).filter((id) => !id.startsWith('status:'))),
    autoResetExpanded: false,
  })
  const any = (selected?.length ?? 0) > 0
  const groups = new Map(table.getSortedRowModel().rows.map((r) => [r.groupingValue as StatusName, r.subRows]))
  const filtered = query.trim() !== '' || statuses.length > 0
  const col = (id: string) => table.getColumn(id)!
  const head = (id: string, cls: string) => (
    <span role="columnheader" aria-sort={ariaSort(col(id))} className={cx(cls, 'min-w-0 items-center')}>
      {col(id).getCanSort() ? <CuSortButton column={col(id)}>{String(col(id).columnDef.header)}</CuSortButton> : String(col(id).columnDef.header)}
    </span>
  )
  return (
    <div role="table" aria-label={`${LIST}, grouped by status`} className="min-h-0 flex-1 overflow-auto pb-16">
      <div role="row" className="sticky top-0 z-10 flex h-8 items-center gap-2 border-b border-line bg-surface ps-2 pe-3 text-xs font-medium text-ink-3">
        <span aria-hidden="true" className="w-5 shrink-0" />
        {head('name', 'flex flex-1')}
        {head('owner', COL.owner)}
        {head('due', COL.due)}
        {head('priority', COL.priority)}
        {head('exp', COL.exp)}
        {head('cv', COL.cv)}
        <span role="columnheader" className="grid w-7 shrink-0 place-items-center">
          <IconBtn label="Add column" icon="plus" size="xs" />
        </span>
      </div>
      {STATUSES.map((s) => {
        const items = groups.get(s.name) ?? []
        if (!items.length && (s.closed || filtered)) return null
        const ids = items.map((r) => r.id)
        const n = ids.filter((id) => rowSelection[id]).length
        const open = expanded === true || !!expanded[`status:${s.name}`]
        return (
          <div key={s.name} role="rowgroup" aria-label={s.name} className="border-b border-line last:border-b-0">
            <div role="row" data-part="Status group header" className="group/h flex h-10 items-center gap-1.5 ps-2 pe-3">
              <span className="grid w-5 shrink-0 place-items-center">
                {select && items.length > 0 && (
                  <CuCheck
                    label={`Select all ${s.name}`}
                    checked={n === 0 ? false : n === ids.length ? true : 'indeterminate'}
                    onChange={(c) => table.setRowSelection((x) => setIds(x, ids, c))}
                    className={cx(!any && 'opacity-0 group-hover/h:opacity-100 focus-visible:opacity-100')}
                    data-part="Group select-all"
                  />
                )}
              </span>
              <Button
                aria-label={`${s.name}, ${items.length} candidates`}
                aria-expanded={open}
                onClick={() => table.setExpanded((e) => ({ ...(e === true ? openGroups('status', ORDER) : e), [`status:${s.name}`]: !open }))}
                className="flex items-center gap-1.5 rounded-(--radius-sm) border-0 bg-transparent p-0.5 text-ink-3 hover:bg-muted"
              >
                <I name="chevronRight" size={14} className={cx('transition-transform', open && 'rotate-90')} />
                <StatusPill name={s.name} />
                <span className="px-1 text-xs font-medium text-ink-3">{items.length}</span>
              </Button>
              <span className="opacity-0 transition-opacity group-hover/h:opacity-100 group-focus-within/h:opacity-100">
                <IconBtn label={`More for ${s.name}`} icon="more" size="xs" />
              </span>
            </div>
            {open && (
              <>
                {items.map((r) => {
                  const c = r.original
                  const row = <Row key={c.id} c={c} select={select} checked={r.getIsSelected()} showCheck={any} onCheck={(on) => r.toggleSelected(on)} end={rowEnd?.(c)} />
                  return rowWrap ? <div key={c.id}>{rowWrap(c, row)}</div> : row
                })}
                <AddRow status={s.name} onAdd={onAdd} />
              </>
            )}
          </div>
        )
      })}
      {filtered && groups.size === 0 && <p className="p-6 text-center text-sm text-ink-2">No tasks match this search or filter.</p>}
    </div>
  )
}

function Row({ c, select, checked, showCheck, onCheck, end }: { c: Candidate; select: boolean; checked: boolean; showCheck: boolean; onCheck: (on: boolean) => void; end?: ReactNode }) {
  return (
    <div
      role="row"
      data-part="Task row"
      data-selected={checked ? '' : undefined}
      className="group/r flex h-9 items-center gap-2 border-t border-line ps-2 pe-3 hover:bg-(--cu-hover) data-selected:bg-accent-soft"
    >
      <span className="grid w-5 shrink-0 place-items-center">
        {select && (
          <CuCheck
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
          <Chip c="grey" data-part="Tag chip">
            {c.role}
          </Chip>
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
      <span role="cell" className={cx(COL.owner, 'min-w-0 items-center gap-1.5 text-xs text-ink-2')}>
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
        <Chip c={EXP_C[c.exp]} data-part="Label chip">
          {c.exp}
        </Chip>
      </span>
      <span role="cell" className={cx(COL.cv, 'min-w-0 items-center gap-1 text-xs')}>
        <I name="link" size={12} className="shrink-0 text-ink-3" />
        <a href="#" onClick={prevent} className="truncate text-(--cu-link) hover:underline">
          {c.cv}
        </a>
      </span>
      <span className="w-7 shrink-0" />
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
  const [rows, setRows, add] = useRows()
  const [query, setQuery] = useState('')
  const [statuses, setStatuses] = useState<StatusName[]>([])
  const [sel, setSel] = useState<string[]>([])
  const bulk = (f: (c: Candidate) => Candidate | null) => {
    setRows((r) => r.flatMap((c) => (sel.includes(c.id) ? (f(c) ?? []) : [c])))
    setSel([])
  }
  return (
    <CuGroupedFrame toolbar={<CuToolbar query={query} onQuery={setQuery} statuses={statuses} onStatuses={setStatuses} />}>
      <CuGroupedList rows={rows} onAdd={add} query={query} statuses={statuses} selected={sel} onSelected={setSel} />
      <CuBulkBar count={sel.length} onClear={() => setSel([])}>
        <Menu>
          <MenuTrigger className={btn('ghost', 'sm')}>
            <I name="circleHalf" size={14} />
            Status
          </MenuTrigger>
          <MenuContent className="min-w-40">
            {STATUSES.map((st) => (
              <MenuItem key={st.name} onClick={() => bulk((c) => ({ ...c, status: st.name }))}>
                <StatusIcon name={st.name} size={14} />
                {st.name}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
        <Btn size="sm" variant="ghost" icon="trash" onClick={() => bulk(() => null)}>
          Delete
        </Btn>
      </CuBulkBar>
    </CuGroupedFrame>
  )
}

export function CuGroupedFrame({ children, end, toolbar }: { children: ReactNode; end?: ReactNode; toolbar?: ReactNode }) {
  return (
    <CuFrame className="@container p-1.5 text-sm">
      <CuCard className="relative">
        <CuLocation end={end} />
        {toolbar ?? <CuToolbar />}
        {children}
      </CuCard>
    </CuFrame>
  )
}
