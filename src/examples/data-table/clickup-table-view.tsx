import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Ava, Btn, IconBtn, cx } from '../_kit'
import { CANDIDATES, Chip, CuRoot, EXP_C, StatusPill } from '../_clickup'
import { CuLocation } from '../list-view/clickup-list'
import type { Candidate } from '../_clickup'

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

/** Spreadsheet table: numbered rows, full cell borders, arrow keys move the selected cell. */
export function ClickupTableView() {
  const [rows, setRows] = useState(CANDIDATES)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<[number, number]>([0, 0])
  const grid = useRef<HTMLTableElement>(null)
  const shown = rows.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase()))

  const focusCell = (r: number, c: number) => {
    setSel([r, c])
    grid.current?.querySelector<HTMLElement>(`[data-cell="${r}-${c}"]`)?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const visible = COLS.map((_, i) => i).filter((i) => grid.current?.querySelector<HTMLElement>(`[data-cell="${sel[0]}-${i}"]`)?.offsetParent)
    const at = visible.indexOf(sel[1])
    const move: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    }
    const d = move[e.key]
    if (!d) return
    e.preventDefault()
    const r = Math.min(Math.max(sel[0] + d[0], 0), shown.length - 1)
    const c = visible[Math.min(Math.max(at + d[1], 0), visible.length - 1)] ?? 0
    focusCell(r, c)
  }
  const addRow = () =>
    setRows([
      ...rows,
      {
        ...CANDIDATES[10],
        id: `NW-${201 + rows.length}`,
        name: 'New candidate',
        status: 'Applied',
        owner: 'Maya Chen',
        salary: '—',
      },
    ])

  return (
    <CuRoot className="flex flex-col">
      <CuLocation view="table" />
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2">
          <span className="me-auto" />
          <span className="hidden @md:contents">
            <Input aria-label="Search candidates" placeholder="Search…" value={q} onChange={(e) => setQ(e.currentTarget.value)} className="h-7 w-40 text-xs" />
          </span>
          <Btn size="sm" variant="ghost" icon="filter" aria-label="Filter">
            <span className="hidden @lg:inline">Filter</span>
          </Btn>
          <Btn size="sm" variant="ghost" icon="layers" aria-label="Group">
            <span className="hidden @lg:inline">Group</span>
          </Btn>
          <Btn size="sm" variant="ghost" icon="sliders" aria-label="Columns">
            <span className="hidden @lg:inline">Columns</span>
          </Btn>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <table ref={grid} role="grid" aria-label="Candidates" onKeyDown={onKey} className="w-full table-fixed border-collapse text-sm">
            <thead className="sticky top-0 z-10 bg-surface">
              <tr className="h-8 text-left text-xs font-medium text-ink-2">
                <th scope="col" className="w-10 border-e border-b border-line font-medium">
                  <span className="sr-only">Row</span>
                </th>
                {COLS.map((c) => (
                  <th key={c.key} scope="col" className={cx('border-e border-b border-line px-2 font-medium', c.w, c.show, c.end && 'text-right')}>
                    {c.label}
                  </th>
                ))}
                <th scope="col" className="w-10 border-b border-line p-0 text-center">
                  <IconBtn data-part="Add column" label="Add column" icon="plus" size="sm" />
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row, r) => (
                <tr key={row.id} className="h-9">
                  <td data-part="Row number" className="border-e border-b border-line text-center text-xs tabular-nums text-ink-3">
                    {r + 1}
                  </td>
                  {COLS.map((c, ci) => {
                    const on = sel[0] === r && sel[1] === ci
                    return (
                      <td
                        key={c.key}
                        role="gridcell"
                        data-cell={`${r}-${ci}`}
                        data-part={c.part}
                        data-selected={on ? '' : undefined}
                        aria-selected={on}
                        tabIndex={on ? 0 : -1}
                        onClick={() => focusCell(r, ci)}
                        className={cx(
                          'border-e border-b border-line px-2 outline-none data-selected:bg-accent-soft data-selected:ring-2 data-selected:ring-inset data-selected:ring-accent',
                          c.show,
                          c.end && 'text-right',
                        )}
                      >
                        <div className={cx('flex min-w-0 items-center', c.end && 'justify-end')}>{c.render(row)}</div>
                      </td>
                    )
                  })}
                  <td className="border-b border-line" />
                </tr>
              ))}
              <tr className="h-9">
                <td colSpan={COLS.length + 2} className="border-b border-line px-1">
                  <Btn data-part="Add row" size="sm" variant="ghost" icon="plus" onClick={addRow}>
                    New row
                  </Btn>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </CuRoot>
  )
}
