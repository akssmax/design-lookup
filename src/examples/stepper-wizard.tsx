import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { createColumnHelper, tableFeatures, useTable } from '@tanstack/react-table'
import { Badge, Btn, I, PEOPLE, cx, prevent } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

type StepState = 'done' | 'current' | 'upcoming' | 'error'
const STATE_WORD: Record<StepState, string> = { done: 'Completed', current: 'Current step', upcoming: 'Not started', error: 'Needs attention' }

const stateOf = (i: number, current: number, errors: number[] = []): StepState =>
  errors.includes(i) ? 'error' : i < current ? 'done' : i === current ? 'current' : 'upcoming'

/** Numbered circle: a check when done, an alert when it has errors. */
function Marker({ state, n, small }: { state: StepState; n: number; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'grid shrink-0 place-items-center rounded-full border font-semibold tabular-nums',
        small ? 'size-5 text-xs' : 'size-7 text-xs',
        state === 'done' && 'border-ink bg-ink text-paper',
        state === 'current' && 'border-accent bg-accent text-(--accent-ink)',
        state === 'upcoming' && 'border-line-strong bg-surface text-ink-3',
        state === 'error' && 'border-accent bg-accent-soft text-ink',
      )}
    >
      {state === 'done' ? <I name="check" size={small ? 12 : 14} /> : state === 'error' ? <I name="alert" size={small ? 12 : 14} /> : n}
    </span>
  )
}

/** A finished step is a button back to it; others are plain text. */
function StepJump({ state, onJump, children, className }: { state: StepState; onJump?: () => void; children: ReactNode; className?: string }) {
  if (onJump && (state === 'done' || state === 'error'))
    return (
      <Button onClick={onJump} className={cx('flex h-auto min-h-0 min-w-0 gap-2 rounded-(--radius-sm) border-0 bg-transparent p-0 text-start font-normal text-ink hover:bg-transparent [&_.t]:hover:underline', className ?? 'items-start')}>
        {children}
      </Button>
    )
  return <span className={cx('flex min-w-0 gap-2', className ?? 'items-start')}>{children}</span>
}

const sr = (s: StepState) => <span className="sr-only">, {STATE_WORD[s]}</span>

function TextField({ label, value, onChange, hint, error, placeholder, className }: { label: string; value: string; onChange: (v: string) => void; hint?: string; error?: string; placeholder?: string; className?: string }) {
  return (
    <Field invalid={error ? true : undefined} className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Input value={value} placeholder={placeholder} onChange={(e) => onChange(e.currentTarget.value)} />
      {hint && <FieldDescription>{hint}</FieldDescription>}
      {error && <FieldError match>{error}</FieldError>}
    </Field>
  )
}

