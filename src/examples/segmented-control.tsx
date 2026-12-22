/**
 * Segmented control: every example is the shared <Segmented>, <SegmentedMulti> or <SegmentedCollapse>
 * (components/Segmented.tsx) with its own content and a system's skin (--seg-* tokens in skins/*.css).
 */
import { useState } from 'react'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from '@hugeicons/core-free-icons'
import { Ava, Badge, Btn, Card, I, Spark, cx } from './_kit'
import { IssueRows } from './_shell'
import { Segmented, SegmentedCollapse, SegmentedMulti } from './components/Segmented'
import type { SegItem } from './components/Segmented'
import './skins/apple.css'
import './skins/ant.css'
import './skins/material.css'
import './skins/primer.css'

/* ── Variation: Single-select ─────────────────────────────────────────── */

const RANGES = {
  '7d': { label: '7D', name: 'Last 7 days', total: '$18,240', delta: '+4.1%', data: [12, 14, 13, 17, 16, 19, 21] },
  '30d': { label: '30D', name: 'Last 30 days', total: '$74,910', delta: '+9.8%', data: [40, 42, 39, 45, 47, 46, 52, 55, 51, 58, 61, 60, 66, 64, 70] },
  '90d': { label: '90D', name: 'Last 90 days', total: '$212,530', delta: '+12.4%', data: [30, 36, 33, 41, 44, 40, 48, 53, 50, 58, 62, 68] },
  '12m': { label: '12M', name: 'Last 12 months', total: '$861,400', delta: '+31.0%', data: [20, 24, 23, 29, 33, 31, 38, 42, 47, 51, 56, 63] },
} as const
type Range = keyof typeof RANGES

const RANGE_ITEMS: SegItem[] = (Object.keys(RANGES) as Range[]).map((k) => ({ value: k, label: RANGES[k].name, short: RANGES[k].label }))

/** Variation: Single-select. Exactly one range is on; the chart follows it. */
export function SingleSelect() {
  const [range, setRange] = useState<Range>('30d')
  const r = RANGES[range]
  return (
    <div data-skin="default" className="w-full max-w-md">
      <Card className="flex w-full flex-col gap-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-ink-2">Net revenue · {r.name}</p>
            <p className="text-2xl font-semibold tabular-nums">{r.total}</p>
            <Badge tone="soft" icon="arrowUp" className="mt-1">
              {r.delta}
            </Badge>
          </div>
          <Segmented items={RANGE_ITEMS} value={range} onValueChange={(v) => setRange(v as Range)} label="Date range" itemClassName="px-2.5 text-xs" />
        </div>
        <Spark data={[...r.data]} kind="area" className="h-24 text-ink" label={`Revenue trend, ${r.name.toLowerCase()}`} />
      </Card>
    </div>
  )
}

/* ── Variation: Multi-select ──────────────────────────────────────────── */

const DAYS = [
  ['mon', 'M', 'Monday'],
  ['tue', 'T', 'Tuesday'],
  ['wed', 'W', 'Wednesday'],
  ['thu', 'T', 'Thursday'],
  ['fri', 'F', 'Friday'],
  ['sat', 'S', 'Saturday'],
  ['sun', 'S', 'Sunday'],
] as const

const DAY_ITEMS: SegItem[] = DAYS.map(([value, short, label]) => ({ value, short, label }))

/** Variation: Multi-select. Several weekdays can be on together; each selected day shows a check. */
export function MultiSelect() {
  const [days, setDays] = useState<string[]>(['mon', 'wed', 'fri'])
  const names = DAYS.filter(([v]) => days.includes(v)).map(([, , n]) => n.slice(0, 3))
  return (
    <div data-skin="default" className="w-full max-w-md">
      <Card className="flex w-full flex-col gap-4 p-4">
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
          <SegmentedMulti items={DAY_ITEMS} value={days} onValueChange={setDays} labelledBy="repeat-on" />
        </Field>
        <p role="status" className="text-xs text-ink-2">
          {names.length ? `Repeats weekly on ${names.join(', ')} · ${names.length * 4} sessions in January` : 'Pick at least one day.'}
        </p>
      </Card>
    </div>
  )
}

/* ── Variation: Responsive collapse ───────────────────────────────────── */

const VIEWS: SegItem[] = [
  { value: 'all', label: 'All', icon: 'inbox', count: 128 },
  { value: 'mentions', label: 'Mentions', icon: 'at', count: 12 },
  { value: 'assigned', label: 'Assigned', icon: 'user', count: 7 },
  { value: 'review', label: 'Review requests', icon: 'eye', count: 3 },
]

