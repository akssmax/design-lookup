/**
 * useExampleTable: the shared table engine for live examples. TanStack Table (v9, headless) owns the state and the row
 * models: sorting, header filters, global search, pagination, row selection, column visibility, column sizing and
 * expanding. Rows live in React state, so examples can add, edit and remove them, with one undo. Rendering stays with
 * ui-sdk parts in DataTable.tsx (or the example's own markup).
 *
 * Only example chunks import this file, so TanStack Table never lands in route or shell code.
 */
import { useEffect, useMemo, useState } from 'react'
import {
  columnFilteringFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  functionalUpdate,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import type {
  ColumnDef,
  ColumnFiltersState,
  ColumnSizingState,
  ColumnVisibilityState,
  ExpandedState,
  PaginationState,
  RowSelectionState,
  SortingState,
} from '@tanstack/react-table'
import type { Row } from '../data-table/rows'

export type Sort = { key: string; dir: 'ascending' | 'descending' } | null
export type Filters = Record<string, string[]>

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const num = (v: unknown) => (typeof v === 'number' ? v : Number(String(v).replace(/[$,%\s]|days|GB|vCPU|yrs/g, '')))
/** "Mar 4", "Mar 4, 2026" or "3/12/2027" as a sortable number; anything else is not a date. */
const date = (v: unknown) => {
  const s = String(v)
  let m = /^([A-Z][a-z]{2}) (\d{1,2})(?:, (\d{4}))?$/.exec(s)
  if (m && MONTHS.includes(m[1])) return Number(m[3] ?? 0) * 10000 + MONTHS.indexOf(m[1]) * 100 + Number(m[2])
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s)
  return m ? Number(m[3]) * 10000 + Number(m[1]) * 100 + Number(m[2]) : NaN
}
/** Numbers, money and sizes compare as numbers, short dates as dates, the rest as text. */
export function compare(a: unknown, b: unknown) {
  for (const f of [num, date]) {
    const x = f(a)
    const y = f(b)
    if (Number.isFinite(x) && Number.isFinite(y)) return x - y
  }
  return String(a ?? '').localeCompare(String(b ?? ''))
}

/** One feature registry for every example table: stable at module scope, as TanStack asks. */
const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  columnVisibilityFeature,
  columnSizingFeature,
  columnResizingFeature,
  rowExpandingFeature,
})
type Def = ColumnDef<typeof features, Row>

/** Header filter: the cell's value is one of the chosen values. */
const oneOf = (row: { getValue: (id: string) => unknown }, id: string, chosen: string[]) => !chosen?.length || chosen.includes(String(row.getValue(id)))
/** Search: the text appears in the cell, ignoring case. */
const contains = (row: { getValue: (id: string) => unknown }, id: string, q: string) =>
  String(row.getValue(id) ?? '')
    .toLowerCase()
    .includes(String(q).trim().toLowerCase())
const byValue = (a: { getValue: (id: string) => unknown }, b: { getValue: (id: string) => unknown }, id: string) => compare(a.getValue(id), b.getValue(id))

/** A column the engine knows about. `width` in px is the starting size for resizing. */
export type EngineColumn = { key: string; label?: string; width?: number }

export type TableOptions = {
  /** the columns; when omitted, every field of the first row */
  columns?: EngineColumn[]
  /** keys the search looks in; all columns when omitted */
  searchKeys?: string[]
  sort?: Sort
  filter?: Filters
  /** search text at first */
  query?: string
  /** rows per page; omit for no paging */
  pageSize?: number
  /** rows with the same value stay together, in first-seen order */
  groupBy?: string
  /** a filter kept outside the table (tabs, chips, a list view); keep it stable with useCallback */
  where?: (row: Row) => boolean
}

const toSorting = (s: Sort): SortingState => (s ? [{ id: s.key, desc: s.dir === 'descending' }] : [])
const toFilters = (f: Filters): ColumnFiltersState => Object.entries(f).flatMap(([id, value]) => (value.length ? [{ id, value }] : []))

/**
 * Search, header filters, sort, paging, selection, visibility, sizing and edits over rows held in memory.
 * Removing rows keeps them for one undo. New `rows` from the caller replace the data.
 */
