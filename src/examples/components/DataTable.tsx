/**
 * DataTable: the one ui-sdk table behind every data-table example and the results under every filters example.
 * A native <table> (so screen readers get rows, columns and headers) with ui-sdk parts: Checkbox for row selection,
 * Menu for header filters and row menus, Toolbar for actions, Input for search and inline edits, Pagination and
 * Select for paging. The spreadsheet style uses a small grid primitive built on createGridFocus: one Tab stop,
 * arrow keys between cells, Enter to edit. Skins set the --dt-* tokens; the layout follows its own width.
 */
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { byCell, createGridFocus, definePrimitive, selects } from '@ui-sdk/core'
import type { GridCell } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/react/primitive'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { Btn, I, Tip, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { downloadCsv, useExampleTable } from './useExampleTable'
import type { Sort, Table } from './useExampleTable'
import type { Row } from '../data-table/rows'
import '../skins/_base.css'

export type { Row, Sort }
export type Mode = 'wide' | 'medium' | 'compact'

export type Col = {
  key: string
  label: string
  /** CSS width; frozen columns need one */
  width?: string
  align?: 'end'
  sort?: boolean
  /** stays put while the rest scrolls sideways */
  freeze?: 'start' | 'end'
  /** editable in place: a pencil button, or Enter in the grid style */
  edit?: boolean
  /** read only, marked with a lock */
  lock?: boolean
  /** hidden at this width and narrower */
  hide?: 'medium' | 'compact'
  /** field-type glyph in the header (grid style) */
  icon?: IconName
  /** values for a header filter menu */
  filters?: string[]
  /** custom cell; the second argument acts on the table (update, remove, notify, edit) */
  cell?: (row: Row, t: TableApi) => ReactNode
  /** the row's name: the link in linked tables, and the label for its checkbox */
  primary?: boolean
  /** summary bar value for the shown rows */
  total?: (rows: Row[]) => string
}

/**
 * A toolbar action. Clicks and menu items go to DataTable's `onAction`. Built in: `kind: 'columns'` is a show/hide
 * columns menu, `'export'` downloads the shown rows as CSV, `'refresh'` puts the original rows back.
 */
export type Action = { label: string; icon?: IconName; primary?: boolean; iconOnly?: boolean; menu?: string[]; kind?: 'columns' | 'export' | 'refresh' }

/** The table's state and actions, handed to `onAction`, custom cells, and `top` or `lead` when they are functions. */
export type TableApi = Table & {
  /** shows a short message in the corner; `undo` adds an Undo button for the last removal */
  notify: (text: string, undo?: boolean) => void
  /** opens the inline editor on one cell (needs `editor`) */
  edit: (rowId: string, key: string) => void
}
type Slot = ReactNode | ((t: TableApi) => ReactNode)

export type DataTableProps = {
  /** omit when nested in another skinned example */
  skin?: string
  /** names the table for screen readers */
  label: string
  columns: Col[]
  rows: Row[]
  /** Default, Selected, Expanded, Editing, Loading or Empty */
  state?: string
  title?: string
  description?: string
  /** rendered above the toolbar: status tabs, chips, a view bar */
  top?: Slot
  /** start of the toolbar, before search */
  lead?: Slot
  search?: string
  actions?: Action[]
  /** actions shown in place of the toolbar while rows are selected; Delete, Archive and Remove take the rows out, with undo */
  batch?: string[]
  /**
   * Runs toolbar actions, their menu items, batch actions (ids = the selection) and row menu items (ids = that row).
   * Return text to show it as a message. Delete, Archive and Remove are built in and never reach it.
   */
  onAction?: (action: string, ids: string[], t: TableApi) => string | void
  /** what one row is called in messages, e.g. ['server', 'servers'] */
  noun?: [string, string]
  /** sorted like this at first */
  initialSort?: Sort
  /** an extra narrow header cell after the last column, e.g. Airtable's "+" that adds a field */
  headEnd?: ReactNode
  /** a last row inside the scroll, after the records, e.g. an "Add record" row */
  tail?: ReactNode
  /** how sortable headers show their state: one arrow (default), or two stacked carets, both always visible */
  sortIcon?: 'arrow' | 'carets'
  /** a filter kept outside the table (tabs, chips, a list view), so edits and removals survive it; keep it stable */
  where?: (row: Row) => boolean
  /** filters kept outside the table (chips, tabs): counted in the filter summary and cleared by Clear all */
  outerFilters?: { count: number; clear: () => void }
  /** column widths can be dragged, or changed with the arrow keys on the handle */
  resize?: boolean
  /** a colour stripe at the start of each row (with `numbers`) */
  rowTone?: (row: Row) => 'neutral' | 'success' | 'warning' | 'critical' | 'info' | undefined
  select?: boolean
  expand?: (row: Row) => ReactNode
  pageSize?: number
  /** search, actions, lead and the batch bar: pass DataTableToolbar when any of them is set */
  toolbar?: ToolbarPart
  /** inline editing for `edit` columns, with a save bar: pass DataTableEditor */
  editor?: EditorParts
  /** header filter menus for columns with `filters`: pass DataTableColumnFilter */
  colFilter?: ColFilterPart
  /** paging footer: PagerNumbered, PagerSimple or PagerRange (omit for no paging) */
  pager?: PagerPart
  sizes?: number[]
  rowMenu?: string[]
  /** the primary cell is a link, and a click anywhere on the row follows it */
  rowLink?: boolean
  /** below 640px rows become a stacked list: pass DataTableStack */
  stack?: StackPart
  groupBy?: string
  summary?: boolean
  /** spreadsheet style, one Tab stop and arrows between cells: pass DataTableSheet */
  grid?: SheetParts
  numbers?: boolean
  lines?: 'rows' | 'all'
  /** data-part for the whole block, e.g. "Results table" when it sits under filters */
  part?: string
  /** what an empty result says */
  empty?: string
  className?: string
}

/* ── Width ───────────────────────────────────────────────────────────── */

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1100)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(el.offsetWidth)
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const mode: Mode = w >= 900 ? 'wide' : w >= 640 ? 'medium' : 'compact'
  return [ref, mode] as const
}

const hidden = (c: Col, mode: Mode) => (c.hide === 'medium' && mode !== 'wide') || (c.hide === 'compact' && mode === 'compact')

/* ── Grid primitive (spreadsheet style) ──────────────────────────────── */

type SheetOptions = { rows?: number; cols?: number }
const sheet = definePrimitive({
  name: 'sheet-grid',
  options: { rows: 'number', cols: 'number' },
  state: (_options: SheetOptions): { active: GridCell | null } => ({ active: null }),
  api: (context) => ({
    grid: createGridFocus(context, { key: 'active', rows: () => context.options().rows ?? 0, cols: () => context.options().cols ?? 0 }),
  }),
  slots: (slot) => ({
    root: slot({ attrs: () => ({ role: 'grid' }) }),
    cell: slot<{ id: string; row: number; col: number }>({
      props: { id: 'string', row: 'number', col: 'number' },
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => ({
        role: 'gridcell',
        tabindex: api.grid.tabIndex(state, props),
        'data-active': api.grid.isActive(state, props) ? '' : undefined,
      }),
      on: {
        keydown: (event, { api }) => api.grid.keydown(event),
        pointerdown: (event, { api, props }) => api.grid.focus(props, { reason: 'item-press', event }),
      },
      bind: (el, { api, props }) => api.grid.bind(el, props),
    }),
  }),
})
export type SheetParts = {
  Root: (p: ComponentProps<'table'> & { rows: number; cols: number }) => ReactNode
  Cell: (p: ComponentProps<'td'> & { id: string; row: number; col: number }) => ReactNode
}
/** Optional part: the spreadsheet grid. Pass it as DataTable's `grid`. */
export const DataTableSheet = createParts(sheet, { root: 'table', cell: 'td' }) as unknown as SheetParts

