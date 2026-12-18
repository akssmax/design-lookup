import { useMemo, useState } from 'react'
import { useTable } from '@tanstack/react-table'
import type { SortingState } from '@tanstack/react-table'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Badge, Btn, I, IconBtn, btn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'
import { CuSortButton, ariaSort, cuColumns, cuFeatures } from '../components/cuTable'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
// week 0 starts Sunday Dec 13, 2026
const WEEKS = ['Nov 29 – Dec 5', 'Dec 6 – Dec 12', 'Dec 13 – Dec 19', 'Dec 20 – Dec 26']
const THIS_WEEK = 2
const dates = (w: number) => Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2026, 10, 29 + w * 7 + i)).getUTCDate())

type Task = { id: string; name: string; list: string }
const TASKS: Task[] = [
  { id: 'a', name: 'Checkout redesign', list: 'Product · Q1 launch' },
  { id: 'b', name: 'Payments API review', list: 'Engineering · Backend' },
  { id: 'c', name: 'Sprint 24 planning', list: 'Engineering · Sprints' },
  { id: 'd', name: 'Customer interviews', list: 'Product · Research' },
  { id: 'e', name: 'Design review', list: 'Design · Critique' },
  { id: 'f', name: 'Support escalations', list: 'Support · Queue' },
  { id: 'g', name: 'Hiring interviews', list: 'People · Hiring' },
]
const SUGGESTED: Task[] = [
  { id: 's1', name: 'Q1 launch plan', list: 'Product · Roadmap' },
  { id: 's2', name: 'Bug triage', list: 'Engineering · Triage' },
  { id: 's3', name: 'Weekly sync', list: 'Product · Meetings' },
]
const FILLED: Record<string, string[]> = {
  a: ['', '3', '4', '2.5', '3', '2', ''],
  b: ['', '2', '1.5', '3', '2', '1', ''],
  c: ['', '1.5', '', '', '1', '', ''],
  d: ['', '', '1', '2', '1.5', '3', ''],
  e: ['', '1', '', '1', '', '1', ''],
  f: ['', '0.5', '0.5', '', '1', '', '1'],
  g: ['', '', '1', '', '1', '', ''],
}
const blank = (tasks: Task[]) => Object.fromEntries(tasks.map((t) => [t.id, Array(7).fill('')]))