export function useExampleTable(rows: Row[], opts: TableOptions = {}) {
  const [data, setData] = useState(rows)
  const [removed, setRemoved] = useState<{ row: Row; index: number }[] | null>(null)
  const [sorting, setSorting] = useState<SortingState>(toSorting(opts.sort ?? null))
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(toFilters(opts.filter ?? {}))
  const [globalFilter, setGlobalFilter] = useState(opts.query ?? '')
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: opts.pageSize || 1e6 })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({})
  const [expanded, setExpanded] = useState<ExpandedState>({})
  useEffect(() => {
    setData(rows)
    setRowSelection({})
    setRemoved(null)
  }, [rows])

  /** inline edit of one cell; also on the table as `meta.updateData`, the TanStack convention */
  const updateData = (rowId: string, key: string, value: string | number) => setData((d) => d.map((r) => (r.id === rowId ? { ...r, [key]: value } : r)))

  const where = opts.where
  const source = useMemo(() => (where ? data.filter(where) : data), [data, where])

  // Columns change only when their keys or widths do, so the row models are not rebuilt on every render.
  const sig = (opts.columns ?? Object.keys(rows[0] ?? {}).filter((k) => k !== 'id').map((key) => ({ key }) as EngineColumn))
    .map((c) => `${c.key}~${c.width ?? ''}`)
    .join('|')
  const searchSig = (opts.searchKeys ?? []).join('|')
  const columns = useMemo<Def[]>(
    () =>
      sig.split('|').map((s) => {
        const [key, width] = s.split('~')
        return { id: key, accessorFn: (r: Row) => r[key], header: key, size: width ? Number(width) : 160, minSize: 64, maxSize: 640, filterFn: oneOf, sortFn: byValue }
      }),
    [sig],
  )

  const table = useTable({
    features,
    columns,
    data: source,
    getRowId: (r: Row) => r.id,
    state: { sorting, columnFilters, globalFilter, pagination, rowSelection, columnVisibility, columnSizing, expanded },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnSizingChange: setColumnSizing,
    onExpandedChange: setExpanded,
    globalFilterFn: contains,
    getColumnCanGlobalFilter: (c: { id: string }) => !searchSig || searchSig.split('|').includes(c.id),
    getRowCanExpand: () => true,
    enableMultiSort: false,
    columnResizeMode: 'onChange',
    autoResetPageIndex: false,
    meta: { updateData },
  })

  // Back to page 1 when the result changes shape.
  useEffect(() => setPagination((p) => ({ ...p, pageIndex: 0 })), [globalFilter, columnFilters, pagination.pageSize, rows, where])

  const groupBy = opts.groupBy
  const prePage = table.getPrePaginatedRowModel().rows
  const shown = useMemo(() => {
    const r = prePage.map((x) => x.original)
    if (!groupBy) return r
    const order = [...new Set(r.map((row) => String(row[groupBy])))]
    return [...r].sort((a, b) => order.indexOf(String(a[groupBy])) - order.indexOf(String(b[groupBy])))
  }, [prePage, groupBy])

  const size = opts.pageSize ? pagination.pageSize : 0
  const pages = size ? Math.max(1, table.getPageCount()) : 1
  const page = Math.min(pagination.pageIndex + 1, pages)
  // TanStack slices the page; grouped tables (never paged here) keep their group order.
  const pageRows = table.getRowModel().rows
  const paged = useMemo(() => (groupBy || !size ? shown : pageRows.map((x) => x.original)), [groupBy, size, shown, pageRows])
  const range: [number, number] = [shown.length ? (page - 1) * (size || shown.length) + 1 : 0, size ? Math.min(page * size, shown.length) : shown.length]

  const filters: Filters = Object.fromEntries(columnFilters.map((f) => [f.id, f.value as string[]]))
  const filterCount = columnFilters.reduce((n, f) => n + (f.value as string[]).length, 0)
  const ids = new Set(data.map((r) => r.id))
  const selected = Object.keys(rowSelection).filter((id) => rowSelection[id] && ids.has(id))
  const s = sorting[0]
  const setSel = (v: string[] | ((s: string[]) => string[])) => setRowSelection((cur) => Object.fromEntries(functionalUpdate(v, Object.keys(cur).filter((k) => cur[k])).map((id) => [id, true])))

  return {
    /** the TanStack table, for anything not wrapped here */
    table,
    data,
    setData,
    updateData,
    query: globalFilter,
    setQuery: (q: string) => setGlobalFilter(q),
    sort: (s ? { key: s.id, dir: s.desc ? 'descending' : 'ascending' } : null) as Sort,
    setSort: (next: Sort) => setSorting(toSorting(next)),
    /** header click: ascending, then descending, then off */
    toggleSort: (key: string) => setSorting((cur) => (cur[0]?.id !== key ? [{ id: key, desc: false }] : cur[0].desc ? [] : [{ id: key, desc: true }])),
    filters,
    setFilter: (key: string, values: string[]) => setColumnFilters((f) => toFilters({ ...Object.fromEntries(f.map((x) => [x.id, x.value as string[]])), [key]: values })),
    toggleFilter: (key: string, value: string, on: boolean) =>
      setColumnFilters((f) => {
        const cur = Object.fromEntries(f.map((x) => [x.id, x.value as string[]]))
        const list = cur[key] ?? []
        return toFilters({ ...cur, [key]: on ? [...list.filter((x) => x !== value), value] : list.filter((x) => x !== value) })
      }),
    /** header filter values chosen, plus one for a search */
    activeCount: filterCount + (globalFilter.trim() ? 1 : 0),
    clearAll: () => {
      setColumnFilters([])
      setGlobalFilter('')
    },
    page,
    setPage: (n: number) => setPagination((p) => ({ ...p, pageIndex: n - 1 })),
    size,
    setSize: (n: number) => setPagination({ pageIndex: 0, pageSize: n }),
    pages,
    range,
    shown,
    paged,
    selected,
    setSelected: setSel,
    toggleSelect: (id: string) => setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])),
    /** columns hidden with the visibility feature */
    hidden: Object.keys(columnVisibility).filter((k) => columnVisibility[k] === false),
    setColumnVisible: (key: string, on: boolean) => setColumnVisibility((v) => ({ ...v, [key]: on })),
    /** resized widths in px, by column key */
    widths: columnSizing,
    setWidth: (key: string, px: number) => setColumnSizing((w) => ({ ...w, [key]: Math.round(Math.min(Math.max(px, 64), 640)) })),
    /** TanStack's drag handler for a column's resize handle (mouse and touch) */
    resizeHandler: (key: string) => table.getFlatHeaders().find((h) => h.column.id === key)?.getResizeHandler(),
    isOpen: (id: string) => expanded === true || !!(expanded as Record<string, boolean>)[id],
    toggleOpen: (id: string) => setExpanded((e) => ({ ...(e === true ? {} : e), [id]: !(e !== true && e[id]) })),
    setOpen: (list: string[]) => setExpanded(Object.fromEntries(list.map((id) => [id, true]))),
    /** patch rows by id; the patch can be a function of the row */
    update: (which: string[], patch: Partial<Row> | ((row: Row) => Partial<Row>)) =>
      setData((d) => d.map((row) => (which.includes(row.id) ? ({ ...row, ...(typeof patch === 'function' ? patch(row) : patch) } as Row) : row))),
    add: (row: Row, index = 0) => setData((d) => [...d.slice(0, index), row, ...d.slice(index)]),
    /** removes rows and keeps them for undo; returns how many went */
    remove: (which: string[]) => {
      const gone = data.flatMap((row, index) => (which.includes(row.id) ? [{ row, index }] : []))
      setData((d) => d.filter((row) => !which.includes(row.id)))
      setSel((cur) => cur.filter((id) => !which.includes(id)))
      setRemoved(gone)
      return gone.length
    },
    canUndo: !!removed?.length,
    undo: () => {
      if (!removed) return
      setData((d) => {
        const next = [...d]
        for (const { row, index } of removed) next.splice(Math.min(index, next.length), 0, row)
        return next
      })
      setRemoved(null)
    },
    /** back to the rows the caller passed */
    reset: () => {
      setData(rows)
      setRowSelection({})
      setRemoved(null)
    },
  }
}
export type Table = ReturnType<typeof useExampleTable>

/** Downloads rows as a CSV file. */
export function downloadCsv(name: string, rows: Row[], columns: { key: string; label: string }[]) {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const csv = [columns.map((c) => esc(c.label)).join(','), ...rows.map((r) => columns.map((c) => esc(r[c.key])).join(','))].join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}
