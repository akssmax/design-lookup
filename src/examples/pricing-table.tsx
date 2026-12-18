import { useState } from 'react'
import { createColumnHelper, rowExpandingFeature, tableFeatures, useTable } from '@tanstack/react-table'
import type { ExpandedState } from '@tanstack/react-table'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@ui-sdk/react/slider'
import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from '@ui-sdk/react/number-input'
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion'
import { Badge, Btn, I, Tip, cx } from './_kit'

type Period = 'monthly' | 'yearly'

const usd = (n: number, digits = 0) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)

function PeriodToggle({ value, onChange, save = 'Save 20%' }: { value: Period; onChange: (p: Period) => void; save?: string }) {
  return (
    <div data-part="Billing period toggle" className="flex items-center gap-2">
      <SegmentedControl aria-label="Billing period" value={value} onValueChange={(v) => v && onChange(v as Period)} className="text-sm">
        <SegmentedControlIndicator />
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
      </SegmentedControl>
      <Badge tone="soft">{save}</Badge>
    </div>
  )
}

const Check = ({ on = true, label }: { on?: boolean; label?: string }) =>
  on ? (
    <I name="check" size={14} className="text-ink" aria-label={label ?? 'Included'} role="img" aria-hidden={undefined} />
  ) : (
    <I name="minus" size={14} className="text-ink-3" aria-label={label ?? 'Not included'} role="img" aria-hidden={undefined} />
  )