/** Variation: Responsive collapse. Wide: icon, label and count. Medium: icon and count with tooltips. Narrow: a dropdown. */
export function ResponsiveCollapse() {
  const [view, setView] = useState('mentions')
  const current = VIEWS.find((v) => v.value === view) ?? VIEWS[0]
  return (
    <div data-skin="default" className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Inbox</h2>
        <SegmentedCollapse items={VIEWS} value={view} onValueChange={setView} label="Inbox view" />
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

/* ══ Variants: system skins ══════════════════════════════════════════════ */

const WEEK = {
  D: { name: 'Day', avg: '7,912', unit: 'steps today', data: [0, 0, 120, 900, 1400, 600, 300, 1200, 1800, 900, 500, 200] },
  W: { name: 'Week', avg: '8,430', unit: 'steps a day', data: [7200, 9100, 6400, 10200, 8800, 11900, 5400] },
  M: { name: 'Month', avg: '7,960', unit: 'steps a day', data: [6, 8, 7, 9, 10, 8, 7, 11, 9, 8, 10, 12, 7, 9, 8] },
  Y: { name: 'Year', avg: '7,210', unit: 'steps a day', data: [6.2, 6.8, 7.1, 7.4, 7.9, 8.2, 8.6, 8.1, 7.5, 7.0, 6.6, 7.9] },
} as const
type Period = keyof typeof WEEK

const PERIODS: SegItem[] = (Object.keys(WEEK) as Period[]).map((k) => ({ value: k, label: WEEK[k].name }))

/** Pattern as seen in Apple HIG: equal-width segments across the top of a phone screen switch the period shown. */
export function AppleSegmentedControl() {
  const [p, setP] = useState<Period>('W')
  const d = WEEK[p]
  return (
    <div data-skin="apple" className="flex h-full min-h-0 flex-col bg-paper">
      <div className="flex h-11 items-center justify-between px-4 text-sm">
        <Btn variant="ghost" size="sm" icon="chevronLeft" className="-ms-1 w-20 justify-start px-1 text-sm">
          Activity
        </Btn>
        <span className="font-semibold">Steps</span>
        <span className="w-20" />
      </div>
      <div className="px-4">
        <Segmented items={PERIODS} value={p} onValueChange={(v) => setP(v as Period)} label="Period" fill />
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

const LAYOUTS: SegItem[] = [
  { value: 'list', label: 'List', icon: 'list' },
  { value: 'grid', label: 'Gallery', icon: 'grid' },
  { value: 'board', label: 'Board', icon: 'board' },
  { value: 'table', label: 'Table', icon: 'table' },
]
const DENSITY: SegItem[] = ['Compact', 'Default', 'Roomy'].map((l) => ({ value: l.toLowerCase(), label: l }))
const ALIGN: SegItem[] = [
  { value: 'start', label: 'Align left', glyph: <HugeiconsIcon icon={TextAlignLeftIcon} size={15} strokeWidth={1.5} aria-hidden="true" /> },
  { value: 'center', label: 'Align centre', glyph: <HugeiconsIcon icon={TextAlignCenterIcon} size={15} strokeWidth={1.5} aria-hidden="true" /> },
  { value: 'end', label: 'Align right', glyph: <HugeiconsIcon icon={TextAlignRightIcon} size={15} strokeWidth={1.5} aria-hidden="true" /> },
]

/** Pattern as seen in Ant Design: a control that fills its panel, a vertical one, and icon-only segments with tooltips. */
export function AntSegmented() {
  const [density, setDensity] = useState('default')
  const [layout, setLayout] = useState('list')
  const [align, setAlign] = useState('start')
  const tiles = layout === 'grid' || layout === 'board'
  return (
    <div data-skin="ant" className="flex h-full min-h-0 bg-surface text-sm">
      <aside className="flex w-full shrink-0 flex-col gap-5 overflow-auto border-e border-line bg-paper p-4 @md:w-64">
        <h2 className="font-semibold">View settings</h2>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-density" className="text-xs font-medium text-ink-2">
            Row density
          </FieldLabel>
          <Segmented items={DENSITY} value={density} onValueChange={setDensity} labelledBy="ant-density" fill itemClassName="px-1" />
        </Field>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-layout" className="text-xs font-medium text-ink-2">
            Layout
          </FieldLabel>
          <Segmented items={LAYOUTS} value={layout} onValueChange={setLayout} labelledBy="ant-layout" orientation="vertical" />
        </Field>
        <Field className="flex flex-col gap-2">
          <FieldLabel id="ant-align" className="text-xs font-medium text-ink-2">
            Title alignment
          </FieldLabel>
          <Segmented items={ALIGN} value={align} onValueChange={setAlign} labelledBy="ant-align" iconOnly className="self-start" />
        </Field>
      </aside>
      <div className="hidden min-w-0 flex-1 flex-col overflow-auto @md:flex">
        <div className={cx('border-b border-line px-4 py-3', align === 'center' && 'text-center', align === 'end' && 'text-end')}>
          <p className="font-semibold">Customer accounts</p>
          <p className="text-xs text-ink-3">
            {LAYOUTS.find((l) => l.value === layout)?.label} · {density} rows
          </p>
        </div>
        <ul className={cx(tiles ? 'grid grid-cols-2 gap-2 p-3' : 'divide-y divide-line')}>
          {['Acme Freight', 'Bluebird Dental', 'Cedar & Co', 'Driftwood Hotels', 'Elm Street Bakery', 'Fjord Outdoor'].map((c, i) => (
            <li
              key={c}
              className={cx('flex items-center gap-2.5 px-4', tiles ? 'rounded-(--radius-sm) border border-line py-3' : density === 'compact' ? 'h-8' : density === 'roomy' ? 'h-12' : 'h-10')}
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

/* Material 3 segmented buttons: 40dp outlined, connected, full radius; multi-select puts a check on each chosen one. */
const SIZES: SegItem[] = ['XS', 'S', 'M', 'L', 'XL'].map((s) => ({ value: s, label: s }))

/** Pattern as seen in Material 3: outlined segmented buttons on a phone; several sizes can be on at once. */
export function MaterialSegmentedButtons() {
  const [sizes, setSizes] = useState<string[]>(['M', 'L'])
  const [fit, setFit] = useState<string[]>(['regular'])
  return (
    <div data-skin="material" className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-16 shrink-0 items-center gap-1 px-1">
        <Btn variant="ghost" icon="chevronLeft" className="size-12 p-0" aria-label="Back" />
        <span className="flex-1 px-1 text-xl">Filter</span>
        <Btn variant="ghost" className="h-10 rounded-full px-3 text-sm" onClick={() => (setSizes([]), setFit([]))}>
          Clear
        </Btn>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-auto px-4 py-2">
        <Field className="flex flex-col gap-3">
          <FieldLabel id="m3-size" className="text-sm font-medium text-ink">
            Size
          </FieldLabel>
          <SegmentedMulti items={SIZES} value={sizes} onValueChange={setSizes} labelledBy="m3-size" />
        </Field>
        <Field className="flex flex-col gap-3">
          <FieldLabel id="m3-fit" className="text-sm font-medium text-ink">
            Fit
          </FieldLabel>
          <SegmentedMulti
            items={[
              { value: 'slim', label: 'Slim' },
              { value: 'regular', label: 'Regular' },
              { value: 'relaxed', label: 'Relaxed' },
            ]}
            value={fit}
            onValueChange={setFit}
            labelledBy="m3-fit"
          />
        </Field>
        <p role="status" className="text-sm text-ink-2">
          {sizes.length + fit.length ? `${42 + sizes.length * 17 + fit.length * 9} jackets match` : 'Showing all 214 jackets'}
        </p>
      </div>
      <div className="shrink-0 p-4">
        <Btn variant="primary" className="h-10 w-full rounded-full">
          Show results
        </Btn>
      </div>
    </div>
  )
}

/* Primer SegmentedControl in a file header: Preview, Code and Blame; on narrow screens icons only, then a dropdown. */
const FILE_VIEWS: SegItem[] = [
  { value: 'preview', label: 'Preview', icon: 'eye' },
  { value: 'code', label: 'Code', icon: 'code' },
  { value: 'blame', label: 'Blame', icon: 'git' },
]

const README = ['# payments-api', '', 'Charges, refunds and payouts for Northwind.', '', '## Run locally', '', 'npm install', 'npm run dev', '', '## Webhooks', '', 'Retries back off from 30s to 6h.']

/** Pattern as seen in Primer: a file header's Preview / Code / Blame switch that drops labels, then becomes a menu. */
export function PrimerSegmentedControl() {
  const [view, setView] = useState('code')
  return (
    <div data-skin="primer" className="flex h-full min-h-0 flex-col bg-surface p-4">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-(--radius) border border-line">
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-muted px-3">
          <SegmentedCollapse items={FILE_VIEWS} value={view} onValueChange={setView} label="File view" />
          <span className="hidden min-w-0 flex-1 truncate text-xs text-ink-2 @md:inline">14 lines · 312 Bytes</span>
          <span className="flex-1 @md:hidden" />
          <Btn size="sm" icon="copy">
            Raw
          </Btn>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-surface py-2 text-sm">
          {view === 'preview' ? (
            <div className="px-4">
              <h3 className="text-xl font-semibold">payments-api</h3>
              <p className="mt-1 text-ink-2">Charges, refunds and payouts for Northwind.</p>
              <h4 className="mt-4 font-semibold">Webhooks</h4>
              <p className="mt-1 text-ink-2">Retries back off from 30s to 6h.</p>
            </div>
          ) : (
            README.map((l, i) => (
              <div key={i} className="flex gap-4 px-3 leading-6">
                {view === 'blame' && <span className="hidden w-40 shrink-0 truncate text-xs leading-6 text-ink-3 @sm:block">{i < 3 ? 'Lena Novak · 3 weeks ago' : 'Jonas Weber · last week'}</span>}
                {/* design-lint-ignore file contents shown as code */}
                <span className="w-6 shrink-0 text-right font-mono text-xs leading-6 text-ink-3">{i + 1}</span>
                {/* design-lint-ignore file contents shown as code */}
                <span className="min-w-0 truncate font-mono text-xs leading-6">{l}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
