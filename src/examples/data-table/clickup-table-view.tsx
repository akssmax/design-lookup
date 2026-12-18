import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { useTable } from '@tanstack/react-table'
import type { ColumnFiltersState, ExpandedState, RowSelectionState, SortingState, ColumnVisibilityState } from '@tanstack/react-table'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuItemIndicator, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Btn, I, btn, cx } from '../_kit'
import { CANDIDATES, Chip, CuRoot, EXP_C, STATUSES, StatusIcon, StatusPill } from '../_clickup'
import { CuLocation } from '../list-view/clickup-list'
import type { Candidate, Exp, StatusName } from '../_clickup'
import { CuBulkBar, CuCheck, CuSortButton, ariaSort, byOrder, cuColumns, cuFeatures, groupChecked, groupRows, setIds } from '../components/cuTable'
import type { CuRow } from '../components/cuTable'

type Col = {
  key: string
  label: string
  w: string
  show: string
  render: (c: Candidate) => ReactNode
  end?: boolean
  part?: string
}

const COLS: Col[] = [
  {
    key: 'name',
    label: 'Name',
    w: '',
    show: '',
    render: (c) => <span className="truncate font-medium">{c.name}</span>,
  },
  {
    key: 'status',
    label: 'Status',
    w: 'w-32',
    show: '',
    part: 'Status cell',
    render: (c) => <StatusPill name={c.status} />,
  },
  {
    key: 'owner',
    label: 'Owner',
    w: 'w-36',
    show: 'hidden @2xl:table-cell',
    render: (c) => (
      <span className="flex min-w-0 items-center gap-1.5">
        <Ava name={c.owner} size="xs" />
        <span className="truncate">{c.owner}</span>
      </span>
    ),
  },
  {
    key: 'exp',
    label: 'Experience',
    w: 'w-24',
    show: 'hidden @3xl:table-cell',
    render: (c) => <Chip c={EXP_C[c.exp]}>{c.exp}</Chip>,
  },
  {
    key: 'source',
    label: 'Source',
    w: 'w-28',
    show: 'hidden @4xl:table-cell',
    render: (c) => <span className="truncate text-ink-2">{c.source}</span>,
  },
  {
    key: 'salary',
    label: 'Salary',
    w: 'w-24',
    show: 'hidden @md:table-cell',
    end: true,
    render: (c) => <span className="tabular-nums">{c.salary}</span>,
  },
]

/* ── 48 made-up candidates, built from the shared pipeline ─────────────── */

const FIRST =
  'Aanya Bruno Chiara Dmitri Elif Farah Gideon Hiro Isla Jasper Kaia Leon Mira Nikhil Odette Pablo Quinn Rosa Soren Talia Umar Vera Wes Ximena Yusuf Zara Anika Bastien Celine Diego Esme Femi Greta Hugo Ingrid Jun Keira Lars Malia Noor Otto Priya Rafael Sana Theo Uma Viktor Wren'.split(
    ' ',
  )
const LAST =
  'Adeyemi Bianchi Castillo Dubois Eriksen Fontaine Galloway Halvorsen Iyer Jansen Kowalski Lindqvist Moreau Nakamura Okonkwo Park Quintero Rossi Silva Takahashi Underwood Varga Whitfield Yilmaz Zielinski Abernathy Brennan Chowdhury Delgado Engel Ferreira Grant Hoffmann Ibarra Jovanovic Kim Laine Mbeki Navarro Oyelaran Pereira Reyes Sorensen Tran Ueda Vasquez Walsh Young'.split(
    ' ',
  )
const EXPS: Exp[] = ['0–2 yrs', '3–5 yrs', '6–9 yrs', '10+ yrs']
/** status indexes, weighted like a real funnel: more early stages than offers and hires */
const FUNNEL = [0, 1, 2, 0, 3, 1, 2, 4, 0, 5, 1, 2]
const money = (n: number) => `$${n.toLocaleString('en-US')}`