function FeatureList({ items, part = 'Feature list' }: { items: (string | [string, string])[]; part?: string }) {
  return (
    <ul data-part={part} className="flex flex-col gap-1.5 text-sm text-ink-2">
      {items.map((f) => {
        const [text, tip] = Array.isArray(f) ? f : [f]
        return (
          <li key={text} className="flex items-start gap-2">
            <I name="check" size={14} className="mt-0.5 text-ink" />
            <span className="min-w-0 flex-1">{text}</span>
            {tip && (
              <Tip label={tip}>
                <Button aria-label={`About ${text}`} className="grid size-5 min-h-0 min-w-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink">
                  <I name="info" size={14} />
                </Button>
              </Tip>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/* ── Tier columns ─────────────────────────────────────────────────────── */

const TIERS = [
  {
    name: 'Free',
    who: 'For individuals and side projects',
    monthly: 0,
    yearly: 0,
    cta: 'Start for free',
    note: 'Free forever, no card needed',
    features: ['Up to 3 projects', '2 members', '7-day version history', 'Community support'] as (string | [string, string])[],
  },
  {
    name: 'Team',
    who: 'For teams that ship together',
    monthly: 15,
    yearly: 12,
    cta: 'Start 14-day trial',
    note: 'No card needed. Moves to Free when the trial ends.',
    recommended: true,
    features: ['Unlimited projects', ['Guest access', 'Invite up to 10 people outside your company for free.'], '1-year version history', 'Integrations and API'] as (string | [string, string])[],
  },
  {
    name: 'Business',
    who: 'For companies with security needs',
    monthly: 30,
    yearly: 24,
    cta: 'Talk to sales',
    note: 'Custom invoicing available',
    features: ['Everything in Team', 'SAML single sign-on', ['Audit log', 'Every admin and member action, kept for 2 years and exportable.'], 'Priority support'] as (string | [string, string])[],
  },
]

function PlanPrice({ monthly, yearly, period, unit = 'per user / month' }: { monthly: number; yearly: number; period: Period; unit?: string }) {
  const n = period === 'yearly' ? yearly : monthly
  return (
    <div data-part="Price">
      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tabular-nums tracking-tight">{usd(n)}</span>
        <span className="text-xs text-ink-3">{n === 0 ? 'forever' : unit}</span>
      </div>
      <p className="mt-0.5 h-4 text-xs text-ink-3">
        {n === 0 ? '' : period === 'yearly' ? `${usd(yearly * 12)} per user, billed yearly` : 'Billed monthly'}
      </p>
    </div>
  )
}

/** Variation: Tier columns. Three plan cards with a monthly / yearly switch. */
export function TierColumns() {
  const [period, setPeriod] = useState<Period>('yearly')
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-5">
      <div className="text-center">
        <h2 className="text-xl font-semibold">Pick the plan that fits your team</h2>
        <p className="mt-1 text-sm text-ink-2">Every plan includes unlimited issues and docs.</p>
      </div>
      <PeriodToggle value={period} onChange={setPeriod} />
      <div className="grid w-full gap-3 @xl:grid-cols-3">
        {TIERS.map((t) => (
          <section
            key={t.name}
            data-part="Plan card"
            aria-label={`${t.name} plan`}
            className={cx('relative flex flex-col gap-4 rounded-(--radius) border bg-surface p-5', t.recommended ? 'border-ink shadow-(--shadow-pop)' : 'border-line')}
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold">{t.name}</h3>
                {t.recommended && (
                  <Badge tone="accent" icon="star" data-part="Recommended badge">
                    Most popular
                  </Badge>
                )}
              </div>
              <p className="mt-0.5 text-sm text-ink-2">{t.who}</p>
            </div>
            <PlanPrice monthly={t.monthly} yearly={t.yearly} period={period} />
            <div>
              <Btn data-part="Plan CTA" variant={t.recommended ? 'primary' : 'outline'} className="w-full">
                {t.cta}
              </Btn>
              <p className="mt-1.5 text-xs text-ink-3">{t.note}</p>
            </div>
            <FeatureList items={t.features} />
          </section>
        ))}
      </div>
    </div>
  )
}

/* ── Comparison matrix ────────────────────────────────────────────────── */

type Cell = boolean | string
type Group = { name: string; rows: [string, Cell[]][] }

const PLANS4 = [
  { name: 'Free', monthly: 0, yearly: 0, cta: 'Get started', blurb: 'For small teams trying it out' },
  { name: 'Basic', monthly: 10, yearly: 8, cta: 'Start trial', blurb: 'For growing teams' },
  { name: 'Business', monthly: 16, yearly: 12, cta: 'Start trial', blurb: 'For scaling companies', recommended: true },
  { name: 'Enterprise', monthly: -1, yearly: -1, cta: 'Contact sales', blurb: 'For large organisations' },
]

const GROUPS: Group[] = [
  {
    name: 'Planning',
    rows: [
      ['Issues and projects', [true, true, true, true]],
      ['Teams', ['2', '5', 'Unlimited', 'Unlimited']],
      ['Cycles and roadmaps', [true, true, true, true]],
      ['Initiatives', [false, false, true, true]],
      ['Triage rules', [false, true, true, true]],
    ],
  },
  {
    name: 'Collaboration',
    rows: [
      ['Members', ['Up to 250', 'Unlimited', 'Unlimited', 'Unlimited']],
      ['Guest accounts', [false, true, true, true]],
      ['File uploads', ['10 MB', 'Unlimited', 'Unlimited', 'Unlimited']],
      ['Customer requests', [false, false, true, true]],
    ],
  },
  {
    name: 'Security',
    rows: [
      ['Two-factor sign-in', [true, true, true, true]],
      ['SAML and SCIM', [false, false, false, true]],
      ['Audit log', [false, false, '90 days', 'Unlimited']],
      ['IP restrictions', [false, false, false, true]],
    ],
  },
  {
    name: 'Support',
    rows: [
      ['Help centre and community', [true, true, true, true]],
      ['Priority support', [false, false, true, true]],
      ['Uptime commitment', [false, false, false, '99.9%']],
    ],
  },
]

function CellValue({ v }: { v: Cell }) {
  if (typeof v === 'string') return <span className="text-xs text-ink">{v}</span>
  return <Check on={v} />
}

const priceLabel = (p: (typeof PLANS4)[number], period: Period) =>
  p.monthly < 0 ? 'Custom' : usd(period === 'yearly' ? p.yearly : p.monthly)

/** TanStack rows: one per feature group, its features as sub-rows (the collapsible groups expand); one column per plan. */
type MatrixRow = { id: string; label: string; cells?: Cell[]; children?: MatrixRow[] }
const MATRIX_ROWS: MatrixRow[] = GROUPS.map((g) => ({ id: g.name, label: g.name, children: g.rows.map(([label, cells]) => ({ id: `${g.name}/${label}`, label, cells })) }))
const mxFeatures = tableFeatures({ rowExpandingFeature })
const mh = createColumnHelper<typeof mxFeatures, MatrixRow>()
const matrixColumns = (plans: typeof PLANS4) =>
  mh.columns([
    mh.accessor('label', { header: 'Features' }),
    ...plans.map((p, i) => mh.accessor((r): Cell => r.cells?.[i] ?? false, { id: p.name, header: p.name, cell: (c) => <CellValue v={c.getValue()} /> })),
  ])
const MATRIX_COLUMNS: Record<number, ReturnType<typeof matrixColumns>> = { 3: matrixColumns(PLANS4.slice(0, 3)), 4: matrixColumns(PLANS4) }

function Matrix({ plans, period, collapsible }: { plans: typeof PLANS4; period: Period; collapsible?: boolean }) {
  const [expanded, setExpanded] = useState<ExpandedState>(true)
  const table = useTable({ features: mxFeatures, columns: MATRIX_COLUMNS[plans.length], data: MATRIX_ROWS, getRowId: (r) => r.id, getSubRows: (r) => r.children, state: { expanded }, onExpandedChange: setExpanded })
  const grid = plans.length === 4 ? 'grid-cols-4 @lg:grid-cols-[minmax(9rem,1.4fr)_repeat(4,minmax(0,1fr))]' : 'grid-cols-3 @lg:grid-cols-[minmax(9rem,1.4fr)_repeat(3,minmax(0,1fr))]' // design-lint-ignore grid template for a feature column plus plan columns
  const rowCls = cx('grid items-center border-b border-line text-sm', grid)
  const plan = (id: string) => plans.find((p) => p.name === id)!
  const head = table.getHeaderGroups().map((hg) => (
    <div key={hg.id} role="row" className={cx(rowCls, 'sticky top-0 z-10 bg-surface')}>
      {hg.headers.map((h) =>
        h.column.id === 'label' ? (
          <div key={h.id} role="columnheader" className="hidden py-2 pe-2 text-xs font-medium text-ink-3 @lg:block">
            <table.FlexRender header={h} />
          </div>
        ) : (
          <div key={h.id} role="columnheader" className="flex flex-col items-center gap-0.5 px-1 py-2 text-center">
            <span className="text-xs font-semibold @md:text-sm"><table.FlexRender header={h} /></span>
            <span className="text-xs text-ink-3 tabular-nums">{priceLabel(plan(h.column.id), period)}</span>
          </div>
        ),
      )}
    </div>
  ))
  const rows = (g: (typeof groups)[number]) =>
    g.subRows.map((row) => (
      <div key={row.id} role="row" className={cx(rowCls, 'py-0')}>
        {row.getAllCells().map((cell) =>
          cell.column.id === 'label' ? (
            <div key={cell.id} role="rowheader" className="col-span-full pt-2 text-xs text-ink-2 @lg:col-span-1 @lg:py-2 @lg:text-sm @lg:text-ink">
              <table.FlexRender cell={cell} />
            </div>
          ) : (
            <div key={cell.id} role="cell" className="flex h-8 items-center justify-center" aria-label={cell.column.id}>
              <table.FlexRender cell={cell} />
            </div>
          ),
        )}
      </div>
    ))
  const groups = table.getCoreRowModel().rows
  return (
    <div role="table" aria-label="Compare plans" data-part="Comparison table" className="w-full">
      {head}
      {groups.map((g) => (
        <div key={g.id} role="rowgroup">
          {collapsible ? (
            <div role="row" className="border-b border-line">
              <div role="rowheader">
                <Button
                  aria-expanded={g.getIsExpanded()}
                  onClick={g.getToggleExpandedHandler()}
                  className="flex h-9 w-full items-center gap-2 border-0 bg-transparent px-0 text-sm font-semibold"
                >
                  <span className="flex-1 text-start">{g.original.label}</span>
                  <I name="chevronDown" size={14} className="text-ink-3 transition-transform in-aria-expanded:rotate-180 motion-reduce:transition-none" />
                </Button>
              </div>
            </div>
          ) : (
            <div role="row" className="border-b border-line pt-4 pb-1.5 text-xs font-semibold text-ink-3">
              <span role="columnheader">{g.original.label}</span>
            </div>
          )}
          {(!collapsible || g.getIsExpanded()) && rows(g)}
        </div>
      ))}
    </div>
  )
}

function CompactPlanCards({ plans, period }: { plans: typeof PLANS4; period: Period }) {
  return (
    <div className={cx('grid gap-2', plans.length === 4 ? 'grid-cols-2 @2xl:grid-cols-4' : 'grid-cols-1 @lg:grid-cols-3')}>
      {plans.map((p) => (
        <section
          key={p.name}
          data-part="Plan card"
          aria-label={`${p.name} plan`}
          className={cx('flex flex-col gap-2 rounded-(--radius) border bg-surface p-3', p.recommended ? 'border-ink' : 'border-line')}
        >
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-semibold">{p.name}</h3>
            {p.recommended && (
              <Badge tone="accent" data-part="Recommended badge">
                Popular
              </Badge>
            )}
          </div>
          <div data-part="Price" className="flex items-baseline gap-1">
            <span className="text-xl font-semibold tabular-nums">{priceLabel(p, period)}</span>
            {p.monthly > 0 && <span className="text-xs text-ink-3">per user / mo{period === 'yearly' ? ', billed yearly' : ''}</span>}
          </div>
          <p className="text-xs text-ink-2">{p.blurb}</p>
          <Btn size="sm" data-part="Plan CTA" variant={p.recommended ? 'primary' : 'outline'} className="mt-auto w-full">
            {p.cta}
          </Btn>
        </section>
      ))}
    </div>
  )
}

/** Variation: Comparison matrix. Plan cards, then a grouped feature grid with a sticky plan header. */
export function ComparisonMatrix() {
  const [period, setPeriod] = useState<Period>('yearly')
  const plans = PLANS4.slice(0, 3)
  return (
    <div className="h-full overflow-auto bg-surface px-4 pb-6 @md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <h2 className="text-lg font-semibold">Plans and pricing</h2>
        <PeriodToggle value={period} onChange={setPeriod} save="2 months free" />
      </div>
      <CompactPlanCards plans={plans} period={period} />
      <h3 className="mt-6 mb-1 text-sm font-semibold">Compare every feature</h3>
      <Matrix plans={plans} period={period} />
    </div>
  )
}

/* ── Usage-based calculator ───────────────────────────────────────────── */

const fmtM = (n: number) => `${n}M`

function EventsInput({ value, onChange, max = 50 }: { value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div data-part="Usage input" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <label htmlFor="events-count" className="text-sm font-medium">
          Events per month
        </label>
        <NumberInput value={value} onValueChange={(v) => onChange(Math.min(max, Math.max(1, v ?? 1)))} min={1} max={max} step={1} className="w-36">
          <NumberInputGroup>
            <NumberInputDecrement aria-label="Fewer events" />
            <NumberInputControl id="events-count" aria-label="Events per month, in millions" />
            <NumberInputIncrement aria-label="More events" />
          </NumberInputGroup>
        </NumberInput>
      </div>
      <Slider value={value} onValueChange={(v) => onChange(v as number)} min={1} max={max} step={1} format={(v: number) => `${v} million events`}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Events per month" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <div className="flex justify-between text-xs text-ink-3 tabular-nums">
        <span>1M</span>
        <span>{fmtM(max / 2)}</span>
        <span>{fmtM(max)}</span>
      </div>
    </div>
  )
}

/** Variation: Usage-based calculator. Volume and seats feed a live, itemised estimate. */
export function UsageBasedCalculator() {
  const [events, setEvents] = useState(12)
  const [seats, setSeats] = useState(5)
  const included = 5
  const overage = Math.max(0, events - included) * 18
  const seatCost = seats * 10
  const base = 49
  const total = base + overage + seatCost
  // design-lint-ignore fixed-width summary column
  const layout = 'grid w-full max-w-3xl gap-4 rounded-(--radius) border border-line bg-surface p-5 @xl:grid-cols-[1fr_16rem]'
  return (
    <div className={layout}>
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-base font-semibold">Estimate your monthly bill</h2>
          <p className="mt-0.5 text-sm text-ink-2">Pay for what you track. Change plans any time.</p>
        </div>
        <EventsInput value={events} onChange={setEvents} />
        <p className="-mt-2 flex gap-2 rounded-(--radius-sm) bg-muted p-2.5 text-xs text-ink-2">
          <I name="info" size={14} className="mt-0.5" />
          An event is one tracked action, such as a page view or a checkout. 1,000 visitors who each view 4 pages make 4,000 events.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="seat-count" className="text-sm font-medium">
            Analyst seats
          </label>
          <NumberInput value={seats} onValueChange={(v) => setSeats(Math.max(1, v ?? 1))} min={1} max={200} className="w-36">
            <NumberInputGroup>
              <NumberInputDecrement aria-label="Fewer seats" />
              <NumberInputControl id="seat-count" />
              <NumberInputIncrement aria-label="More seats" />
            </NumberInputGroup>
          </NumberInput>
        </div>
      </div>
      <section data-part="Plan card" aria-label="Estimate" className="flex flex-col gap-3 rounded-(--radius) bg-muted p-4">
        <span className="text-xs font-medium text-ink-3">Growth plan estimate</span>
        <div data-part="Price" aria-live="polite">
          <span className="text-3xl font-semibold tabular-nums">{usd(total)}</span>
          <span className="ms-1 text-xs text-ink-3">per month</span>
        </div>
        <dl className="flex flex-col gap-1.5 border-t border-line-strong pt-3 text-xs">
          {[
            ['Platform fee', usd(base)],
            [`${included}M events`, 'Included'],
            [`${Math.max(0, events - included)}M extra × $18`, usd(overage)],
            [`${seats} seats × $10`, usd(seatCost)],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2">
              <dt className="text-ink-2">{k}</dt>
              <dd className="tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <Btn variant="primary" data-part="Plan CTA" className="mt-auto w-full">
          Start with this plan
        </Btn>
      </section>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Linear: four plan columns and a long grouped grid with a sticky plan header. */
export function LinearPricingTiers() {
  const [period] = useState<Period>('yearly')
  return (
    <div className="h-full overflow-auto bg-surface px-4 pb-6 @md:px-6">
      <div className="py-4">
        <h2 className="text-lg font-semibold">Pricing</h2>
        <p className="text-sm text-ink-2">Prices per user per month, billed yearly.</p>
      </div>
      <CompactPlanCards plans={PLANS4} period={period} />
      <h3 className="mt-6 mb-1 text-sm font-semibold">Feature comparison</h3>
      <Matrix plans={PLANS4} period={period} />
    </div>
  )
}

const FAQ = [
  ['How are seats counted?', 'Each member who can edit is a seat. Guests and people with view-only access are free.'],
  ['Can I get a refund?', 'Yearly plans can be refunded in full within 30 days. After that, unused months turn into credit.'],
  ['What happens if I downgrade?', 'Your content stays. Features from the higher plan become read-only at the end of the billing period.'],
]

/** Pattern as seen in Notion: plan cards, a comparison grid with collapsible groups, then an FAQ. */
export function NotionPricingMatrix() {
  const [period, setPeriod] = useState<Period>('yearly')
  return (
    <div className="h-full overflow-auto bg-surface px-4 pb-6 @md:px-6">
      <div className="flex flex-col items-center gap-3 py-5 text-center">
        <h2 className="text-xl font-semibold">One workspace. Every team.</h2>
        <PeriodToggle value={period} onChange={setPeriod} save="Save up to 20%" />
      </div>
      <CompactPlanCards plans={PLANS4} period={period} />
      <h3 className="mt-6 mb-1 text-sm font-semibold">Compare plans</h3>
      <Matrix plans={PLANS4} period={period} collapsible />
      <h3 className="mt-8 mb-1 text-sm font-semibold">Questions and answers</h3>
      <Accordion className="w-full max-w-none">
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionHeader>
              <AccordionTrigger className="text-sm">{q}</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel className="text-sm text-ink-2">{a}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

const METERED = [
  {
    name: 'Hobby',
    price: 'Free',
    unit: 'for personal projects',
    cta: 'Start deploying',
    includes: ['100 GB data transfer', '1M function calls', '6,000 build minutes'],
    note: 'Paused, not billed, when you reach a limit.',
  },
  {
    name: 'Pro',
    price: '$20',
    unit: 'per member / month',
    cta: 'Start a free trial',
    recommended: true,
    includes: ['1 TB data transfer', '10M function calls', '24,000 build minutes'],
    note: 'Then $0.15 per extra GB and $0.60 per extra 1M calls. Alerts at 50%, 75% and 100% of your budget.',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'yearly contract',
    cta: 'Talk to sales',
    includes: ['Custom data transfer', 'Dedicated build machines', '99.99% uptime commitment'],
    note: 'Committed spend with volume discounts and a hard spend cap.',
  },
]

/** Pattern as seen in Vercel: a base price with included usage and the pay-as-you-go rate in plain view. */
export function VercelPricingTiers() {
  return (
    <div className="h-full overflow-auto bg-paper p-4 @md:p-6">
      <div className="mx-auto grid max-w-5xl gap-3 @xl:grid-cols-3">
        {METERED.map((p) => (
          <section
            key={p.name}
            data-part="Plan card"
            aria-label={`${p.name} plan`}
            className={cx('flex flex-col gap-4 rounded-(--radius) border bg-surface p-5', p.recommended ? 'border-ink' : 'border-line')}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold">{p.name}</h3>
              {p.recommended && (
                <Badge tone="accent" data-part="Recommended badge">
                  Popular
                </Badge>
              )}
            </div>
            <div data-part="Price" className="flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold tracking-tight">{p.price}</span>
              <span className="text-xs text-ink-3">{p.unit}</span>
            </div>
            <Btn data-part="Plan CTA" variant={p.recommended ? 'primary' : 'outline'} className="w-full">
              {p.cta}
            </Btn>
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-3">Included each month</p>
              <FeatureList items={p.includes} />
            </div>
            <p data-part="Usage note" className="mt-auto flex gap-2 border-t border-line pt-3 text-xs text-ink-2">
              <I name="chart" size={14} className="mt-0.5 text-ink-3" />
              {p.note}
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}

const EVENT_PLANS = [
  { name: 'Free', blurb: 'Core reports for early products', price: (_e: number) => (_e <= 1 ? 0 : null), cta: 'Sign up free' },
  { name: 'Growth', blurb: 'Self-serve analytics for teams', price: (e: number) => Math.max(0, e - 1) * 280, cta: 'Start trial', recommended: true },
  { name: 'Enterprise', blurb: 'Advanced controls and support', price: (_e: number) => -1, cta: 'Contact sales' },
]

/** Pattern as seen in Mixpanel: one events slider re-prices every plan as you move it. */
export function MixpanelUsageSlider() {
  const [events, setEvents] = useState(10)
  const [period, setPeriod] = useState<Period>('yearly')
  const factor = period === 'yearly' ? 0.8 : 1
  return (
    <div className="flex h-full flex-col gap-4 overflow-auto bg-surface p-4 @md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 @lg:max-w-md">
          <EventsInput value={events} onChange={setEvents} max={100} />
        </div>
        <PeriodToggle value={period} onChange={setPeriod} />
      </div>
      <div className="grid gap-3 @xl:grid-cols-3">
        {EVENT_PLANS.map((p) => {
          const raw = p.price(events)
          const price: ReactNode =
            raw === null ? (
              <span className="text-base font-semibold text-ink-2">Up to 1M events</span>
            ) : raw < 0 ? (
              <span className="text-2xl font-semibold">Custom</span>
            ) : (
              <>
                <span className="text-2xl font-semibold tabular-nums">{usd(Math.round(raw * factor))}</span>
                <span className="ms-1 text-xs text-ink-3">per month{period === 'yearly' && raw > 0 ? ', billed yearly' : ''}</span>
              </>
            )
          return (
            <section
              key={p.name}
              data-part="Plan card"
              aria-label={`${p.name} plan`}
              className={cx('flex flex-col gap-2 rounded-(--radius) border p-4', p.recommended ? 'border-ink' : 'border-line')}
            >
              <h3 className="text-sm font-semibold">{p.name}</h3>
              <p className="text-xs text-ink-2">{p.blurb}</p>
              <div data-part="Price" aria-live="polite" className="py-1">
                {price}
              </div>
              <p className="text-xs text-ink-3">{p.name === 'Growth' ? 'First 1M events free, then $0.28 per 1,000' : p.name === 'Free' ? 'Upgrade to keep tracking above 1M' : 'Volume pricing from 100M events'}</p>
              <Btn data-part="Plan CTA" size="sm" variant={p.recommended ? 'primary' : 'outline'} className="mt-auto w-full" disabled={raw === null}>
                {p.cta}
              </Btn>
            </section>
          )
        })}
      </div>
    </div>
  )
}
