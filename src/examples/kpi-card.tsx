import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter'
import { Select, SelectContent, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Badge, Btn, Card, I, Spark, Tip, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

/** Signed change with an arrow; worse changes get the soft accent fill, so meaning is in the arrow and sign too. */
function Delta({ v, unit = '%', goodUp = true, className }: { v: number; unit?: string; goodUp?: boolean; className?: string }) {
  const up = v >= 0
  const good = up === goodUp
  return (
    <Badge data-part="Change indicator" tone={good ? 'neutral' : 'soft'} icon={up ? 'arrowUp' : 'arrowDown'} className={cx('tabular-nums', className)}>
      {up ? '+' : '−'}
      {Math.abs(v).toLocaleString('en-US')}
      {unit}
      <span className="sr-only">{good ? ', better' : ', worse'}</span>
    </Badge>
  )
}

type Opt = { value: string; label: string }

function Pick({ label, items, value, onChange, className }: { label: string; items: Opt[]; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <Select items={items} value={value} onValueChange={(v: unknown) => typeof v === 'string' && onChange(v)}>
      <SelectTrigger aria-label={label} className={cx('h-8 min-w-0 gap-2 px-2.5 text-sm', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="min-w-44" />
    </Select>
  )
}

function CardLink({ label = 'View report' }: { label?: string }) {
  return (
    <Tip label={label}>
      <a href="#" onClick={prevent} aria-label={label} data-part="Card link" className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink">
        <I name="arrowRight" size={14} />
      </a>
    </Tip>
  )
}

/** Simple bars from HTML boxes, with the numbers in the accessible name. */
function Bars({ data, labels, label, active, className }: { data: number[]; labels: string[]; label: string; active?: number; className?: string }) {
  const max = Math.max(...data)
  return (
    <div role="img" aria-label={label} className={cx('flex min-h-0 flex-col gap-1', className)}>
      <div aria-hidden="true" className="flex min-h-0 flex-1 items-end gap-1.5 border-b border-line">
        {data.map((d, i) => (
          <div key={labels[i]} className={cx('min-w-0 flex-1 rounded-t-(--radius-sm)', i === active ? 'bg-accent' : 'bg-ink-3/40')} style={{ height: `${(d / max) * 100}%` }} />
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

/** Line chart with y ticks and x labels outside the stretched SVG, so text never distorts. */
function Line({ data, prev, x, label, fmt, className }: { data: number[]; prev?: number[]; x: string[]; label: string; fmt: (n: number) => string; className?: string }) {
  const W = 600
  const H = 200
  const all = [...data, ...(prev ?? [])]
  const hi = Math.max(...all) * 1.05
  const lo = Math.min(...all) * 0.85
  const px = (i: number) => (i / (data.length - 1)) * W
  const py = (v: number) => H - ((v - lo) / (hi - lo)) * H
  const path = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join('')
  const ticks = [hi, (hi + lo) / 2, lo]
  return (
    <figure className={cx('m-0 flex min-h-0 flex-col gap-1', className)}>
      <div className="flex min-h-0 flex-1 gap-2">
        <div aria-hidden="true" className="relative w-10 shrink-0 text-xs tabular-nums text-ink-3">
          {ticks.map((t, i) => (
            <span key={i} className="absolute end-0 -translate-y-1/2" style={{ top: `${(i / 2) * 100}%` }}>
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
            {prev && <path d={path(prev)} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="4 4" className="text-ink-3" vectorEffect="non-scaling-stroke" />}
            <path d={`${path(data)}L${W},${H}L0,${H}Z`} fill="currentColor" opacity={0.1} className="text-accent" />
            <path d={path(data)} fill="none" stroke="currentColor" strokeWidth={2} className="text-accent" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="ms-12 flex justify-between text-xs text-ink-3">
        {x.map((l, i) => (
          <span key={l} className={i && i < x.length - 1 ? 'hidden @md:inline' : undefined}>
            {l}
          </span>
        ))}
      </div>
    </figure>
  )
}

const DAYS = ['Dec 1', 'Dec 4', 'Dec 7', 'Dec 10', 'Dec 13', 'Dec 16']
const k = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${Math.round(n)}`)

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Plain statistic. Label and value with a prefix or suffix, nothing else. */
export function PlainStatistic() {
  const stats: { label: string; prefix?: string; value: string; suffix?: string }[] = [
    { label: 'Monthly recurring revenue', prefix: '$', value: '84,210' },
    { label: 'Active seats', value: '3,482', suffix: 'of 4,000' },
    { label: 'Net revenue retention', value: '112.4', suffix: '%' },
  ]
  return (
    <dl className="m-0 grid w-full max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-(--radius) border border-line bg-line @md:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1 bg-surface p-4">
          <dt data-part="Metric label" className="text-xs text-ink-3">
            {s.label}
          </dt>
          <dd data-part="Value" className="m-0 flex items-baseline gap-1 text-2xl font-semibold tabular-nums">
            {s.prefix && <span className="text-base text-ink-2">{s.prefix}</span>}
            {s.value}
            {s.suffix && <span className="text-sm font-normal text-ink-3">{s.suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Variation: Metric with sparkline. Value, change against the previous period and a small trend. */
export function MetricWithSparkline() {
  const cards = [
    { label: 'Revenue', value: '$128.4k', d: 8.2, unit: '%', good: true, data: [82, 88, 85, 94, 101, 98, 110, 118, 112, 124, 128] },
    { label: 'Orders', value: '2,914', d: 3.1, unit: '%', good: true, data: [210, 240, 232, 251, 248, 262, 270, 266, 281, 279, 291] },
    { label: 'Returning customers', value: '31.6%', d: -1.4, unit: ' pts', good: true, data: [34, 33.5, 33.8, 33, 32.6, 32.9, 32.1, 31.8, 32, 31.5, 31.6] },
  ]
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-3 @md:grid-cols-3">
      {cards.map((c) => (
        <Card key={c.label} className="flex flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <span data-part="Metric label" className="text-sm text-ink-2">
              {c.label}
            </span>
            <CardLink label={`View ${c.label.toLowerCase()} report`} />
          </div>
          <div className="flex items-baseline gap-2">
            <span data-part="Value" className="text-2xl font-semibold tabular-nums">
              {c.value}
            </span>
            <Delta v={c.d} unit={c.unit} goodUp={c.good} />
          </div>
          <span data-part="Comparison period" className="text-xs text-ink-3">
            vs Nov 6 – Nov 30
          </span>
          <div data-part="Sparkline" className={c.d >= 0 ? 'text-ink-2' : 'text-accent'}>
            <Spark data={c.data} kind="area" label={`${c.label} over the last 30 days, from ${c.data[0]} to ${c.data[c.data.length - 1]}`} />
          </div>
        </Card>
      ))}
    </div>
  )
}

const TAB_METRICS = [
  { value: 'mrr', label: 'MRR', shown: '$84.2k', d: 4.6, good: true, data: [76.1, 77.4, 78.9, 80.2, 82.8, 84.2], fmt: (n: number) => `$${n.toFixed(0)}k` },
  { value: 'trials', label: 'New trials', shown: '1,284', d: 12.9, good: true, data: [168, 201, 188, 232, 241, 254], fmt: k },
  { value: 'churn', label: 'Churned', shown: '$3.1k', d: 9.4, good: false, data: [0.4, 0.6, 0.5, 0.7, 0.4, 0.5], fmt: (n: number) => `$${n.toFixed(1)}k` },
] as const

/** Variation: KPI tabs over a chart. Each number is a tab; the chart below follows the chosen one. */
export function KpiTabsOverAChart() {
  return (
    <Card className="w-full max-w-2xl overflow-hidden">
      <Tabs defaultValue="mrr" className="gap-0">
        <TabsList aria-label="Metrics" className="grid grid-cols-3 border-line">
          {TAB_METRICS.map((m) => (
            <TabsTab key={m.value} value={m.value} className="h-auto flex-col items-start gap-1 border-e border-line px-4 py-3 text-start last:border-e-0 data-selected:bg-paper">
              <span data-part="Metric label" className="text-xs font-normal text-ink-3">
                {m.label}
              </span>
              <span data-part="Value" className="text-xl font-semibold tabular-nums text-ink">
                {m.shown}
              </span>
              <Delta v={m.d} goodUp={m.value !== 'churn'} className="self-start" />
            </TabsTab>
          ))}
        </TabsList>
        {TAB_METRICS.map((m) => (
          <TabsPanel key={m.value} value={m.value} className="flex flex-col gap-2 p-4">
            <span data-part="Comparison period" className="text-xs text-ink-3">
              Dec 1 – Dec 16, 2026 · compared with the same days in November
            </span>
            <div data-part="Sparkline" className="h-40">
              <Line data={[...m.data]} x={DAYS} fmt={m.fmt} className="h-full" label={`${m.label} by 3-day period, ending at ${m.shown}`} />
            </div>
          </TabsPanel>
        ))}
      </Tabs>
    </Card>
  )
}

function TargetCard({ label, value, target, pct, status, icon, deviation, note }: { label: string; value: string; target: string; pct: number; status: string; icon: IconName; deviation: ReactNode; note: string }) {
  const behind = icon === 'alert'
  return (
    <Card className="flex flex-col gap-3 p-4">
      <span data-part="Metric label" className="text-sm text-ink-2">
        {label}
      </span>
      <div className="flex items-baseline justify-between gap-2">
        <span data-part="Value" className="text-2xl font-semibold tabular-nums">
          {value}
        </span>
        <Badge tone={behind ? 'soft' : 'strong'} icon={icon}>
          {status}
        </Badge>
      </div>
      <Meter value={Math.min(pct, 100)} aria-label={`${label}: ${pct}% of target`} className="min-w-0">
        <MeterTrack className="relative h-2">
          <MeterIndicator className={behind ? 'bg-accent' : 'bg-ink'} />
        </MeterTrack>
      </Meter>
      <div className="flex items-center justify-between gap-2 text-xs text-ink-3">
        <span data-part="Comparison period">Target {target}</span>
        <span data-part="Change indicator" className="font-medium tabular-nums text-ink-2">
          {deviation}
        </span>
      </div>
      <span className="text-xs text-ink-3">{note}</span>
    </Card>
  )
}

/** Variation: KPI with target. Each value is judged against its goal, with the deviation in words and a meter. */
export function KpiWithTarget() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-3 @md:grid-cols-3">
      <TargetCard label="Q4 bookings" value="$1.42M" target="$1.60M" pct={89} status="Behind" icon="alert" deviation="−11.3%" note="14 days left in the quarter" />
      <TargetCard label="First response time" value="1h 48m" target="2h" pct={100} status="On track" icon="checkCircle" deviation="−12m" note="Median, last 7 days" />
      <TargetCard label="API uptime" value="99.97%" target="99.90%" pct={100} status="Met" icon="checkCircle" deviation="+0.07 pts" note="December to date" />
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** Pattern as seen in Ant Design: statistics with prefix, precision, a trend value, a loading state and a countdown. */
export function AntStatistic() {
  const [loading, setLoading] = useState(false)
  const [left, setLeft] = useState(2 * 3600 + 14 * 60 + 9)
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const refresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 900)
  }
  const value = (v: ReactNode) =>
    loading ? <span className="block h-8 w-28 animate-pulse rounded-(--radius-sm) bg-muted motion-reduce:animate-none" aria-label="Loading" /> : v
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 @sm:grid-cols-2 @lg:grid-cols-4" aria-busy={loading}>
        <div className="flex flex-col gap-1">
          <span data-part="Metric label" className="truncate text-sm text-ink-3">
            Active users
          </span>
          <span data-part="Value" className="text-2xl tabular-nums">
            {value('112,893')}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span data-part="Metric label" className="truncate text-sm text-ink-3">
            Balance (USD)
          </span>
          <span data-part="Value" className="text-2xl tabular-nums">
            {value(
              <>
                112,893<span className="text-base">.00</span>
              </>,
            )}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span data-part="Metric label" className="truncate text-sm text-ink-3">
            Week over week
          </span>
          <span data-part="Change indicator" className="flex items-center gap-1 text-2xl tabular-nums">
            {value(
              <>
                <I name="arrowUp" size={20} aria-hidden="true" />
                11.28<span className="text-base">%</span>
                <span className="sr-only">up</span>
              </>,
            )}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span data-part="Metric label" className="truncate text-sm text-ink-3">
            Winter sale ends in
          </span>
          <span data-part="Value" className="text-2xl tabular-nums" role="timer" aria-label={`${Math.floor(left / 3600)} hours ${Math.floor((left % 3600) / 60)} minutes left`}>
            {pad(Math.floor(left / 3600))}:{pad(Math.floor((left % 3600) / 60))}:{pad(left % 60)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-line pt-3">
        <Btn size="sm" icon="refresh" onClick={refresh} disabled={loading}>
          Refresh
        </Btn>
        <span className="text-xs text-ink-3">Updated Dec 17, 2026 at 09:42</span>
      </div>
    </div>
  )
}

const RANGES: Opt[] = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
]
const COMPARE: Opt[] = [
  { value: 'period', label: 'Previous period' },
  { value: 'year', label: 'Previous year' },
]

/** Pattern as seen in Shopify: abbreviated metric cards with change, a small graph and a report link, under shared date and comparison pickers. */
export function ShopifyAnalyticsMetric() {
  const [range, setRange] = useState('30')
  const [compare, setCompare] = useState('period')
  const f = Number(range) / 30
  const cmp = compare === 'year' ? 'vs Dec 2025' : `vs previous ${range} days`
  const metrics = [
    { label: 'Total sales', value: `$${(48.2 * f).toFixed(1)}K`, d: 12, data: [3, 4, 3.5, 5, 4.6, 5.8, 6.1, 5.4, 6.8, 7.2] },
    { label: 'Sessions', value: `${(31.4 * f).toFixed(1)}K`, d: 6, data: [20, 22, 21, 25, 24, 27, 26, 29, 28, 31] },
    { label: 'Conversion rate', value: '2.9%', d: -0.3, unit: ' pts', data: [3.3, 3.2, 3.1, 3.2, 3, 3, 2.9, 3, 2.9, 2.9] },
    { label: 'Orders', value: `${Math.round(1046 * f).toLocaleString('en-US')}`, d: 9, data: [80, 92, 88, 101, 97, 110, 108, 115, 121, 126] },
    { label: 'Average order value', value: '$46.08', d: 3, data: [43, 44, 44.5, 44, 45, 45.2, 45.8, 45.5, 46, 46.1] },
    { label: 'Returning customer rate', value: '27.4%', d: 1.1, unit: ' pts', data: [25, 25.4, 26, 25.8, 26.3, 26.8, 27, 26.9, 27.2, 27.4] },
  ]
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2">
        <h2 className="m-0 flex-1 text-sm font-semibold">Analytics</h2>
        <Pick label="Date range" items={RANGES} value={range} onChange={setRange} />
        <Pick label="Compare to" items={COMPARE} value={compare} onChange={setCompare} className="hidden @md:inline-flex" />
      </div>
      <div className="grid min-h-0 flex-1 content-start grid-cols-1 gap-3 overflow-auto p-4 @lg:auto-rows-fr @lg:content-stretch @sm:grid-cols-2 @lg:grid-cols-3">
        {metrics.map((m) => (
          <Card key={m.label} className="flex min-h-32 flex-col gap-1 p-3">
            <div className="flex items-center justify-between gap-2">
              <span data-part="Metric label" className="truncate text-sm font-medium">
                {m.label}
              </span>
              <CardLink label={`View ${m.label.toLowerCase()} report`} />
            </div>
            <div className="flex items-baseline gap-2">
              <span data-part="Value" className="text-xl font-semibold tabular-nums">
                {m.value}
              </span>
              <Delta v={m.d} unit={m.unit ?? '%'} />
            </div>
            <span data-part="Comparison period" className="text-xs text-ink-3">
              {cmp}
            </span>
            <div data-part="Sparkline" className="mt-auto text-ink-2">
              <Spark data={m.data} kind="line" label={`${m.label} trend, ${m.d >= 0 ? 'rising' : 'falling'}`} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

const VERCEL = [
  { value: 'visitors', label: 'Visitors', shown: '12.4K', d: 18, data: [1420, 1610, 1580, 1890, 2040, 1760, 2110] },
  { value: 'views', label: 'Page views', shown: '41.9K', d: 9, data: [5100, 5600, 5480, 6300, 6900, 5900, 6620] },
  { value: 'bounce', label: 'Bounce rate', shown: '38%', d: -3, data: [41, 40, 39, 38, 37, 38, 36] },
]
const WEEK = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed']

/** Pattern as seen in Vercel: flush number tabs with the change beside each value; the chart follows the chosen tab. */
export function VercelAnalyticsKpis() {
  const [range, setRange] = useState('7')
  return (
    <Card className="w-full max-w-3xl overflow-hidden">
      <Tabs defaultValue="visitors" className="gap-0">
        <div className="flex items-stretch border-b border-line">
          <TabsList aria-label="Metrics" className="flex min-w-0 flex-1 border-b-0">
            {VERCEL.map((m) => (
              <TabsTab key={m.value} value={m.value} className="-mb-px h-auto min-w-0 flex-1 flex-col items-start gap-0.5 border-b-2 px-4 py-3 text-start @sm:flex-none @sm:pe-8">
                <span data-part="Metric label" className="whitespace-nowrap text-xs font-medium uppercase text-ink-3">
                  {m.label}
                </span>
                <span className="flex flex-wrap items-baseline gap-2">
                  <span data-part="Value" className="text-2xl font-semibold tabular-nums text-ink">
                    {m.shown}
                  </span>
                  <Delta v={m.d} goodUp={m.value !== 'bounce'} />
                </span>
              </TabsTab>
            ))}
          </TabsList>
          <div className="hidden items-center px-3 @md:flex">
            <Pick label="Time range" items={[{ value: '7', label: 'Last 7 days' }, { value: '30', label: 'Last 30 days' }]} value={range} onChange={setRange} />
          </div>
        </div>
        {VERCEL.map((m) => (
          <TabsPanel key={m.value} value={m.value} className="flex flex-col gap-2 p-4">
            <span data-part="Comparison period" className="text-xs text-ink-3">
              Compared with Dec 3 – Dec 9
            </span>
            <div data-part="Sparkline" className="h-36">
              <Bars data={m.data} labels={WEEK} active={6} className="h-full" label={`${m.label} per day, Dec 10 to 16: ${m.data.join(', ')}`} />
            </div>
          </TabsPanel>
        ))}
      </Tabs>
    </Card>
  )
}

/** Pattern as seen in SAP Fiori: a card whose KPI header shows value, unit and trend against a target, with the deviation and status in words. */
export function FioriKpiHeader() {
  const months = [
    { m: 'Oct', v: 1.52, t: 1.6 },
    { m: 'Nov', v: 1.41, t: 1.6 },
    { m: 'Dec', v: 1.28, t: 1.6 },
  ]
  return (
    <Card className="w-full max-w-sm overflow-hidden">
      <a href="#" onClick={prevent} data-part="Card link" className="block border-b border-line p-4 text-ink no-underline hover:bg-paper">
        <span data-part="Metric label" className="block text-sm font-semibold">
          Revenue by quarter
        </span>
        <span data-part="Comparison period" className="block text-xs text-ink-3">
          EUR · Q4 2026 to date
        </span>
        <span className="mt-3 flex items-end justify-between gap-4">
          <span className="flex items-baseline gap-1">
            <span data-part="Value" className="text-4xl font-light tabular-nums">
              4.21
            </span>
            <span className="text-sm text-ink-2">M</span>
            <span data-part="Change indicator" className="ms-1 inline-flex items-center gap-1 self-center">
              <I name="arrowDown" size={20} className="text-accent" />
              <span className="sr-only">Trending down</span>
            </span>
          </span>
          <span className="grid grid-cols-2 gap-x-3 text-xs">
            <span className="text-ink-3">Target</span>
            <span className="text-end tabular-nums">4.80 M</span>
            <span className="text-ink-3">Deviation</span>
            <span className="text-end tabular-nums">−12.3 %</span>
          </span>
        </span>
        <span className="mt-2 flex">
          <Badge tone="soft" icon="alert">
            Critical: below target
          </Badge>
        </span>
      </a>
      <div data-part="Sparkline" className="flex flex-col gap-2 p-4">
        <div role="img" aria-label="Monthly revenue against a 1.6 M target: October 1.52 M, November 1.41 M, December 1.28 M so far" className="flex h-28 items-end gap-6 border-b border-line px-4">
          {months.map((x) => (
            <div key={x.m} className="relative flex h-full flex-1 items-end">
              <div aria-hidden="true" className="absolute inset-x-0 border-t-2 border-dashed border-ink-3" style={{ bottom: `${(x.t / 1.8) * 100}%` }} />
              <div aria-hidden="true" className="w-full rounded-t-(--radius-sm) bg-ink-2" style={{ height: `${(x.v / 1.8) * 100}%` }} />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="flex gap-6 px-4 text-xs text-ink-3">
          {months.map((x) => (
            <span key={x.m} className="flex-1 text-center">
              {x.m}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 text-xs text-ink-2">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-sm bg-ink-2" /> Actual
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="w-4 border-t-2 border-dashed border-ink-3" /> Monthly target
          </span>
        </div>
      </div>
    </Card>
  )
}