const PEOPLE: Candidate[] = FIRST.map((first, i) => {
  const base = CANDIDATES[i % CANDIDATES.length]
  const name = `${first} ${LAST[(i * 5) % LAST.length]}`
  const pay = Number(base.salary.replace(/[$,]/g, '')) + (((i * 37) % 9) - 4) * 3000
  return {
    ...base,
    id: `NW-${201 + i}`,
    name,
    status: STATUSES[FUNNEL[(i * 5 + (i >> 2)) % FUNNEL.length]].name,
    owner: CANDIDATES[(i * 5) % CANDIDATES.length].owner,
    source: CANDIDATES[(i * 7 + 3) % CANDIDATES.length].source,
    exp: EXPS[(i * 3 + (i >> 1)) % EXPS.length],
    salary: money(pay),
    cv: `${name.toLowerCase().replace(/ /g, '-')}-cv.pdf`,
  }
})
const ORDER = STATUSES.map((s) => s.name)
const pay = (c: Candidate) => Number(c.salary.replace(/[$,]/g, '')) || undefined

const TV = cuColumns<Candidate>()
const COLUMNS = TV.columns([
  TV.accessor('name', { header: 'Name', sortFn: 'alphanumeric', filterFn: 'includesString' }),
  TV.accessor('status', { header: 'Status', filterFn: 'arrIncludesSome', sortFn: byOrder<Candidate>(ORDER, 'status') }),
  TV.accessor('owner', { header: 'Owner', sortFn: 'text' }),
  TV.accessor('exp', { header: 'Experience', sortFn: 'alphanumeric' }),
  TV.accessor('source', { header: 'Source', sortFn: 'text' }),
  TV.accessor(pay, { id: 'salary', header: 'Salary', sortFn: 'basic', sortUndefined: 'last' }),
])