function Pick({ label, items, value, onChange, className }: { label: string; items: readonly string[]; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <Field className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Select items={items as string[]} value={value} onValueChange={(v) => v && onChange(v as string)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((it) => (
            <SelectItem key={it} value={it}>
              {it}
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

type Option = { value: string; label: string; hint?: string }

function Choice({ label, options, value, onChange, cards, legendClass }: { label: string; options: Option[]; value: string; onChange: (v: string) => void; cards?: boolean; legendClass?: string }) {
  return (
    <Field>
      <FieldLabel className={legendClass}>{label}</FieldLabel>
      <RadioGroup value={value} onValueChange={(v) => v && onChange(v as string)} className={cx('flex flex-col', cards ? 'gap-2' : 'gap-2.5')}>
        {options.map((o) => (
          <label key={o.value} className={cx('flex items-start gap-2.5 text-sm', cards && 'rounded-(--radius) border border-line p-3 has-data-checked:border-ink has-data-checked:bg-muted')}>
            <Radio value={o.value}>
              <RadioIndicator />
            </Radio>
            <span className="min-w-0">
              <span className="block font-medium text-ink">{o.label}</span>
              {o.hint && <span className="block text-xs text-ink-3">{o.hint}</span>}
            </span>
          </label>
        ))}
      </RadioGroup>
    </Field>
  )
}

/** Read-only answers with a Change link per row. */
function Summary({ rows, onChange, part = 'Review summary', change = 'Change' }: { rows: [string, string, number][]; onChange: (step: number) => void; part?: string; change?: string }) {
  return (
    <dl data-part={part} className="divide-y divide-line rounded-(--radius) border border-line text-sm">
      {rows.map(([k, v, step]) => (
        <div key={k} className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 px-3 py-2.5 @md:flex-nowrap">
          <dt className="w-32 shrink-0 text-ink-3">{k}</dt>
          <dd className="min-w-0 flex-1 text-ink">{v || '—'}</dd>
          <dd>
            <a href="#" onClick={(e) => { prevent(e); onChange(step) }} className="text-sm text-ink underline underline-offset-2 hover:text-ink-2">
              {change}<span className="sr-only"> {k.toLowerCase()}</span>
            </a>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Footer({ step, last, onBack, onNext, nextLabel, extra }: { step: number; last: number; onBack: () => void; onNext: () => void; nextLabel?: string; extra?: ReactNode }) {
  return (
    <div className="flex shrink-0 items-center gap-2 border-t border-line px-4 py-2.5">
      {extra}
      <div className="flex-1" />
      <Btn data-part="Back button" icon="arrowLeft" onClick={onBack} disabled={step === 0}>
        Back
      </Btn>
      <Btn data-part="Next button" variant="primary" onClick={onNext}>
        {nextLabel ?? (step === last ? 'Create' : 'Next')}
      </Btn>
    </div>
  )
}

function Done({ title, body, onRestart }: { title: string; body: string; onRestart: () => void }) {
  return (
    <div role="status" className="flex h-full flex-col items-center justify-center gap-3 bg-surface p-6 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-ink text-paper">
        <I name="check" size={22} />
      </span>
      <p className="text-base font-semibold">{title}</p>
      <p className="max-w-xs text-sm text-ink-2">{body}</p>
      <Btn onClick={onRestart}>Start over</Btn>
    </div>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

const PROJECT_STEPS = ['Basics', 'Template', 'Access', 'Review']
const TEMPLATES: Option[] = [
  { value: 'Kanban', label: 'Kanban', hint: 'A board of columns for continuous flow.' },
  { value: 'Scrum', label: 'Scrum', hint: 'Sprints, a backlog and velocity reports.' },
  { value: 'Bug tracking', label: 'Bug tracking', hint: 'Triage queue with severity and components.' },
]

/** Variation: Horizontal stepper. Four short steps across the top; narrow frames keep only the current label. */
export function HorizontalStepper() {
  const [step, setStep] = useState(1)
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(false)
  const [v, setV] = useState({ name: 'Mobile app redesign', key: 'MAR', template: 'Kanban', lead: 'Maya Chen', access: 'Team members' })
  const set = (k: keyof typeof v) => (x: string) => setV({ ...v, [k]: x })
  const last = PROJECT_STEPS.length - 1
  const next = () => {
    if (step === 0 && !v.name.trim()) return setTried(true)
    if (step === last) return setDone(true)
    setStep(step + 1)
  }
  if (done) return <Done title="Project created" body={`${v.name} (${v.key}) is ready. ${v.lead} was added as project lead.`} onRestart={() => { setDone(false); setStep(0) }} />
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <I name="folder" className="text-ink-3" />
        <h2 className="text-sm font-semibold">New project</h2>
        <span className="ms-auto text-xs text-ink-3">Step {step + 1} of {PROJECT_STEPS.length}</span>
      </div>
      <ol data-part="Step indicator" aria-label="Progress" className="flex shrink-0 items-center gap-2 border-b border-line px-4 py-3">
        {PROJECT_STEPS.map((s, i) => {
          const st = stateOf(i, step)
          return (
            <li key={s} aria-current={st === 'current' ? 'step' : undefined} className={cx('flex min-w-0 items-center gap-2 [&:not(:last-child)]:flex-1', st === 'current' && 'basis-auto')}>
              <StepJump state={st} onJump={() => setStep(i)} className="items-center">
                <Marker state={st} n={i + 1} />
                <span className={cx('t truncate text-sm', st === 'current' ? 'font-semibold text-ink' : 'hidden text-ink-2 @md:inline', st === 'upcoming' && 'text-ink-3')}>
                  {s}
                  {sr(st)}
                </span>
              </StepJump>
              {i < last && <span aria-hidden="true" className={cx('h-px min-w-3 flex-1', i < step ? 'bg-ink' : 'bg-line-strong')} />}
            </li>
          )
        })}
      </ol>
      <div data-part="Step content" className="min-h-0 flex-1 overflow-auto px-4 py-4">
        <div className="mx-auto flex max-w-lg flex-col gap-4">
          <h3 data-part="Step title" className="text-base font-semibold">
            {['Name your project', 'Pick a template', 'Who can see it?', 'Check and create'][step]}
          </h3>
          {step === 0 && (
            <div className="grid gap-4 @md:grid-cols-3 @md:[&>:first-child]:col-span-2">
              <TextField label="Project name" value={v.name} onChange={set('name')} error={tried && !v.name.trim() ? 'Enter a project name' : undefined} />
              <TextField label="Key" value={v.key} onChange={(x) => set('key')(x.toUpperCase().slice(0, 5))} hint="Prefix for issue IDs" />
            </div>
          )}
          {step === 1 && <Choice label="Template" options={TEMPLATES} value={v.template} onChange={set('template')} cards />}
          {step === 2 && (
            <>
              <Pick label="Project lead" items={PEOPLE.map((p) => p.name)} value={v.lead} onChange={set('lead')} />
              <Pick label="Visibility" items={['Team members', 'Everyone at Northwind', 'Only invited people']} value={v.access} onChange={set('access')} />
            </>
          )}
          {step === 3 && (
            <Summary
              onChange={setStep}
              rows={[
                ['Name', `${v.name} (${v.key})`, 0],
                ['Template', v.template, 1],
                ['Lead', v.lead, 2],
                ['Visibility', v.access, 2],
              ]}
            />
          )}
        </div>
      </div>
      <Footer step={step} last={last} onBack={() => setStep(step - 1)} onNext={next} />
    </div>
  )
}

const HELP_STEPS = [
  { title: 'Brand', desc: 'Name and colours' },
  { title: 'Domain', desc: 'help.northwind.io' },
  { title: 'Import articles', desc: 'Optional' },
  { title: 'Invite agents', desc: 'Who answers tickets' },
  { title: 'Publish', desc: 'Go live' },
]

/** Variation: Vertical stepper. Steps stack in a side column with descriptions; the optional one can be skipped. */
export function VerticalStepper() {
  const [step, setStep] = useState(2)
  const [skipped, setSkipped] = useState<number[]>([])
  const [v, setV] = useState({ source: 'zendesk', agents: 'sam@northwind.io, dev@northwind.io', visibility: 'Public' })
  const last = HELP_STEPS.length - 1
  const go = (i: number) => setStep(Math.max(0, Math.min(last, i)))
  return (
    <div className="flex h-full bg-surface">
      <nav aria-label="Setup steps" className="hidden w-56 shrink-0 border-e border-line bg-paper p-4 @md:block">
        <p className="mb-3 text-xs font-medium text-ink-3">Help center setup</p>
        <ol data-part="Step indicator" className="flex flex-col">
          {HELP_STEPS.map((s, i) => {
            const st = stateOf(i, step)
            return (
              <li key={s.title} aria-current={st === 'current' ? 'step' : undefined} className="flex gap-2.5">
                <span className="flex flex-col items-center">
                  <Marker state={st} n={i + 1} small />
                  {i < last && <span aria-hidden="true" className={cx('my-1 w-px flex-1', i < step ? 'bg-ink' : 'bg-line-strong')} />}
                </span>
                <StepJump state={st} onJump={() => go(i)} className="flex-col items-start gap-0 pb-4">
                  <span className={cx('t text-sm', st === 'current' ? 'font-semibold text-ink' : st === 'upcoming' ? 'text-ink-3' : 'text-ink')}>
                    {s.title}
                    {sr(st)}
                  </span>
                  <span className="text-xs text-ink-3">{skipped.includes(i) ? 'Skipped' : s.desc}</span>
                </StepJump>
              </li>
            )
          })}
        </ol>
      </nav>
      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 text-xs text-ink-3">
          <span>Step {step + 1} of {HELP_STEPS.length}</span>
          {step === 2 && <Badge tone="outline">Optional</Badge>}
        </div>
        <div data-part="Step content" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4 @lg:p-6">
          <h3 data-part="Step title" className="text-base font-semibold">
            {['Brand your help center', 'Connect your domain', 'Import existing articles', 'Invite support agents', 'Publish'][step]}
          </h3>
          {step === 0 && <TextField label="Help center name" value="Northwind Help" onChange={() => {}} />}
          {step === 1 && <TextField label="Custom domain" value="help.northwind.io" onChange={() => {}} hint="Add a CNAME record pointing to hc.example.net." />}
          {step === 2 && (
            <>
              <p className="text-sm text-ink-2">Bring over articles from another tool. You can do this later from Settings › Content.</p>
              <Choice
                label="Import from"
                value={v.source}
                onChange={(x) => setV({ ...v, source: x })}
                options={[
                  { value: 'zendesk', label: 'Zendesk Guide', hint: '142 articles found' },
                  { value: 'notion', label: 'Notion export (.zip)' },
                  { value: 'csv', label: 'CSV file' },
                ]}
              />
            </>
          )}
          {step === 3 && <TextField label="Agent emails" value={v.agents} onChange={(x) => setV({ ...v, agents: x })} hint="Separate addresses with commas." />}
          {step === 4 && <Pick label="Who can read articles" items={['Public', 'Signed-in customers', 'Agents only']} value={v.visibility} onChange={(x) => setV({ ...v, visibility: x })} />}
        </div>
        <Footer
          step={step}
          last={last}
          nextLabel={step === last ? 'Publish' : 'Continue'}
          onBack={() => go(step - 1)}
          onNext={() => go(step + 1)}
          extra={step === 2 && <Btn variant="ghost" onClick={() => { setSkipped([...skipped, 2]); go(3) }}>Skip this step</Btn>}
        />
      </section>
    </div>
  )
}

/** Variation: One question per page. A centred card asks one thing at a time with a progress bar. */
export function OneQuestionPerPage() {
  const [q, setQ] = useState(1)
  const [a, setA] = useState({ size: '11–50', role: 'Engineering', goal: 'Plan sprints' })
  const qs = [
    { key: 'size', title: 'How many people work at your company?', options: ['Just me', '2–10', '11–50', '51–200', '200+'] },
    { key: 'role', title: 'Which team are you on?', options: ['Engineering', 'Design', 'Product', 'Support', 'Operations'] },
    { key: 'goal', title: 'What do you want to do first?', options: ['Plan sprints', 'Track bugs', 'Write docs', 'Run a roadmap'] },
  ] as const
  const total = qs.length
  if (q === total)
    return (
      <div className="grid h-full place-items-center bg-paper p-4">
        <div data-part="Review summary" className="w-full max-w-md rounded-(--radius) border border-line bg-surface p-5">
          <h3 data-part="Step title" className="mb-3 text-base font-semibold">You're all set</h3>
          <Summary part="Step content" onChange={setQ} rows={qs.map((x, i) => [x.title.replace(/\?$/, ''), a[x.key], i])} />
          <div className="mt-4 flex justify-end gap-2">
            <Btn data-part="Back button" onClick={() => setQ(q - 1)}>Back</Btn>
            <Btn data-part="Next button" variant="primary" onClick={() => setQ(0)}>Open workspace</Btn>
          </div>
        </div>
      </div>
    )
  const cur = qs[q]
  return (
    <div className="flex h-full flex-col bg-paper">
      <Progress value={((q + 1) / total) * 100} aria-label="Setup progress" data-part="Step indicator" className="shrink-0">
        <ProgressTrack className="h-1 rounded-none bg-muted">
          <ProgressIndicator className="bg-ink" />
        </ProgressTrack>
      </Progress>
      <div className="grid min-h-0 flex-1 place-items-center overflow-auto p-4">
        <div className="w-full max-w-md">
          <a data-part="Back button" href="#" onClick={(e) => { prevent(e); setQ(Math.max(0, q - 1)) }} aria-disabled={q === 0} className={cx('mb-4 inline-flex items-center gap-1 text-sm text-ink-2 hover:text-ink', q === 0 && 'invisible')}>
            <I name="chevronLeft" size={14} /> Back
          </a>
          <p className="text-xs text-ink-3">Question {q + 1} of {total}</p>
          <div data-part="Step content" className="mt-1">
            <RadioGroup aria-labelledby="oqpp-title" value={a[cur.key]} onValueChange={(x) => x && setA({ ...a, [cur.key]: x as string })} className="flex flex-col gap-2">
              <h3 id="oqpp-title" data-part="Step title" className="mb-2 text-xl font-semibold leading-snug">
                {cur.title}
              </h3>
              <div className="grid gap-2 @sm:grid-cols-2">
                {cur.options.map((o) => (
                  <label key={o} className="flex h-10 items-center gap-2.5 rounded-(--radius) border border-line bg-surface px-3 text-sm has-data-checked:border-ink">
                    <Radio value={o}>
                      <RadioIndicator />
                    </Radio>
                    {o}
                  </label>
                ))}
              </div>
            </RadioGroup>
          </div>
          <Btn data-part="Next button" variant="primary" className="mt-5" onClick={() => setQ(q + 1)}>
            Continue
          </Btn>
        </div>
      </div>
    </div>
  )
}

const PO_SECTIONS = ['Supplier', 'Items', 'Delivery'] as const

const eur = (n: number) => `€${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`

type PoLine = { item: string; qty: number; price: number }
const poFeatures = tableFeatures({})
const po = createColumnHelper<typeof poFeatures, PoLine>()
/** One class set per column, shared by header, body and footer cells. */
const PO_CELL: Record<string, string> = {
  item: 'pe-2 text-start',
  qty: 'w-20 text-end',
  amount: 'hidden w-24 text-end tabular-nums @sm:table-cell',
}

/** Editable line items: rows and columns come from TanStack Table; the quantity cell writes back to the lines. */
function PoLinesTable({ lines, onChange }: { lines: PoLine[]; onChange: (update: (prev: PoLine[]) => PoLine[]) => void }) {
  const columns = useMemo(
    () =>
      po.columns([
        po.accessor('item', { header: 'Item', cell: (c) => c.getValue() }),
        po.accessor('qty', {
          header: 'Qty',
          cell: (c) => (
            <Input
              aria-label={`Quantity of ${c.row.original.item}`}
              inputMode="numeric"
              value={String(c.getValue())}
              onChange={(e) => {
                const qty = Number(e.currentTarget.value.replace(/\D/g, ''))
                onChange((prev) => prev.map((x, k) => (k === c.row.index ? { ...x, qty } : x)))
              }}
              className="ms-auto h-7 w-16 text-end tabular-nums"
            />
          ),
        }),
        po.display({ id: 'amount', header: 'Amount', cell: (c) => eur(c.row.original.qty * c.row.original.price) }),
      ]),
    [onChange],
  )
  const table = useTable({ features: poFeatures, columns, data: lines, getRowId: (r) => r.item })
  const total = lines.reduce((t, l) => t + l.qty * l.price, 0)
  return (
    <table className="w-full text-sm">
      <thead className="text-xs text-ink-3">
        {table.getHeaderGroups().map((g) => (
          <tr key={g.id}>
            {g.headers.map((h) => (
              <th key={h.id} scope="col" className={cx('pb-1 align-middle font-medium', PO_CELL[h.column.id])}>
                <table.FlexRender header={h} />
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody className="divide-y divide-line border-y border-line">
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id} className={cx('py-1.5 align-middle', PO_CELL[cell.column.id])}>
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={table.getAllLeafColumns().length} className="pt-2 text-end font-semibold tabular-nums">
            Total {eur(total)}
          </td>
        </tr>
      </tfoot>
    </table>
  )
}

/** Variation: Section-by-section walkthrough. Finished sections collapse to a summary on one page; a review ends it. */
export function SectionBySectionWalkthrough() {
  const [open, setOpen] = useState(1)
  const [reached, setReached] = useState(1)
  const [v, setV] = useState({ supplier: 'Contoso Office Supply', terms: 'Net 30', site: 'Berlin office', date: 'Jan 12, 2027' })
  const [lines, setLines] = useState([
    { item: 'Ergonomic chair, black', qty: 40, price: 299 },
    { item: 'Monitor arm, dual', qty: 40, price: 89 },
    { item: 'Desk cable tray', qty: 25, price: 24 },
  ])
  const total = lines.reduce((t, l) => t + l.qty * l.price, 0)
  const summaries = [`${v.supplier} · ${v.terms}`, `${lines.length} lines · ${eur(total)}`, `${v.site} · ${v.date}`]
  const review = open === PO_SECTIONS.length
  const advance = () => {
    setOpen(open + 1)
    setReached(Math.max(reached, open + 1))
  }
  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
        <h2 className="text-sm font-semibold">Purchase order PO-20431</h2>
        <Badge tone="outline" className="ms-auto">Draft</Badge>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <ol data-part="Step indicator" className="mx-auto flex max-w-xl flex-col gap-2">
          {PO_SECTIONS.map((s, i) => {
            const st: StepState = i === open ? 'current' : i < reached || review ? 'done' : 'upcoming'
            return (
              <li key={s} aria-current={st === 'current' ? 'step' : undefined} className={cx('rounded-(--radius) border bg-surface', st === 'current' ? 'border-line-strong' : 'border-line')}>
                <div className="flex min-h-11 items-center gap-2.5 px-3 py-2">
                  <Marker state={st} n={i + 1} small />
                  <div className="min-w-0 flex-1">
                    <h3 data-part="Step title" className={cx('text-sm', st === 'upcoming' ? 'text-ink-3' : 'font-semibold')}>
                      {s}
                      {sr(st)}
                    </h3>
                    {st === 'done' && <p className="truncate text-xs text-ink-2">{summaries[i]}</p>}
                  </div>
                  {st === 'done' && (
                    <Btn size="sm" variant="ghost" icon="edit" onClick={() => setOpen(i)} aria-label={`Edit ${s.toLowerCase()}`}>
                      Edit
                    </Btn>
                  )}
                </div>
                {st === 'current' && (
                  <div data-part="Step content" className="flex flex-col gap-3 border-t border-line p-3">
                    {i === 0 && (
                      <div className="grid gap-3 @md:grid-cols-2">
                        <TextField label="Supplier" value={v.supplier} onChange={(x) => setV({ ...v, supplier: x })} />
                        <Pick label="Payment terms" items={['Net 15', 'Net 30', 'Net 60']} value={v.terms} onChange={(x) => setV({ ...v, terms: x })} />
                      </div>
                    )}
                    {i === 1 && (
                      <PoLinesTable lines={lines} onChange={setLines} />
                    )}
                    {i === 2 && (
                      <div className="grid gap-3 @md:grid-cols-2">
                        <Pick label="Ship to" items={['Berlin office', 'Lisbon office', 'Remote warehouse']} value={v.site} onChange={(x) => setV({ ...v, site: x })} />
                        <TextField label="Needed by" value={v.date} onChange={(x) => setV({ ...v, date: x })} />
                      </div>
                    )}
                    <div className="flex justify-end gap-2">
                      {i > 0 && <Btn data-part="Back button" size="sm" onClick={() => setOpen(i - 1)}>Back</Btn>}
                      <Btn data-part="Next button" size="sm" variant="primary" onClick={advance}>
                        {i === PO_SECTIONS.length - 1 ? 'Review order' : 'Continue'}
                      </Btn>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
          {review && (
            <li data-part="Review summary" className="rounded-(--radius) border border-line-strong bg-surface p-3">
              <p className="mb-2 text-sm font-semibold">Review and submit</p>
              <p className="mb-3 text-sm text-ink-2">Total {eur(total)} from {v.supplier}. Jonas Weber approves it before it's sent.</p>
              <div className="flex justify-end gap-2">
                <Btn size="sm" onClick={() => setOpen(2)}>Back</Btn>
                <Btn size="sm" variant="primary" onClick={() => { setOpen(0); setReached(0) }}>Submit for approval</Btn>
              </div>
            </li>
          )}
        </ol>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const ANT = [
  { title: 'Account', desc: 'Owner and region' },
  { title: 'Domain', desc: 'Verify DNS' },
  { title: 'Mailboxes', desc: 'Create addresses' },
  { title: 'Done', desc: 'Start sending' },
]

/** Ant Design: numbered steps with a description, an error status, clickable finished steps, vertical when narrow. */
export function AntSteps() {
  const [step, setStep] = useState(1)
  const [verified, setVerified] = useState(false)
  const [checking, setChecking] = useState(false)
  const errors = verified ? [] : [1]
  const last = ANT.length - 1
  const check = () => {
    setChecking(true)
    setTimeout(() => {
      setChecking(false)
      setVerified(true)
    }, 700)
  }
  return (
    <div className="flex h-full flex-col bg-surface">
      <ol data-part="Step indicator" aria-label="Progress" className="flex shrink-0 flex-col border-b border-line px-4 pt-4 pb-1 @md:flex-row @md:gap-3 @md:pb-4">
        {ANT.map((s, i) => {
          const st = stateOf(i, step, i === step ? errors : [])
          return (
            <li key={s.title} aria-current={i === step ? 'step' : undefined} className="flex min-w-0 gap-2 @md:flex-1 @md:last:flex-none">
              <span className="flex flex-col items-center">
                <Marker state={st} n={i + 1} />
                {i < last && <span aria-hidden="true" className="my-1 min-h-2 w-px flex-1 bg-line-strong @md:hidden" />}
              </span>
              <StepJump state={st} onJump={st === 'done' ? () => setStep(i) : undefined} className="min-w-0 flex-1 flex-col items-start gap-0 pb-2 @md:pb-0">
                <span className="flex w-full items-center gap-2">
                  <span data-part="Step title" className={cx('t h-7 truncate text-sm leading-7', st === 'upcoming' ? 'text-ink-3' : 'font-medium text-ink')}>
                    {s.title}
                    {sr(st)}
                  </span>
                  {i < last && <span aria-hidden="true" className={cx('hidden h-px min-w-4 flex-1 @md:block', i < step ? 'bg-ink' : 'bg-line-strong')} />}
                </span>
                <span className={cx('text-xs', st === 'error' ? 'font-medium text-ink' : 'hidden text-ink-3 @sm:block')}>{st === 'error' ? 'DNS record not found' : s.desc}</span>
              </StepJump>
            </li>
          )
        })}
      </ol>
      <div data-part="Step content" className="min-h-0 flex-1 overflow-auto p-4">
        {step === 1 ? (
          <div className="flex max-w-xl flex-col gap-3">
            {!verified && (
              <p role="alert" className="flex items-start gap-2 rounded-(--radius) border border-accent bg-accent-soft p-2.5 text-sm">
                <I name="alert" className="mt-0.5" /> We couldn't find the TXT record for northwind.io. DNS changes can take up to an hour.
              </p>
            )}
            <p className="text-sm text-ink-2">Add this record at your DNS provider, then check again.</p>
            <dl /* design-lint-ignore identifier set in mono, like code */ className="grid grid-cols-4 gap-x-3 [&>dd]:col-span-3 gap-y-1 rounded-(--radius) border border-line bg-paper p-3 font-mono text-xs">
              <dt className="text-ink-3">Type</dt><dd>TXT</dd>
              <dt className="text-ink-3">Host</dt><dd>@</dd>
              <dt className="text-ink-3">Value</dt><dd className="break-all">mail-verify=8f2c41e9a7</dd>
            </dl>
            <div className="flex items-center gap-2">
              <Btn icon={verified ? 'checkCircle' : 'refresh'} onClick={check} disabled={verified || checking}>
                {verified ? 'Verified' : checking ? 'Checking…' : 'Check again'}
              </Btn>
            </div>
          </div>
        ) : step === 0 ? (
          <div className="grid max-w-xl gap-3 @md:grid-cols-2">
            <TextField label="Owner email" value="tomas@northwind.io" onChange={() => {}} />
            <Pick label="Data region" items={['EU (Frankfurt)', 'US (Virginia)']} value="EU (Frankfurt)" onChange={() => {}} />
          </div>
        ) : step === 2 ? (
          <div className="grid max-w-xl gap-3">
            <TextField label="Shared mailbox" value="support@northwind.io" onChange={() => {}} />
            <TextField label="Billing mailbox" value="billing@northwind.io" onChange={() => {}} />
          </div>
        ) : (
          <p className="text-sm text-ink-2">Mail for northwind.io now routes through your workspace.</p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2 border-t border-line px-4 py-2.5">
        <Btn data-part="Next button" variant="primary" disabled={step === 1 && !verified} onClick={() => setStep(Math.min(last, step + 1))}>
          {step === last ? 'Finish' : 'Next'}
        </Btn>
        {step > 0 && <Btn data-part="Back button" onClick={() => setStep(step - 1)}>Previous</Btn>}
      </div>
    </div>
  )
}

const TRACKER = ['Details', 'Request types', 'Workflow', 'Channels', 'Review']

/** Atlassian: a horizontal tracker; visited steps are links, the current one is marked, unvisited ones fade. */
export function AtlassianProgressTracker() {
  const [step, setStep] = useState(2)
  const [visited, setVisited] = useState(2)
  const [flow, setFlow] = useState('simple')
  const last = TRACKER.length - 1
  const go = (i: number) => {
    setStep(i)
    setVisited(Math.max(visited, i))
  }
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="shrink-0 px-4 pt-4 @lg:px-8">
        <p className="text-xs text-ink-3">Service project</p>
        <h2 className="text-lg font-semibold">Set up IT help desk</h2>
      </div>
      <ol data-part="Step indicator" aria-label="Progress" className="grid shrink-0 px-4 pt-4 pb-3 @lg:px-8" style={{ gridTemplateColumns: `repeat(${TRACKER.length}, minmax(0, 1fr))` }}>
        {TRACKER.map((s, i) => {
          const st = i === step ? 'current' : i <= visited ? 'done' : 'upcoming'
          return (
            <li key={s} aria-current={st === 'current' ? 'step' : undefined} className="relative flex flex-col items-center gap-1.5 text-center">
              <span aria-hidden="true" className={cx('absolute top-1.5 h-0.5 w-full', i === 0 && 'start-1/2 w-1/2', i === last && 'end-1/2 w-1/2', i <= visited && i < step ? 'bg-ink' : 'bg-line')} />
              <span aria-hidden="true" className={cx('relative size-3.5 rounded-full border-2', st === 'current' ? 'border-accent bg-accent' : st === 'done' ? 'border-ink bg-ink' : 'border-line-strong bg-surface')} />
              {st === 'done' ? (
                <a href="#" onClick={(e) => { prevent(e); go(i) }} className="max-w-full truncate text-xs text-ink-2 underline-offset-2 hover:underline">
                  <span data-part="Step title">{s}</span>
                  {sr('done')}
                </a>
              ) : (
                <span className={cx('max-w-full truncate text-xs', st === 'current' ? 'font-semibold text-ink' : 'text-ink-3 opacity-70')}>
                  {s}
                  {sr(st)}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <div data-part="Step content" className="min-h-0 flex-1 overflow-auto px-4 py-2 @lg:px-8">
        <div className="max-w-lg">
          {step === 2 ? (
            <Choice
              label="How should requests move?"
              value={flow}
              onChange={setFlow}
              cards
              options={[
                { value: 'simple', label: 'Open → In progress → Done', hint: 'Good for small teams.' },
                { value: 'approval', label: 'With manager approval', hint: 'Hardware and access requests wait for sign-off.' },
                { value: 'escalation', label: 'Tiered escalation', hint: 'Level 1 hands over to level 2 after 4 hours.' },
              ]}
            />
          ) : (
            <p className="text-sm text-ink-2">
              {['Name, key and the team that owns the desk.', 'Get IT help, Request hardware, Report an outage.', '', 'Email it-help@northwind.io and the portal.', 'Everything looks good. Create the project to open the queue.'][step]}
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 justify-end gap-2 px-4 py-3 @lg:px-8">
        <Btn data-part="Back button" variant="ghost" disabled={step === 0} onClick={() => go(step - 1)}>Back</Btn>
        <Btn data-part="Next button" variant="primary" onClick={() => go(Math.min(last, step + 1))}>{step === last ? 'Create project' : 'Next'}</Btn>
      </div>
    </div>
  )
}

const CARBON = [
  { title: 'Add server details', note: '' },
  { title: 'Configure network', note: 'Subnet is required' },
  { title: 'Attach storage', note: 'Optional' },
  { title: 'Review and create', note: '' },
]

/** Carbon: vertical progress with completed, current, invalid and optional steps, each with helper text. */
export function CarbonProgressIndicator() {
  const [step, setStep] = useState(2)
  const [subnet, setSubnet] = useState('')
  const [disk, setDisk] = useState('100 GB block volume')
  const invalid = subnet.trim() ? [] : [1]
  const last = CARBON.length - 1
  return (
    <div className="flex h-full bg-surface">
      <ol data-part="Step indicator" aria-label="Progress" className="hidden w-60 shrink-0 flex-col border-e border-line p-4 @md:flex">
        {CARBON.map((s, i) => {
          const st = invalid.includes(i) && i !== step ? 'error' : stateOf(i, step)
          return (
            <li key={s.title} aria-current={st === 'current' ? 'step' : undefined} className="flex gap-2.5">
              <span className="flex flex-col items-center pt-0.5">
                <Marker state={st} n={i + 1} small />
                {i < last && <span aria-hidden="true" className={cx('my-1 min-h-5 w-0.5 flex-1', i < step ? 'bg-ink' : 'bg-line')} />}
              </span>
              <StepJump state={st} onJump={() => setStep(i)} className="flex-col items-start gap-0 pb-4">
                <span className={cx('t text-sm', st === 'current' ? 'font-semibold' : st === 'upcoming' ? 'text-ink-3' : '')}>
                  {s.title}
                  {sr(st)}
                </span>
                {(st === 'error' || s.note === 'Optional') && <span className={cx('text-xs', st === 'error' ? 'font-medium text-ink' : 'text-ink-3')}>{s.note}</span>}
              </StepJump>
            </li>
          )
        })}
      </ol>
      <section className="flex min-w-0 flex-1 flex-col">
        <div data-part="Step content" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4 @lg:p-6">
          <div>
            <p className="text-xs text-ink-3">Create virtual server · Step {step + 1} of {CARBON.length}</p>
            <h3 data-part="Step title" className="text-lg font-semibold">{CARBON[step].title}</h3>
          </div>
          {step === 0 && <TextField label="Server name" value="api-gateway-eu-2" onChange={() => {}} />}
          {step === 1 && (
            <>
              <Pick label="VPC" items={['northwind-prod', 'northwind-staging']} value="northwind-prod" onChange={() => {}} />
              <TextField label="Subnet" value={subnet} placeholder="10.40.0.0/24" onChange={setSubnet} error={subnet.trim() ? undefined : 'Enter a subnet in CIDR notation'} />
            </>
          )}
          {step === 2 && (
            <>
              <p className="text-sm text-ink-2">Boot volume is included. Add a data volume if this server stores files.</p>
              <Choice label="Data volume" value={disk} onChange={setDisk} options={[{ value: 'None', label: 'None' }, { value: '100 GB block volume', label: '100 GB block volume', hint: '€8.40 a month' }, { value: '500 GB block volume', label: '500 GB block volume', hint: '€39.00 a month' }]} />
            </>
          )}
          {step === 3 && (
            <Summary
              part="Review summary"
              change="Edit"
              onChange={setStep}
              rows={[
                ['Name', 'api-gateway-eu-2', 0],
                ['Network', subnet ? `northwind-prod · ${subnet}` : 'Subnet missing', 1],
                ['Storage', disk, 2],
              ]}
            />
          )}
        </div>
        <div className="flex shrink-0 gap-px border-t border-line">
          <Btn data-part="Back button" disabled={step === 0} onClick={() => setStep(step - 1)} className="h-12 flex-1 justify-start rounded-none border-0">
            Back
          </Btn>
          <Btn data-part="Next button" variant="solid" disabled={step === last && invalid.length > 0} onClick={() => setStep(Math.min(last, step + 1))} className="h-12 flex-1 justify-start rounded-none">
            {step === last ? 'Create server' : 'Next'}
          </Btn>
        </div>
      </section>
    </div>
  )
}

/** GOV.UK: back link, the question as the heading, Continue; a check-answers page with Change links ends it. */
export function GovukQuestionPages() {
  const [page, setPage] = useState(0)
  const [a, setA] = useState({ reg: 'LK19 VXN', zone: 'Zone C – Hillcrest', start: 'Next Monday' })
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const back = () => setPage(Math.max(0, page - 1))
  const cont = () => {
    if (page === 0 && !a.reg.trim()) return setTried(true)
    setTried(false)
    setPage(page + 1)
  }
  if (sent)
    return (
      <div className="flex h-full flex-col bg-surface">
        <div className="bg-ink px-4 py-6 text-center text-paper">
          <p className="text-xl font-bold">Application complete</p>
          <p className="mt-2 text-sm">Your reference number<br /><strong className="text-base">HDJ2 123F</strong></p>
        </div>
        <div className="p-4 text-sm leading-relaxed text-ink-2">
          <p>We've sent a confirmation to your email. Your permit for {a.zone} starts {a.start.toLowerCase()}.</p>
          <a href="#" onClick={(e) => { prevent(e); setSent(false); setPage(0) }} className="mt-4 inline-block text-ink underline">Start a new application</a>
        </div>
      </div>
    )
  return (
    <div className="flex h-full flex-col bg-surface text-ink">
      <div className="flex h-12 shrink-0 items-center gap-2 bg-ink px-4 text-sm font-bold text-paper">
        <I name="flag" /> Parking permits
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 py-4">
        <a data-part="Back button" href="#" onClick={(e) => { prevent(e); back() }} className="mb-3 inline-flex min-h-11 items-center gap-1 text-sm text-ink underline underline-offset-2">
          <I name="chevronLeft" size={14} /> Back
        </a>
        <p className="text-sm text-ink-3">Apply for a resident permit</p>
        {page === 0 && (
          <Field invalid={tried ? true : undefined} data-part="Step content" className="mt-1 gap-3">
            <FieldLabel data-part="Step title" render={<h1 />} className="text-2xl leading-tight font-bold">
              What is your vehicle registration number?
            </FieldLabel>
            <FieldDescription>For example, CU57 ABC</FieldDescription>
            {tried && <FieldError match>Enter your vehicle registration number</FieldError>}
            <Input value={a.reg} onChange={(e) => setA({ ...a, reg: e.currentTarget.value.toUpperCase() })} className="h-11 w-40 border-2 border-ink text-base tracking-wide" />
          </Field>
        )}
        {page === 1 && (
          <div data-part="Step content" className="mt-1">
            <h1 id="gov-zone" data-part="Step title" className="mb-4 text-2xl leading-tight font-bold">Which zone do you live in?</h1>
            <RadioGroup aria-labelledby="gov-zone" value={a.zone} onValueChange={(v) => v && setA({ ...a, zone: v as string })} className="flex flex-col gap-1">
              {['Zone A – Old Town', 'Zone B – Riverside', 'Zone C – Hillcrest'].map((z) => (
                <label key={z} className="flex min-h-11 items-center gap-3 text-base">
                  <Radio value={z} className="size-6">
                    <RadioIndicator />
                  </Radio>
                  {z}
                </label>
              ))}
            </RadioGroup>
          </div>
        )}
        {page === 2 && (
          <div data-part="Step content" className="mt-1">
            <h1 id="gov-start" data-part="Step title" className="mb-4 text-2xl leading-tight font-bold">When do you want the permit to start?</h1>
            <RadioGroup aria-labelledby="gov-start" value={a.start} onValueChange={(v) => v && setA({ ...a, start: v as string })} className="flex flex-col gap-1">
              {['Today', 'Next Monday', 'On the 1st of next month'].map((z) => (
                <label key={z} className="flex min-h-11 items-center gap-3 text-base">
                  <Radio value={z} className="size-6">
                    <RadioIndicator />
                  </Radio>
                  {z}
                </label>
              ))}
            </RadioGroup>
          </div>
        )}
        {page === 3 && (
          <div className="mt-1">
            <h1 data-part="Step title" className="mb-4 text-2xl leading-tight font-bold">Check your answers before sending your application</h1>
            <dl data-part="Review summary" className="divide-y divide-line border-y border-line text-sm">
              {([['Registration number', a.reg, 0], ['Zone', a.zone, 1], ['Start date', a.start, 2]] as const).map(([k, v, p]) => (
                <div key={k} className="relative py-3 pe-16">
                  <dt className="font-bold">{k}</dt>
                  <dd className="absolute end-0 top-3">
                    <a href="#" onClick={(e) => { prevent(e); setPage(p) }} className="text-ink underline underline-offset-2">
                      Change<span className="sr-only"> {k.toLowerCase()}</span>
                    </a>
                  </dd>
                  <dd className="text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-ink-2">By sending this you confirm the details are correct.</p>
          </div>
        )}
        <Btn data-part="Next button" variant="solid" className="mt-6 h-11 rounded-none px-5 text-base" onClick={page === 3 ? () => setSent(true) : cont}>
          {page === 3 ? 'Accept and send' : 'Continue'}
        </Btn>
      </div>
    </div>
  )
}

const FIORI = ['Supplier', 'Line items', 'Delivery']

/** SAP Fiori: a numbered progress bar under a fixed header; sections stack as you go; Review opens a read-only summary. */
export function FioriWizard() {
  const [reached, setReached] = useState(1)
  const [reviewing, setReviewing] = useState(false)
  const [v, setV] = useState({ supplier: 'Contoso Office Supply', currency: 'EUR', item: 'Standing desk frame', qty: '12', site: 'Berlin office', date: 'Jan 20, 2027' })
  const last = FIORI.length - 1
  const jump = (i: number) => {
    setReviewing(false)
    requestAnimationFrame(() => document.getElementById(`fiori-${i}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }
  const progress = reviewing ? 100 : (reached / FIORI.length) * 100
  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="shrink-0 border-b border-line bg-surface px-4 pt-3">
        <h2 className="text-base font-semibold">Create purchase order</h2>
        <ol data-part="Step indicator" aria-label="Progress" className="flex items-center gap-1 py-3">
          {FIORI.map((s, i) => {
            const st: StepState = reviewing || i < reached ? 'done' : i === reached ? 'current' : 'upcoming'
            return (
              <li key={s} aria-current={st === 'current' ? 'step' : undefined} className="flex flex-1 items-center gap-1 last:flex-none">
                <Button
                  aria-label={`Step ${i + 1}: ${s}, ${STATE_WORD[st]}`}
                  disabled={st === 'upcoming'}
                  onClick={() => jump(i)}
                  className={cx('grid size-7 min-w-0 place-items-center rounded-full border p-0 text-xs font-semibold disabled:opacity-100', st === 'current' ? 'border-accent bg-accent text-(--accent-ink)' : st === 'done' ? 'border-ink bg-surface text-ink' : 'border-line-strong bg-surface text-ink-3')}
                >
                  {i + 1}
                </Button>
                <span className={cx('hidden text-xs @md:inline', st === 'upcoming' ? 'text-ink-3' : 'text-ink')}>{s}</span>
                {i < last && <span aria-hidden="true" className={cx('h-px min-w-3 flex-1', i < reached ? 'bg-ink' : 'border-t border-dashed border-line-strong')} />}
              </li>
            )
          })}
        </ol>
        <Progress value={progress} aria-label="Order completion" className="-mx-4">
          <ProgressTrack className="h-0.5 rounded-none bg-transparent">
            <ProgressIndicator className="bg-accent" />
          </ProgressTrack>
        </Progress>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {reviewing ? (
          <div data-part="Review summary" className="mx-auto flex max-w-2xl flex-col gap-3">
            {[
              ['Supplier', [['Supplier', v.supplier], ['Currency', v.currency]]],
              ['Line items', [['Item', v.item], ['Quantity', v.qty]]],
              ['Delivery', [['Ship to', v.site], ['Needed by', v.date]]],
            ].map(([title, rows], i) => (
              <section key={title as string} className="rounded-(--radius) border border-line bg-surface p-3">
                <div className="mb-2 flex items-center">
                  <h3 className="flex-1 text-sm font-semibold">{i + 1}. {title as string}</h3>
                  <a href="#" onClick={(e) => { prevent(e); jump(i) }} className="text-sm text-ink underline underline-offset-2">Edit</a>
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm @md:grid-cols-4">
                  {(rows as string[][]).map(([k, val]) => (
                    <div key={k}>
                      <dt className="text-xs text-ink-3">{k}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            {FIORI.slice(0, reached + 1).map((s, i) => (
              <section key={s} id={`fiori-${i}`} data-part="Step content" className="scroll-mt-2 rounded-(--radius) border border-line bg-surface p-4">
                <h3 data-part="Step title" className="mb-3 text-sm font-semibold">{i + 1}. {s}</h3>
                <div className="grid gap-3 @md:grid-cols-2">
                  {i === 0 && (
                    <>
                      <TextField label="Supplier" value={v.supplier} onChange={(x) => setV({ ...v, supplier: x })} />
                      <Pick label="Currency" items={['EUR', 'USD', 'GBP']} value={v.currency} onChange={(x) => setV({ ...v, currency: x })} />
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <TextField label="Item" value={v.item} onChange={(x) => setV({ ...v, item: x })} />
                      <TextField label="Quantity" value={v.qty} onChange={(x) => setV({ ...v, qty: x.replace(/\D/g, '') })} />
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <Pick label="Ship to" items={['Berlin office', 'Lisbon office']} value={v.site} onChange={(x) => setV({ ...v, site: x })} />
                      <TextField label="Needed by" value={v.date} onChange={(x) => setV({ ...v, date: x })} />
                    </>
                  )}
                </div>
                {i === reached && (
                  <div className="mt-3 flex justify-end">
                    {i < last ? (
                      <Btn data-part="Next button" size="sm" onClick={() => { setReached(i + 1); requestAnimationFrame(() => document.getElementById(`fiori-${i + 1}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' })) }}>
                        Step {i + 2}
                      </Btn>
                    ) : (
                      <Btn data-part="Next button" size="sm" variant="primary" onClick={() => setReviewing(true)}>Review</Btn>
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
      <div className="flex shrink-0 justify-end gap-2 border-t border-line bg-surface px-4 py-2.5">
        {reviewing && <Btn variant="primary" onClick={() => { setReviewing(false); setReached(0) }}>Create</Btn>}
        <Btn data-part="Back button" variant="ghost" disabled={!reviewing && reached === 0} onClick={() => (reviewing ? setReviewing(false) : setReached(reached - 1))}>
          {reviewing ? 'Back to edit' : 'Previous'}
        </Btn>
      </div>
    </div>
  )
}
