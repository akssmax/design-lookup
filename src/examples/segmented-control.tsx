import { useState } from 'react'
import type { ReactNode } from 'react'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { Tooltip, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from '@hugeicons/core-free-icons'
import { Ava, Badge, Btn, Card, I, Spark, TipContent, cx } from './_kit'
import type { IconName } from './_kit'
import { IssueRows } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

// design-lint-ignore slide only after the first placement, as ui-sdk documents
const INDICATOR = 'transition-[left,top,width,height] duration-200 not-data-visible:hidden data-[activation-direction=none]:transition-none motion-reduce:transition-none'
const ITEM = 'gap-1.5 text-sm data-checked:font-semibold'

function Indicator({ square }: { square?: boolean }) {
  return <SegmentedControlIndicator data-part="Selected segment" className={cx(INDICATOR, square && 'rounded-(--radius-sm)')} />
}

/** Rounded-rectangle look instead of the default pill. */
const SQUARE = 'rounded-(--radius)'
const SQUARE_ITEM = 'rounded-(--radius-sm)'

function Count({ children }: { children: ReactNode }) {
  return (
    <span data-part="Segment count" className="rounded-full bg-muted px-1.5 text-xs tabular-nums text-ink-2 in-data-checked:bg-accent-soft in-data-checked:text-ink">
      {children}
    </span>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

const RANGES = {
  '7d': { label: '7D', name: 'Last 7 days', total: '$18,240', delta: '+4.1%', data: [12, 14, 13, 17, 16, 19, 21] },
  '30d': { label: '30D', name: 'Last 30 days', total: '$74,910', delta: '+9.8%', data: [40, 42, 39, 45, 47, 46, 52, 55, 51, 58, 61, 60, 66, 64, 70] },
  '90d': { label: '90D', name: 'Last 90 days', total: '$212,530', delta: '+12.4%', data: [30, 36, 33, 41, 44, 40, 48, 53, 50, 58, 62, 68] },
  '12m': { label: '12M', name: 'Last 12 months', total: '$861,400', delta: '+31.0%', data: [20, 24, 23, 29, 33, 31, 38, 42, 47, 51, 56, 63] },
} as const
type Range = keyof typeof RANGES

/** Variation: Single-select. Exactly one range is on; the chart follows it. */
export function SingleSelect() {
  const [range, setRange] = useState<Range>('30d')
  const r = RANGES[range]
  return (
    <Card className="flex w-full max-w-md flex-col gap-3 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-ink-2">Net revenue · {r.name}</p>
          <p className="text-2xl font-semibold tabular-nums">{r.total}</p>
          <Badge tone="soft" icon="arrowUp" className="mt-1">
            {r.delta}
          </Badge>
        </div>
        <SegmentedControl aria-label="Date range" value={range} onValueChange={(v) => v && setRange(v as Range)} data-part="Container">
          <Indicator />
          {(Object.keys(RANGES) as Range[]).map((k) => (
            <SegmentedControlItem key={k} value={k} data-part="Segment" aria-label={RANGES[k].name} className={cx(ITEM, 'px-2.5 text-xs')}>
              {RANGES[k].label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <Spark data={[...r.data]} kind="area" className="h-24 text-ink" label={`Revenue trend, ${r.name.toLowerCase()}`} />
    </Card>
  )
}

const DAYS = [
  ['mon', 'M', 'Monday'],
  ['tue', 'T', 'Tuesday'],
  ['wed', 'W', 'Wednesday'],
  ['thu', 'T', 'Thursday'],
  ['fri', 'F', 'Friday'],
  ['sat', 'S', 'Saturday'],
  ['sun', 'S', 'Sunday'],
] as const

/** Variation: Multi-select. Several weekdays can be on together; each selected day shows a check. */
export function MultiSelect() {
  const [days, setDays] = useState<string[]>(['mon', 'wed', 'fri'])
  const names = DAYS.filter(([v]) => days.includes(v)).map(([, , n]) => n.slice(0, 3))
  return (
    <Card className="flex w-full max-w-md flex-col gap-4 p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-(--radius-sm) bg-muted">
          <I name="refresh" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">Design critique</p>
          <p className="text-xs text-ink-2">9:30–10:00 AM · Room 4B</p>
        </div>
      </div>
      <Field className="flex flex-col gap-2">
        <FieldLabel id="repeat-on" className="text-sm font-medium">
          Repeat on
        </FieldLabel>
        <ToggleGroup
          multiple
          aria-labelledby="repeat-on"
          value={days}
          onValueChange={(v) => setDays(v)}
          data-part="Container"
          className="flex w-full rounded-(--radius-sm)"
        >
          {DAYS.map(([v, short, name]) => (
            <Toggle
              key={v}
              value={v}
              aria-label={name}
              data-part="Segment"
              className="h-9 min-w-0 flex-1 gap-1 px-0 text-sm data-pressed:z-10 data-pressed:border-ink data-pressed:bg-ink data-pressed:font-semibold data-pressed:text-paper"
            >
              <I name="check" size={12} className="hidden in-data-pressed:block @max-sm:hidden" />
              {short}
            </Toggle>
          ))}
        </ToggleGroup>
      </Field>
      <p role="status" className="text-xs text-ink-2">
        {names.length ? `Repeats weekly on ${names.join(', ')} · ${names.length * 4} sessions in January` : 'Pick at least one day.'}
      </p>
    </Card>
  )
}

const VIEWS: { value: string; label: string; icon: IconName; count: number }[] = [
  { value: 'all', label: 'All', icon: 'inbox', count: 128 },
  { value: 'mentions', label: 'Mentions', icon: 'at', count: 12 },
  { value: 'assigned', label: 'Assigned', icon: 'user', count: 7 },
  { value: 'review', label: 'Review requests', icon: 'eye', count: 3 },
]

/** Variation: Responsive collapse. Wide: icon, label and count. Medium: icon and count with tooltips. Narrow: a dropdown. */
export function ResponsiveCollapse() {
  const [view, setView] = useState('mentions')
  const seg = (compact: boolean) => (
    <SegmentedControl aria-label="Inbox view" value={view} onValueChange={(v) => v && setView(v)} data-part="Container">
      <Indicator />
      {VIEWS.map((v) => {
        const item = (
          <SegmentedControlItem key={v.value} value={v.value} data-part="Segment" aria-label={compact ? `${v.label}, ${v.count}` : undefined} className={cx(ITEM, compact && 'px-2')}>
            <span data-part="Segment icon" className="inline-flex">
              <I name={v.icon} size={15} />
            </span>
            {!compact && v.label}
            <Count>{v.count}</Count>
          </SegmentedControlItem>
        )
        return compact ? (
          <Tooltip key={v.value} delay={300}>
            <TooltipTrigger render={item} />
            <TipContent>{v.label}</TipContent>
          </Tooltip>
        ) : (
          item
        )
      })}
    </SegmentedControl>
  )
  const current = VIEWS.find((v) => v.value === view) ?? VIEWS[0]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Inbox</h2>
        <div className="hidden @2xl:block">{seg(false)}</div>
        <div className="hidden @sm:block @2xl:hidden">{seg(true)}</div>
        <div className="@sm:hidden">
          <Select value={view} onValueChange={(v) => v && setView(v as string)}>
            <SelectTrigger aria-label="Inbox view" data-part="Container" className="h-8 gap-2 text-sm">
              <I name={current.icon} size={15} />
              <SelectValue />
              <Count>{current.count}</Count>
            </SelectTrigger>
            <SelectContent className="min-w-48">
              {VIEWS.map((v) => (
                <SelectItem key={v.value} value={v.value} label={v.label} className="gap-2">
                  <I name={v.icon} size={15} />
                  <span className="flex-1">{v.label}</span>
                  <span className="text-xs tabular-nums text-ink-3">{v.count}</span>
                  <SelectItemIndicator>
                    <I name="check" size={14} />
                  </SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <p className="px-4 pt-3 pb-1 text-xs text-ink-3">
          {current.label} · {current.count} items
        </p>
        <IssueRows count={10} />
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const WEEK = {
  D: { name: 'Day', avg: '7,912', unit: 'steps today', data: [0, 0, 120, 900, 1400, 600, 300, 1200, 1800, 900, 500, 200] },
  W: { name: 'Week', avg: '8,430', unit: 'steps a day', data: [7200, 9100, 6400, 10200, 8800, 11900, 5400] },
  M: { name: 'Month', avg: '7,960', unit: 'steps a day', data: [6, 8, 7, 9, 10, 8, 7, 11, 9, 8, 10, 12, 7, 9, 8] },
  Y: { name: 'Year', avg: '7,210', unit: 'steps a day', data: [6.2, 6.8, 7.1, 7.4, 7.9, 8.2, 8.6, 8.1, 7.5, 7.0, 6.6, 7.9] },
} as const
type Period = keyof typeof WEEK

/** Pattern as seen in Apple HIG: equal-width segments across the top of a phone screen, changing the current view. */
export function AppleSegmentedControl() {
  const [p, setP] = useState<Period>('W')
  const d = WEEK[p]
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <div className="flex h-11 items-center justify-between px-4 text-sm">
        <Btn variant="ghost" size="sm" icon="chevronLeft" className="-ms-1 w-20 justify-start px-1 text-sm">
          Activity
        </Btn>
        <span className="font-semibold">Steps</span>
        <span className="w-20" />
      </div>
      <div className="px-4">
        <SegmentedControl aria-label="Period" value={p} onValueChange={(v) => v && setP(v as Period)} data-part="Container" className={cx('flex w-full', SQUARE)}>
          <Indicator square />
          {(Object.keys(WEEK) as Period[]).map((k) => (
            <SegmentedControlItem key={k} value={k} data-part="Segment" className={cx(ITEM, SQUARE_ITEM, 'flex-1 basis-0')}>
              {WEEK[k].name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="flex flex-col gap-1 px-4 pt-5">
        <p className="text-xs font-medium text-ink-3">AVERAGE</p>
        <p className="text-3xl font-semibold tabular-nums">
          {d.avg} <span className="text-base font-normal text-ink-2">{d.unit}</span>
        </p>
        <p className="text-xs text-ink-3">Dec 2026</p>
      </div>
      <Spark data={[...d.data]} kind="bar" className="mt-4 h-36 px-4 text-ink-2" label={`Steps by ${d.name.toLowerCase()}`} />
      <ul className="mt-5 divide-y divide-line border-y border-line bg-surface">
        {[
          ['Distance', '6.1 km'],
          ['Flights climbed', '9 floors'],
          ['Active energy', '412 kcal'],
        ].map(([k, v]) => (
          <li key={k} className="flex h-11 items-center justify-between px-4 text-sm">
            <span>{k}</span>
            <span className="text-ink-2">{v}</span>
          </li>
        ))}
      </ul>
      <div className="m-4 rounded-(--radius) bg-surface p-3 text-sm">
        <p className="font-semibold">Highlights</p>
        <p className="mt-1 text-ink-2">You walked more this week than last, mostly on Saturday. Keep it up to reach 9,000 a day.</p>
      </div>
    </div>
  )
}

/** Pattern as seen in Ant Design: a block control that fills its parent, a vertical one, and icon-only segments with tooltips. */
export function AntSegmented() {
  const [density, setDensity] = useState('default')
  const [layout, setLayout] = useState('list')
  const [align, setAlign] = useState('start')
  const LAYOUTS: { value: string; label: string; icon: IconName }[] = [
    { value: 'list', label: 'List', icon: 'list' },
    { value: 'grid', label: 'Gallery', icon: 'grid' },
    { value: 'board', label: 'Board', icon: 'board' },
    { value: 'table', label: 'Table', icon: 'table' },
  ]
  const ALIGN = [
    { value: 'start', label: 'Align left', icon: TextAlignLeftIcon },
    { value: 'center', label: 'Align center', icon: TextAlignCenterIcon },
    { value: 'end', label: 'Align right', icon: TextAlignRightIcon },
  ]
  return (
    <div className="flex h-full min-h-0 bg-surface text-sm">
      <aside className="flex w-full shrink-0 flex-col gap-5 overflow-auto border-e border-line bg-paper p-4 @md:w-64">
        <h2 className="font-semibold">View settings</h2>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-density" className="text-xs font-medium text-ink-2">
            Row density
          </FieldLabel>
          <SegmentedControl aria-labelledby="ant-density" value={density} onValueChange={(v) => v && setDensity(v)} data-part="Container" className={cx('flex w-full', SQUARE)}>
            <Indicator square />
            {['compact', 'default', 'roomy'].map((d) => (
              <SegmentedControlItem key={d} value={d} data-part="Segment" className={cx(ITEM, SQUARE_ITEM, 'flex-1 basis-0 px-1 capitalize')}>
                {d}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Field>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-layout" className="text-xs font-medium text-ink-2">
            Layout
          </FieldLabel>
          <SegmentedControl aria-labelledby="ant-layout" orientation="vertical" value={layout} onValueChange={(v) => v && setLayout(v)} data-part="Container" className={cx('flex w-full', SQUARE)}>
            <Indicator square />
            {LAYOUTS.map((l) => (
              <SegmentedControlItem key={l.value} value={l.value} data-part="Segment" className={cx(ITEM, SQUARE_ITEM, 'min-h-8 justify-start')}>
                <span data-part="Segment icon" className="inline-flex">
                  <I name={l.icon} size={15} />
                </span>
                {l.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Field>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-align" className="text-xs font-medium text-ink-2">
            Title alignment
          </FieldLabel>
          <SegmentedControl aria-labelledby="ant-align" value={align} onValueChange={(v) => v && setAlign(v)} data-part="Container" className={cx('self-start', SQUARE)}>
            <Indicator square />
            {ALIGN.map((a) => (
              <Tooltip key={a.value} delay={300}>
                <TooltipTrigger
                  render={
                    <SegmentedControlItem value={a.value} aria-label={a.label} data-part="Segment" className={cx(ITEM, SQUARE_ITEM, 'aspect-square justify-center px-0')}>
                      <span data-part="Segment icon" className="inline-flex">
                        <HugeiconsIcon icon={a.icon} size={15} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </SegmentedControlItem>
                  }
                />
                <TipContent>{a.label}</TipContent>
              </Tooltip>
            ))}
          </SegmentedControl>
        </Field>
      </aside>
      <div className="hidden min-w-0 flex-1 flex-col overflow-auto @md:flex">
        <div className={cx('border-b border-line px-4 py-3', align === 'center' && 'text-center', align === 'end' && 'text-end')}>
          <p className="font-semibold">Customer accounts</p>
          <p className="text-xs text-ink-3">
            {LAYOUTS.find((l) => l.value === layout)?.label} · {density} rows
          </p>
        </div>
        <ul className={cx(layout === 'grid' || layout === 'board' ? 'grid grid-cols-2 gap-2 p-3' : 'divide-y divide-line')}>
          {['Acme Freight', 'Bluebird Dental', 'Cedar & Co', 'Driftwood Hotels', 'Elm Street Bakery', 'Fjord Outdoor'].map((c, i) => (
            <li
              key={c}
              className={cx(
                'flex items-center gap-2.5 px-4',
                layout === 'grid' || layout === 'board' ? 'rounded-(--radius-sm) border border-line py-3' : density === 'compact' ? 'h-8' : density === 'roomy' ? 'h-12' : 'h-10',
              )}
            >
              <Ava name={c} size="xs" />
              <span className="min-w-0 flex-1 truncate">{c}</span>
              <span className="text-xs tabular-nums text-ink-3">${(12 + i * 7.5).toFixed(1)}k</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
