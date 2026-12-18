/**
 * TanStack Table (v9) for the ClickUp examples: one feature set, plus the small ui-sdk parts every ClickUp table
 * repeats. Table owns rows, sorting, filters, grouping, expansion and selection; these parts only render them.
 *   cuFeatures      the registered features and client row models
 *   cuColumns<T>()  typed column helper
 *   CuSortButton    header button that cycles a column's sort and shows its direction
 *   ariaSort        aria-sort value for a column's header cell
 *   CuCheck         ui-sdk checkbox for row, group and select-all
 *   CuBulkBar       floating bar shown while rows are selected
 *   groupRows       grouped rows in a fixed order (e.g. workflow order), whatever the sort
 */
import type { ReactNode } from 'react'
import {
  columnFilteringFeature,
  columnGroupingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createGroupedRowModel,
  createSortedRowModel,
  filterFn_arrIncludesSome,
  filterFn_equals,
  filterFn_includesString,
  globalFilteringFeature,
  rowExpandingFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
} from '@tanstack/react-table'
import type { Column, Row, RowData, RowSelectionState } from '@tanstack/react-table'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Button } from '@ui-sdk/react/button'
import { I, IconBtn, btn, cx } from '../_kit'

export const cuFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  columnGroupingFeature,
  rowSortingFeature,
  rowExpandingFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
  groupedRowModel: createGroupedRowModel(),
  sortedRowModel: createSortedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text, basic: sortFn_basic },
  filterFns: { includesString: filterFn_includesString, arrIncludesSome: filterFn_arrIncludesSome, equals: filterFn_equals },
})
export type CuFeatures = typeof cuFeatures
export type CuRow<T extends RowData> = Row<CuFeatures, T>
export type CuColumn<T extends RowData> = Column<CuFeatures, T>

export const cuColumns = <T extends RowData>() => createColumnHelper<CuFeatures, T>()

export const PRIORITY_ORDER = ['Urgent', 'High', 'Normal', 'Low'] as const
/** "Dec 19" → a sortable time; the examples' today is Dec 17, 2026, so January dates belong to 2027. */
export const dueKey = (d?: string) => (d ? new Date(`${d}, ${d.startsWith('Jan') ? 2027 : 2026}`).valueOf() : undefined)

/** Sort a column by a fixed list of values (statuses, priorities), unknown values last. */
export const byOrder =
  <T extends RowData>(order: readonly unknown[], id: string) =>
  (a: CuRow<T>, b: CuRow<T>) => {
    const r = (x: unknown) => (order.indexOf(x) + order.length + 1) % (order.length + 1)
    return r(a.getValue(id)) - r(b.getValue(id))
  }

export const ariaSort = <T extends RowData>(c: CuColumn<T>) => {
  const d = c.getIsSorted()
  return d === 'asc' ? 'ascending' : d === 'desc' ? 'descending' : undefined
}

/** Header button: click cycles ascending → descending → off. */
export function CuSortButton<T extends RowData>({ column, children, end, className }: { column: CuColumn<T>; children: ReactNode; end?: boolean; className?: string }) {
  const d = column.getIsSorted()
  return (
    <Button
      onClick={column.getToggleSortingHandler()}
      className={cx(btn('ghost', 'sm', 'h-6 min-w-0 gap-1 px-1 text-xs font-medium'), end ? '-me-1 justify-end' : '-ms-1 justify-start', d ? 'text-ink' : 'text-ink-2', className)}
    >
      <span className="truncate">{children}</span>
      {d && <I name={d === 'asc' ? 'arrowUp' : 'arrowDown'} size={12} />}
      {d && <span className="sr-only">{d === 'asc' ? ', sorted ascending' : ', sorted descending'}</span>}
    </Button>
  )
}

/** ui-sdk checkbox; `checked` takes 'indeterminate' for a partly selected group. */
export function CuCheck({
  label,
  checked,
  onChange,
  className,
  ...rest
}: {
  label: string
  checked: boolean | 'indeterminate'
  onChange: (on: boolean) => void
  className?: string
  'data-part'?: string
}) {
  return (
    <Checkbox aria-label={label} checked={checked} onCheckedChange={(c) => onChange(c === true)} className={cx('size-4 shrink-0', className)} {...rest}>
      <CheckboxIndicator>{(s: { indeterminate?: boolean }) => <I name={s.indeterminate ? 'minus' : 'check'} size={12} strokeWidth={2} />}</CheckboxIndicator>
    </Checkbox>
  )
}

/** Selection state with `ids` turned on or off (v9 stores only selected ids, as `true`). */
export const setIds = (s: RowSelectionState, ids: string[], on: boolean): RowSelectionState => {
  const next = { ...s }
  for (const id of ids) {
    if (on) next[id] = true
    else delete next[id]
  }
  return next
}

/** Checkbox state for a group row or the whole table. */
export const groupChecked = <T extends RowData>(row: CuRow<T>): boolean | 'indeterminate' => (row.getIsAllSubRowsSelected() ? true : row.getIsSomeSelected() ? 'indeterminate' : false)

/** Grouped top-level rows, put in `order` by their grouping value (the sort still orders rows inside each group). */
export const groupRows = <T extends RowData>(rows: CuRow<T>[], order: readonly unknown[]) =>
  [...rows].sort((a, b) => {
    const r = (x: CuRow<T>) => {
      const i = order.indexOf(x.groupingValue)
      return i < 0 ? order.length : i
    }
    return r(a) - r(b)
  })

/** Expanded-state record for grouped rows: every group open except `closed`. Group row ids are "<column>:<value>". */
export const openGroups = (column: string, values: readonly string[], closed: readonly string[] = []) => Object.fromEntries(values.map((v) => [`${column}:${v}`, !closed.includes(v)]))

/** Floating bar while rows are selected: count, actions, clear. */
export function CuBulkBar({ count, noun = 'task', onClear, children, className }: { count: number; noun?: string; onClear: () => void; children: ReactNode; className?: string }) {
  if (!count) return null
  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      data-part="Bulk action bar"
      className={cx(
        'absolute inset-x-3 bottom-3 z-20 mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-(--radius) border border-line bg-surface p-1 text-sm shadow-(--shadow-pop)',
        className,
      )}
    >
      <span aria-live="polite" className="shrink-0 px-2 font-medium tabular-nums">
        {count} {noun}
        {count === 1 ? '' : 's'} selected
      </span>
      <span aria-hidden="true" className="h-5 w-px shrink-0 bg-line" />
      {children}
      <span aria-hidden="true" className="h-5 w-px shrink-0 bg-line" />
      <IconBtn label="Clear selection" icon="x" size="sm" onClick={onClear} />
    </div>
  )
}
