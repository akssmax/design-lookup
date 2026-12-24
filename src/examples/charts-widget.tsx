import { useMemo, useState } from 'react'
import { useExampleTable } from './components/useExampleTable'
import type { Row as TableRow } from './data-table/rows'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Badge, Btn, Card, I, IconBtn, Spark, cx, prevent } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Tone = 'accent' | 'ink' | 'ink-3'
type Series = { name: string; data: number[]; tone?: Tone }
const STROKE: Record<Tone, { cls: string; dash?: string }> = {
  accent: { cls: 'text-accent' },
  ink: { cls: 'text-ink-2', dash: '6 4' },
  'ink-3': { cls: 'text-ink-3', dash: '1.5 3.5' },
}

/** Legend swatch: the line's own dash pattern, so series never differ by colour alone. */
function Swatch({ tone = 'accent' }: { tone?: Tone }) {
  return (
    <svg aria-hidden="true" width="18" height="6" className={cx('shrink-0', STROKE[tone].cls)}>
      <line x1="1" x2="17" y1="3" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={STROKE[tone].dash} strokeLinecap="round" />
    </svg>
  )
}

function Legend({ series, className }: { series: Series[]; className?: string }) {
  return (
    <ul data-part="Legend" className={cx('m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs text-ink-2', className)}>
      {series.map((s) => (
        <li key={s.name} className="flex items-center gap-1.5">
          <Swatch tone={s.tone} />
          {s.name}
        </li>
      ))}
    </ul>
  )
}

/**
 * Line chart: stretched SVG lines, HTML axis text. With `readout`, the plot takes focus and
 * Left/Right (or the pointer) step through the points, reading each value aloud.
 */
