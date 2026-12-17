import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter'
import { Pagination, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from '@ui-sdk/react/number-input'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Toast, ToastClose, ToastDescription, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast'
import { Badge, Btn, I, INLINE, IconBtn, btn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { NavLink } from './_shell'

const usd = (n: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)

/* ── shared bits ──────────────────────────────────────────────────────── */

type Toaster = ReturnType<typeof createToaster>

function useFrameToaster() {
  const [t] = useState(() => createToaster<unknown>())
  useEffect(() => () => void t.dismiss(), [t])
  return t
}

/** Toasts stay inside the example frame. */
function FrameToasts({ toaster }: { toaster: Toaster }) {
  return (
    // design-lint-ignore region is sized to the example frame
    <ToastRegion toaster={toaster} side="bottom" align="end" className="absolute bottom-0 end-0 z-50 m-3 w-[min(20rem,calc(100%-1.5rem))]">
      {() => (
        <Toast className="items-start gap-x-2.5 p-3 text-sm shadow-(--shadow-pop)">
          <I name="checkCircle" size={16} className="mt-0.5" />
          <div className="min-w-0 flex-1">
            <ToastTitle className="text-sm" />
            <ToastDescription className="text-xs" />
          </div>
          <ToastClose aria-label="Dismiss" className="grid size-6 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-muted">
            <I name="x" size={14} />
          </ToastClose>
        </Toast>
      )}
    </ToastRegion>
  )
}

function Section({ title, desc, action, children, part, className }: { title: string; desc?: ReactNode; action?: ReactNode; children?: ReactNode; part?: string; className?: string }) {
  return (
    <section data-part={part} aria-label={title} className={cx('rounded-(--radius) border border-line bg-surface', className)}>
      <div className="flex flex-wrap items-start gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold">{title}</h3>
          {desc && <div className="mt-0.5 text-sm text-ink-2">{desc}</div>}
        </div>
        {action && <div className="flex flex-wrap gap-2">{action}</div>}
      </div>
      {children}
    </section>
  )
}

function Bar({ value, max, label, warn }: { value: number; max: number; label: string; warn?: boolean }) {
  return (
    <Meter value={value} max={max} aria-label={label} className="w-full">
      <MeterTrack className="h-1.5 rounded-full bg-muted">
        <MeterIndicator className={cx('rounded-full', warn ? 'bg-accent' : 'bg-ink')} />
      </MeterTrack>
    </Meter>
  )
}

const INVOICES = [
  { id: 'NW-2026-12', date: 'Dec 14, 2026', amount: 144, status: 'Paid' },
  { id: 'NW-2026-11', date: 'Nov 14, 2026', amount: 144, status: 'Paid' },
  { id: 'NW-2026-10', date: 'Oct 14, 2026', amount: 132, status: 'Paid' },
  { id: 'NW-2026-09', date: 'Sep 14, 2026', amount: 132, status: 'Refunded' },
  { id: 'NW-2026-08', date: 'Aug 14, 2026', amount: 120, status: 'Paid' },
  { id: 'NW-2026-07', date: 'Jul 14, 2026', amount: 120, status: 'Paid' },
  { id: 'NW-2026-06', date: 'Jun 14, 2026', amount: 108, status: 'Paid' },
  { id: 'NW-2026-05', date: 'May 14, 2026', amount: 108, status: 'Paid' },
]

function InvoiceHistory({ perPage = 4 }: { perPage?: number }) {
  const [page, setPage] = useState(1)
  const rows = INVOICES.slice((page - 1) * perPage, page * perPage)
  return (
    <Section part="Invoice history" title="Invoice history" desc="Invoices are emailed to billing@northwind.io.">
      <ul className="divide-y divide-line border-t border-line">
        {rows.map((inv) => (
          <li key={inv.id} className="flex h-10 items-center gap-3 px-4 text-sm">
            <span className="w-24 shrink-0 tabular-nums">{inv.date}</span>
            <span className="hidden min-w-0 flex-1 truncate font-mono text-xs text-ink-3 @md:block">{inv.id}</span>
            <span className="flex-1 text-end tabular-nums @md:w-20 @md:flex-none">{usd(inv.amount)}</span>
            <span className="flex w-24 shrink-0">
              <Badge tone={inv.status === 'Paid' ? 'neutral' : 'outline'} icon={inv.status === 'Paid' ? 'check' : 'arrowLeft'}>
                {inv.status}
              </Badge>
            </span>
            <IconBtn size="sm" icon="download" label={`Download invoice ${inv.id}`} />
          </li>
        ))}
      </ul>
      <Pagination aria-label="Invoice pages" page={page} onPageChange={setPage} pageCount={Math.ceil(INVOICES.length / perPage)} className="flex justify-end border-t border-line px-3 py-2">
        <PaginationList className="flex items-center gap-1">
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious className={btn('ghost', 'sm', 'w-max')}>Previous</PaginationPrevious>
              </PaginationItem>
              {items.map((it) =>
                typeof it === 'number' ? (
                  <PaginationItem key={it}>
                    <PaginationLink page={it} className="grid size-7 place-items-center rounded-(--radius-sm) text-xs text-ink-2 hover:bg-muted data-current:bg-muted data-current:font-semibold data-current:text-ink" />
                  </PaginationItem>
                ) : null,
              )}
              <PaginationItem>
                <PaginationNext className={btn('ghost', 'sm', 'w-max')}>Next</PaginationNext>
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </Pagination>
    </Section>
  )
}

function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
      <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
      {children}
    </div>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Plan summary card. Plan, payment method, billing details and invoices stacked on one page. */
export function PlanSummaryCard() {
  const [cancelled, setCancelled] = useState(false)
  return (
    <div className="relative flex h-full flex-col bg-paper">
      <PageHeader title="Billing" />
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div className="mx-auto flex max-w-2xl flex-col gap-3">
          <Section
            part="Current plan summary"
            title="Team plan"
            desc={
              cancelled ? (
                <span className="flex items-center gap-1.5">
                  <I name="alert" size={14} /> Cancelled. You keep Team features until Jan 14, 2027.
                </span>
              ) : (
                <>12 seats × $12 per month. Renews on Jan 14, 2027 for {usd(1728, 0)}.</>
              )
            }
            action={
              cancelled ? (
                <Btn size="sm" variant="primary" onClick={() => setCancelled(false)}>
                  Renew plan
                </Btn>
              ) : (
                <>
                  <Btn size="sm" data-part="Change plan">
                    Change plan
                  </Btn>
                  {/* AlertDialog is always fully modal; a trap-focus Dialog keeps the rest of the page usable. */}
                  <Dialog modal="trap-focus" closeOnOutsidePress={false} onOpenChange={(open, d) => !open && d.returnValue === 'confirm' && setCancelled(true)}>
                    <DialogTrigger data-part="Cancel subscription" className={btn('outline', 'sm')}>
                      Cancel plan
                    </DialogTrigger>
                    <DialogBackdrop className={INLINE.backdrop} />
                    <DialogContent inline role="alertdialog" className={cx(INLINE.center, 'bg-surface')}>
                      <DialogTitle className="text-base font-semibold">Cancel the Team plan?</DialogTitle>
                      <DialogDescription className="text-sm text-ink-2">
                        You keep Team features until Jan 14, 2027. After that, Northwind moves to Free and projects over the limit become read-only. Nothing is deleted.
                      </DialogDescription>
                      <div className="flex flex-wrap justify-end gap-2">
                        <DialogClose className={btn('outline')}>Keep plan</DialogClose>
                        <DialogClose value="confirm" className={btn('danger')}>
                          Cancel plan
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </>
              )
            }
          >
            <div className="grid grid-cols-3 gap-px border-t border-line bg-line text-sm">
              {[
                ['Seats', '12 of 12 used'],
                ['Billing', 'Yearly'],
                ['Next invoice', cancelled ? 'None' : usd(1728, 0)],
              ].map(([k, v]) => (
                <div key={k} className="bg-surface px-4 py-2.5">
                  <div className="text-xs text-ink-3">{k}</div>
                  <div className="font-medium tabular-nums">{v}</div>
                </div>
              ))}
            </div>
          </Section>
          <Section
            part="Payment method"
            title="Payment method"
            desc={
              <span className="flex items-center gap-2">
                <I name="card" size={16} /> Visa ending 4242, expires 08/2028
              </span>
            }
            action={<Btn size="sm">Update</Btn>}
          />
          <Section title="Billing details" desc="Northwind Inc. · 88 Harbour St, Bristol BS1 5TY · VAT GB 123 4567 89" action={<Btn size="sm">Edit</Btn>} />
          <InvoiceHistory />
        </div>
      </div>
    </div>
  )
}

const RESOURCES = [
  { name: 'Data transfer', used: 842, included: 1000, unit: 'GB', icon: 'globe' as IconName },
  { name: 'Function calls', used: 3.1, included: 10, unit: 'M', icon: 'zap' as IconName },
  { name: 'Build minutes', used: 9820, included: 24000, unit: 'min', icon: 'clock' as IconName },
  { name: 'Image optimisations', used: 5000, included: 5000, unit: '', icon: 'image' as IconName, extra: 4.5 },
  { name: 'Edge requests', used: 4.2, included: 10, unit: 'M', icon: 'layers' as IconName },
]

const fmtUse = (n: number, unit: string) => `${n.toLocaleString('en-US')}${unit === 'M' ? 'M' : unit ? ` ${unit}` : ''}`

/** Variation: Usage dashboard. Metered resources first, with spend controls beside them. */
export function UsageDashboard() {
  const [hardLimit, setHardLimit] = useState(true)
  const [budget, setBudget] = useState(100)
  const spend = 38.4
  return (
    <div className="flex h-full flex-col bg-paper">
      <PageHeader title="Usage">
        <span data-part="Billing cycle" className="hidden items-center gap-1.5 text-xs text-ink-2 @md:flex">
          <I name="calendar" size={14} /> Dec 1 – Dec 31, 2026 · 14 days left
        </span>
      </PageHeader>
      {/* design-lint-ignore fixed side column */}
      <div className={'grid min-h-0 flex-1 gap-3 overflow-auto p-3 @xl:grid-cols-[1fr_15rem] @xl:overflow-hidden'}>
        <section aria-label="Usage this cycle" className="flex min-h-0 flex-col rounded-(--radius) border border-line bg-surface">
          <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5">
            <h3 className="text-sm font-semibold">Included usage</h3>
            <span className="text-xs text-ink-3">Pro plan</span>
          </div>
          <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
            {RESOURCES.map((r) => {
              const pct = Math.round((r.used / r.included) * 100)
              const warn = pct >= 80
              return (
                <li key={r.name} data-part="Usage meter" className="flex flex-col gap-1.5 px-4 py-2.5">
                  <div className="flex items-center gap-2 text-sm">
                    <I name={r.icon} size={14} className="text-ink-3" />
                    <span className="min-w-0 flex-1 truncate">{r.name}</span>
                    {warn && (
                      <Badge tone={pct >= 100 ? 'accent' : 'soft'} icon="alert">
                        {pct >= 100 ? 'Used up' : 'Nearing limit'}
                      </Badge>
                    )}
                    <span className="text-xs tabular-nums text-ink-2">
                      {fmtUse(r.used, r.unit)} / {fmtUse(r.included, r.unit)}
                    </span>
                  </div>
                  <Bar value={r.used} max={r.included} label={`${r.name}: ${pct}% of included`} warn={warn} />
                  {r.extra && <span className="text-xs text-ink-2">Extra usage this cycle: {usd(r.extra)}</span>}
                </li>
              )
            })}
          </ul>
        </section>
        <div className="flex flex-col gap-3">
          <section data-part="Current plan summary" aria-label="Spend" className="rounded-(--radius) border border-line bg-surface p-4">
            <span className="text-xs text-ink-3">On-demand spend</span>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="text-2xl font-semibold tabular-nums">{usd(spend)}</span>
              <span className="text-xs text-ink-3">of {usd(budget, 0)}</span>
            </div>
            <div className="mt-2">
              <Bar value={spend} max={budget} label="Spend against budget" />
            </div>
            <p className="mt-2 text-xs text-ink-2">Plus $20 base fee. Next invoice on Jan 1.</p>
          </section>
          <section data-part="Spend limit" aria-label="Spend management" className="flex flex-col gap-3 rounded-(--radius) border border-line bg-surface p-4">
            <h3 className="text-sm font-semibold">Spend management</h3>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="budget" className="text-sm">
                Monthly budget
              </label>
              <NumberInput value={budget} onValueChange={(v) => setBudget(Math.max(10, v ?? 10))} min={10} step={10} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} className="w-28">
                <NumberInputGroup>
                  <NumberInputControl id="budget" className="text-sm" />
                </NumberInputGroup>
              </NumberInput>
            </div>
            <label className="flex items-start justify-between gap-3 text-sm">
              <span>
                Pause projects at budget
                <span className="block text-xs text-ink-3">Alerts at 50%, 75% and 100%</span>
              </span>
              <Switch checked={hardLimit} onCheckedChange={setHardLimit}>
                <SwitchThumb />
              </Switch>
            </label>
          </section>
        </div>
      </div>
    </div>
  )
}

const PLANS = [
  { value: 'starter', name: 'Starter', price: 8, blurb: 'Projects and docs for small teams' },
  { value: 'team', name: 'Team', price: 12, blurb: 'Guests, integrations, 1-year history' },
  { value: 'business', name: 'Business', price: 20, blurb: 'SSO, audit log, priority support' },
]

/** Variation: Change plan flow. Pick a plan and see today's prorated charge before confirming. */
export function ChangePlanFlow() {
  const toaster = useFrameToaster()
  const [plan, setPlan] = useState('business')
  const [period, setPeriod] = useState('yearly')
  const [seats, setSeats] = useState(12)
  const current = 'team'
  const p = PLANS.find((x) => x.value === plan) ?? PLANS[1]
  const yearly = period === 'yearly'
  const unit = yearly ? p.price : Math.round(p.price * 1.25)
  const renewal = unit * seats * (yearly ? 12 : 1)
  const days = 28
  const charge = Math.round(((unit * seats * 12) / 365) * days * 100) / 100
  const credit = Math.round(((12 * 12 * 12) / 365) * days * 100) / 100
  const due = Math.max(0, charge - credit)
  const same = plan === current && yearly
  const downgrade = p.price < 12
  return (
    <div className="relative flex h-full flex-col bg-paper">
      <PageHeader title="Change plan" />
      {/* design-lint-ignore fixed summary column */}
      <div className={'grid min-h-0 flex-1 gap-3 overflow-auto p-3 @xl:grid-cols-[1fr_16rem]'}>
        <div data-part="Change plan" className="flex flex-col gap-3">
          <RadioGroup aria-label="Plan" value={plan} onValueChange={(v) => v && setPlan(v)} className="flex flex-col gap-2">
            {PLANS.map((x) => (
              <label
                key={x.value}
                className="flex cursor-pointer items-center gap-3 rounded-(--radius) border border-line bg-surface px-3 py-2.5 has-data-checked:border-ink"
              >
                <Radio value={x.value}>
                  <RadioIndicator />
                </Radio>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    {x.name}
                    {x.value === current && <Badge tone="outline">Current</Badge>}
                  </span>
                  <span className="block truncate text-xs text-ink-2">{x.blurb}</span>
                </span>
                <span className="text-sm tabular-nums">
                  ${x.price}
                  <span className="text-xs text-ink-3"> /seat</span>
                </span>
              </label>
            ))}
          </RadioGroup>
          <div className="flex flex-wrap items-center gap-3 rounded-(--radius) border border-line bg-surface px-3 py-2.5">
            <span data-part="Billing period" className="flex items-center gap-2">
              <SegmentedControl aria-label="Billing period" value={period} onValueChange={(v) => v && setPeriod(v)} className="text-sm">
                <SegmentedControlIndicator />
                <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
                <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
              </SegmentedControl>
            </span>
            <span className="flex-1" />
            <label htmlFor="seats" className="text-sm">
              Seats
            </label>
            <NumberInput value={seats} onValueChange={(v) => setSeats(Math.max(1, v ?? 1))} min={1} max={500} className="w-28">
              <NumberInputGroup>
                <NumberInputDecrement aria-label="Remove a seat" />
                <NumberInputControl id="seats" />
                <NumberInputIncrement aria-label="Add a seat" />
              </NumberInputGroup>
            </NumberInput>
          </div>
        </div>
        <section data-part="Price preview" aria-label="Price preview" aria-live="polite" className="flex flex-col gap-2 rounded-(--radius) border border-line bg-surface p-4 text-sm">
          <h3 className="font-semibold">Review</h3>
          {same ? (
            <p className="text-ink-2">This is your current plan.</p>
          ) : downgrade ? (
            <p className="text-ink-2">
              Starter starts on Jan 14, 2027. Until then you keep Team. Your unused time becomes a {usd(credit)} credit.
            </p>
          ) : (
            <dl className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-ink-2">
                  {p.name} × {seats}, {days} days
                </dt>
                <dd className="tabular-nums">{usd(charge)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink-2">Unused Team time</dt>
                <dd className="tabular-nums">−{usd(credit)}</dd>
              </div>
              <div className="flex justify-between gap-2 border-t border-line pt-1.5 text-sm font-semibold">
                <dt>Due today</dt>
                <dd className="tabular-nums">{usd(due)}</dd>
              </div>
            </dl>
          )}
          <p data-part="Renewal notice" className="text-xs text-ink-2">
            Then {usd(renewal, 0)} per {yearly ? 'year' : 'month'} from Jan 14, 2027. Downgrade or cancel any time in Billing.
          </p>
          <Btn
            variant="primary"
            className="mt-auto w-full"
            disabled={same}
            onClick={() => toaster.success(`You're on ${p.name}`, { description: downgrade ? 'The change takes effect on Jan 14, 2027.' : `${usd(due)} charged to Visa ending 4242.` })}
          >
            {downgrade ? `Switch to ${p.name}` : same ? 'Current plan' : `Pay ${usd(due)} and upgrade`}
          </Btn>
        </section>
      </div>
      <FrameToasts toaster={toaster} />
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const METERED = [
  { name: 'Actions', used: 2140, included: 3000, unit: 'min', budget: '$50 budget' },
  { name: 'Packages', used: 1.6, included: 2, unit: 'GB', budget: '$10 budget' },
  { name: 'Codespaces', used: 41, included: 90, unit: 'core hrs', budget: 'No budget set' },
]

/** Pattern as seen in GitHub: a billing overview inside the settings sidebar, with seats and per-product budgets. */
export function GithubBillingOverview() {
  const [active, setActive] = useState('Billing and plans')
  return (
    <div className="flex h-full bg-paper">
      <nav aria-label="Settings" className="hidden w-52 shrink-0 flex-col gap-0.5 border-e border-line p-2 @lg:flex">
        <span className="px-2 py-1.5 text-xs font-medium text-ink-3">Northwind settings</span>
        {(
          [
            ['settings', 'General'],
            ['users', 'People'],
            ['card', 'Billing and plans'],
            ['chart', 'Usage'],
            ['shield', 'Security'],
            ['key', 'Developer settings'],
          ] as [IconName, string][]
        ).map(([icon, label]) => (
          <NavLink key={label} icon={icon} label={label} active={active === label} onSelect={setActive} />
        ))}
      </nav>
      <div className="min-w-0 flex-1 overflow-auto p-4">
        <h2 className="mb-3 text-base font-semibold">Billing and plans</h2>
        <div className="flex flex-col gap-3">
          <Section part="Current plan summary" title="Team plan" desc="Next payment of $84.00 on Jan 1, 2027" action={<Btn size="sm" data-part="Change plan">Compare plans</Btn>}>
            <div data-part="Usage meter" className="flex flex-col gap-1.5 border-t border-line px-4 py-3">
              <div className="flex items-center justify-between text-sm">
                <span>Seats</span>
                <span className="tabular-nums text-ink-2">18 used of 20 paid</span>
              </div>
              <Bar value={18} max={20} label="Seats used: 18 of 20" />
              <div className="flex gap-2 pt-1">
                <Btn size="sm">Add seats</Btn>
                <Btn size="sm" variant="ghost">
                  Remove 2 unused
                </Btn>
              </div>
            </div>
          </Section>
          <Section title="Metered usage" desc="Included amounts reset on Jan 1.">
            <ul className="divide-y divide-line border-t border-line">
              {METERED.map((m) => (
                <li
                  key={m.name}
                  data-part="Usage meter"
                  // design-lint-ignore aligned meter columns
                  className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-2.5 text-sm @md:grid-cols-[7rem_1fr_auto_auto]"
                >
                  <span className="font-medium">{m.name}</span>
                  <span className="order-last col-span-2 @md:order-none @md:col-span-1">
                    <Bar value={m.used} max={m.included} label={`${m.name} usage`} />
                  </span>
                  <span className="text-xs tabular-nums text-ink-2">
                    {m.used.toLocaleString('en-US')} / {m.included.toLocaleString('en-US')} {m.unit}
                  </span>
                  <a href="#" onClick={prevent} className="hidden text-xs text-ink-2 underline underline-offset-2 hover:text-ink @md:inline">
                    {m.budget}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
          <Section
            part="Payment method"
            title="Payment information"
            desc={
              <span className="flex items-center gap-2">
                <I name="card" size={16} /> Mastercard ending 5100 · billing@northwind.io
              </span>
            }
            action={<Btn size="sm">Edit</Btn>}
          />
          <InvoiceHistory perPage={3} />
        </div>
      </div>
    </div>
  )
}

const REASONS = [
  { value: 'price', label: 'It costs too much' },
  { value: 'features', label: 'Missing features we need' },
  { value: 'switch', label: 'Switching to another tool' },
  { value: 'project', label: 'The project ended' },
  { value: 'other', label: 'Something else' },
]

/** Pattern as seen in Atlassian: a short cancel dialog with the end date, data kept, and one optional reason. */
export function AtlassianCancelFlow() {
  const [open, setOpen] = useState(true)
  const [cancelled, setCancelled] = useState(false)
  return (
    <div className="relative flex h-full flex-col bg-paper">
      <PageHeader title="Manage subscriptions" />
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <Section
          part="Current plan summary"
          title="Work tracking · Standard"
          desc={cancelled ? 'Ends on Jan 14, 2027. Re-subscribe any time before then.' : '48 users · $388.80 per month · Renews Jan 14, 2027'}
          action={
            cancelled ? (
              <Btn size="sm" variant="primary" onClick={() => setCancelled(false)}>
                Re-subscribe
              </Btn>
            ) : (
              <Btn size="sm" onClick={() => setOpen(true)} data-part="Cancel subscription">
                Cancel subscription
              </Btn>
            )
          }
        />
        <ul className="mt-3 divide-y divide-line rounded-(--radius) border border-line bg-surface text-sm">
          {['Docs · Free · 10 users', 'Service desk · Standard · 6 agents'].map((s) => (
            <li key={s} className="flex h-10 items-center px-4 text-ink-2">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus" closeOnOutsidePress={false}>
        <DialogBackdrop className={INLINE.backdrop} />
        <DialogContent inline role="alertdialog" className={cx(INLINE.center, 'bg-surface')}>
          <DialogTitle className="text-base font-semibold">Cancel your Standard subscription?</DialogTitle>
          <DialogDescription className="flex flex-col gap-2 text-sm text-ink-2">
            <span>Your team keeps access until Jan 14, 2027. Then the site moves to Free, which allows 10 users.</span>
            <span>Your issues and projects are kept. Nothing is deleted.</span>
          </DialogDescription>
          <div data-part="Reason select" className="flex flex-col gap-1.5">
            <span id="reason-label" className="text-sm font-medium">
              Why are you cancelling? <span className="font-normal text-ink-3">(optional)</span>
            </span>
            <Select items={REASONS} placeholder="Choose a reason">
              <SelectTrigger aria-labelledby="reason-label" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REASONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                    <SelectItemIndicator className="ms-auto">
                      <I name="check" size={14} />
                    </SelectItemIndicator>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <DialogClose className={btn('outline')}>Keep plan</DialogClose>
            <DialogClose data-part="Confirm button" className={btn('outline')} onClick={() => setCancelled(true)}>
              Cancel subscription
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
