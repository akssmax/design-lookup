import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Ava, Badge, Btn, I, cx } from './_kit'
import type { IconName } from './_kit'

/* ── dates and axis ───────────────────────────────────────────────────── */

const TODAY = '2026-12-17'
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
const diffDays = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...o })
const short = (iso: string) => fmt(iso, { month: 'short', day: 'numeric' })

type Range = { from: string; to: string }
const frac = (r: Range, d: string) => diffDays(r.from, d) / diffDays(r.from, r.to)
const clamp = (n: number) => Math.min(1, Math.max(0, n))
/** Left and width (in %) of an inclusive date span. */
const span = (r: Range, start: string, end: string) => {
  const a = clamp(frac(r, start))
  const b = clamp(frac(r, addDays(end, 1)))
  return { left: `${a * 100}%`, width: `${Math.max(0, b - a) * 100}%`, hidden: b <= 0 || a >= 1 }
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/* ── shared parts ─────────────────────────────────────────────────────── */

function Zoom<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <SegmentedControl data-part="Zoom control" aria-label="Zoom" value={value} onValueChange={(v) => v && onChange(v as T)} className="shrink-0">
      <SegmentedControlIndicator />
      {options.map(([v, l]) => (
        <SegmentedControlItem key={v} value={v} className="h-6 px-2 text-xs">
          {l}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

function Toolbar({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
      <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
      {children}
    </div>
  )
}

type Unit = 'quarter' | 'month' | 'week' | 'day'

/** Two-row time scale: a coarse band on top, ticks below. */
function TimeScale({ r, unit, extra }: { r: Range; unit: Unit; extra?: ReactNode }) {
  const ticks: { d: string; label: string }[] = []
  const bands: { d: string; end: string; label: string }[] = []
  const n = diffDays(r.from, r.to)
  for (let i = 0; i < n; i++) {
    const d = addDays(r.from, i)
    const dom = Number(d.slice(8))
    const dow = new Date(`${d}T00:00:00Z`).getUTCDay()
    if (unit === 'day') ticks.push({ d, label: String(dom) })
    if (unit === 'week' && dow === 1) ticks.push({ d, label: String(dom) })
    if ((unit === 'month' || unit === 'quarter') && dom === 1) ticks.push({ d, label: fmt(d, { month: unit === 'quarter' ? 'narrow' : 'short' }) })
    const bandStart = unit === 'day' ? dow === 1 : unit === 'quarter' ? dom === 1 && Number(d.slice(5, 7)) % 3 === 1 : dom === 1
    if (i === 0 || bandStart) {
      if (bands.length) bands[bands.length - 1]!.end = d
      const label =
        unit === 'day' ? `Week of ${short(d)}` : unit === 'quarter' ? `Q${Math.ceil(Number(d.slice(5, 7)) / 3)} ${d.slice(0, 4)}` : fmt(d, { month: 'long', year: 'numeric' })
      bands.push({ d, end: r.to, label })
    }
  }
  return (
    <div data-part="Time scale" className="relative shrink-0 border-b border-line bg-surface text-xs">
      <div className="relative h-5 border-b border-line">
        {bands.map((b) => (
          <span key={b.d} className="absolute inset-y-0 truncate border-s border-line px-1.5 leading-5 font-medium text-ink-2" style={{ left: `${frac(r, b.d) * 100}%`, width: `${(frac(r, b.end) - frac(r, b.d)) * 100}%` }}>
            {b.label}
          </span>
        ))}
      </div>
      <div className="relative h-5">
        {ticks.map((t) => (
          <span
            key={t.d}
            className={cx('absolute inset-y-0 border-s border-line ps-1 leading-5 tabular-nums', t.d === TODAY ? 'font-semibold text-ink' : 'text-ink-3')}
            style={{ left: `${frac(r, t.d) * 100}%` }}
          >
            {t.label}
          </span>
        ))}
      </div>
      {extra}
      <TodayFlag r={r} />
    </div>
  )
}

function TodayFlag({ r }: { r: Range }) {
  const f = frac(r, TODAY) + 0.5 / diffDays(r.from, r.to)
  if (f < 0 || f > 1) return null
  return (
    <span className="absolute top-0 z-10 -translate-x-1/2 rounded-sm bg-accent px-1 text-xs leading-5 font-semibold text-(--accent-ink)" style={{ left: `${f * 100}%` }}>
      Today
    </span>
  )
}

function TodayLine({ r }: { r: Range }) {
  const f = frac(r, TODAY) + 0.5 / diffDays(r.from, r.to)
  if (f < 0 || f > 1) return null
  return <span data-part="Today line" aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-accent" style={{ left: `${f * 100}%` }} />
}

/** Vertical gridlines behind the bars, one per tick. */
function Grid({ r, unit }: { r: Range; unit: Unit }) {
  const lines: string[] = []
  for (let i = 1; i < diffDays(r.from, r.to); i++) {
    const d = addDays(r.from, i)
    const dow = new Date(`${d}T00:00:00Z`).getUTCDay()
    if (unit === 'day' || (unit === 'week' && dow === 1) || ((unit === 'month' || unit === 'quarter') && d.endsWith('-01'))) lines.push(d)
  }
  const weekend = unit === 'day' ? Array.from({ length: diffDays(r.from, r.to) }, (_, i) => addDays(r.from, i)).filter((d) => new Date(`${d}T00:00:00Z`).getUTCDay() % 6 === 0) : []
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {weekend.map((d) => (
        <span key={d} className="absolute inset-y-0 bg-paper" style={{ left: `${frac(r, d) * 100}%`, width: `${100 / diffDays(r.from, r.to)}%` }} />
      ))}
      {lines.map((d) => (
        <span key={d} className="absolute inset-y-0 border-s border-line" style={{ left: `${frac(r, d) * 100}%` }} />
      ))}
    </div>
  )
}

type Status = 'done' | 'active' | 'planned' | 'risk'
const STATUS: Record<Status, { label: string; icon: IconName }> = {
  done: { label: 'Done', icon: 'checkCircle' },
  active: { label: 'On track', icon: 'circleHalf' },
  planned: { label: 'Planned', icon: 'circleDashed' },
  risk: { label: 'At risk', icon: 'alert' },
}
const statusOf = (progress: number, risk?: boolean): Status => (progress >= 100 ? 'done' : risk ? 'risk' : progress > 0 ? 'active' : 'planned')

type BarData = { id: string; title: string; start: string; end: string; progress: number; owner?: string; risk?: boolean; note?: string }

/** A task bar: a popover trigger with a progress fill; status is an icon and a word, not colour alone. */
function Bar({ r, t, className, label = true, round }: { r: Range; t: BarData; className?: string; label?: boolean; round?: boolean }) {
  const s = span(r, t.start, t.end)
  if (s.hidden) return null
  const st = statusOf(t.progress, t.risk)
  return (
    <Popover>
      <PopoverTrigger
        data-part="Task bar"
        aria-label={`${t.title}, ${short(t.start)} to ${short(t.end)}, ${STATUS[st].label}, ${t.progress}%`}
        style={{ left: s.left, width: s.width }}
        className={cx(
          'absolute flex min-w-2 items-center gap-1 overflow-hidden border px-1.5 text-start text-xs leading-none',
          round ? 'rounded-full' : 'rounded-sm',
          st === 'done' ? 'border-ink bg-ink text-paper' : st === 'planned' ? 'border-dashed border-line-strong bg-surface text-ink-2' : 'border-line-strong bg-surface text-ink',
          t.risk && 'border-accent',
          className,
        )}
      >
        {st !== 'done' && t.progress > 0 && <span aria-hidden="true" className="absolute inset-y-0 start-0 bg-accent-soft" style={{ width: `${t.progress}%` }} />}
        {label && (
          <span className="relative flex min-w-0 items-center gap-1">
            {t.risk && <I name="alert" size={11} />}
            <span className="truncate font-medium">{t.title}</span>
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent sideOffset={6} className="flex w-64 flex-col gap-2 p-3">
        <PopoverTitle className="text-sm font-semibold">{t.title}</PopoverTitle>
        <PopoverDescription className="text-xs text-ink-2">
          {short(t.start)} – {short(t.end)} · {diffDays(t.start, t.end) + 1} days
        </PopoverDescription>
        <div className="flex items-center gap-2 text-xs">
          <I name={STATUS[st].icon} size={14} className="text-ink-2" />
          <span className="font-medium">{STATUS[st].label}</span>
          <span className="text-ink-3">· {t.progress}% complete</span>
        </div>
        {t.note && <p className="text-xs text-ink-2">{t.note}</p>}
        {t.owner && (
          <span className="flex items-center gap-2 text-xs text-ink-2">
            <Ava name={t.owner} size="xs" />
            {t.owner}
          </span>
        )}
      </PopoverContent>
    </Popover>
  )
}

function Milestone({ r, date, title, row }: { r: Range; date: string; title: string; row?: boolean }) {
  const f = frac(r, date) + 0.5 / diffDays(r.from, r.to)
  if (f < 0 || f > 1) return null
  return (
    <span data-part="Milestone" role="img" aria-label={`Milestone: ${title}, ${short(date)}`} className={cx('absolute z-10 flex -translate-x-1.5 items-center gap-1.5', row ? 'top-1/2 -translate-y-1/2' : 'top-1')} style={{ left: `${f * 100}%` }}>
      <span className="size-3 rotate-45 rounded-sm border border-ink bg-ink" />
      <span className="whitespace-nowrap text-xs font-medium text-ink-2">{title}</span>
    </span>
  )
}

/** Finish-to-start arrows drawn in pixels over the chart rows. */
function DepLines({ r, width, rows, deps, rowH }: { r: Range; width: number; rows: { id: string; start: string; end: string }[]; deps: [string, string][]; rowH: number }) {
  const marker = useId()
  if (!width) return null
  const idx = new Map(rows.map((t, i) => [t.id, i]))
  const x = (d: string) => clamp(frac(r, d)) * width
  const paths = deps.flatMap(([a, b]) => {
    const i = idx.get(a)
    const j = idx.get(b)
    if (i === undefined || j === undefined) return []
    const x1 = x(addDays(rows[i]!.end, 1))
    const x2 = x(rows[j]!.start)
    const y1 = i * rowH + rowH / 2
    const y2 = j * rowH + rowH / 2
    const d = x2 - x1 >= 12 ? `M${x1},${y1}H${x1 + 6}V${y2}H${x2 - 1}` : `M${x1},${y1}H${x1 + 6}V${(y1 + y2) / 2}H${x2 - 8}V${y2}H${x2 - 1}`
    return [{ key: `${a}-${b}`, d }]
  })
  return (
    <svg data-part="Dependency line" aria-hidden="true" width={width} height={rows.length * rowH} className="pointer-events-none absolute start-0 top-0 z-10 text-ink-3">
      <defs>
        <marker id={marker} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0L6,3L0,6Z" fill="currentColor" />
        </marker>
      </defs>
      {paths.map((p) => (
        <path key={p.key} d={p.d} fill="none" stroke="currentColor" strokeWidth={1.25} markerEnd={`url(#${CSS.escape(marker)})`} />
      ))}
    </svg>
  )
}

/* ── Variation: Roadmap timeline ──────────────────────────────────────── */

const PROJECTS: (BarData & { lead: string; target: string })[] = [
  { id: 'p1', title: 'Data warehouse sync', start: '2026-10-05', end: '2026-11-27', progress: 100, lead: 'Aiko Tanaka', owner: 'Aiko Tanaka', target: '2026-11-27' },
  { id: 'p2', title: 'Checkout v2', start: '2026-10-12', end: '2026-12-23', progress: 82, lead: 'Priya Raman', owner: 'Priya Raman', target: '2026-12-23' },
  { id: 'p3', title: 'Mobile onboarding', start: '2026-11-02', end: '2027-01-29', progress: 48, risk: true, lead: 'Maya Chen', owner: 'Maya Chen', target: '2027-01-29', note: 'Invite step blocked on SSO work.' },
  { id: 'p4', title: 'Invoice exports', start: '2026-11-16', end: '2027-01-15', progress: 40, lead: 'Lena Novak', owner: 'Lena Novak', target: '2027-01-15' },
  { id: 'p5', title: 'SSO and SCIM', start: '2026-12-07', end: '2027-02-26', progress: 12, lead: 'Jonas Weber', owner: 'Jonas Weber', target: '2027-02-26' },
  { id: 'p6', title: 'Search relevance', start: '2027-01-11', end: '2027-03-19', progress: 0, lead: 'Tomás Ortega', owner: 'Tomás Ortega', target: '2027-03-19' },
  { id: 'p7', title: 'Pricing experiments', start: '2027-02-01', end: '2027-03-26', progress: 0, lead: 'Dev Patel', owner: 'Dev Patel', target: '2027-03-26' },
  { id: 'p8', title: 'Support inbox AI triage', start: '2026-12-14', end: '2027-02-12', progress: 5, lead: 'Sam Okafor', owner: 'Sam Okafor', target: '2027-02-12' },
]

export function RoadmapTimeline() {
  const [zoom, setZoom] = useState<'month' | 'quarter'>('month')
  const r: Range = zoom === 'month' ? { from: '2026-10-01', to: '2027-04-01' } : { from: '2026-10-01', to: '2027-07-01' }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Product roadmap · H1">
        <Badge tone="outline" className="@max-md:hidden">
          8 projects
        </Badge>
        <Zoom value={zoom} onChange={setZoom} options={[['month', 'Months'], ['quarter', 'Quarters']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div data-part="Task list" className="sticky start-0 z-20 hidden w-52 shrink-0 flex-col border-e border-line bg-surface @2xl:flex">
          <div className="flex h-10 shrink-0 items-end border-b border-line px-3 pb-1 text-xs font-medium text-ink-3">Project · lead</div>
          {PROJECTS.map((p) => {
            const st = statusOf(p.progress, p.risk)
            return (
              <div key={p.id} className="flex h-9 items-center gap-2 border-b border-line px-3 text-sm">
                <I name={STATUS[st].icon} size={14} className="text-ink-2" />
                <span className="sr-only">{STATUS[st].label}:</span>
                <span className="min-w-0 flex-1 truncate">{p.title}</span>
                <Ava name={p.lead} size="xs" />
              </div>
            )
          })}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <TimeScale r={r} unit={zoom} />
          <div className="relative">
            <Grid r={r} unit={zoom} />
            <TodayLine r={r} />
            {PROJECTS.map((p) => {
              const f = frac(r, p.target) + 1 / diffDays(r.from, r.to)
              return (
                <div key={p.id} className="relative h-9 border-b border-line">
                  <Bar r={r} t={p} round className="top-2 h-5" />
                  {p.progress < 100 && f <= 1 && (
                    <span data-part="Milestone" role="img" aria-label={`Target ${short(p.target)}`} className="absolute top-2.5 z-10 ms-1 text-ink-2" style={{ left: `${f * 100}%` }}>
                      <I name="flag" size={14} />
                    </span>
                  )}
                </div>
              )
            })}
            <div className="relative h-9">
              <Milestone r={r} date="2026-12-21" title="Holiday freeze" row />
              <Milestone r={r} date="2027-02-15" title="Launch week" row />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Variation: Full Gantt chart ──────────────────────────────────────── */

type GTask = BarData & { group?: string; milestone?: boolean }
type Group = { id: string; title: string; tasks: GTask[] }
const PLAN: Group[] = [
  {
    id: 'g1',
    title: 'Design',
    tasks: [
      { id: 'a1', title: 'Research synthesis', start: '2026-12-07', end: '2026-12-09', progress: 100, owner: 'Maya Chen' },
      { id: 'a2', title: 'Wireframes', start: '2026-12-10', end: '2026-12-15', progress: 100, owner: 'Maya Chen' },
      { id: 'a3', title: 'Visual design', start: '2026-12-16', end: '2026-12-22', progress: 55, owner: 'Maya Chen' },
      { id: 'a4', title: 'Design sign-off', start: '2026-12-23', end: '2026-12-23', progress: 0, milestone: true },
    ],
  },
  {
    id: 'g2',
    title: 'Build',
    tasks: [
      { id: 'b1', title: 'Checkout API', start: '2026-12-09', end: '2026-12-21', progress: 70, owner: 'Lena Novak' },
      { id: 'b2', title: 'Checkout UI', start: '2026-12-28', end: '2027-01-08', progress: 0, owner: 'Priya Raman' },
      { id: 'b3', title: 'Payments provider', start: '2026-12-22', end: '2027-01-06', progress: 10, owner: 'Jonas Weber', risk: true, note: 'Sandbox keys still pending from the provider.' },
    ],
  },
  {
    id: 'g3',
    title: 'Launch',
    tasks: [
      { id: 'c1', title: 'QA and bug bash', start: '2027-01-07', end: '2027-01-12', progress: 0, owner: 'Sam Okafor' },
      { id: 'c2', title: 'Checkout v2 live', start: '2027-01-13', end: '2027-01-13', progress: 0, milestone: true },
    ],
  },
]
const DEPS: [string, string][] = [
  ['a1', 'a2'],
  ['a2', 'a3'],
  ['a3', 'a4'],
  ['a4', 'b2'],
  ['b1', 'b3'],
  ['b2', 'c1'],
  ['b3', 'c1'],
  ['c1', 'c2'],
]
const ROW = 32

type Row = { id: string; title: string; start: string; end: string; group: boolean; task?: GTask; level: number; open?: boolean; progress: number }
function rowsOf(groups: Group[], closed: Record<string, boolean>): Row[] {
  return groups.flatMap((g) => {
    const start = g.tasks.map((t) => t.start).sort()[0]!
    const end = g.tasks.map((t) => t.end).sort().at(-1)!
    const work = g.tasks.filter((t) => !t.milestone)
    const progress = Math.round(work.reduce((a, t) => a + t.progress, 0) / work.length)
    const head: Row = { id: g.id, title: g.title, start, end, group: true, level: 0, open: !closed[g.id], progress }
    return [head, ...(closed[g.id] ? [] : g.tasks.map((t) => ({ id: t.id, title: t.title, start: t.start, end: t.end, group: false, task: t, level: 1, progress: t.progress })))]
  })
}

function GroupToggle({ row, onToggle }: { row: Row; onToggle: () => void }) {
  return (
    <Btn
      variant="ghost"
      size="sm"
      aria-expanded={row.open}
      aria-label={`${row.open ? 'Collapse' : 'Expand'} ${row.title}`}
      onClick={onToggle}
      className="size-6! min-h-0 min-w-0 px-0"
    >
      <I name={row.open ? 'chevronDown' : 'chevronRight'} size={14} />
    </Btn>
  )
}

function GanttRows({ r, rows, deps, unit, baseline }: { r: Range; rows: Row[]; deps: [string, string][]; unit: Unit; baseline?: Record<string, [string, string]> }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  return (
    <div ref={ref} className="relative">
      <Grid r={r} unit={unit} />
      <TodayLine r={r} />
      <DepLines r={r} width={w} rows={rows} deps={deps} rowH={ROW} />
      {rows.map((row) => {
        const b = baseline?.[row.id]
        return (
          <div key={row.id} className={cx('relative border-b border-line', row.group && 'bg-paper/60')} style={{ height: ROW }}>
            {row.group ? (
              (() => {
                const s = span(r, row.start, row.end)
                return s.hidden ? null : (
                  <span role="img" aria-label={`${row.title} summary, ${row.progress}%`} className="absolute top-3 h-2 rounded-sm bg-ink-3" style={{ left: s.left, width: s.width }}>
                    <span className="absolute inset-y-0 start-0 rounded-sm bg-ink" style={{ width: `${row.progress}%` }} />
                  </span>
                )
              })()
            ) : row.task?.milestone ? (
              <Milestone r={r} date={row.start} title={row.title} row />
            ) : (
              <>
                <Bar r={r} t={row.task!} label={unit === 'day' || diffDays(row.start, row.end) > 4} className={b ? 'top-1 h-4' : 'top-1.5 h-5'} />
                {b &&
                  (() => {
                    const s = span(r, b[0], b[1])
                    const slip = diffDays(b[1], row.end)
                    return (
                      <>
                        <span data-part="Baseline bar" role="img" aria-label={`Baseline ${short(b[0])} – ${short(b[1])}`} className="absolute top-6 h-1.5 rounded-sm border border-ink-3 bg-muted" style={{ left: s.left, width: s.width }} />
                        {slip > 0 && (
                          <span className="absolute top-1 ms-1 whitespace-nowrap rounded-sm bg-accent-soft px-1 text-xs leading-4 font-medium text-ink" style={{ left: `calc(${span(r, row.start, row.end).left} + ${span(r, row.start, row.end).width})` }}>
                            +{slip}d
                          </span>
                        )}
                      </>
                    )
                  })()}
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

function TaskList({ rows, onToggle, columns, className }: { rows: Row[]; onToggle: (id: string) => void; columns?: (row: Row) => ReactNode; className?: string }) {
  return (
    <div data-part="Task list" className={cx('sticky start-0 z-20 shrink-0 flex-col border-e border-line bg-surface', className)}>
      {rows.map((row) => (
        <div key={row.id} className={cx('flex items-center gap-1 border-b border-line pe-2 text-sm', row.group ? 'bg-paper ps-1 font-semibold' : 'ps-8')} style={{ height: ROW }}>
          {row.group && <GroupToggle row={row} onToggle={() => onToggle(row.id)} />}
          {row.task?.milestone && <span aria-hidden="true" className="me-1 size-2 rotate-45 bg-ink" />}
          <span className="min-w-0 flex-1 truncate">
            {row.title}
          </span>
          {columns?.(row)}
        </div>
      ))}
    </div>
  )
}

export function FullGanttChart() {
  const [zoom, setZoom] = useState<'week' | 'day'>('week')
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const r: Range = zoom === 'week' ? { from: '2026-12-07', to: '2027-01-18' } : { from: '2026-12-14', to: '2027-01-04' }
  const rows = rowsOf(PLAN, closed)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Checkout v2 launch plan">
        <Zoom value={zoom} onChange={setZoom} options={[['day', 'Days'], ['week', 'Weeks']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div className="hidden shrink-0 flex-col @xl:flex">
          <div className="sticky top-0 z-30 flex h-10 shrink-0 items-end border-b border-e border-line bg-surface px-3 pb-1 text-xs font-medium text-ink-3">Task</div>
          <TaskList
            rows={rows}
            onToggle={(id) => setClosed({ ...closed, [id]: !closed[id] })}
            className="flex w-52 @3xl:w-64"
            columns={(row) =>
              !row.group && row.task?.owner ? (
                <span className="flex items-center gap-1.5">
                  <span className="hidden text-xs tabular-nums text-ink-3 @3xl:inline">{diffDays(row.start, row.end) + 1}d</span>
                  <Ava name={row.task.owner} size="xs" />
                </span>
              ) : null
            }
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-30">
            <TimeScale r={r} unit={zoom} />
          </div>
          <GanttRows r={r} rows={rows} deps={DEPS} unit={zoom} />
        </div>
      </div>
    </div>
  )
}

/* ── Variation: Grouped swimlane timeline ─────────────────────────────── */

type LaneItem = { id: string; title: string; start: string; end: string; progress: number; owner: string }
const LANES: { team: string; items: LaneItem[] }[] = [
  { team: 'Design', items: [
    { id: 'd1', title: 'Onboarding flows', start: '2026-11-30', end: '2026-12-18', progress: 90, owner: 'Maya Chen' },
    { id: 'd2', title: 'Checkout visuals', start: '2026-12-14', end: '2026-12-31', progress: 40, owner: 'Maya Chen' },
    { id: 'd3', title: 'Design system audit', start: '2027-01-04', end: '2027-01-22', progress: 0, owner: 'Maya Chen' },
  ] },
  { team: 'Web', items: [
    { id: 'w1', title: 'Checkout API', start: '2026-12-01', end: '2026-12-21', progress: 70, owner: 'Lena Novak' },
    { id: 'w2', title: 'Invoice exports', start: '2026-12-15', end: '2027-01-15', progress: 30, owner: 'Lena Novak' },
    { id: 'w3', title: 'Checkout UI', start: '2026-12-28', end: '2027-01-08', progress: 0, owner: 'Priya Raman' },
  ] },
  { team: 'Mobile', items: [
    { id: 'm1', title: 'Invite step fix', start: '2026-12-07', end: '2026-12-16', progress: 100, owner: 'Priya Raman' },
    { id: 'm2', title: 'Push digest', start: '2026-12-21', end: '2027-01-29', progress: 0, owner: 'Dev Patel' },
  ] },
  { team: 'Platform', items: [
    { id: 'pl1', title: 'SSO and SCIM', start: '2026-12-07', end: '2027-01-29', progress: 15, owner: 'Jonas Weber' },
    { id: 'pl2', title: 'Webhook limits', start: '2026-12-14', end: '2026-12-24', progress: 60, owner: 'Jonas Weber' },
    { id: 'pl3', title: 'Holiday on-call', start: '2026-12-21', end: '2027-01-03', progress: 0, owner: 'Jonas Weber' },
  ] },
  { team: 'Data', items: [
    { id: 'da1', title: 'Churn model', start: '2026-12-01', end: '2026-12-23', progress: 75, owner: 'Aiko Tanaka' },
    { id: 'da2', title: 'Warehouse costs', start: '2027-01-04', end: '2027-01-29', progress: 0, owner: 'Aiko Tanaka' },
  ] },
]

function stack<T extends { start: string; end: string }>(items: T[]) {
  const ends: string[] = []
  return [...items]
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((it) => {
      let lane = ends.findIndex((e) => e < it.start)
      if (lane === -1) lane = ends.length
      ends[lane] = it.end
      return { ...it, lane }
    })
}

export function GroupedSwimlaneTimeline() {
  const [zoom, setZoom] = useState<'week' | 'month'>('week')
  const r: Range = zoom === 'week' ? { from: '2026-11-30', to: '2027-02-01' } : { from: '2026-11-01', to: '2027-04-01' }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Q4 delivery by team">
        <Zoom value={zoom} onChange={setZoom} options={[['week', 'Weeks'], ['month', 'Months']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 flex-col overflow-auto">
        <div className="sticky top-0 z-30 flex">
          <div className="w-20 shrink-0 border-e border-b border-line bg-surface @lg:w-32" />
          <div className="min-w-0 flex-1">
            <TimeScale r={r} unit={zoom} />
          </div>
        </div>
        {LANES.map((l) => {
          const placed = stack(l.items)
          const depth = Math.max(...placed.map((p) => p.lane)) + 1
          const overlaps = depth > 1
          return (
            <section key={l.team} aria-label={`${l.team} lane`} className="flex border-b border-line">
              <div className="flex w-20 shrink-0 flex-col justify-center gap-0.5 border-e border-line bg-paper px-2 @lg:w-32">
                <span className="truncate text-sm font-semibold">{l.team}</span>
                <span className="flex items-center gap-1 text-xs text-ink-3">
                  {overlaps && <I name="layers" size={12} />}
                  {overlaps ? `${depth} in parallel` : `${l.items.length} items`}
                </span>
              </div>
              <div className="relative min-w-0 flex-1" style={{ height: depth * 28 + 8 }}>
                <Grid r={r} unit={zoom} />
                <TodayLine r={r} />
                {placed.map((p) => (
                  <div key={p.id} className="absolute inset-x-0" style={{ top: 4 + p.lane * 28 }}>
                    <Bar r={r} t={p} className="h-6" />
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

/* ── Variant: monday.com Gantt with baselines ─────────────────────────── */

const BASE_GROUPS: Group[] = [
  {
    id: 'mg1',
    title: 'Website relaunch',
    tasks: [
      { id: 'm1', title: 'Content audit', start: '2026-11-30', end: '2026-12-08', progress: 100, owner: 'Aiko Tanaka' },
      { id: 'm2', title: 'New page templates', start: '2026-12-07', end: '2026-12-22', progress: 65, owner: 'Maya Chen' },
      { id: 'm3', title: 'CMS migration', start: '2026-12-14', end: '2027-01-08', progress: 25, owner: 'Lena Novak', risk: true },
      { id: 'm4', title: 'Go live', start: '2027-01-12', end: '2027-01-12', progress: 0, milestone: true },
    ],
  },
  {
    id: 'mg2',
    title: 'Holiday campaign',
    tasks: [
      { id: 'm5', title: 'Creative brief', start: '2026-11-30', end: '2026-12-03', progress: 100, owner: 'Tomás Ortega' },
      { id: 'm6', title: 'Ad production', start: '2026-12-04', end: '2026-12-16', progress: 100, owner: 'Maya Chen' },
      { id: 'm7', title: 'Paid social', start: '2026-12-14', end: '2026-12-31', progress: 50, owner: 'Dev Patel' },
      { id: 'm8', title: 'Results readout', start: '2027-01-06', end: '2027-01-06', progress: 0, milestone: true },
    ],
  },
]
const BASELINE: Record<string, [string, string]> = {
  m1: ['2026-11-30', '2026-12-04'],
  m2: ['2026-12-07', '2026-12-18'],
  m3: ['2026-12-14', '2026-12-31'],
  m5: ['2026-11-30', '2026-12-03'],
  m6: ['2026-12-04', '2026-12-14'],
  m7: ['2026-12-14', '2026-12-31'],
}

export function MondayGantt() {
  const [zoom, setZoom] = useState<'week' | 'day'>('week')
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const [showBase, setShowBase] = useState(true)
  const r: Range = zoom === 'week' ? { from: '2026-11-30', to: '2027-01-18' } : { from: '2026-12-07', to: '2026-12-28' }
  const rows = rowsOf(BASE_GROUPS, closed)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Marketing · Gantt">
        <Btn size="sm" variant={showBase ? 'solid' : 'outline'} aria-pressed={showBase} onClick={() => setShowBase(!showBase)} icon="layers">
          Baseline
        </Btn>
        <Zoom value={zoom} onChange={setZoom} options={[['day', 'Days'], ['week', 'Weeks']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div className="hidden shrink-0 flex-col @xl:flex">
          <div className="sticky top-0 z-30 flex h-10 shrink-0 items-end border-b border-e border-line bg-surface px-3 pb-1 text-xs font-medium text-ink-3">Item</div>
          <TaskList
            rows={rows}
            onToggle={(id) => setClosed({ ...closed, [id]: !closed[id] })}
            className="flex w-48"
            columns={(row) => (!row.group && row.task?.owner ? <Ava name={row.task.owner} size="xs" /> : null)}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-30">
            <TimeScale r={r} unit={zoom} />
          </div>
          <GanttRows r={r} rows={rows} deps={[]} unit={zoom} baseline={showBase ? BASELINE : undefined} />
          {showBase && (
            <p className="flex items-center gap-3 px-3 py-2 text-xs text-ink-3">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-6 rounded-sm border border-ink-3 bg-muted" /> Saved baseline (Nov 28)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="rounded-sm bg-accent-soft px-1 font-medium text-ink">+4d</span> Slipped
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Variant: Jira timeline (epics with child issues) ─────────────────── */

const EPICS: Group[] = [
  {
    id: 'e1',
    title: 'NW-400 Checkout reliability',
    tasks: [
      { id: 'i1', title: 'NW-482 Coupon + gift card', start: '2026-12-01', end: '2026-12-18', progress: 60, owner: 'Priya Raman' },
      { id: 'i2', title: 'NW-488 Retry failed captures', start: '2026-12-15', end: '2026-12-31', progress: 20, owner: 'Lena Novak' },
    ],
  },
  {
    id: 'e2',
    title: 'NW-410 Single sign-on',
    tasks: [
      { id: 'i3', title: 'NW-458 Session loop fix', start: '2026-12-08', end: '2026-12-18', progress: 50, owner: 'Jonas Weber', risk: true },
      { id: 'i4', title: 'NW-462 SCIM provisioning', start: '2026-12-29', end: '2027-01-22', progress: 0, owner: 'Jonas Weber' },
    ],
  },
  {
    id: 'e3',
    title: 'NW-420 Self-serve billing',
    tasks: [
      { id: 'i5', title: 'NW-479 CSV invoice export', start: '2026-12-15', end: '2027-01-08', progress: 25, owner: 'Lena Novak' },
      { id: 'i6', title: 'NW-491 Plan change preview', start: '2027-01-05', end: '2027-01-29', progress: 0, owner: 'Tomás Ortega' },
    ],
  },
  {
    id: 'e4',
    title: 'NW-430 Onboarding',
    tasks: [
      { id: 'i7', title: 'NW-476 Invite step on mobile', start: '2026-11-30', end: '2026-12-11', progress: 100, owner: 'Maya Chen' },
      { id: 'i8', title: 'NW-495 Checklist v2', start: '2026-12-14', end: '2027-01-15', progress: 10, owner: 'Maya Chen' },
    ],
  },
]
const SPRINTS = [
  { name: 'Sprint 24', from: '2026-11-30', to: '2026-12-13' },
  { name: 'Sprint 25', from: '2026-12-14', to: '2026-12-27' },
  { name: 'Sprint 26', from: '2026-12-28', to: '2027-01-10' },
  { name: 'Sprint 27', from: '2027-01-11', to: '2027-01-24' },
  { name: 'Sprint 28', from: '2027-01-25', to: '2027-02-07' },
]

export function JiraTimeline() {
  const [zoom, setZoom] = useState<'week' | 'month'>('week')
  const [closed, setClosed] = useState<Record<string, boolean>>({ e3: true, e4: true })
  const r: Range = zoom === 'week' ? { from: '2026-11-30', to: '2027-02-01' } : { from: '2026-11-01', to: '2027-04-01' }
  const rows = rowsOf(EPICS, closed)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Payments platform · Timeline">
        <Zoom value={zoom} onChange={setZoom} options={[['week', 'Weeks'], ['month', 'Months']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div className="flex shrink-0 flex-col">
          <div className="sticky top-0 z-30 flex h-16 shrink-0 items-end border-b border-e border-line bg-surface px-3 pb-1 text-xs font-medium text-ink-3">Epic</div>
          <TaskList
            rows={rows}
            onToggle={(id) => setClosed({ ...closed, [id]: !closed[id] })}
            className="flex w-36 @lg:w-56"
            columns={(row) => (row.group ? <span className="hidden text-xs font-normal tabular-nums text-ink-3 @lg:inline">{row.progress}%</span> : null)}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-30">
            <TimeScale
              r={r}
              unit={zoom}
              extra={
                <div className="relative h-6 border-t border-line">
                  {SPRINTS.map((s) => {
                    const sp = span(r, s.from, s.to)
                    return sp.hidden ? null : (
                      <span
                        key={s.name}
                        className={cx('absolute top-1 h-4 truncate rounded-sm border px-1 text-xs leading-4', s.from <= TODAY && s.to >= TODAY ? 'border-ink bg-ink text-paper' : 'border-line bg-muted text-ink-2')}
                        style={{ left: `calc(${sp.left} + 1px)`, width: `calc(${sp.width} - 2px)` }}
                      >
                        {s.name}
                      </span>
                    )
                  })}
                </div>
              }
            />
          </div>
          <JiraRows r={r} rows={rows} unit={zoom} />
        </div>
      </div>
    </div>
  )
}

function JiraRows({ r, rows, unit }: { r: Range; rows: Row[]; unit: Unit }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  return (
    <div ref={ref} className="relative">
      <Grid r={r} unit={unit} />
      <TodayLine r={r} />
      <DepLines r={r} width={w} rows={rows} deps={[['i3', 'i4'], ['i1', 'i2'], ['i5', 'i6']]} rowH={ROW} />
      {rows.map((row) => (
        <div key={row.id} className="relative border-b border-line" style={{ height: ROW }}>
          {row.group ? (
            <>
              <Bar r={r} t={{ id: row.id, title: row.title.replace(/^NW-\d+ /, ''), start: row.start, end: row.end, progress: row.progress }} label={false} className="top-1.5 h-4 border-line-strong bg-muted" />
              {(() => {
                const s = span(r, row.start, row.end)
                return (
                  <span role="img" aria-label={`${row.progress}% of issues done`} className="pointer-events-none absolute top-6 h-1 rounded-full bg-line" style={{ left: s.left, width: s.width }}>
                    <span className="absolute inset-y-0 start-0 rounded-full bg-ink-2" style={{ width: `${row.progress}%` }} />
                  </span>
                )
              })()}
            </>
          ) : (
            <Bar r={r} t={row.task!} label={false} className="top-2 h-4" />
          )}
        </div>
      ))}
    </div>
  )
}

/* ── Variant: SAP Fiori Gantt (tree table + chart) ────────────────────── */

const ORDERS: Group[] = [
  {
    id: 'WO-7710',
    title: 'WO-7710 Line 2 overhaul',
    tasks: [
      { id: 'OP-10', title: 'Lockout and drain', start: '2026-12-14', end: '2026-12-15', progress: 100, owner: 'Sam Okafor' },
      { id: 'OP-20', title: 'Replace gearbox', start: '2026-12-16', end: '2026-12-21', progress: 40, owner: 'Jonas Weber', risk: true, note: 'Spare part arrives Dec 18, two days late.' },
      { id: 'OP-30', title: 'Calibrate sensors', start: '2026-12-22', end: '2026-12-23', progress: 0, owner: 'Aiko Tanaka' },
      { id: 'OP-40', title: 'Line 2 restart', start: '2026-12-28', end: '2026-12-28', progress: 0, milestone: true },
    ],
  },
  {
    id: 'WO-7724',
    title: 'WO-7724 Boiler inspection',
    tasks: [
      { id: 'OP-50', title: 'Visual inspection', start: '2026-12-15', end: '2026-12-16', progress: 100, owner: 'Dev Patel' },
      { id: 'OP-60', title: 'Pressure test', start: '2026-12-17', end: '2026-12-18', progress: 50, owner: 'Dev Patel' },
      { id: 'OP-70', title: 'Certificate', start: '2026-12-21', end: '2026-12-21', progress: 0, milestone: true },
    ],
  },
]
const ORDER_BASE: Record<string, [string, string]> = {
  'OP-10': ['2026-12-14', '2026-12-15'],
  'OP-20': ['2026-12-16', '2026-12-18'],
  'OP-30': ['2026-12-19', '2026-12-21'],
  'OP-50': ['2026-12-15', '2026-12-16'],
  'OP-60': ['2026-12-17', '2026-12-18'],
}
const UTIL = [60, 80, 100, 120, 115, 0, 0, 90, 70, 60, 40, 0, 0, 0, 30, 20] // % per day from Dec 14

export function FioriGantt() {
  const [zoom, setZoom] = useState<'day' | 'week'>('day')
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const r: Range = zoom === 'day' ? { from: '2026-12-14', to: '2026-12-30' } : { from: '2026-12-07', to: '2027-01-11' }
  const rows = rowsOf(ORDERS, closed)
  const statusText = (row: Row) => (row.task?.milestone ? 'Milestone' : STATUS[statusOf(row.progress, row.task?.risk)].label)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Toolbar title="Maintenance orders · Plant 1000">
        <Zoom value={zoom} onChange={setZoom} options={[['day', 'Days'], ['week', 'Weeks']]} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div className="shrink-0">
          <div className="sticky top-0 z-30 flex h-10 items-end gap-2 border-b border-e border-line bg-surface pe-2 ps-3 pb-1 text-xs font-medium text-ink-3">
            <span className="flex-1">Operation</span>
            <span className="hidden w-10 text-end @2xl:block">Dur.</span>
            <span className="hidden w-12 @3xl:block">Start</span>
            <span className="hidden w-12 @3xl:block">End</span>
            <span className="hidden w-16 @2xl:block">Status</span>
          </div>
          <TaskList
            rows={rows}
            onToggle={(id) => setClosed({ ...closed, [id]: !closed[id] })}
            className="flex w-36 @2xl:w-72 @3xl:w-96"
            columns={(row) => (
              <>
                <span className="hidden w-10 text-end text-xs font-normal tabular-nums text-ink-2 @2xl:block">
                  {row.task?.milestone ? '0d' : `${diffDays(row.start, row.end) + 1}d`}
                </span>
                <span className="hidden w-12 text-xs font-normal tabular-nums text-ink-2 @3xl:block">
                  {short(row.start)}
                </span>
                <span className="hidden w-12 text-xs font-normal tabular-nums text-ink-2 @3xl:block">
                  {short(row.end)}
                </span>
                <span className="hidden w-16 items-center gap-1 text-xs font-normal text-ink-2 @2xl:flex">
                  <I name={row.task?.milestone ? 'flag' : STATUS[statusOf(row.progress, row.task?.risk)].icon} size={12} />
                  <span className="truncate">{statusText(row)}</span>
                </span>
              </>
            )}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-30">
            <TimeScale r={r} unit={zoom} />
          </div>
          <GanttRows r={r} rows={rows} deps={[['OP-10', 'OP-20'], ['OP-20', 'OP-30'], ['OP-30', 'OP-40'], ['OP-50', 'OP-60'], ['OP-60', 'OP-70']]} unit={zoom} baseline={ORDER_BASE} />
          <div className="relative mt-auto h-12 shrink-0 border-t border-line" role="img" aria-label="Crew utilization by day: over capacity Dec 17 and 18">
            {UTIL.map((u, i) => {
              const d = addDays('2026-12-14', i)
              const s = span(r, d, d)
              if (s.hidden) return null
              return (
                <span
                  key={d}
                  title={`${short(d)}: ${u}%`}
                  className={cx('absolute bottom-1 rounded-sm', u > 100 ? 'bg-accent' : u === 0 ? 'bg-transparent' : 'bg-line-strong')}
                  style={{ left: `calc(${s.left} + 1px)`, width: `calc(${s.width} - 2px)`, height: `${Math.min(u, 130) / 6}px` }}
                />
              )
            })}
            <span className="absolute start-1 top-0.5 flex items-center gap-1 text-xs text-ink-3">
              Crew load <I name="alert" size={11} /> over on Dec 17–18
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