function Chart({ series, x, fmt, label, readout, threshold, className, every = 1 }: { series: Series[]; x: string[]; fmt: (n: number) => string; label: string; readout?: boolean; threshold?: { value: number; label: string }; className?: string; every?: number }) {
  const [at, setAt] = useState<number | null>(null)
  const W = 600
  const H = 200
  const n = x.length
  const all = series.flatMap((s) => s.data).concat(threshold ? [threshold.value] : [])
  const hi = Math.max(...all) * 1.08
  const lo = Math.min(0, ...all)
  const px = (i: number) => (i / (n - 1)) * W
  const py = (v: number) => H - ((v - lo) / (hi - lo)) * H
  const path = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join('')
  const ticks = [hi, lo + (hi - lo) * 0.5, lo]
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setAt(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))))
  }
  const key = (e: KeyboardEvent) => {
    const cur = at ?? n - 1
    const next = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setAt(Math.max(0, Math.min(n - 1, next)))
  }
  const pct = at === null ? 0 : (at / (n - 1)) * 100
  return (
    <figure data-part="Chart area" className={cx('m-0 flex min-h-0 flex-col gap-1', className)}>
      <div className="flex min-h-0 flex-1 gap-2">
        <div aria-hidden="true" className="relative w-10 shrink-0 text-xs tabular-nums text-ink-3">
          {ticks.map((t, i) => (
            <span key={i} className="absolute end-0 -translate-y-1/2" style={{ top: `${i * 50}%` }}>
              {fmt(t)}
            </span>
          ))}
        </div>
        <div className="relative min-h-0 flex-1">
          <svg role="img" aria-label={label} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <g className="text-line">
              {ticks.map((t, i) => (
                <line key={i} x1={0} x2={W} y1={py(t)} y2={py(t)} stroke="currentColor" vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            {threshold && <line x1={0} x2={W} y1={py(threshold.value)} y2={py(threshold.value)} stroke="currentColor" strokeDasharray="2 3" className="text-ink" vectorEffect="non-scaling-stroke" />}
            {series.map((s, si) => (
              <g key={s.name} className={STROKE[s.tone ?? 'accent'].cls}>
                {si === 0 && (s.tone ?? 'accent') === 'accent' && <path d={`${path(s.data)}L${W},${H}L0,${H}Z`} fill="currentColor" opacity={0.08} />}
                <path d={path(s.data)} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray={STROKE[s.tone ?? 'accent'].dash} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
            {at !== null && <line x1={px(at)} x2={px(at)} y1={0} y2={H} stroke="currentColor" className="text-line-strong" vectorEffect="non-scaling-stroke" />}
          </svg>
          {threshold && (
            <span aria-hidden="true" className="absolute end-0 -translate-y-full rounded-(--radius-sm) bg-surface px-1 text-xs text-ink-2" style={{ top: `${(py(threshold.value) / H) * 100}%` }}>
              {threshold.label}
            </span>
          )}
          {at !== null &&
            series.map((s) => (
              <span key={s.name} aria-hidden="true" className={cx('absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-current bg-surface', STROKE[s.tone ?? 'accent'].cls)} style={{ left: `${pct}%`, top: `${(py(s.data[at]) / H) * 100}%` }} />
            ))}
          {readout && (
            <div
              tabIndex={0}
              role="group"
              aria-label={`${label}. Use the left and right arrow keys to read each point.`}
              className="absolute inset-0 rounded-(--radius-sm)"
              onPointerMove={move}
              onPointerLeave={() => setAt(null)}
              onFocus={() => setAt((a) => a ?? n - 1)}
              onBlur={() => setAt(null)}
              onKeyDown={key}
            />
          )}
          {readout && (
            <div role="status" className="pointer-events-none absolute top-0 z-10">
              {at !== null && (
                <div className={cx('absolute top-0 flex w-max flex-col gap-0.5 rounded-(--radius-sm) bg-ink px-2 py-1.5 text-xs text-paper shadow-(--shadow-pop)', pct > 55 ? '-translate-x-full -ms-2' : 'ms-2')} style={{ left: `${pct}%` }}>
                  <span className="font-semibold">{x[at]}</span>
                  {series.map((s) => (
                    <span key={s.name} className="tabular-nums">
                      {s.name}: {fmt(s.data[at])}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="relative ms-12 h-4 text-xs text-ink-3">
        {x.map((l, i) =>
          (i % every === 0 && n - 1 - i >= every) || i === n - 1 ? (
            <span key={l} className={cx('absolute whitespace-nowrap', i === 0 ? '' : i === n - 1 ? '-translate-x-full' : '-translate-x-1/2', i && i < n - 1 ? 'hidden @md:inline' : '')} style={{ left: `${(i / (n - 1)) * 100}%` }}>
              {l}
            </span>
          ) : null,
        )}
      </div>
    </figure>
  )
}

/** Simple column chart in HTML boxes; numbers in the accessible name. */
function Columns({ data, labels, label, className, fmt }: { data: number[]; labels: string[]; label: string; className?: string; fmt?: (n: number) => string }) {
  const max = Math.max(...data)
  return (
    <div data-part="Chart area" role="img" aria-label={label} className={cx('flex min-h-0 flex-col gap-1', className)}>
      <div aria-hidden="true" className="flex min-h-0 flex-1 items-end gap-1.5 border-b border-line">
        {data.map((d, i) => (
          <div key={labels[i]} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-0.5">
            {fmt && <span className="flex justify-center whitespace-nowrap text-xs tabular-nums text-ink-3">{fmt(d)}</span>}
            <div className="rounded-t-(--radius-sm) bg-ink-2" style={{ height: `${(d / max) * 85}%` }} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex gap-1.5 text-xs text-ink-3">
        {labels.map((l) => (
          <span key={l} className="min-w-0 flex-1 truncate text-center">
            {l}
          </span>
        ))}
      </div>
    </div>
  )
}

function Delta({ v, unit = '%', goodUp = true }: { v: number; unit?: string; goodUp?: boolean }) {
  const up = v >= 0
  const good = up === goodUp
  return (
    <Badge tone={good ? 'neutral' : 'soft'} icon={up ? 'arrowUp' : 'arrowDown'} className="tabular-nums">
      {up ? '+' : '−'}
      {Math.abs(v)}
      {unit}
      <span className="sr-only">{good ? ', better' : ', worse'}</span>
    </Badge>
  )
}

type Opt = { value: string; label: string }

function Pick({ label, items, value, onChange, className, part }: { label: string; items: Opt[]; value: string; onChange: (v: string) => void; className?: string; part?: string }) {
  return (
    <Select items={items} value={value} onValueChange={(v: unknown) => typeof v === 'string' && onChange(v)}>
      <SelectTrigger data-part={part} aria-label={label} className={cx('h-8 min-w-0 gap-2 px-2.5 text-sm', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="min-w-44" />
    </Select>
  )
}

function CardMenu({ title, children, onRemove }: { title: string; children?: ReactNode; onRemove?: () => void }) {
  return (
    <Menu>
      <MenuTrigger data-part="Card menu" aria-label={`${title} options`} className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink data-open:bg-muted">
        <I name="more" size={16} />
      </MenuTrigger>
      <MenuContent className="min-w-48">
        <MenuItem>
          <I name="expand" size={14} /> View full report
        </MenuItem>
        <MenuItem>
          <I name="download" size={14} /> Download CSV
        </MenuItem>
        {children}
        {onRemove && (
          <>
            <MenuSeparator />
            <MenuItem onSelect={onRemove}>
              <I name="trash" size={14} /> Remove from board
            </MenuItem>
          </>
        )}
      </MenuContent>
    </Menu>
  )
}

const RANGE: Opt[] = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
]
const WEEKS = ['Sep 28', 'Oct 5', 'Oct 12', 'Oct 19', 'Oct 26', 'Nov 2', 'Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14']
const k = (n: number) => (Math.abs(n) >= 1000 ? `${(n / 1000).toFixed(Math.abs(n) >= 10000 ? 0 : 1)}k` : `${Math.round(n)}`)
const pctFmt = (n: number) => `${n.toFixed(0)}%`

/* Board cards, reused by the plain board and the Mixpanel-like board. */

type BoardCardId = 'wau' | 'funnel' | 'retention' | 'plans' | 'countries'
const FUNNEL = [
  ['Visited pricing', 18420],
  ['Started signup', 6112],
  ['Verified email', 4870],
  ['Created workspace', 3905],
] as const

function BoardCardBody({ id, scale }: { id: BoardCardId; scale: number }) {
  if (id === 'wau') {
    const series: Series[] = [
      { name: 'Web', data: [8.2, 8.6, 8.4, 9.1, 9.4, 9.2, 9.9, 10.4, 10.1, 10.8, 11.3, 11.6].map((v) => v * 1000 * scale), tone: 'accent' },
      { name: 'Mobile', data: [3.1, 3.3, 3.6, 3.5, 3.9, 4.2, 4.1, 4.6, 4.9, 5.2, 5.1, 5.6].map((v) => v * 1000 * scale), tone: 'ink' },
    ]
    return (
      <>
        <Legend series={series} />
        <Chart series={series} x={WEEKS} every={3} fmt={k} className="min-h-24 flex-1" label="Weekly active users, Sep 28 to Dec 14: web grew from 8.2k to 11.6k, mobile from 3.1k to 5.6k" />
      </>
    )
  }
  if (id === 'funnel') {
    return (
      <ol data-part="Chart area" className="m-0 flex flex-1 list-none flex-col justify-center gap-2 p-0" aria-label="Signup funnel">
        {FUNNEL.map(([step, v], i) => (
          <li key={step} className="flex flex-col gap-0.5 text-xs">
            <span className="flex justify-between gap-2">
              <span className="truncate text-ink-2">{step}</span>
              <span className="tabular-nums">
                {Math.round(v * scale).toLocaleString('en-US')}
                {i > 0 && <span className="text-ink-3"> · {Math.round((v / FUNNEL[i - 1][1]) * 100)}%</span>}
              </span>
            </span>
            <span aria-hidden="true" className="h-2 rounded-full bg-muted">
              <span className="block h-full rounded-full bg-ink-2" style={{ width: `${(v / FUNNEL[0][1]) * 100}%` }} />
            </span>
          </li>
        ))}
      </ol>
    )
  }
  if (id === 'retention') {
    const d = [100, 62, 48, 41, 37, 35, 33, 32]
    return <Columns data={d} labels={d.map((_, i) => `W${i}`)} fmt={pctFmt} className="min-h-24 flex-1" label={`Share of new accounts still active each week after signup: ${d.map((v, i) => `week ${i} ${v}%`).join(', ')}`} />
  }
  if (id === 'plans') {
    const d = [42.8, 31.2, 18.6, 7.4].map((v) => v * scale)
    return <Columns data={d} labels={['Business', 'Pro', 'Team', 'Starter']} fmt={(n) => `$${n.toFixed(0)}k`} className="min-h-24 flex-1" label={`Revenue by plan this month: Business $${d[0].toFixed(0)}k, Pro $${d[1].toFixed(0)}k, Team $${d[2].toFixed(0)}k, Starter $${d[3].toFixed(0)}k`} />
  }
  const rows = [
    ['United States', 38],
    ['Germany', 14],
    ['United Kingdom', 11],
    ['India', 9],
    ['Brazil', 6],
  ] as const
  return (
    <ul data-part="Chart area" className="m-0 flex flex-1 list-none flex-col justify-center gap-1.5 p-0 text-xs">
      {rows.map(([c, v]) => (
        <li key={c} className="relative flex h-6 items-center justify-between rounded-(--radius-sm) px-2">
          <span aria-hidden="true" className="absolute inset-y-0 start-0 rounded-(--radius-sm) bg-muted" style={{ width: `${(v / 38) * 100}%` }} />
          <span className="relative truncate">{c}</span>
          <span className="relative tabular-nums text-ink-2">{v}%</span>
        </li>
      ))}
    </ul>
  )
}

const CARD_TITLES: Record<BoardCardId, string> = {
  wau: 'Weekly active users',
  funnel: 'Signup funnel',
  retention: 'Retention after signup',
  plans: 'Revenue by plan',
  countries: 'Users by country',
}

function BoardHeader({ title, range, setRange, children }: { title: string; range: string; setRange: (v: string) => void; children?: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2">
      <h2 className="m-0 min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
      <span className="hidden @md:inline-flex">
        <Badge tone="outline" icon="filter">
          Plan is Pro or Business
        </Badge>
      </span>
      <Pick part="Time range control" label="Board date range" items={RANGE} value={range} onChange={setRange} />
      {children}
    </div>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Board report card. Saved reports on a board grid, all following the board's date range and filter. */
export function BoardReportCard() {
  const [range, setRange] = useState('30')
  const [cards, setCards] = useState<BoardCardId[]>(['wau', 'funnel', 'retention', 'countries'])
  const scale = Number(range) / 30
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <BoardHeader title="Growth board" range={range} setRange={setRange}>
        {cards.length < 4 && (
          <Btn size="sm" variant="ghost" icon="refresh" onClick={() => setCards(['wau', 'funnel', 'retention', 'countries'])}>
            Restore
          </Btn>
        )}
      </BoardHeader>
      <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-auto p-3 @lg:auto-rows-fr @lg:grid-cols-3 @lg:content-stretch">
        {cards.map((id, i) => (
          <Card key={id} className={cx('flex min-h-48 min-w-0 flex-col gap-2 p-3', i % 3 === 0 && '@lg:col-span-2')}>
            <div className="flex items-center gap-2">
              <h3 data-part="Card title" className="m-0 min-w-0 flex-1 truncate text-sm font-semibold">
                {CARD_TITLES[id]}
              </h3>
              <CardMenu title={CARD_TITLES[id]} onRemove={() => setCards(cards.filter((c) => c !== id))} />
            </div>
            <BoardCardBody id={id} scale={scale} />
          </Card>
        ))}
      </div>
    </div>
  )
}

const TILE_DATA = {
  '7d': { revenue: [14.2, 15.1, 13.8, 16.4, 17.2, 15.9, 18.1], signups: [182, 201, 176, 224, 238, 196, 251], tickets: [64, 58, 71, 55, 49, 52, 46], latency: [212, 208, 231, 219, 204, 198, 201] },
  '30d': { revenue: [88, 94, 91, 102, 108, 112, 118, 121, 126, 128.4], signups: [820, 870, 845, 910, 960, 1010, 990, 1050, 1110, 1162], tickets: [310, 295, 288, 270, 262, 251, 244, 238, 231, 224], latency: [228, 224, 219, 221, 215, 210, 214, 207, 204, 201] },
}

/** Variation: Metric chart tile. A big number, a small chart and a comparison, repeated in a grid. */
export function MetricChartTile() {
  const [range, setRange] = useState<'7d' | '30d'>('30d')
  const d = TILE_DATA[range]
  const last = (a: number[]) => a[a.length - 1]
  const tiles = [
    { title: 'Revenue', value: `$${last(d.revenue).toFixed(1)}k`, delta: range === '7d' ? 6.1 : 8.2, data: d.revenue, kind: 'area' as const, good: true },
    { title: 'New signups', value: last(d.signups).toLocaleString('en-US'), delta: range === '7d' ? 9.4 : 12.6, data: d.signups, kind: 'bar' as const, good: true },
    { title: 'Open tickets', value: String(last(d.tickets)), delta: range === '7d' ? -11.5 : -27.7, data: d.tickets, kind: 'line' as const, good: false },
    { title: 'p95 latency', value: `${last(d.latency)} ms`, delta: range === '7d' ? -2.4 : -11.8, data: d.latency, kind: 'line' as const, good: false },
  ]
  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">Company pulse</span>
        <SegmentedControl data-part="Time range control" aria-label="Time range" value={range} onValueChange={(v) => v && setRange(v as '7d' | '30d')}>
          <SegmentedControlIndicator />
          <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
          <SegmentedControlItem value="30d">30 days</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2">
        {tiles.map((t) => (
          <Card key={t.title} className="flex flex-col gap-1 p-4">
            <span data-part="Card title" className="text-sm text-ink-2">
              {t.title}
            </span>
            <span className="flex items-baseline gap-2">
              <span data-part="Headline value" className="text-2xl font-semibold tabular-nums">
                {t.value}
              </span>
              <Delta v={t.delta} goodUp={t.good} />
            </span>
            <span className="text-xs text-ink-3">vs previous {range === '7d' ? '7 days' : '30 days'}</span>
            <div data-part="Chart area" className="mt-1 text-ink-2">
              <Spark data={t.data} kind={t.kind} className="h-10" label={`${t.title} over the last ${range === '7d' ? '7' : '30'} days, from ${t.data[0]} to ${last(t.data)}`} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

type Row = { label: string; value: number }
const PANELS: { title: string; col: string; rows: Row[] }[] = [
  { title: 'Pages', col: 'Path', rows: [{ label: '/', value: 9840 }, { label: '/pricing', value: 5210 }, { label: '/docs/getting-started', value: 3980 }, { label: '/blog/winter-release', value: 2470 }, { label: '/changelog', value: 1630 }] },
  { title: 'Referrers', col: 'Source', rows: [{ label: 'google.com', value: 11200 }, { label: 'Direct', value: 6890 }, { label: 'news.ycombinator.com', value: 2140 }, { label: 'github.com', value: 1720 }, { label: 'linkedin.com', value: 940 }] },
  { title: 'Countries', col: 'Country', rows: [{ label: 'United States', value: 8920 }, { label: 'Germany', value: 3410 }, { label: 'United Kingdom', value: 2760 }, { label: 'India', value: 2280 }, { label: 'Canada', value: 1470 }] },
]
const TOTAL_VIEWS = 23130
const DAYS14 = ['Dec 3', 'Dec 4', 'Dec 5', 'Dec 6', 'Dec 7', 'Dec 8', 'Dec 9', 'Dec 10', 'Dec 11', 'Dec 12', 'Dec 13', 'Dec 14', 'Dec 15', 'Dec 16']
const VIEWS = [1410, 1520, 1480, 1190, 1060, 1630, 1720, 1690, 1810, 1580, 1240, 1150, 1880, 1770]

type Filter = { panel: string; label: string; share: number } | null

function Breakdown({ filter, setFilter, menus }: { filter: Filter; setFilter: (f: Filter) => void; menus?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3 @md:grid-cols-3">
      {PANELS.map((p) => {
        const max = p.rows[0].value
        return (
          <Card key={p.title} data-part="Breakdown list" className="flex min-w-0 flex-col p-2">
            <div className="flex h-7 items-center justify-between gap-2 px-1 text-xs text-ink-3">
              <span className="font-semibold text-ink">{p.title}</span>
              <span className="flex items-center gap-1">
                Views
                {menus && (
                  <Menu>
                    <MenuTrigger data-part="Card menu" aria-label={`${p.title} options`} className="grid size-6 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink">
                      <I name="more" size={14} />
                    </MenuTrigger>
                    <MenuContent className="min-w-40">
                      <MenuItem>
                        <I name="download" size={14} /> Export CSV
                      </MenuItem>
                      <MenuItem>
                        <I name="expand" size={14} /> View all {p.title.toLowerCase()}
                      </MenuItem>
                    </MenuContent>
                  </Menu>
                )}
              </span>
            </div>
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0" aria-label={`${p.title}, filter by one`}>
              {p.rows.map((r) => {
                const on = filter?.label === r.label
                return (
                  <li key={r.label}>
                    <Button
                      aria-pressed={on}
                      onClick={() => setFilter(on ? null : { panel: p.title, label: r.label, share: r.value / TOTAL_VIEWS })}
                      className="relative flex h-7 w-full items-center justify-between gap-2 overflow-hidden rounded-(--radius-sm) border-0 bg-transparent px-2 text-start text-xs text-ink hover:bg-muted aria-pressed:font-semibold aria-pressed:outline aria-pressed:outline-1 aria-pressed:outline-ink"
                    >
                      <span aria-hidden="true" className="absolute inset-y-0 start-0 bg-muted" style={{ width: `${(r.value / max) * 100}%` }} />
                      <span className="relative min-w-0 truncate">{r.label}</span>
                      <span className="relative tabular-nums text-ink-2">{k(r.value)}</span>
                    </Button>
                  </li>
                )
              })}
            </ul>
          </Card>
        )
      })}
    </div>
  )
}

function FilterChip({ filter, clear }: { filter: Filter; clear: () => void }) {
  if (!filter) return null
  return (
    <span className="inline-flex h-7 items-center gap-1 rounded-full border border-line-strong bg-surface ps-2.5 pe-1 text-xs">
      <I name="filter" size={12} className="text-ink-3" />
      {filter.panel === 'Pages' ? 'Page' : filter.panel === 'Referrers' ? 'Referrer' : 'Country'} is <strong className="font-semibold">{filter.label}</strong>
      <IconBtn size="sm" label="Clear filter" icon="x" onClick={clear} className="size-5" />
    </span>
  )
}

/** Variation: Chart with breakdown panels. One main chart; ranked panels below double as filters for it. */
export function ChartWithBreakdownPanels() {
  const [range, setRange] = useState('14')
  const [filter, setFilter] = useState<Filter>(null)
  const share = filter?.share ?? 1
  const data = VIEWS.map((v) => Math.round(v * share))
  const total = data.reduce((a, b) => a + b, 0)
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2">
        <h2 className="m-0 flex-1 text-sm font-semibold">Traffic</h2>
        <Pick part="Time range control" label="Time range" items={[{ value: '14', label: 'Last 14 days' }, { value: '30', label: 'Last 30 days' }]} value={range} onChange={setRange} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
        <Card className="flex shrink-0 flex-col gap-2 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span data-part="Card title" className="text-sm text-ink-2">
              Page views
            </span>
            <span data-part="Headline value" className="text-xl font-semibold tabular-nums">
              {total.toLocaleString('en-US')}
            </span>
            <span className="flex-1" />
            <FilterChip filter={filter} clear={() => setFilter(null)} />
          </div>
          <Chart series={[{ name: 'Page views', data }]} x={DAYS14} every={3} fmt={k} readout className="h-32" label={`Page views per day${filter ? ` for ${filter.label}` : ''}, Dec 3 to 16, total ${total}`} />
        </Card>
        <Breakdown filter={filter} setFilter={setFilter} />
      </div>
    </div>
  )
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const CHANNELS: Series[] = [
  { name: 'Email', data: [1820, 1760, 1880, 1710, 1650, 1590, 1240, 1180, 1120, 1090, 1040, 980], tone: 'accent' },
  { name: 'Chat', data: [940, 980, 1010, 1060, 1100, 1150, 1020, 990, 970, 950, 930, 910], tone: 'ink' },
  { name: 'Phone', data: [410, 390, 400, 380, 370, 360, 330, 320, 310, 300, 290, 280], tone: 'ink-3' },
]

/** The chart's data as a table: one row per month, one column per visible series. */
function SeriesTable({ series, x }: { series: Series[]; x: string[] }) {
  const sig = series.map((s) => s.name + s.data.join()).join('|')
  const data = useMemo<TableRow[]>(() => x.map((month, i) => ({ id: month, month, ...Object.fromEntries(series.map((s) => [s.name, s.data[i]])) })), [sig, x.join()])
  const t = useExampleTable(data)
  return (
    <table className="w-full border-collapse text-xs tabular-nums">
      <caption className="sr-only">Support tickets per month by channel</caption>
      <thead>
        <tr className="h-7 border-b border-line text-ink-3">
          <th scope="col" className="text-start align-middle font-medium">Month</th>
          {series.map((s) => (
            <th key={s.name} scope="col" className="text-end align-middle font-medium">
              {s.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {t.paged.map((r) => (
          <tr key={r.id} className="h-7 border-b border-line">
            <th scope="row" className="text-start align-middle font-normal">{r.month}</th>
            {series.map((s) => (
              <td key={s.name} className="text-end align-middle">
                {Number(r[s.name]).toLocaleString('en-US')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Variation: Standalone chart component. Insight title, toolbar, legend toggles, axes, a keyboard readout and a table view. */
export function StandaloneChartComponent() {
  const [months, setMonths] = useState('12')
  const [shown, setShown] = useState<string[]>(['Email', 'Chat', 'Phone'])
  const [table, setTable] = useState(false)
  const from = 12 - Number(months)
  const series = CHANNELS.filter((s) => shown.includes(s.name)).map((s) => ({ ...s, data: s.data.slice(from) }))
  const x = MONTHS.slice(from).map((m) => `${m} 2026`)
  return (
    <Card className="flex w-full max-w-2xl flex-col gap-3 p-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 data-part="Card title" className="m-0 text-sm font-semibold">
            Email tickets fell 46% after the help center launched in July
          </h3>
          <p className="m-0 text-xs text-ink-3">Support tickets per month by channel, 2026</p>
        </div>
        <SegmentedControl data-part="Time range control" aria-label="Time range" value={months} onValueChange={(v) => v && setMonths(v as string)} className="hidden @sm:inline-flex">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="6">6M</SegmentedControlItem>
          <SegmentedControlItem value="12">12M</SegmentedControlItem>
        </SegmentedControl>
        <Menu>
          <MenuTrigger data-part="Card menu" aria-label="Chart options" className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink data-open:bg-muted">
            <I name="more" size={16} />
          </MenuTrigger>
          <MenuContent className="min-w-48">
            <MenuCheckboxItem value="table" checked={table} onCheckedChange={setTable}>
              <MenuItemIndicator keepMounted>
                <I name="check" size={14} />
              </MenuItemIndicator>
              Show as table
            </MenuCheckboxItem>
            <MenuSeparator />
            <MenuItem>
              <I name="download" size={14} /> Download CSV
            </MenuItem>
            <MenuItem>
              <I name="image" size={14} /> Download PNG
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <div data-part="Legend" role="group" aria-label="Series" className="flex flex-wrap gap-x-4 gap-y-1">
        {CHANNELS.map((s) => (
          <label key={s.name} className="flex cursor-pointer items-center gap-1.5 text-xs text-ink-2">
            <Checkbox checked={shown.includes(s.name)} onCheckedChange={(c) => setShown(c ? [...shown, s.name] : shown.filter((n) => n !== s.name))}>
              <CheckboxIndicator />
            </Checkbox>
            <Swatch tone={s.tone} />
            {s.name}
          </label>
        ))}
      </div>
      {table ? (
        <div className="max-h-48 overflow-auto">
          <SeriesTable series={series} x={x} />
        </div>
      ) : series.length ? (
        <div className="flex gap-1">
          {/* design-lint-ignore vertical axis title needs writing-mode, which has no utility */}
          <span aria-hidden="true" className="w-4 shrink-0 self-center text-xs text-ink-3 [writing-mode:vertical-rl] rotate-180">
            Tickets
          </span>
          <Chart series={series} x={x} every={2} fmt={k} readout className="h-44 min-w-0 flex-1" label={`Tickets per month: ${series.map((s) => `${s.name} from ${s.data[0]} to ${s.data[s.data.length - 1]}`).join('; ')}`} />
        </div>
      ) : (
        <p className="m-0 grid h-44 place-items-center rounded-(--radius-sm) bg-paper text-sm text-ink-3">Pick at least one channel to draw the chart.</p>
      )}
    </Card>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

type Span = '3' | '4' | '6' | '8' | '12'
const SPAN: Record<Span, string> = { '3': '@lg:col-span-3', '4': '@lg:col-span-4', '6': '@lg:col-span-6', '8': '@lg:col-span-8', '12': '@lg:col-span-12' }
const SPAN_LABEL: Record<Span, string> = { '3': 'Quarter (3/12)', '4': 'Third (4/12)', '6': 'Half (6/12)', '8': 'Two thirds (8/12)', '12': 'Full width' }

/** Pattern as seen in Mixpanel: cards snap to twelfths of the row, up to four per row, each with a gripper and a menu to resize or move. */
export function MixpanelBoardCard() {
  const [range, setRange] = useState('30')
  const [cards, setCards] = useState<{ id: BoardCardId; span: Span }[]>([
    { id: 'wau', span: '8' },
    { id: 'funnel', span: '4' },
    { id: 'plans', span: '4' },
    { id: 'retention', span: '4' },
    { id: 'countries', span: '4' },
  ])
  const scale = Number(range) / 30
  const move = (i: number, by: number) => {
    const next = [...cards]
    const [c] = next.splice(i, 1)
    next.splice(i + by, 0, c)
    setCards(next)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <BoardHeader title="Product health" range={range} setRange={setRange}>
        <Btn size="sm" variant="primary" icon="plus">
          Add
        </Btn>
      </BoardHeader>
      <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-auto p-3 @lg:grid-cols-12">
        {cards.map((c, i) => (
          <Card key={c.id} className={cx('group flex min-h-48 min-w-0 flex-col gap-2 p-3', SPAN[c.span])}>
            <div className="flex items-center gap-1">
              <I name="drag" size={14} className="-ms-1 text-ink-3" />
              <h3 data-part="Card title" className="m-0 min-w-0 flex-1 truncate text-sm font-semibold">
                {CARD_TITLES[c.id]}
              </h3>
              <Menu>
                <MenuTrigger data-part="Card menu" aria-label={`${CARD_TITLES[c.id]} options`} className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink data-open:bg-muted">
                  <I name="more" size={16} />
                </MenuTrigger>
                <MenuContent className="min-w-52">
                  <MenuGroupLabel>Width</MenuGroupLabel>
                  <MenuRadioGroup value={c.span} onValueChange={(v) => v && setCards(cards.map((x) => (x.id === c.id ? { ...x, span: v as Span } : x)))}>
                    {(Object.keys(SPAN) as Span[]).map((s) => (
                      <MenuRadioItem key={s} value={s} closeOnSelect>
                        <span className="flex-1">{SPAN_LABEL[s]}</span>
                        <MenuItemIndicator />
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                  <MenuSeparator />
                  <MenuItem disabled={i === 0} onSelect={() => move(i, -1)}>
                    <I name="arrowLeft" size={14} /> Move earlier
                  </MenuItem>
                  <MenuItem disabled={i === cards.length - 1} onSelect={() => move(i, 1)}>
                    <I name="arrowRight" size={14} /> Move later
                  </MenuItem>
                </MenuContent>
              </Menu>
            </div>
            <BoardCardBody id={c.id} scale={scale} />
          </Card>
        ))}
      </div>
    </div>
  )
}

const STRIPE_TILES = [
  { title: 'Gross volume', cur: [4.2, 5.1, 4.8, 6.3, 5.9, 3.1, 2.8], prev: [3.9, 4.4, 4.6, 5.1, 5.3, 2.9, 2.4], fmt: (n: number) => `$${n.toFixed(1)}k` },
  { title: 'Net volume', cur: [4.0, 4.9, 4.6, 6.0, 5.6, 3.0, 2.7], prev: [3.7, 4.2, 4.4, 4.9, 5.1, 2.8, 2.3], fmt: (n: number) => `$${n.toFixed(1)}k` },
  { title: 'New customers', cur: [38, 44, 41, 52, 49, 21, 18], prev: [31, 36, 40, 43, 45, 19, 17], fmt: (n: number) => `${Math.round(n)}` },
  { title: 'Successful payments', cur: [212, 248, 236, 301, 288, 142, 131], prev: [196, 221, 230, 259, 266, 128, 119], fmt: (n: number) => `${Math.round(n)}` },
]

/** Pattern as seen in Stripe: chart tiles follow three shared pickers (date range, interval, comparison), with Add and Edit for the set. */
export function StripeHomeChart() {
  const [range, setRange] = useState('7')
  const [interval, setStep] = useState('day')
  const [compare, setCompare] = useState('period')
  const days = ['Dec 10', 'Dec 11', 'Dec 12', 'Dec 13', 'Dec 14', 'Dec 15', 'Dec 16']
  const f = Number(range) / 7
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-2 px-4 pt-3 pb-2">
        <h2 className="m-0 me-auto text-base font-semibold">Your overview</h2>
        <Btn size="sm" icon="plus">
          Add
        </Btn>
        <Btn size="sm" icon="edit">
          Edit
        </Btn>
      </div>
      <div data-part="Time range control" className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 pb-3">
        <Pick label="Date range" items={[{ value: '7', label: 'Last 7 days' }, { value: '28', label: 'Last 4 weeks' }]} value={range} onChange={setRange} />
        <Pick label="Interval" items={[{ value: 'day', label: 'Daily' }, { value: 'week', label: 'Weekly' }]} value={interval} onChange={setStep} className="@max-sm:hidden" />
        <span className="hidden text-xs text-ink-3 @md:inline">compared to</span>
        <Pick label="Compare to" items={[{ value: 'period', label: 'Previous period' }, { value: 'year', label: 'Previous year' }, { value: 'none', label: 'No comparison' }]} value={compare} onChange={setCompare} className="@max-md:hidden" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-x-6 gap-y-4 overflow-auto p-4 @md:auto-rows-fr @md:grid-cols-2 @md:content-stretch">
        {STRIPE_TILES.map((t) => {
          const cur = t.cur.map((v) => v * f)
          const prev = t.prev.map((v) => v * f * (compare === 'year' ? 0.7 : 1))
          const sum = cur.reduce((a, b) => a + b, 0)
          const psum = prev.reduce((a, b) => a + b, 0)
          const series: Series[] = [{ name: 'This period', data: cur, tone: 'accent' }, ...(compare === 'none' ? [] : [{ name: compare === 'year' ? 'Last year' : 'Previous period', data: prev, tone: 'ink-3' as Tone }])]
          return (
            <section key={t.title} className="flex min-h-40 min-w-0 flex-col gap-1">
              <div className="flex items-center gap-2">
                <h3 data-part="Card title" className="m-0 flex-1 truncate text-sm font-medium text-ink-2">
                  {t.title}
                </h3>
                <CardMenu title={t.title} />
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span data-part="Headline value" className="text-xl font-semibold tabular-nums">
                  {t.fmt(sum)}
                </span>
                {compare !== 'none' && <span className="text-xs tabular-nums text-ink-3">{t.fmt(psum)} {compare === 'year' ? 'last year' : 'previous period'}</span>}
              </div>
              <Chart series={series} x={interval === 'week' ? ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'] : days} every={6} fmt={t.fmt} className="min-h-20 flex-1" label={`${t.title}: ${t.fmt(sum)}${compare === 'none' ? '' : `, against ${t.fmt(psum)}`}`} />
            </section>
          )
        })}
      </div>
    </div>
  )
}

const V_METRICS = [
  { value: 'visitors', label: 'Visitors', shown: '12.4K', d: 18, data: [810, 870, 860, 690, 620, 920, 980, 960, 1030, 900, 710, 660, 1070, 1010] },
  { value: 'views', label: 'Page views', shown: '23.1K', d: 9, data: VIEWS },
  { value: 'bounce', label: 'Bounce rate', shown: '38%', d: -3, data: [41, 40, 40, 43, 44, 39, 38, 38, 37, 38, 42, 43, 36, 37] },
]

/** Pattern as seen in Vercel: number tabs over one chart, timeframe and environment top right, and filterable panels with export below. */
export function VercelWebAnalytics() {
  const [metric, setMetric] = useState('visitors')
  const [range, setRange] = useState('14')
  const [env, setEnv] = useState('production')
  const [filter, setFilter] = useState<Filter>(null)
  const m = V_METRICS.find((x) => x.value === metric) ?? V_METRICS[0]
  const share = metric === 'bounce' ? 1 : (filter?.share ?? 1)
  const data = m.data.map((v) => Math.round(v * share))
  const fmt = metric === 'bounce' ? pctFmt : k
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-2">
        <h2 className="m-0 me-auto text-sm font-semibold">Web Analytics</h2>
        <FilterChip filter={filter} clear={() => setFilter(null)} />
        <Pick label="Environment" items={[{ value: 'production', label: 'Production' }, { value: 'preview', label: 'Preview' }]} value={env} onChange={setEnv} className="@max-md:hidden" />
        <Pick part="Time range control" label="Timeframe" items={[{ value: '14', label: 'Last 14 days' }, { value: '30', label: 'Last 30 days' }]} value={range} onChange={setRange} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
        <Card className="shrink-0 overflow-hidden">
          <Tabs value={metric} onValueChange={(v) => v && setMetric(v as string)} className="gap-0">
            <TabsList aria-label="Metric" className="border-line">
              {V_METRICS.map((x) => (
                <TabsTab key={x.value} value={x.value} className="-mb-px h-auto min-w-0 flex-1 flex-col items-start gap-0.5 px-3 py-2 text-start @sm:flex-none @sm:pe-8">
                  <span className="text-xs font-medium uppercase text-ink-3">{x.label}</span>
                  <span className="flex flex-wrap items-baseline gap-2">
                    <span data-part="Headline value" className="text-xl font-semibold tabular-nums text-ink">
                      {x.shown}
                    </span>
                    <Delta v={x.d} goodUp={x.value !== 'bounce'} />
                  </span>
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
          <div className="p-3">
            <Chart series={[{ name: m.label, data }]} x={DAYS14} every={3} fmt={fmt} readout className="h-28" label={`${m.label} per day, Dec 3 to 16${filter ? ` for ${filter.label}` : ''}`} />
          </div>
        </Card>
        <Breakdown filter={filter} setFilter={setFilter} menus />
      </div>
    </div>
  )
}

/** Pattern as seen in SAP Fiori: an overview card with a KPI header over a chart; the header opens the full analysis. */
export function FioriAnalyticalCard() {
  const parts = [
    { label: 'Raw materials', value: 1.24, tone: 'text-ink' },
    { label: 'Packaging', value: 0.71, tone: 'text-accent' },
    { label: 'Logistics', value: 0.56, tone: 'text-ink-3' },
    { label: 'Services', value: 0.35, tone: 'text-line-strong' },
  ]
  const total = parts.reduce((a, p) => a + p.value, 0)
  const C = 2 * Math.PI * 15.9155
  let offset = 0
  return (
    <Card className="w-full max-w-sm overflow-hidden">
      <a href="#" onClick={prevent} className="block border-b border-line p-4 text-ink no-underline hover:bg-paper">
        <span data-part="Card title" className="block text-sm font-semibold">
          Open purchase orders
        </span>
        <span className="block text-xs text-ink-3">By supplier category · EUR · December 2026</span>
        <span className="mt-3 flex items-end justify-between gap-4">
          <span className="flex items-baseline gap-1">
            <span data-part="Headline value" className="text-4xl font-light tabular-nums">
              {total.toFixed(2)}
            </span>
            <span className="text-sm text-ink-2">M</span>
            <I name="arrowUp" size={20} className="ms-1 self-center text-ink-2" />
            <span className="sr-only">trending up</span>
          </span>
          <span className="grid grid-cols-2 gap-x-3 text-xs">
            <span className="text-ink-3">Target</span>
            <span className="text-end tabular-nums">3.00 M</span>
            <span className="text-ink-3">Deviation</span>
            <span className="text-end tabular-nums">−4.7 %</span>
          </span>
        </span>
      </a>
      <div className="flex items-center gap-4 p-4">
        <svg data-part="Chart area" viewBox="0 0 42 42" role="img" aria-label={`Open orders by category: ${parts.map((p) => `${p.label} ${p.value} M`).join(', ')}`} className="size-28 shrink-0 -rotate-90">
          {parts.map((p) => {
            const len = (p.value / total) * C
            const el = <circle key={p.label} cx="21" cy="21" r="15.9155" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray={`${len - 0.6} ${C - len + 0.6}`} strokeDashoffset={-offset} className={p.tone} />
            offset += len
            return el
          })}
        </svg>
        <ol data-part="Legend" className="m-0 flex min-w-0 flex-1 list-none flex-col gap-1.5 p-0 text-xs">
          {parts.map((p) => (
            <li key={p.label} className="flex items-center gap-2">
              <span aria-hidden="true" className={cx('size-3 shrink-0 rounded-sm bg-current', p.tone)} />
              <span className="min-w-0 flex-1 truncate">{p.label}</span>
              <span className="tabular-nums text-ink-2">{p.value.toFixed(2)} M</span>
              <span className="w-8 text-end tabular-nums text-ink-3">{Math.round((p.value / total) * 100)}%</span>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  )
}