const num = (s: string) => {
  const n = parseFloat(s.replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
const fmtH = (n: number) => (n ? `${Number.isInteger(n) ? n : n.toFixed(1)}h` : '–')

const STARTERS: {
  icon: IconName
  title: string
  hint: string
  fill?: boolean
}[] = [
  {
    icon: 'plus',
    title: 'Add time manually',
    hint: 'Type hours into the grid',
  },
  { icon: 'play', title: 'Start a timer', hint: 'Track as you work' },
  {
    icon: 'calendar',
    title: 'Import from calendar',
    hint: 'Turn meetings into entries',
  },
  {
    icon: 'copy',
    title: 'Copy last week',
    hint: 'Same tasks and hours',
    fill: true,
  },
]

// narrow: task name on its own line above 7 day cells + total; wide: one row
const COLS = 'grid grid-cols-8 @2xl:grid-cols-[minmax(0,1fr)_repeat(7,3.5rem)_4rem]' // design-lint-ignore fixed day columns keep the week grid aligned

type Line = Task & { hours: string[] }
const LC = cuColumns<Line>()
const COLUMNS = LC.columns([
  LC.accessor('name', { header: 'Task', sortFn: 'alphanumeric' }),
  ...DAYS.map((d, i) => LC.accessor((l) => num(l.hours[i]), { id: d, header: d, enableSorting: false })),
  LC.accessor((l) => l.hours.reduce((s, v) => s + num(v), 0), { id: 'total', header: 'Total', sortFn: 'basic' }),
])

function WeekGrid({ tasks, hours, setHours, week, caption }: { tasks: Task[]; hours: Record<string, string[]>; setHours: (id: string, d: number, v: string) => void; week: number; caption: string }) {
  const [sorting, setSorting] = useState<SortingState>([])
  const data = useMemo(() => tasks.map((t) => ({ ...t, hours: hours[t.id] })), [tasks, hours])
  const table = useTable({ features: cuFeatures, columns: COLUMNS, data, getRowId: (l) => l.id, state: { sorting }, onSortingChange: setSorting })
  const rows = table.getRowModel().rows
  const dayTotal = (d: number) => rows.reduce((s, r) => s + (r.getValue(DAYS[d]) as number), 0)
  const total = rows.reduce((s, r) => s + (r.getValue('total') as number), 0)
  const ds = dates(week)
  const task = table.getColumn('name')!
  const sum = table.getColumn('total')!
  return (
    <div data-part={caption === 'Suggested tasks' ? 'Suggested tasks' : undefined} role="table" aria-label={caption} className="text-sm">
      <div role="row" className={cx(COLS, 'sticky top-0 z-10 h-9 items-center border-b border-line bg-surface text-xs text-ink-3')}>
        <span role="columnheader" aria-sort={ariaSort(task)} className="hidden ps-1 font-medium @2xl:block">
          <CuSortButton column={task}>{caption}</CuSortButton>
        </span>
        {DAYS.map((d, i) => (
          <span key={d} role="columnheader" data-part="Day column" className={cx('text-center', week === THIS_WEEK && i === 4 && 'font-semibold text-ink')}>
            {d} <span className="hidden tabular-nums @md:inline">{ds[i]}</span>
          </span>
        ))}
        <span role="columnheader" aria-sort={ariaSort(sum)} className="flex justify-end pe-1 font-medium">
          <CuSortButton column={sum} end>
            Total
          </CuSortButton>
        </span>
      </div>
      {rows.map((r) => {
        const t = r.original
        return (
          <div key={r.id} role="row" className={cx(COLS, 'items-center gap-y-1 border-b border-line py-1')}>
            <span role="rowheader" className="col-span-full flex min-w-0 flex-col ps-1 @2xl:col-span-1">
              <span className="truncate font-medium">{t.name}</span>
              <span className="truncate text-xs text-ink-3">{t.list}</span>
            </span>
            {DAYS.map((d, i) => (
              <span key={d} role="cell" className="px-0.5">
                <Input
                  aria-label={`${t.name}, ${d} ${ds[i]}`}
                  inputMode="decimal"
                  placeholder="–"
                  value={t.hours[i]}
                  onValueChange={(v) => setHours(t.id, i, v)}
                  className={cx(
                    'h-8 w-full min-w-0 rounded-(--radius-sm) border-transparent px-1 text-center text-sm tabular-nums hover:border-line focus:border-accent',
                    (i === 0 || i === 6) && 'bg-(--cu-shell)',
                  )}
                />
              </span>
            ))}
            <span role="cell" data-part="Row total" className="pe-1 text-end font-semibold tabular-nums">
              {fmtH(r.getValue('total') as number)}
            </span>
          </div>
        )
      })}
      <div role="row" className={cx(COLS, 'h-9 items-center bg-(--cu-shell) text-xs')}>
        <span role="rowheader" className="hidden ps-1 font-medium text-ink-2 @2xl:block">
          Daily total
        </span>
        {DAYS.map((d, i) => (
          <span key={d} role="cell" className="text-center tabular-nums text-ink-2">
            {fmtH(dayTotal(i))}
          </span>
        ))}
        <span role="cell" className="pe-1 text-end font-semibold tabular-nums">
          {fmtH(total)}
        </span>
      </div>
    </div>
  )
}

/** Weekly timesheet: tasks × days, hours typed in place, totals derived. */
// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupTimesheet({ state = 'Filled' }: { state?: string }) {
  return <ClickupTimesheetView key={state} state={state} />
}

function ClickupTimesheetView({ state }: { state: string }) {
  const empty = state === 'Empty'
  const [week, setWeek] = useState(THIS_WEEK)
  const [mode, setMode] = useState('timesheet')
  const [sheets, setSheets] = useState<Record<number, Record<string, string[]>>>(() => ({
    [THIS_WEEK]: empty ? blank(SUGGESTED) : FILLED,
    [THIS_WEEK - 1]: FILLED,
  }))
  const [copied, setCopied] = useState(false)
  const showStarters = empty && week === THIS_WEEK && !copied
  const tasks = (week === THIS_WEEK && empty && !copied) || (week !== THIS_WEEK && week !== THIS_WEEK - 1) ? SUGGESTED : TASKS
  const hours = sheets[week] ?? blank(tasks)
  const setHours = (id: string, d: number, v: string) =>
    setSheets((s) => ({
      ...s,
      [week]: { ...hours, [id]: hours[id].map((x, i) => (i === d ? v : x)) },
    }))
  const total = tasks.reduce((s, t) => s + hours[t.id].reduce((a, v) => a + num(v), 0), 0)
  const tabCls = 'h-9 min-h-0 shrink-0 whitespace-nowrap px-2.5 text-sm'

  const [rail, setRail] = useState('More')
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard className="@container relative">
            <Tabs defaultValue="mine" className="flex min-h-0 flex-1 flex-col">
              <TabsList data-part="Timesheet tabs" aria-label="Timesheets" className="shrink-0 overflow-x-auto border-b border-line px-3">
                <TabsTab value="mine" className={tabCls}>
                  My timesheet
                </TabsTab>
                <TabsTab value="all" className={tabCls}>
                  All timesheets
                </TabsTab>
                <TabsTab value="approvals" className={tabCls}>
                  Approvals
                </TabsTab>
              </TabsList>
              {['all', 'approvals'].map((v) => (
                <TabsPanel key={v} value={v} className="p-6 text-sm text-ink-2">
                  {v === 'approvals' ? 'Nothing waiting for your approval this week.' : 'Team timesheets for Dec 13 – Dec 19 appear here once people submit them.'}
                </TabsPanel>
              ))}
              <TabsPanel value="mine" className="flex min-h-0 flex-1 flex-col">
                <div className="flex h-11 shrink-0 items-center gap-1 px-3">
                  <div data-part="Week range" className="flex min-w-0 items-center">
                    <IconBtn size="sm" label="Previous week" icon="chevronLeft" disabled={week === 0} onClick={() => setWeek(week - 1)} />
                    <IconBtn size="sm" label="Next week" icon="chevronRight" disabled={week === WEEKS.length - 1} onClick={() => setWeek(week + 1)} />
                    <Menu>
                      <MenuTrigger className={btn('ghost', 'sm', 'text-ink tabular-nums')}>
                        {WEEKS[week]}
                        <I name="chevronDown" size={12} />
                      </MenuTrigger>
                      <MenuContent className="min-w-44">
                        <MenuRadioGroup value={String(week)} onValueChange={(v) => v && setWeek(Number(v))}>
                          {WEEKS.map((w, i) => (
                            <MenuRadioItem key={w} value={String(i)} closeOnSelect>
                              <MenuItemIndicator>
                                <I name="check" size={14} />
                              </MenuItemIndicator>
                              {w}
                              {i === THIS_WEEK && <span className="ms-auto text-xs text-ink-3">This week</span>}
                            </MenuRadioItem>
                          ))}
                        </MenuRadioGroup>
                      </MenuContent>
                    </Menu>
                  </div>
                  <span className="flex-1" />
                  <span className="hidden @md:contents">
                    <Badge tone="outline" icon="clock" className="tabular-nums">
                      {fmtH(total)} this week
                    </Badge>
                  </span>
                  <SegmentedControl aria-label="View" value={mode} onValueChange={(v) => v && setMode(v)} className="shrink-0">
                    <SegmentedControlIndicator />
                    <SegmentedControlItem value="timesheet" className="h-6 px-2 text-xs">
                      Timesheet
                    </SegmentedControlItem>
                    <SegmentedControlItem value="entries" className="h-6 px-2 text-xs">
                      <span className="hidden @sm:inline">Time entries</span>
                      <span className="@sm:hidden">Entries</span>
                    </SegmentedControlItem>
                  </SegmentedControl>
                </div>
                <div className="min-h-0 flex-1 overflow-auto px-3 pb-3">
                  {mode === 'entries' ? (
                    <ul className="flex flex-col">
                      {tasks.flatMap((t) =>
                        hours[t.id].map((v, i) =>
                          num(v) ? (
                            <li key={`${t.id}${i}`} className="flex h-9 items-center gap-3 border-b border-line text-sm">
                              <span className="w-16 shrink-0 text-xs text-ink-3 tabular-nums">
                                {DAYS[i]} {dates(week)[i]}
                              </span>
                              <span className="min-w-0 flex-1 truncate">{t.name}</span>
                              <span className="font-medium tabular-nums">{fmtH(num(v))}</span>
                            </li>
                          ) : null,
                        ),
                      )}
                      {total === 0 && <li className="py-6 text-center text-xs text-ink-3">No time tracked this week.</li>}
                    </ul>
                  ) : (
                    <>
                      {showStarters && (
                        <section aria-label="Get started" className="mb-3 grid grid-cols-2 gap-1.5 @2xl:grid-cols-4 @2xl:gap-2">
                          {STARTERS.map((s) => (
                            <a
                              key={s.title}
                              href="#"
                              onClick={(e) => {
                                e.preventDefault()
                                if (!s.fill) return
                                setCopied(true)
                                setSheets((x) => ({
                                  ...x,
                                  [THIS_WEEK]: FILLED,
                                }))
                              }}
                              className="flex items-center gap-2 rounded-(--radius) border border-line p-1.5 hover:bg-muted @md:items-start @md:p-2.5 focus-visible:outline-2 focus-visible:outline-accent"
                            >
                              <span className="grid size-6 shrink-0 place-items-center rounded-(--radius-sm) bg-accent-soft text-accent @md:size-7">
                                <I name={s.icon} size={14} />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-xs font-semibold">{s.title}</span>
                                <span className="hidden truncate text-xs text-ink-3 @md:block">{s.hint}</span>
                              </span>
                            </a>
                          ))}
                        </section>
                      )}
                      <WeekGrid tasks={tasks} hours={hours} setHours={setHours} week={week} caption={tasks === SUGGESTED ? 'Suggested tasks' : 'Tasks'} />
                      {tasks !== SUGGESTED && (
                        <section data-part="Suggested tasks" aria-label="Suggested tasks" className="flex flex-wrap items-center gap-1.5 px-3 py-2">
                          <span className="text-xs font-medium text-ink-3">Suggested</span>
                          {SUGGESTED.map((t) => (
                            <Btn key={t.id} size="sm" variant="outline" icon="plus">
                              {t.name}
                            </Btn>
                          ))}
                        </section>
                      )}
                    </>
                  )}
                </div>
              </TabsPanel>
            </Tabs>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