/** Spreadsheet table: numbered rows, full cell borders, arrow keys move the selected cell. TanStack Table owns rows, sort, filters, grouping and selection. */
export function ClickupTableView() {
  const [data, setData] = useState<Candidate[]>(PEOPLE)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [grouped, setGrouped] = useState(false)
  const [expanded, setExpanded] = useState<ExpandedState>(true)
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const table = useTable({
    features: cuFeatures,
    columns: COLUMNS,
    data,
    getRowId: (c) => c.id,
    state: { sorting, columnFilters, columnVisibility, grouping: grouped ? ['status'] : [], expanded, rowSelection },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
    autoResetExpanded: false,
  })
  const [sel, setSel] = useState<{ id: string; key: string }>({ id: PEOPLE[0].id, key: 'name' })
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [focusReq, setFocusReq] = useState<{ id: string; key: string } | null>(null)
  const editRef = useRef<string | null>(null)
  const grid = useRef<HTMLTableElement>(null)

  const hidden = COLS.filter((c) => columnVisibility[c.key] === false).map((c) => c.key)
  const cols = COLS.filter((c) => !hidden.includes(c.key))
  const query = String(table.getColumn('name')!.getFilterValue() ?? '')
  const statusOn = (table.getColumn('status')!.getFilterValue() as string[] | undefined) ?? []
  // display order: group header rows (in workflow order) followed by their rows while open
  const top = table.getSortedRowModel().rows
  const display: CuRow<Candidate>[] = grouped ? groupRows(top, ORDER).flatMap((g) => [g, ...(g.getIsExpanded() ? g.subRows : [])]) : top
  const list = display.filter((r) => !r.getIsGrouped())
  const activeId = list.some((r) => r.id === sel.id) ? sel.id : list[0]?.id
  const activeKey = cols.some((c) => c.key === sel.key) ? sel.key : 'name'
  const selectedIds = data.filter((c) => rowSelection[c.id]).map((c) => c.id)
  const allChecked = list.length > 0 && list.every((r) => rowSelection[r.id]) ? true : list.some((r) => rowSelection[r.id]) ? 'indeterminate' : false

  // Focus after the render that moved or re-created the cell (sorting can reorder the row).
  useEffect(() => {
    if (!focusReq) return
    grid.current?.querySelector<HTMLElement>(`[data-cell="${focusReq.id}-${focusReq.key}"]`)?.focus()
  }, [focusReq])

  // Select the name once when the editor opens, so typing replaces it.
  useEffect(() => {
    if (editing) grid.current?.querySelector<HTMLInputElement>('td input')?.select()
  }, [editing])

  const focusCell = (id: string, key: string) => {
    setSel({ id, key })
    setFocusReq({ id, key })
  }
  const startEdit = (id: string) => {
    if (editRef.current === id) return
    const row = data.find((r) => r.id === id)
    if (!row) return
    editRef.current = id
    setSel({ id, key: 'name' })
    setDraft(row.name)
    setEditing(id)
  }
  const stopEdit = (save: boolean, refocus: boolean) => {
    const id = editRef.current
    if (!id) return
    editRef.current = null
    if (save && draft.trim()) setData((d) => d.map((r) => (r.id === id ? { ...r, name: draft.trim() } : r)))
    setEditing(null)
    if (refocus) focusCell(id, 'name')
  }

  const onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).closest('input, button')) return
    if (e.key === 'Enter' || e.key === 'F2') {
      if (activeKey === 'name' && activeId) {
        e.preventDefault()
        startEdit(activeId)
      }
      return
    }
    const move: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }
    const d = move[e.key]
    if (!d || !activeId) return
    e.preventDefault()
    const visible = cols.map((c) => c.key).filter((k) => grid.current?.querySelector<HTMLElement>(`[data-cell="${activeId}-${k}"]`)?.offsetParent)
    const r = list.findIndex((row) => row.id === activeId)
    const nr = Math.min(Math.max(r + d[0], 0), list.length - 1)
    const at = Math.max(visible.indexOf(activeKey), 0)
    const key = visible[Math.min(Math.max(at + d[1], 0), visible.length - 1)] ?? 'name'
    focusCell(list[nr].id, key)
  }

  const addRow = () => {
    const next = Math.max(...data.map((r) => Number(r.id.slice(3))), 200) + 1
    const id = `NW-${next}`
    setData((d) => [...d, { ...CANDIDATES[10], id, name: 'New candidate', status: 'Applied', owner: 'Maya Chen', exp: '0–2 yrs', source: 'Careers page', salary: '—' }])
    editRef.current = id
    setSel({ id, key: 'name' })
    setDraft('New candidate')
    setEditing(id)
  }
  const bulk = (f: (c: Candidate) => Candidate | null) => {
    setData((d) => d.flatMap((c) => (rowSelection[c.id] ? (f(c) ?? []) : [c])))
    table.resetRowSelection()
  }
  const setStatusFilter = (name: StatusName, on: boolean) => table.getColumn('status')!.setFilterValue(on ? [...statusOn, name] : statusOn.filter((x) => x !== name))
  const clearAll = () => {
    table.resetColumnFilters()
  }

  const showCol = (key: string, on: boolean) => table.getColumn(key)!.toggleVisibility(on)
  const colSpan = cols.length + 2

  const cell = (row: CuRow<Candidate>, c: Col) => {
    const on = activeId === row.id && activeKey === c.key
    const isEditing = editing === row.id && c.key === 'name'
    return (
      <td
        key={c.key}
        role="gridcell"
        data-cell={`${row.id}-${c.key}`}
        data-part={c.part}
        data-selected={on ? '' : undefined}
        aria-selected={on}
        tabIndex={on && !isEditing ? 0 : -1}
        onClick={() => {
          if (isEditing) return
          if (on && c.key === 'name') startEdit(row.id)
          else focusCell(row.id, c.key)
        }}
        onDoubleClick={() => c.key === 'name' && startEdit(row.id)}
        className={cx(
          'border-e border-b border-line px-2 align-middle outline-none data-selected:bg-accent-soft data-selected:ring-2 data-selected:ring-inset data-selected:ring-accent',
          isEditing && 'px-1',
          c.show,
          c.end && 'text-right',
        )}
      >
        {isEditing ? (
          <Input
            aria-label="Candidate name"
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.currentTarget.value)}
            onBlur={() => stopEdit(true, false)}
            onKeyDown={(e) => {
              e.stopPropagation()
              if (e.key === 'Enter') {
                e.preventDefault()
                stopEdit(true, true)
              } else if (e.key === 'Escape') {
                e.preventDefault()
                stopEdit(false, true)
              }
            }}
            className="h-7 w-full text-sm"
          />
        ) : (
          <div className={cx('flex min-w-0 items-center', c.end && 'justify-end')}>{c.render(row.original)}</div>
        )}
      </td>
    )
  }

  let n = 0
  return (
    <CuRoot className="relative flex flex-col">
      <CuLocation view="table" />
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2">
          <span className="me-auto text-xs text-ink-3 tabular-nums" aria-live="polite">
            {table.getFilteredRowModel().rows.length} of {data.length}
          </span>
          <span className="hidden @md:contents">
            <Input
              aria-label="Search candidates"
              placeholder="Search…"
              value={query}
              onChange={(e) => table.getColumn('name')!.setFilterValue(e.currentTarget.value || undefined)}
              className="h-7 w-40 text-xs"
            />
          </span>
          <Menu>
            <MenuTrigger aria-label={statusOn.length ? `Filter, ${statusOn.length} active` : 'Filter'} className={btn('ghost', 'sm', statusOn.length ? 'bg-accent-soft text-ink' : '')}>
              <I name="filter" size={14} />
              <span className="hidden @lg:inline">Filter{statusOn.length ? ` · ${statusOn.length}` : ''}</span>
              {statusOn.length > 0 && <span className="tabular-nums @lg:hidden">{statusOn.length}</span>}
            </MenuTrigger>
            <MenuContent className="min-w-48">
              {STATUSES.map((s) => (
                <MenuCheckboxItem key={s.name} value={s.name} checked={statusOn.includes(s.name)} closeOnSelect={false} onCheckedChange={(on) => setStatusFilter(s.name, on)}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  <span className="me-auto">{s.name}</span>
                  <span className="text-xs tabular-nums text-ink-3">{data.filter((r) => r.status === s.name).length}</span>
                </MenuCheckboxItem>
              ))}
              {statusOn.length > 0 && (
                <>
                  <MenuSeparator />
                  <MenuItem value="clear" onSelect={() => table.getColumn('status')!.setFilterValue(undefined)}>
                    <I name="x" size={14} />
                    Clear filters
                  </MenuItem>
                </>
              )}
            </MenuContent>
          </Menu>
          <Btn
            size="sm"
            variant="ghost"
            icon="layers"
            aria-label="Group by status"
            aria-pressed={grouped}
            onClick={() => {
              setGrouped((g) => !g)
              setExpanded(true)
            }}
            className={grouped ? 'bg-accent-soft text-ink' : undefined}
          >
            <span className="hidden @lg:inline">Group</span>
          </Btn>
          <Menu>
            <MenuTrigger aria-label={hidden.length ? `Columns, ${hidden.length} hidden` : 'Columns'} className={btn('ghost', 'sm')}>
              <I name="sliders" size={14} />
              <span className="hidden @lg:inline">Columns{hidden.length ? ` · ${hidden.length} hidden` : ''}</span>
            </MenuTrigger>
            <MenuContent className="min-w-44">
              {COLS.slice(1).map((c) => (
                <MenuCheckboxItem key={c.key} value={c.key} checked={!hidden.includes(c.key)} closeOnSelect={false} onCheckedChange={(on) => showCol(c.key, on)}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  {c.label}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <table ref={grid} role="grid" aria-label="Candidates" aria-multiselectable="true" onKeyDown={onKey} className="w-full table-fixed border-collapse text-sm">
            <thead className="sticky top-0 z-10 bg-surface">
              <tr className="h-8 text-left text-xs font-medium text-ink-2">
                <th scope="col" className="w-10 border-e border-b border-line p-0 font-medium">
                  <span className="grid place-items-center">
                    <CuCheck
                      label="Select all shown candidates"
                      checked={allChecked}
                      onChange={(on) =>
                        table.setRowSelection((s) =>
                          setIds(
                            s,
                            list.map((r) => r.id),
                            on,
                          ),
                        )
                      }
                    />
                  </span>
                </th>
                {cols.map((c) => {
                  const column = table.getColumn(c.key)!
                  return (
                    <th key={c.key} scope="col" aria-sort={ariaSort(column)} className={cx('border-e border-b border-line px-2 font-medium', c.w, c.show)}>
                      <span className={cx('flex', c.end && 'justify-end')}>
                        <CuSortButton column={column} end={c.end}>
                          {c.label}
                        </CuSortButton>
                      </span>
                    </th>
                  )
                })}
                <th scope="col" className="w-10 border-b border-line p-0 text-center">
                  <Menu>
                    <MenuTrigger
                      data-part="Add column"
                      aria-label="Add column"
                      className="inline-flex size-7 min-h-0 min-w-0 items-center justify-center rounded-(--radius-sm) border border-transparent bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink"
                    >
                      <I name="plus" size={14} />
                    </MenuTrigger>
                    <MenuContent className="min-w-44">
                      {hidden.length ? (
                        COLS.filter((c) => hidden.includes(c.key)).map((c) => (
                          <MenuItem key={c.key} value={c.key} onSelect={() => showCol(c.key, true)}>
                            <I name="plus" size={14} />
                            {c.label}
                          </MenuItem>
                        ))
                      ) : (
                        <MenuItem value="none" disabled>
                          All fields shown
                        </MenuItem>
                      )}
                    </MenuContent>
                  </Menu>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 && (
                <tr className="h-24">
                  <td colSpan={colSpan} className="border-b border-line px-2 text-center text-ink-2">
                    <div className="flex flex-col items-center gap-2">
                      No candidates match these filters.
                      <Btn size="sm" variant="outline" onClick={clearAll}>
                        Clear filters
                      </Btn>
                    </div>
                  </td>
                </tr>
              )}
              {display.map((row) => {
                if (row.getIsGrouped()) {
                  const open = row.getIsExpanded()
                  const name = row.groupingValue as StatusName
                  return (
                    <tr key={row.id} className="h-9 bg-muted">
                      <td className="border-e border-b border-line p-0">
                        <span className="grid place-items-center">
                          <CuCheck
                            label={`Select all ${name}`}
                            checked={groupChecked(row)}
                            onChange={(on) =>
                              table.setRowSelection((s) =>
                                setIds(
                                  s,
                                  row.subRows.map((r) => r.id),
                                  on,
                                ),
                              )
                            }
                          />
                        </span>
                      </td>
                      <td colSpan={colSpan - 1} className="border-b border-line px-1">
                        <Button
                          aria-expanded={open}
                          aria-label={`${name}, ${row.subRows.length} candidates`}
                          onClick={() => row.toggleExpanded()}
                          className="flex h-7 items-center gap-1.5 rounded-(--radius-sm) border-0 bg-transparent px-1 text-ink-3 hover:bg-surface"
                        >
                          <I name="chevronRight" size={14} className={cx('transition-transform', open && 'rotate-90')} />
                          <StatusPill name={name} count={row.subRows.length} />
                        </Button>
                      </td>
                    </tr>
                  )
                }
                n += 1
                const picked = row.getIsSelected()
                return (
                  <tr key={row.id} data-selected={picked ? '' : undefined} aria-selected={picked} className="group/r h-9 data-selected:bg-accent-soft/40">
                    <td data-part="Row number" className="border-e border-b border-line p-0 text-center text-xs tabular-nums text-ink-3">
                      <span className="grid place-items-center">
                        <span className={cx('col-start-1 row-start-1', 'group-hover/r:invisible group-focus-within/r:invisible', picked && 'invisible')}>{n}</span>
                        <CuCheck
                          label={`Select ${row.original.name}`}
                          checked={picked}
                          onChange={(on) => row.toggleSelected(on)}
                          className={cx('col-start-1 row-start-1', !picked && 'opacity-0 group-hover/r:opacity-100 group-focus-within/r:opacity-100 focus-visible:opacity-100')}
                        />
                      </span>
                    </td>
                    {cols.map((c) => cell(row, c))}
                    <td className="border-b border-line" />
                  </tr>
                )
              })}
              <tr className="h-9">
                <td colSpan={colSpan} className="border-b border-line px-1">
                  <Btn data-part="Add row" size="sm" variant="ghost" icon="plus" onClick={addRow}>
                    New row
                  </Btn>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <CuBulkBar count={selectedIds.length} noun="candidate" onClear={() => table.resetRowSelection()}>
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
    </CuRoot>
  )
}