/** A body cell: a grid cell in the spreadsheet style, a plain <td> otherwise. */
function Cell({ at, gridParts: Sheet, ...rest }: ComponentProps<'td'> & { at?: { row: number; col: number }; gridParts?: SheetParts }) {
  return at && Sheet ? <Sheet.Cell {...rest} id={`${at.row}:${at.col}`} row={at.row} col={at.col} /> : <td {...rest} />
}

/* ── Small parts ─────────────────────────────────────────────────────── */

/** Status pill. Tone colours come from the skin's --tone-* tokens. */
export function Tag({ tone = 'neutral', dot, children }: { tone?: 'neutral' | 'success' | 'warning' | 'critical' | 'info'; dot?: boolean; children: ReactNode }) {
  return (
    <span data-tone={tone} className="inline-flex h-5 items-center gap-1.5 rounded-(--tag-radius) px-2 text-xs font-medium whitespace-nowrap">
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

function Box({ label, value, parent }: { label: string; value?: string; parent?: boolean }) {
  return (
    // A flex wrapper centres the box on the row instead of on the text baseline.
    <span className="flex items-center">
      <Checkbox value={value} parent={parent} aria-label={label} data-dt-check="" className="group/box">
        <CheckboxIndicator>
          {/* Some rows on the page chosen: a dash, not a tick. design-lint-ignore aria state selector, not a size */}
          <I name="check" size={12} strokeWidth={2.5} className="group-aria-[checked=mixed]/box:hidden" />
          {/* design-lint-ignore aria state selector */}
          <I name="minus" size={12} strokeWidth={2.5} className="hidden group-aria-[checked=mixed]/box:block" />
        </CheckboxIndicator>
      </Checkbox>
    </span>
  )
}

/** Drag, or focus and press the arrow keys, to change a column's width. */
/** CSS width ("7.5rem", "120px") as px, for the engine's starting column size. */
const px = (w?: string) => (!w ? undefined : w.endsWith('rem') ? parseFloat(w) * 16 : w.endsWith('px') ? parseFloat(w) : undefined)

/** Drag (TanStack's resize handler, mouse and touch), or focus and press the arrow keys, to change a column's width. */
function ResizeHandle({ label, onDrag, onResize }: { label: string; onDrag?: (e: unknown) => void; onResize: (px: number) => void }) {
  const width = (el: HTMLElement) => (el.closest('th') as HTMLElement).getBoundingClientRect().width
  return (
    <span
      role="separator"
      aria-orientation="vertical"
      aria-label={`Resize ${label}`}
      tabIndex={0}
      data-part="Column resize handle"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => {
        e.stopPropagation()
        onDrag?.(e)
      }}
      onTouchStart={(e) => {
        e.stopPropagation()
        onDrag?.(e)
      }}
      onKeyDown={(e) => {
        const step = e.key === 'ArrowRight' ? 16 : e.key === 'ArrowLeft' ? -16 : 0
        if (!step) return
        e.preventDefault()
        e.stopPropagation()
        onResize(width(e.currentTarget) + step * (getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1))
      }}
      className="absolute inset-y-0 end-0 z-10 w-2 cursor-col-resize touch-none after:absolute after:inset-y-2 after:end-0 after:w-0.5 after:rounded-full hover:after:bg-(--accent) focus-visible:after:bg-(--accent) focus-visible:outline-none"
    />
  )
}

/* ── Table ───────────────────────────────────────────────────────────── */

export function DataTable(p: DataTableProps) {
  const { state, pageSize: initialSize = 10, pager, groupBy } = p
  const [ref, mode] = useWidth()

  // TanStack Table (through useExampleTable) owns sorting, filters, search, paging, selection, visibility, sizing and expanding.
  const searchKeys = useMemo(() => p.columns.map((c) => c.key), [p.columns])
  const engineCols = useMemo(() => p.columns.map((c) => ({ key: c.key, width: px(c.width) })), [p.columns])
  const t0 = useExampleTable(p.rows, { columns: engineCols, searchKeys, sort: p.initialSort, pageSize: pager ? initialSize : undefined, groupBy, where: p.where })
  const { query, sort, shown, paged, selected, setSelected, page, size, hidden: hiddenCols, widths } = t0
  // Hidden columns drop out; resized columns take their new width.
  const columns = useMemo(
    () => p.columns.filter((c) => !hiddenCols.includes(c.key)).map((c) => (widths[c.key] ? { ...c, width: `${widths[c.key]}px` } : c)),
    [p.columns, hiddenCols, widths],
  )
  const primary = columns.find((c) => c.primary) ?? columns[0]
  const [edits, setEdits] = useState<Record<string, string>>({})
  const [editing, setEditing] = useState<string | null>(null)
  const [folded, setFolded] = useState<string[]>([])
  const [notice, setNotice] = useState<{ text: string; undo?: boolean } | null>(null)

  const t: TableApi = {
    ...t0,
    notify: (text, undo) => setNotice({ text, undo }),
    edit: (rowId, key) => setEditing(`${rowId}:${key}`),
  }
  const [one, many] = p.noun ?? ['row', 'rows']
  const count = (n: number) => `${n} ${n === 1 ? one : many}`

  const filterCount = Object.values(t.filters).reduce((n, v) => n + v.length, 0) + (p.outerFilters?.count ?? 0)
  const clearAll = () => {
    t.clearAll()
    p.outerFilters?.clear()
  }

  /** Batch actions, toolbar actions and row menu items all land here. */
  const run = (label: string, ids: string[], kind?: Action['kind']) => {
    const verb = /^(Delete|Archive|Remove)\b/i.exec(label)?.[1]
    if (verb && ids.length) {
      const n = t.remove(ids)
      return setNotice({ text: `${count(n)} ${verb.toLowerCase().replace(/e?$/, 'ed')}`, undo: true })
    }
    if (kind === 'export' || /^Export\b/.test(label)) {
      const list = ids.length ? shown.filter((r) => ids.includes(r.id)) : shown
      downloadCsv(`${p.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`, list, columns.filter((c) => list[0] && c.key in list[0]))
      return setNotice({ text: `Exported ${count(list.length)} as CSV` })
    }
    if (kind === 'refresh') {
      t.reset()
      setEdits({})
      return setNotice({ text: 'Up to date' })
    }
    const text = p.onAction?.(label, ids, t)
    if (text) setNotice({ text })
  }

  // The `state` prop picks what the example shows first.
  useEffect(() => {
    setSelected(state === 'Selected' ? paged.slice(0, 2).map((r) => r.id) : [])
    t0.setOpen(state === 'Expanded' && paged[0] ? [paged[0].id] : [])
    const ec = columns.find((c) => c.edit)
    setEdits(state === 'Editing' && ec && paged[0] ? { [`${paged[0].id}:${ec.key}`]: ec.key === 'stage' ? 'Negotiation' : String(paged[0][ec.key]) } : {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const loading = state === 'Loading'
  const rows = state === 'Empty' ? [] : paged
  // On phones only the first frozen column stays put; more would fill the screen.
  const firstFrozen = columns.find((c) => c.freeze === 'start')?.key
  const cols = columns.filter((c) => !hidden(c, mode)).map((c) => (mode === 'compact' && c.freeze && c.key !== firstFrozen ? { ...c, freeze: undefined } : c))
  const stacked = p.stack && mode === 'compact'
  const value = (row: Row, key: string) => edits[`${row.id}:${key}`] ?? row[key]

  // Frozen columns: the leading extras (expand, checkbox, row number) freeze with them.
  const frozen = cols.some((c) => c.freeze === 'start')
  const lead: { key: string; width: string }[] = [
    ...(p.numbers ? [{ key: '#', width: '3.5rem' }] : []),
    ...(p.expand ? [{ key: '>', width: '2.75rem' }] : []),
    ...(p.select ? [{ key: '✓', width: '3rem' }] : []),
  ]
  const offsets: Record<string, string> = {}
  {
    let acc: string[] = []
    for (const l of lead) {
      offsets[l.key] = acc.length ? `calc(${acc.join(' + ')})` : '0px'
      acc = [...acc, l.width]
    }
    for (const c of cols.filter((x) => x.freeze === 'start')) {
      offsets[c.key] = acc.length ? `calc(${acc.join(' + ')})` : '0px'
      acc = [...acc, c.width ?? '10rem']
    }
  }
  const lastStart = [...cols].reverse().find((c) => c.freeze === 'start')?.key
  const stick = (key: string, c?: Col): { style?: CSSProperties; part?: string; edge?: boolean } => {
    if (c?.freeze === 'end') return { style: { position: 'sticky', insetInlineEnd: 0, width: c.width, minWidth: c.width }, part: 'Fixed action column', edge: true }
    if (frozen && key in offsets)
      return { style: { position: 'sticky', insetInlineStart: offsets[key], width: c?.width, minWidth: c?.width }, part: c ? 'Frozen columns' : undefined, edge: key === lastStart }
    return { style: c?.width ? { width: c.width, minWidth: c.width } : undefined, part: frozen && c ? 'Scrolling columns' : undefined }
  }

  // Which ends of the scroll the table is at, for the fixed columns' shadows.
  const frozenAny = frozen || cols.some((c) => c.freeze === 'end')
  const edgeRef = useRef<HTMLDivElement>(null)
  const edges = (el: HTMLElement) => {
    el.toggleAttribute('data-at-start', el.scrollLeft <= 1)
    el.toggleAttribute('data-at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
  }
  useEffect(() => {
    const el = edgeRef.current
    if (!el) return
    edges(el)
    const ro = new ResizeObserver(() => edges(el))
    ro.observe(el)
    return () => ro.disconnect()
  })

  const wasActive = useRef(false)
  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  // After an edit, focus goes back to the cell (grid style) or to its pencil, which exists again only after the re-render.
  const refocus = (cell?: HTMLElement | null) => requestAnimationFrame(() => (p.grid ? cell : cell?.querySelector<HTMLElement>('[data-dt-pencil]'))?.focus())
  const commit = (id: string, v: string, cell?: HTMLElement | null) => {
    const [rowId, key] = id.split(':')
    if (p.grid) t.updateData(rowId, key, v)
    else setEdits((e) => ({ ...e, [id]: v }))
    setEditing(null)
    refocus(cell)
  }
  const editCount = Object.keys(edits).length

  /* Cells */
  const content = (row: Row, c: Col) => {
    const id = `${row.id}:${c.key}`
    const Ed = p.editor
    if (Ed && editing === id)
      return (
        <Ed.Field
          label={`${c.label} for ${row[primary.key]}`}
          value={String(value(row, c.key))}
          onCommit={(v, cell) => commit(id, v, cell)}
          onCancel={(cell) => {
            setEditing(null)
            refocus(cell)
          }}
        />
      )
    const shownValue = c.cell ? c.cell({ ...row, [c.key]: value(row, c.key) }, t) : value(row, c.key)
    if (c.primary && p.rowLink)
      return (
        <a href="#" onClick={prevent} data-part="Row click target" data-dt-target="" className="font-semibold text-(--dt-link) hover:underline focus-visible:underline">
          {shownValue}
        </a>
      )
    if (c.lock)
      return (
        <span data-part="Locked cell" className="flex items-center justify-between gap-2">
          <span className="truncate">{shownValue}</span>
          <I name="lock" size={14} aria-label="Read only" role="img" className="shrink-0 text-(--ink-3)" />
        </span>
      )
    if (Ed && c.edit && !p.grid)
      return (
        <Ed.Pencil label={`Edit ${c.label}: ${row[primary.key]}`} onEdit={() => setEditing(id)}>
          {shownValue}
        </Ed.Pencil>
      )
    return <span className="block truncate">{shownValue}</span>
  }

  const emptyNote = (
    <span className="flex flex-col items-center gap-3">
      {p.empty ?? 'No results. Try other filters or a different search.'}
      {(filterCount > 0 || query.trim()) && state !== 'Empty' && (
        <Btn size="sm" onClick={clearAll}>
          {filterCount ? 'Clear filters' : 'Clear search'}
        </Btn>
      )}
    </span>
  )

  /* Header */
  const header = (
    <thead className="bg-(--dt-head-bg)">
      <tr data-part="Column headers" className="h-(--dt-head)">
        {p.numbers && (
          <th scope="col" style={stick('#').style} className="z-20 w-14 border-b border-(--dt-line) bg-(--dt-head-bg)">
            <span className="sr-only">Row</span>
          </th>
        )}
        {p.expand && (
          <th scope="col" style={stick('>').style} className="z-20 w-11 border-b border-(--dt-line) bg-(--dt-head-bg)">
            <span className="sr-only">Details</span>
          </th>
        )}
        {p.select && (
          <th scope="col" data-part="Row selection" style={stick('✓').style} className="z-20 w-12 border-b border-(--dt-line) bg-(--dt-head-bg) px-(--dt-pad)">
            <Box label="Select all rows on this page" parent />
          </th>
        )}
        {cols.map((c) => {
          const s = stick(c.key, c)
          const dir = sort?.key === c.key ? sort.dir : undefined
          return (
            <th
              key={c.key}
              scope="col"
              aria-sort={dir}
              data-part={s.part}
              data-dt-edge={s.edge ? (c.freeze === 'end' ? 'end' : 'start') : undefined}
              style={s.style}
              className={cx(
                'top-0 border-b border-(--dt-line) bg-(--dt-head-bg) px-(--dt-pad) text-start text-(length:--dt-head-font) font-(--dt-head-weight) whitespace-nowrap text-(--dt-head-ink)',
                s.style?.position ? 'z-20' : 'relative z-10',
                p.lines === 'all' && 'border-e',
                c.align === 'end' && 'text-end',
              )}
            >
              {p.resize && <ResizeHandle label={c.label} onDrag={t.resizeHandler(c.key)} onResize={(n) => t.setWidth(c.key, n)} />}
              <span className={cx('flex items-center gap-1', c.align === 'end' && 'justify-end')}>
                {c.icon && <I name={c.icon} size={14} className="text-(--ink-3)" />}
                {c.sort ? (
                  <button
                    type="button"
                    data-nav-plain=""
                    data-dt-target=""
                    onClick={() => t.toggleSort(c.key)}
                    className="group/sort -mx-1 inline-flex! h-7! items-center gap-1 rounded-(--radius-sm) px-1! font-[inherit]! hover:bg-(--dt-hover)"
                  >
                    {c.label}
                    {p.sortIcon === 'carets' ? (
                      <span aria-hidden="true" className="flex flex-col text-(--ink-3)">
                        <I name="chevronUp" size={10} strokeWidth={2.5} className={cx('-mb-0.5', dir === 'ascending' && 'text-(--accent)')} />
                        <I name="chevronDown" size={10} strokeWidth={2.5} className={cx('-mt-0.5', dir === 'descending' && 'text-(--accent)')} />
                      </span>
                    ) : (
                      <I
                        name={dir === 'descending' ? 'arrowDown' : 'arrowUp'}
                        size={14}
                        className={cx(dir ? 'text-(--ink)' : 'text-(--ink-3) opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100')}
                      />
                    )}
                  </button>
                ) : (
                  c.label
                )}
                {c.filters && p.colFilter && (
                  <p.colFilter
                    column={c}
                    chosen={t.filters[c.key] ?? []}
                    onToggle={(v, checked) => t.toggleFilter(c.key, v, checked)}
                  />
                )}
              </span>
            </th>
          )
        })}
        {p.rowMenu && (
          <th scope="col" className="w-12 border-b border-(--dt-line) bg-(--dt-head-bg)">
            <span className="sr-only">Actions</span>
          </th>
        )}
        {p.headEnd && (
          <th scope="col" data-part="Header end" className="w-10 border-b border-(--dt-line) bg-(--dt-head-bg) p-0">
            {p.headEnd}
          </th>
        )}
      </tr>
    </thead>
  )

  /* Body rows */
  const tailRow = p.tail && (
    <tr data-part="Table tail" className="h-(--dt-row)">
      <td colSpan={cols.length + lead.length + (p.rowMenu ? 1 : 0) + (p.headEnd ? 1 : 0)} className="border-b border-(--dt-line) bg-(--dt-cell) px-1">
        {p.tail}
      </td>
    </tr>
  )
  const colCount = cols.length + lead.length + (p.rowMenu ? 1 : 0) + (p.headEnd ? 1 : 0)
  let gridRow = -1
  const bodyRow = (row: Row, index: number) => {
    const sel = selected.includes(row.id)
    const isOpen = t.isOpen(row.id)
    gridRow += 1
    const r = gridRow
    const at = (col: number) => (p.grid ? { row: r, col } : undefined)
    const name = String(row[primary.key])
    return (
      <Fragment key={row.id}>
        <tr
          data-dt-row=""
          data-selected={sel || undefined}
          aria-selected={p.grid ? sel : undefined}
          onClick={
            p.rowLink
              ? (e) => {
                  if ((e.target as HTMLElement).closest('a,button,input,label,[data-slot=checkbox]')) return
                  ;(e.currentTarget.querySelector('[data-part="Row click target"]') as HTMLElement | null)?.click()
                }
              : undefined
          }
          className={cx('h-(--dt-row)', p.rowLink && 'cursor-pointer')}
        >
          {p.numbers && (
            <Cell
              at={at(0)}
              gridParts={p.grid}
              style={stick('#').style}
              data-part="Row selection"
              aria-label={`Row ${index + 1}${sel ? ', selected' : ''}`}
              onClick={() => setSelected((s) => toggle(s, row.id))}
              onKeyDown={(e: KeyboardEvent) => {
                if (e.key === ' ') {
                  e.preventDefault()
                  setSelected((s) => toggle(s, row.id))
                }
              }}
              className="z-10 cursor-pointer border-b border-(--dt-line) bg-(--dt-cell) px-2 text-xs whitespace-nowrap text-(--ink-3) tabular-nums"
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  data-dt-box=""
                  className={cx('grid size-4 place-items-center rounded-[3px] border', sel ? 'border-(--accent) bg-(--accent) text-(--accent-ink)' : 'border-(--line-strong)')}
                >
                  {sel && <I name="check" size={10} strokeWidth={3} />}
                </span>
                {index + 1}
                {p.rowTone?.(row) && (
                  <span data-tone={p.rowTone(row)} aria-hidden="true" className="ms-auto h-5 w-1 shrink-0 overflow-hidden rounded-full">
                    <span className="block size-full bg-current" />
                  </span>
                )}
              </span>
            </Cell>
          )}
          {p.expand && (
            <td style={stick('>').style} className="z-10 border-b border-(--dt-line) bg-(--dt-cell) ps-(--dt-pad)">
              <button
                type="button"
                data-nav-plain=""
                data-dt-target=""
                aria-expanded={isOpen}
                aria-controls={`${row.id}-more`}
                aria-label={`Details for ${name}`}
                onClick={() => t.toggleOpen(row.id)}
                className="grid size-7! place-items-center rounded-(--radius-sm) hover:bg-(--dt-hover)"
              >
                <I name={isOpen ? 'chevronDown' : 'chevronRight'} size={16} />
              </button>
            </td>
          )}
          {p.select && (
            <td data-part="Row selection" style={stick('✓').style} className="z-10 border-b border-(--dt-line) bg-(--dt-cell) px-(--dt-pad)">
              <Box label={`Select ${name}`} value={row.id} />
            </td>
          )}
          {cols.map((c, ci) => {
            const s = stick(c.key, c)
            const id = `${row.id}:${c.key}`
            const edited = id in edits
            return (
              <Cell
                key={c.key}
                at={at(ci + (p.numbers ? 1 : 0))}
                gridParts={p.grid}
                data-part={c.edit ? 'Inline edit cell' : s.part}
                data-dt-edge={s.edge ? (c.freeze === 'end' ? 'end' : 'start') : undefined}
                data-edited={edited || undefined}
                style={s.style}
                onDoubleClick={p.grid && p.editor && c.edit ? () => setEditing(id) : undefined}
                onPointerDownCapture={p.grid && c.edit ? (e: PointerEvent) => (wasActive.current = (e.currentTarget as HTMLElement).hasAttribute('data-active')) : undefined}
                onClick={p.grid && p.editor && c.edit ? () => wasActive.current && editing !== id && setEditing(id) : undefined}
                onKeyDown={
                  p.grid && p.editor && c.edit
                    ? (e: KeyboardEvent) => {
                        if ((e.key === 'Enter' || e.key === 'F2') && editing !== id) {
                          e.preventDefault()
                          setEditing(id)
                        }
                      }
                    : undefined
                }
                className={cx(
                  'border-b border-(--dt-line) bg-(--dt-cell) px-(--dt-pad) text-(length:--dt-font) whitespace-nowrap',
                  s.style?.position && 'z-10',
                  p.lines === 'all' && 'border-e',
                  c.align === 'end' && 'text-end tabular-nums',
                  c.primary ? 'text-(--ink)' : 'text-(--dt-ink)',
                  c.width ? 'max-w-0' : 'max-w-80',
                )}
              >
                {content(row, c)}
              </Cell>
            )
          })}
          {p.rowMenu && (
            <td data-part="Row overflow menu" className="border-b border-(--dt-line) bg-(--dt-cell) pe-2 text-end">
              <Menu onAction={(m: string) => run(m, [row.id])}>
                <MenuTrigger
                  data-nav-plain=""
                  data-dt-target=""
                  aria-label={`More actions for ${name}`}
                  className="inline-grid size-8! place-items-center rounded-(--radius-sm) text-(--ink-3) hover:bg-(--dt-hover) hover:text-(--ink)"
                >
                  <I name="more" size={16} />
                </MenuTrigger>
                <MenuContent className="min-w-44">
                  {p.rowMenu.map((m) => (
                    <MenuItem key={m} value={m}>
                      {m}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            </td>
          )}
          {p.headEnd && <td aria-hidden="true" className="border-b border-(--dt-line) bg-(--dt-cell)" />}
        </tr>
        {p.expand && isOpen && (
          <tr id={`${row.id}-more`} data-part="Expanded row">
            <td colSpan={colCount} className="border-b border-(--dt-line) bg-(--dt-expanded) px-(--dt-pad) py-4 ps-[calc(var(--dt-pad)+2.75rem)] text-(length:--dt-font)">
              {p.expand(row)}
            </td>
          </tr>
        )}
      </Fragment>
    )
  }

  const groups = groupBy ? [...new Set(rows.map((r) => String(r[groupBy])))] : null
  const body = loading ? (
    <tbody aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <tr key={i} className="h-(--dt-row)">
          <td colSpan={colCount} className="border-b border-(--dt-line) px-(--dt-pad)">
            <span className="flex gap-6">
              {cols.slice(0, 5).map((c) => (
                <span key={c.key} className="h-3 flex-1 rounded-sm bg-(--muted)" />
              ))}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  ) : rows.length === 0 ? (
    <tbody>
      <tr>
        <td colSpan={colCount} className="h-40 border-b border-(--dt-line) text-center text-(length:--dt-font) text-(--ink-3)">
          {emptyNote}
        </td>
      </tr>
    </tbody>
  ) : groups ? (
    groups.map((g) => {
      const members = rows.filter((r) => String(r[groupBy!]) === g)
      const isFolded = folded.includes(g)
      return (
        <tbody key={g}>
          <tr data-part="Group header" className="h-10 bg-(--dt-group)">
            <th scope="colgroup" colSpan={colCount} className="border-b border-(--dt-line) px-2 text-start font-normal">
              <button
                type="button"
                data-nav-plain=""
                aria-expanded={!isFolded}
                onClick={() => setFolded((f) => toggle(f, g))}
                className="inline-flex! h-8! items-center gap-2 rounded-(--radius-sm) px-2! text-(length:--dt-font) hover:bg-(--dt-hover)"
              >
                <I name={isFolded ? 'chevronRight' : 'chevronDown'} size={14} />
                <span className="text-xs text-(--ink-3)">{columns.find((c) => c.key === groupBy)?.label}</span>
                <span className="font-semibold text-(--ink)">{g}</span>
                <span className="rounded-full bg-(--muted) px-1.5 text-xs text-(--ink-2) tabular-nums">
                  {members.length}
                  <span className="sr-only"> records</span>
                </span>
              </button>
            </th>
          </tr>
          {!isFolded && members.map((r) => bodyRow(r, rows.indexOf(r)))}
          {g === groups[groups.length - 1] && tailRow}
        </tbody>
      )
    })
  ) : (
    <tbody>
      {rows.map((r, i) => bodyRow(r, i))}
      {tailRow}
    </tbody>
  )

  const foot = p.summary && !loading && (
    <tfoot>
      <tr data-part="Summary bar" className="h-9 bg-(--dt-head-bg) text-xs text-(--ink-3)">
        {p.numbers && <td style={stick('#').style} className="sticky bottom-0 z-20 border-t border-(--dt-line) bg-(--dt-head-bg)" />}
        {cols.map((c, i) => (
          <td
            key={c.key}
            style={stick(c.key, c).style}
            className={cx('sticky bottom-0 border-t border-(--dt-line) bg-(--dt-head-bg) px-(--dt-pad)', stick(c.key, c).style?.position ? 'z-20' : 'z-10', c.align === 'end' && 'text-end')}
          >
            {i === 0 ? `${rows.length} records${selected.length ? ` · ${selected.length} selected` : ''}` : c.total?.(rows)}
          </td>
        ))}
        {p.headEnd && <td className="sticky bottom-0 z-10 border-t border-(--dt-line) bg-(--dt-head-bg)" />}
      </tr>
    </tfoot>
  )

  const tableClass = cx('min-w-full border-separate border-spacing-0', frozen || p.grid ? 'w-max' : 'w-full')
  const Sheet = p.grid
  const table = Sheet ? (
    <Sheet.Root
      rows={rows.filter((r) => !groupBy || !folded.includes(String(r[groupBy]))).length}
      cols={cols.length + (p.numbers ? 1 : 0)}
      aria-label={p.label}
      aria-multiselectable="true"
      className={tableClass}
    >
      {header}
      {body}
      {foot}
    </Sheet.Root>
  ) : (
    <table aria-busy={loading || undefined} className={tableClass}>
      <caption className="sr-only">{p.label}</caption>
      {header}
      {body}
      {foot}
    </table>
  )

  const slot = (x: Slot) => (typeof x === 'function' ? x(t) : x)
  const leadNode = slot(p.lead)
  const Bar = p.toolbar
  const toolbar = Bar && (p.search || p.actions || leadNode || (p.batch && selected.length > 0)) && (
    <Bar
      label={p.label}
      search={p.search}
      actions={p.actions}
      lead={leadNode}
      batch={p.batch}
      selected={selected.length}
      onClearSelection={() => setSelected([])}
      query={query}
      onQuery={t.setQuery}
      mode={mode}
      onAction={(label, kind) => run(label, [], kind)}
      onBatch={(label) => run(label, selected)}
      columnsMenu={{ columns: p.columns, hidden: hiddenCols, onToggle: (key, on) => t.setColumnVisible(key, on) }}
      table={t}
    />
  )

  // Header filter values (and outside filters) chosen: a summary with one-click removal and Clear all.
  const chips = Object.entries(t.filters).flatMap(([key, vals]) => vals.map((v) => ({ key, v, label: p.columns.find((c) => c.key === key)?.label ?? key })))
  const filterBar = chips.length + (p.outerFilters?.count ?? 0) > 0 && state !== 'Empty' && (
    <div data-part="Active filters" className="flex min-h-10 shrink-0 flex-wrap items-center gap-2 border-b border-(--dt-line) bg-(--dt-toolbar-bg) px-(--dt-pad) py-1.5 text-xs text-(--ink-2)">
      <span className="font-medium text-(--ink)">
        {filterCount} filter{filterCount > 1 ? 's' : ''}
      </span>
      {chips.map((f) => (
        <Button
          key={f.key + f.v}
          data-nav-plain=""
          aria-label={`Remove filter ${f.label}: ${f.v}`}
          onClick={() => t.toggleFilter(f.key, f.v, false)}
          className="inline-flex! h-6! items-center gap-1 rounded-full border-0! bg-(--muted) px-2! text-xs text-(--ink) hover:bg-(--dt-hover)"
        >
          <span className="text-(--ink-3)">{f.label}:</span> {f.v}
          <I name="x" size={12} />
        </Button>
      ))}
      <Button data-nav-plain="" onClick={clearAll} className="ms-auto inline-flex! h-6! items-center rounded-(--radius-sm) border-0! bg-transparent px-1.5! text-xs font-medium text-(--dt-link) hover:underline">
        Clear all
      </Button>
    </div>
  )

  // Messages after an action, with Undo after a removal. They go away on their own.
  useEffect(() => {
    if (!notice) return
    const id = setTimeout(() => setNotice(null), 8000)
    return () => clearTimeout(id)
  }, [notice])
  const toast = notice && (
    <div
      role="status"
      data-part="Undo toast"
      className="absolute start-3 end-3 bottom-3 z-30 ms-auto flex w-fit max-w-full items-center gap-3 rounded-(--radius) bg-(--ink) py-1.5 ps-3 pe-1.5 text-sm text-(--paper) shadow-lg"
    >
      <span className="truncate">{notice.text}</span>
      {notice.undo && t.canUndo && (
        <Button
          data-nav-plain=""
          onClick={() => {
            t.undo()
            setNotice(null)
          }}
          className="inline-flex! h-7! shrink-0 items-center rounded-(--radius-sm) border-0! bg-transparent px-2! font-semibold text-(--paper) underline hover:no-underline"
        >
          Undo
        </Button>
      )}
      <Button data-nav-plain="" aria-label="Dismiss" onClick={() => setNotice(null)} className="grid size-7! shrink-0 place-items-center rounded-(--radius-sm) border-0! bg-transparent text-(--paper) opacity-80 hover:opacity-100">
        <I name="x" size={14} />
      </Button>
    </div>
  )

  const saveBar = p.editor && editCount > 0 && (
    <p.editor.SaveBar
      count={editCount}
      onCancel={() => {
        setEdits({})
        setEditing(null)
      }}
      onSave={() => {
        t.setData((d) =>
          d.map((row) => ({
            ...row,
            ...Object.fromEntries(
              Object.entries(edits)
                .filter(([k]) => k.startsWith(`${row.id}:`))
                .map(([k, v]) => [k.split(':')[1], v]),
            ),
          })),
        )
        setEdits({})
      }}
    />
  )

  const total = state === 'Empty' ? 0 : shown.length
  const Pager = pager
  const footer = Pager && !loading && <Pager label={p.label} total={total} page={page} size={size} sizes={p.sizes} mode={mode} onPage={t.setPage} onSize={t.setSize} />

  const inner = (
    <>
      {slot(p.top)}
      {p.title && (
        <header data-part="Table title" className="shrink-0 bg-(--dt-toolbar-bg) px-(--dt-pad) pt-4 pb-3">
          <h2 className="text-xl text-(--ink)">{p.title}</h2>
          {p.description && mode !== 'compact' && <p className="mt-1 text-sm text-(--ink-3)">{p.description}</p>}
        </header>
      )}
      {toolbar}
      {filterBar}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div
          role="region"
          aria-label={p.label}
          tabIndex={0}
          ref={edgeRef}
          onScroll={(e) => edges(e.currentTarget)}
          className={cx(
            'relative min-h-0 flex-1 overflow-auto bg-(--dt-bg) outline-offset-[-2px]',
            // Fixed columns: a classic scrollbar shows there is more, and an edge's shadow shows only while content is hidden behind it.
            frozenAny &&
              // design-lint-ignore scroll-state selectors and the 1px divider that replaces the shadow
              '[&::-webkit-scrollbar]:h-2.5 [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--line-strong) [&[data-at-start]_[data-dt-edge=start]]:shadow-[inset_-1px_0_var(--dt-line)]! [&[data-at-end]_[data-dt-edge=end]]:shadow-[inset_1px_0_var(--dt-line)]!',
          )}
        >
          {stacked && p.stack && rows.length === 0 && !loading ? (
            <p className="grid h-40 place-items-center text-center text-(length:--dt-font) text-(--ink-3)">{emptyNote}</p>
          ) : stacked && p.stack ? <p.stack label={p.label} rows={rows} columns={columns} primary={primary} select={p.select} selected={selected} content={content} /> : table}
        </div>
        {toast}
      </div>
      {saveBar}
      {footer}
    </>
  )

  const shell = cx('flex min-h-0 flex-col overflow-hidden text-(--ink)', p.className)
  return p.select ? (
    <CheckboxGroup
      ref={ref}
      data-skin={p.skin}
      data-mode={mode}
      data-part={p.part}
      aria-label={`${p.label} selection`}
      value={selected}
      onValueChange={(v: string[]) => setSelected(v)}
      allValues={rows.map((r) => r.id)}
      className={cx(shell, p.skin ? 'h-full w-full' : 'flex-1')}
    >
      {inner}
    </CheckboxGroup>
  ) : (
    <div ref={ref} data-skin={p.skin} data-mode={mode} data-part={p.part} className={cx(shell, p.skin ? 'h-full w-full' : 'flex-1')}>
      {inner}
    </div>
  )
}

/* ── Stacked list (phones) ───────────────────────────────────────────── */

export type StackProps = { label: string; rows: Row[]; columns: Col[]; primary: Col; select?: boolean; selected: string[]; content: (row: Row, c: Col) => ReactNode }
export type StackPart = (p: StackProps) => ReactNode

/** Optional part: below 640px each row becomes a short stacked item. Pass it as DataTable's `stack`. */
export function DataTableStack({ label, rows, columns, primary, select, selected, content }: StackProps) {
  return (
    <ul aria-label={label} className="flex flex-col">
      {rows.map((row) => (
        <li key={row.id} data-dt-row="" data-selected={selected.includes(row.id) || undefined} className="flex gap-3 border-b border-(--dt-line) px-4 py-3">
          {select && (
            <span data-part="Row selection" className="-m-3 grid size-11 shrink-0 place-items-center">
              <Box label={`Select ${row[primary.key]}`} value={row.id} />
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-1 text-(length:--dt-font)">
            <span className="flex items-baseline justify-between gap-3">
              {content(row, primary)}
              {columns.filter((c) => c.align === 'end' && !c.primary)[0] && <span className="text-(--ink) tabular-nums">{content(row, columns.filter((c) => c.align === 'end')[0])}</span>}
            </span>
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-(--ink-3)">
              {columns
                .filter((c) => !c.primary && c.align !== 'end')
                .slice(0, 4)
                .map((c) => (
                  <span key={c.key}>{content(row, c)}</span>
                ))}
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/* ── Pagination footers ──────────────────────────────────────────────── */

export type PagerProps = { label: string; total: number; page: number; size: number; sizes?: number[]; mode: Mode; onPage: (n: number) => void; onSize: (n: number) => void }
export type PagerPart = (p: PagerProps) => ReactNode

function Step({ kind, text }: { kind: 'prev' | 'next'; text?: boolean }) {
  const Part = kind === 'prev' ? PaginationPrevious : PaginationNext
  return (
    <PaginationItem>
      <Part
        data-nav-plain=""
        className={cx(
          'inline-flex h-(--dt-control) min-w-(--dt-control) items-center justify-center gap-1 rounded-(--radius-sm) px-2 text-sm hover:bg-(--dt-hover) data-disabled:opacity-40',
          text && 'border border-(--line-strong) px-3',
        )}
      >
        {kind === 'prev' && <I name="chevronLeft" size={16} />}
        <span className={text ? undefined : 'sr-only'}>{kind === 'prev' ? 'Previous' : 'Next'}</span>
        {kind === 'next' && <I name="chevronRight" size={16} />}
      </Part>
    </PaginationItem>
  )
}

function PageSize({ sizes, size, onSize, label, format }: { sizes?: number[]; size: number; onSize: (n: number) => void; label: string; format: (n: number) => string }) {
  if (!sizes) return null
  return (
    <Select value={String(size)} onValueChange={(v) => onSize(Number(v))}>
      <SelectTrigger aria-label={label} className="h-(--dt-control) min-w-20 gap-2 rounded-(--radius-sm) px-2 text-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {sizes.map((n) => (
          <SelectItem key={n} value={String(n)}>
            {format(n)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function PagerFrame({ label, total, size, page, onPage, children }: PagerProps & { children: ReactNode }) {
  return (
    <Pagination aria-label={`${label} pages`} total={total} pageSize={size} page={page} onPageChange={(n) => onPage(n)}>
      <div
        data-part="Pagination footer"
        className="flex min-h-(--dt-footer) shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-(--dt-line) bg-(--dt-footer-bg) px-(--dt-pad) py-1 text-sm text-(--ink-2)"
      >
        {children}
      </div>
    </Pagination>
  )
}

const span = ({ total, page, size }: PagerProps) => [total ? (page - 1) * size + 1 : 0, Math.min(page * size, total)]

/** Optional part: "Items per page", a range and prev/next (Carbon style). Pass it as DataTable's `pager`. */
export function PagerRange(p: PagerProps) {
  const [from, to] = span(p)
  return (
    <PagerFrame {...p}>
      {p.mode !== 'compact' && (
        <span className="flex items-center gap-2">
          Items per page:
          <PageSize sizes={p.sizes} size={p.size} onSize={p.onSize} label="Items per page" format={String} />
        </span>
      )}
      <span aria-live="polite">
        {from}–{to} of {p.total} items
      </span>
      <PaginationList className="ms-auto flex items-center gap-1">
        {() => (
          <>
            {p.mode !== 'compact' && (
              <li className="flex items-center gap-2 px-2">
                {/* Jump straight to a page, as Carbon's pager does. */}
                <PageSize sizes={Array.from({ length: Math.max(1, Math.ceil(p.total / p.size)) }, (_, i) => i + 1)} size={p.page} onSize={p.onPage} label="Page" format={String} />
                of {Math.max(1, Math.ceil(p.total / p.size))} pages
              </li>
            )}
            <Step kind="prev" />
            <Step kind="next" />
          </>
        )}
      </PaginationList>
    </PagerFrame>
  )
}

/** Optional part: "Viewing 1–15 of 40" with Previous and Next buttons. Pass it as DataTable's `pager`. */
export function PagerSimple(p: PagerProps) {
  const [from, to] = span(p)
  return (
    <PagerFrame {...p}>
      <span aria-live="polite">
        Viewing {from}–{to} of {p.total} results
      </span>
      <PaginationList className="ms-auto flex items-center gap-2">
        {() => (
          <>
            <Step kind="prev" text />
            <Step kind="next" text />
          </>
        )}
      </PaginationList>
    </PagerFrame>
  )
}

/** Optional part: numbered pages with a rows-per-page picker. Pass it as DataTable's `pager`. */
export function PagerNumbered(p: PagerProps) {
  const [from, to] = span(p)
  return (
    <PagerFrame {...p}>
      {p.mode !== 'compact' && (
        <span aria-live="polite" className="me-auto">
          {from}–{to} of {p.total} items
        </span>
      )}
      <PaginationList className="flex items-center gap-1">
        {({ items }) => (
          <>
            <Step kind="prev" />
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === 'number' ? (
                  <PaginationLink
                    page={item}
                    data-nav-plain=""
                    className="inline-grid h-(--dt-control) min-w-(--dt-control) place-items-center rounded-(--radius-sm) px-1 text-sm hover:bg-(--dt-hover) aria-[current=page]:border aria-[current=page]:border-(--accent) aria-[current=page]:font-semibold aria-[current=page]:text-(--accent)"
                  />
                ) : (
                  <PaginationEllipsis className="px-1 text-(--ink-3)">…</PaginationEllipsis>
                )}
              </PaginationItem>
            ))}
            <Step kind="next" />
          </>
        )}
      </PaginationList>
      {p.mode !== 'compact' && <PageSize sizes={p.sizes} size={p.size} onSize={p.onSize} label="Rows per page" format={(n) => `${n} / page`} />}
    </PagerFrame>
  )
}

/* ── Toolbar ─────────────────────────────────────────────────────────── */

export type ToolbarProps = {
  label: string
  search?: string
  actions?: Action[]
  lead?: ReactNode
  batch?: string[]
  selected: number
  onClearSelection: () => void
  query: string
  onQuery: (q: string) => void
  mode: Mode
  /** an action, or one of its menu items, was chosen */
  onAction?: (label: string, kind?: Action['kind']) => void
  /** a batch action was chosen */
  onBatch?: (label: string) => void
  /** for an action with kind 'columns' */
  columnsMenu?: { columns: Col[]; hidden: string[]; onToggle: (key: string, on: boolean) => void }
  /** the table's state, for a custom toolbar (e.g. a filter panel that sets column filters) */
  table?: TableApi
}
export type ToolbarPart = (p: ToolbarProps) => ReactNode

/** Optional part: search, actions and leading controls, swapped for the batch bar while rows are selected. Pass it as DataTable's `toolbar`. */
export function DataTableToolbar({ label, search, actions, lead, batch, selected, onClearSelection, query, onQuery, mode, onAction, onBatch, columnsMenu }: ToolbarProps) {
  const batchOn = batch && selected > 0
  return batchOn ? (
    <div data-part="Table toolbar" data-dt-batch="" className="flex h-(--dt-toolbar) shrink-0 items-center gap-2 bg-(--dt-batch) ps-(--dt-pad) text-(--dt-batch-ink)">
      <span aria-live="polite" className="me-auto text-sm">
        {selected} item{selected > 1 ? 's' : ''} selected
      </span>
      <Toolbar aria-label="Batch actions" className="flex h-full items-center">
        {batch!.map((b) => (
          <ToolbarButton key={b} data-nav-plain="" onClick={() => onBatch?.(b)} className="h-full! px-4! text-sm hover:bg-(--dt-batch-hover)">
            {b}
          </ToolbarButton>
        ))}
        <span aria-hidden="true" className="mx-1 h-4 w-px bg-current opacity-40" />
        <ToolbarButton data-nav-plain="" onClick={onClearSelection} className="h-full! px-4! text-sm hover:bg-(--dt-batch-hover)">
          Cancel
        </ToolbarButton>
      </Toolbar>
    </div>
  ) : (
    <div data-part="Table toolbar" className="flex min-h-(--dt-toolbar) shrink-0 flex-wrap items-center gap-2 bg-(--dt-toolbar-bg) px-(--dt-pad) py-1.5">
      {lead}
      {search && (
        <label className={cx('relative flex items-center', mode === 'compact' ? 'min-w-0 flex-1' : 'me-auto w-64')}>
          <I name="search" size={16} className="pointer-events-none absolute start-2.5 text-(--ink-3)" />
          <Input
            type="search"
            aria-label={search}
            placeholder={search}
            value={query}
            onChange={(e) => onQuery(e.currentTarget.value)}
            className="h-(--dt-control) w-full rounded-(--radius-sm) ps-8 text-sm"
          />
        </label>
      )}
      {actions && (
        <Toolbar aria-label={`${label} actions`} className={cx('flex items-center gap-1', !search && 'ms-auto')}>
          {actions.map((a) =>
            a.kind === 'columns' && columnsMenu ? (
              <Menu key={a.label} onCheckedChange={(on, d) => columnsMenu.onToggle(String(d.value), on)}>
                <Tip label={a.label}>
                  <ToolbarButton
                    render={<MenuTrigger />}
                    aria-label={a.label}
                    data-nav-plain=""
                    className="grid size-(--dt-control)! place-items-center rounded-(--radius-sm) text-(--ink-2) hover:bg-(--dt-hover) hover:text-(--ink)"
                  >
                    <I name={a.icon ?? 'table'} size={16} />
                  </ToolbarButton>
                </Tip>
                <MenuContent className="min-w-48">
                  {columnsMenu.columns.map((c) => (
                    <MenuCheckboxItem key={c.key} value={c.key} checked={!columnsMenu.hidden.includes(c.key)} disabled={c.primary}>
                      <MenuItemIndicator keepMounted>
                        <I name="check" size={14} />
                      </MenuItemIndicator>
                      {c.label}
                    </MenuCheckboxItem>
                  ))}
                </MenuContent>
              </Menu>
            ) : a.menu ? (
              <Menu key={a.label} onAction={(m: string) => onAction?.(m)}>
                <ToolbarButton
                  render={<MenuTrigger />}
                  className={cx('inline-flex h-(--dt-control) items-center gap-1.5 rounded-(--radius-sm) px-2.5 text-sm', a.primary && 'border-(--accent) bg-(--accent) text-(--accent-ink)')}
                >
                  {a.icon && <I name={a.icon} size={16} />}
                  {a.label}
                  <I name="chevronDown" size={14} />
                </ToolbarButton>
                <MenuContent className="min-w-44">
                  {a.menu.map((m) => (
                    <MenuItem key={m} value={m}>
                      {m}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            ) : a.iconOnly ? (
              <Tip key={a.label} label={a.label}>
                <ToolbarButton
                  aria-label={a.label}
                  data-nav-plain=""
                  onClick={() => onAction?.(a.label, a.kind)}
                  className="grid size-(--dt-control)! place-items-center rounded-(--radius-sm) text-(--ink-2) hover:bg-(--dt-hover) hover:text-(--ink)"
                >
                  <I name={a.icon ?? 'more'} size={16} />
                </ToolbarButton>
              </Tip>
            ) : (
              <ToolbarButton
                key={a.label}
                onClick={() => onAction?.(a.label, a.kind)}
                className={cx(
                  'inline-flex h-(--dt-control) min-w-(--dt-control) items-center justify-center gap-1.5 rounded-(--radius-sm) text-sm font-medium',
                  mode === 'compact' && a.icon ? 'px-0' : 'px-3',
                  a.primary && 'border-(--accent)! bg-(--accent)! text-(--accent-ink)! hover:brightness-95',
                )}
              >
                {a.icon && <I name={a.icon} size={16} />}
                <span className={mode === 'compact' && a.icon ? 'sr-only' : undefined}>{a.label}</span>
              </ToolbarButton>
            ),
          )}
        </Toolbar>
      )}
    </div>
  )
}

/* ── Inline editing ──────────────────────────────────────────────────── */

type EditFieldProps = { label: string; value: string; onCommit: (v: string, cell?: HTMLElement | null) => void; onCancel: (cell?: HTMLElement | null) => void }
type EditPencilProps = { label: string; onEdit: () => void; children: ReactNode }
type SaveBarProps = { count: number; onCancel: () => void; onSave: () => void }
export type EditorParts = { Field: (p: EditFieldProps) => ReactNode; Pencil: (p: EditPencilProps) => ReactNode; SaveBar: (p: SaveBarProps) => ReactNode }

function EditField({ label, value, onCommit, onCancel }: EditFieldProps) {
  return (
    <Input
      autoFocus
      aria-label={label}
      defaultValue={value}
      className="h-7 w-full min-w-0 rounded-(--radius-sm) px-2 text-(length:--dt-font)"
      onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
        e.stopPropagation()
        const cell = e.currentTarget.closest('td')
        if (e.key === 'Enter') onCommit(e.currentTarget.value, cell)
        if (e.key === 'Escape') onCancel(cell)
      }}
      onBlur={(e) => onCommit(e.currentTarget.value)}
    />
  )
}

function EditPencil({ label, onEdit, children }: EditPencilProps) {
  return (
    <span className="group/edit flex items-center justify-between gap-2">
      <span className="truncate">{children}</span>
      <button
        type="button"
        data-dt-pencil=""
        data-dt-target=""
        data-nav-plain=""
        aria-label={label}
        onClick={onEdit}
        className="grid size-6! shrink-0 place-items-center rounded-(--radius-sm) text-(--ink-3) opacity-0 group-hover/edit:opacity-100 focus-visible:opacity-100 hover:bg-(--dt-hover) hover:text-(--ink)"
      >
        <I name="edit" size={14} />
      </button>
    </span>
  )
}

function EditSaveBar({ count, onCancel, onSave }: SaveBarProps) {
  return (
    <div data-part="Save bar" role="region" aria-label="Unsaved changes" className="flex h-14 shrink-0 items-center justify-center gap-3 border-t border-(--dt-line) bg-(--dt-toolbar-bg) px-4 text-sm">
      <span aria-live="polite" className="text-(--ink-2)">
        {count} item{count > 1 ? 's' : ''} edited
      </span>
      <Btn size="md" onClick={onCancel}>
        Cancel
      </Btn>
      <Btn size="md" variant="primary" onClick={onSave}>
        Save
      </Btn>
    </div>
  )
}

/** Optional part: inline editing for `edit` columns (a pencil, or Enter in the grid style) and the save bar. Pass it as DataTable's `editor`. */
export const DataTableEditor: EditorParts = { Field: EditField, Pencil: EditPencil, SaveBar: EditSaveBar }

/* ── Header filter menu ──────────────────────────────────────────────── */

export type ColFilterProps = { column: Col; chosen: string[]; onToggle: (value: string, checked: boolean) => void }
export type ColFilterPart = (p: ColFilterProps) => ReactNode

/** Optional part: a filter menu in the header of columns with `filters`. Pass it as DataTable's `colFilter`. */
export function DataTableColumnFilter({ column: c, chosen, onToggle }: ColFilterProps) {
  return (
    <Menu onCheckedChange={(checked, d) => onToggle(String(d.value), checked)}>
      <MenuTrigger
        data-nav-plain=""
        data-dt-target=""
        aria-label={`Filter ${c.label}${chosen.length ? `, ${chosen.length} chosen` : ''}`}
        className={cx('ms-auto grid size-6! place-items-center rounded-(--radius-sm) hover:bg-(--dt-hover)', chosen.length ? 'text-(--accent)' : 'text-(--ink-3)')}
      >
        <I name="filter" size={14} />
      </MenuTrigger>
      <MenuContent className="min-w-44">
        {(c.filters ?? []).map((f) => (
          <MenuCheckboxItem key={f} value={f} checked={chosen.includes(f)}>
            <MenuItemIndicator keepMounted>
              <I name="check" size={14} />
            </MenuItemIndicator>
            {f}
          </MenuCheckboxItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

/** The shared renderer under its engine-facing name: `<TableView>` is DataTable (ui-sdk markup, TanStack state). */
export const TableView = DataTable
export { useExampleTable } from './useExampleTable'
export type { Table as ExampleTable } from './useExampleTable'

export { SortHeader } from './SortHeader'
