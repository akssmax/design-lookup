import { useRef, useState } from 'react'
import type { ComponentProps, FormEvent, ReactNode } from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxItemIndicator, ComboboxList, ComboboxTrigger } from '@ui-sdk/react/combobox'
import { Ava, Badge, Btn, I, INLINE, IconBtn, PEOPLE, btn, cx, prevent } from './_kit'
import { NavLink, OrgMark } from './_shell'
import './skins/shopify.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

const LABEL = 'text-sm font-medium text-ink'
const HINT = 'text-xs text-ink-3'
const CONTROL = 'h-8 text-sm'

/** Error line with an icon, so it never relies on colour alone. */
function Err({ children, match }: { children: ReactNode; match?: ComponentProps<typeof FieldError>['match'] }) {
  return (
    <FieldError match={match} data-part="Error message" className="flex items-center gap-1 text-xs">
      <I name="alert" size={12} />
      {children}
    </FieldError>
  )
}

type TxtProps = Omit<ComponentProps<typeof Input>, 'children'> & {
  label: string
  hint?: string
  errors?: [ComponentProps<typeof FieldError>['match'], string][]
  /** custom error from our own checks; shows right away */
  error?: string | false
  fieldClass?: string
}

/** Label, input, hint and errors in one stacked field. */
function Txt({ label, hint, errors = [], error, fieldClass, className, ...input }: TxtProps) {
  return (
    <Field invalid={error ? true : undefined} className={fieldClass}>
      <FieldLabel data-part="Field label" className={LABEL}>
        {label}
        {input.required && <span aria-hidden="true" className="text-ink-3"> *</span>}
      </FieldLabel>
      <Input data-part="Input field" className={cx(CONTROL, className as string)} {...input} />
      {hint && (
        <FieldDescription data-part="Hint text" className={HINT}>
          {hint}
        </FieldDescription>
      )}
      {error ? <Err match>{error}</Err> : errors.map(([m, t]) => <Err key={String(m)} match={m}>{t}</Err>)}
    </Field>
  )
}

/** A ui-sdk Select with string options. */
function Pick({
  items,
  placeholder,
  value,
  defaultValue,
  onValueChange,
  required,
  name,
  className,
  label,
}: {
  items: readonly string[]
  placeholder?: string
  value?: string | null
  defaultValue?: string
  onValueChange?: (v: string | null) => void
  required?: boolean
  name?: string
  className?: string
  label?: string
}) {
  return (
    <Select placeholder={placeholder} value={value} defaultValue={defaultValue} onValueChange={(v) => onValueChange?.(v as string | null)} required={required} name={name}>
      <SelectTrigger aria-label={label} data-part="Input field" className={cx('h-8 w-full text-sm', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="text-sm">
        {items.map((i) => (
          <SelectItem key={i} value={i}>
            {i}
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function PickField({ label, hint, required, missing, labelClass = LABEL, ...rest }: ComponentProps<typeof Pick> & { label: string; hint?: string; missing?: string; labelClass?: string }) {
  return (
    <Field>
      <FieldLabel data-part="Field label" className={labelClass}>
        {label}
        {required && <span aria-hidden="true" className="text-ink-3"> *</span>}
      </FieldLabel>
      <Pick required={required} {...rest} />
      {hint && (
        <FieldDescription data-part="Hint text" className={HINT}>
          {hint}
        </FieldDescription>
      )}
      {missing && <Err match="valueMissing">{missing}</Err>}
    </Field>
  )
}

function Check({ children, ...rest }: ComponentProps<typeof Checkbox> & { children: ReactNode }) {
  return (
    <label className="flex items-center gap-2 text-sm text-ink">
      <Checkbox data-part="Input field" {...rest}>
        <CheckboxIndicator />
      </Checkbox>
      {children}
    </label>
  )
}

function Status({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="flex items-center gap-1.5 text-sm text-ink-2">
      <I name="checkCircle" size={14} />
      {children}
    </p>
  )
}

const COUNTRIES = ['Germany', 'Netherlands', 'United Kingdom', 'France', 'Spain', 'United States', 'Canada'] as const

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Single column. A checkout address form, labels above inputs, one primary action. */
export function SingleColumn() {
  const [done, setDone] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDone(String(new FormData(e.currentTarget).get('name')))
  }
  return (
    <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-5">
      <section className="flex flex-col gap-3">
        <h3 data-part="Section heading" className="text-sm font-semibold">Contact</h3>
        <Txt
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="maya@northwind.io"
          hint="We'll send the receipt and tracking link here."
          errors={[['valueMissing', 'Enter your email address.'], ['typeMismatch', 'Enter an email like maya@northwind.io.']]}
        />
      </section>
      <section className="flex flex-col gap-3">
        <h3 data-part="Section heading" className="text-sm font-semibold">Shipping address</h3>
        <Txt label="Full name" name="name" required autoComplete="name" errors={[['valueMissing', 'Enter the name of the person receiving the parcel.']]} />
        <Txt label="Street and number" name="street" required autoComplete="street-address" errors={[['valueMissing', 'Enter a street and house number.']]} />
        <div className="grid grid-cols-1 gap-3 @xs:grid-cols-3 *:first:@xs:col-span-2">
          <Txt label="City" name="city" required autoComplete="address-level2" errors={[['valueMissing', 'Enter a city.']]} />
          <Txt
            label="Postcode"
            name="postcode"
            required
            autoComplete="postal-code"
            pattern="[0-9]{5}"
            inputMode="numeric"
            errors={[['valueMissing', 'Enter a postcode.'], ['patternMismatch', 'Use 5 digits.']]}
          />
        </div>
        <PickField label="Country" name="country" items={COUNTRIES} defaultValue="Germany" required missing="Choose a country." />
        <Check name="save" defaultChecked>Save this address for next time</Check>
      </section>
      <div data-part="Action bar" className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <a href="#" onClick={prevent} className="text-sm text-ink-2 underline underline-offset-2">Back to cart</a>
        <Btn type="submit" variant="primary">Continue to payment</Btn>
      </div>
      {done && <Status>Address saved for {done}. Next: payment.</Status>}
    </form>
  )
}

/** Variation: One question per page. A short plan setup, one question at a time, with a summary. */
export function OneQuestionPerPage() {
  const [step, setStep] = useState(0)
  const [plan, setPlan] = useState<string | null>(null)
  const [seats, setSeats] = useState('')
  const [start, setStart] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const questions = ['Which plan fits your team?', 'How many people will use Northwind?', 'When should billing start?']
  const answers = [plan, seats && `${seats} seats`, start]
  const total = questions.length + 1
  const next = (e: FormEvent) => {
    e.preventDefault()
    setStep((s) => s + 1)
  }
  const choice = (value: string, title: string, note: string) => (
    <label key={value} className="flex cursor-pointer items-start gap-3 rounded-(--radius-sm) border border-line p-3 text-sm has-data-checked:border-ink">
      <Radio value={value} data-part="Input field" className="mt-0.5">
        <RadioIndicator />
      </Radio>
      <span>
        <span className="block font-medium">{title}</span>
        <span className="block text-xs text-ink-3">{note}</span>
      </span>
    </label>
  )
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center gap-3">
        <Progress value={done ? total : step + 1} max={total} aria-label="Progress" className="flex-1">
          <ProgressTrack className="h-1 overflow-hidden rounded-full bg-muted">
            <ProgressIndicator className="h-full bg-ink" />
          </ProgressTrack>
        </Progress>
        <span className="text-xs tabular-nums text-ink-3">{Math.min(step + 1, total)} of {total}</span>
      </div>
      {done ? (
        <Status>Plan set up. Your first invoice arrives {start === 'Today' ? 'today' : 'on January 1, 2027'}.</Status>
      ) : step < questions.length ? (
        <form onSubmit={next} className="flex flex-col gap-4">
          {step === 0 && (
            <Field>
              <FieldLabel data-part="Field label" className="text-xl font-semibold">{questions[0]}</FieldLabel>
              <FieldDescription data-part="Hint text" className={HINT}>You can change plans at any time.</FieldDescription>
              <RadioGroup value={plan} onValueChange={(v) => setPlan(v as string)} required className="flex flex-col gap-2">
                {choice('Starter', 'Starter', 'Up to 10 people · €8 per seat')}
                {choice('Business', 'Business', 'SSO and audit log · €14 per seat')}
                {choice('Enterprise', 'Enterprise', 'Custom contract and support')}
              </RadioGroup>
              <Err match="valueMissing">Choose a plan to continue.</Err>
            </Field>
          )}
          {step === 1 && (
            <Field>
              <FieldLabel data-part="Field label" className="text-xl font-semibold">{questions[1]}</FieldLabel>
              <FieldDescription data-part="Hint text" className={HINT}>Count everyone who needs to sign in. Guests are free.</FieldDescription>
              <Input data-part="Input field" type="number" min={1} max={500} required value={seats} onValueChange={setSeats} className={cx(CONTROL, 'w-24')} />
              <Err match="valueMissing">Enter how many people will use it.</Err>
              <Err match="rangeUnderflow">Enter at least 1 person.</Err>
              <Err match="rangeOverflow">For more than 500 people, talk to sales.</Err>
            </Field>
          )}
          {step === 2 && (
            <Field>
              <FieldLabel data-part="Field label" className="text-xl font-semibold">{questions[2]}</FieldLabel>
              <RadioGroup value={start} onValueChange={(v) => setStart(v as string)} required className="flex flex-col gap-2">
                {choice('Today', 'Today', 'Prorated for December')}
                {choice('January 1, 2027', 'January 1, 2027', 'Free until then')}
              </RadioGroup>
              <Err match="valueMissing">Choose when billing should start.</Err>
            </Field>
          )}
          <div data-part="Action bar" className="flex items-center gap-2">
            <Btn type="submit" variant="primary">Continue</Btn>
            {step > 0 && <Btn variant="ghost" onClick={() => setStep(step - 1)}>Back</Btn>}
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <h3 data-part="Section heading" className="text-xl font-semibold">Check your answers</h3>
          <dl className="divide-y divide-line border-y border-line text-sm">
            {questions.map((q, i) => (
              <div key={q} className="flex items-baseline gap-3 py-2.5">
                <dt className="w-40 shrink-0 text-ink-3">{q}</dt>
                <dd className="min-w-0 flex-1 font-medium">{answers[i]}</dd>
                <a href="#" onClick={(e) => (prevent(e), setStep(i))} className="text-xs text-ink-2 underline underline-offset-2">
                  Change<span className="sr-only"> {q.toLowerCase()}</span>
                </a>
              </div>
            ))}
          </dl>
          <div data-part="Action bar">
            <Btn variant="primary" onClick={() => setDone(true)}>Confirm and start plan</Btn>
          </div>
        </div>
      )}
    </div>
  )
}

/* Record-editing helpers for the dense variations */

type Def = { key: string; label: string; required?: boolean; options?: readonly string[]; pattern?: RegExp; patternMsg?: string; wide?: boolean; type?: string }

const ACCOUNT: { title: string; fields: Def[] }[] = [
  {
    title: 'Account information',
    fields: [
      { key: 'name', label: 'Account name', required: true },
      { key: 'number', label: 'Account number', pattern: /^AC-\d{5}$/, patternMsg: 'Use the form AC-12345.' },
      { key: 'type', label: 'Type', options: ['Customer', 'Partner', 'Prospect', 'Reseller'] },
      { key: 'industry', label: 'Industry', options: ['Logistics', 'Manufacturing', 'Retail', 'Software'] },
      { key: 'owner', label: 'Account owner', options: PEOPLE.map((p) => p.name), required: true },
      { key: 'revenue', label: 'Annual revenue (€)', pattern: /^[\d,.]+$/, patternMsg: 'Use digits only, like 4,200,000.' },
      { key: 'employees', label: 'Employees', pattern: /^\d+$/, patternMsg: 'Use a whole number.' },
      { key: 'website', label: 'Website', pattern: /^https?:\/\/\S+\.\S+$/, patternMsg: 'Start with https://' },
    ],
  },
  {
    title: 'Address',
    fields: [
      { key: 'street', label: 'Street', required: true, wide: true },
      { key: 'city', label: 'City', required: true },
      { key: 'postcode', label: 'Postcode', pattern: /^\d{5}$/, patternMsg: 'Use 5 digits.' },
      { key: 'country', label: 'Country', options: COUNTRIES },
    ],
  },
  {
    title: 'Billing',
    fields: [
      { key: 'terms', label: 'Payment terms', options: ['Net 15', 'Net 30', 'Net 60', 'Prepaid'] },
      { key: 'currency', label: 'Currency', options: ['EUR', 'USD', 'GBP'] },
      { key: 'vat', label: 'VAT ID', pattern: /^DE\d{9}$/, patternMsg: 'German VAT IDs are DE plus 9 digits.' },
      { key: 'credit', label: 'Credit limit (€)', pattern: /^[\d,.]+$/, patternMsg: 'Use digits only.' },
    ],
  },
]

const ACCOUNT_VALUES: Record<string, string> = {
  name: 'Acme Logistics GmbH',
  number: 'AC-20817',
  type: 'Customer',
  industry: 'Logistics',
  owner: 'Tomás Ortega',
  revenue: '42,000,000',
  employees: '380',
  website: 'https://acme-logistics.example',
  street: 'Hafenstraße 12',
  city: 'Hamburg',
  postcode: '2045',
  country: 'Germany',
  terms: 'Net 30',
  currency: 'EUR',
  vat: 'DE81234567',
  credit: '250,000',
}

const problem = (d: Def, v: string) => (d.required && !v.trim() ? `Enter ${d.label.toLowerCase()}.` : v && d.pattern && !d.pattern.test(v) ? d.patternMsg : undefined)

/** State for a record form: values, which errors show, and refs to jump to fields. */
function useRecord(initial: Record<string, string>) {
  const [values, setValues] = useState(initial)
  const [checked, setChecked] = useState(false)
  const refs = useRef<Record<string, HTMLElement | null>>({})
  const defs = ACCOUNT.flatMap((s) => s.fields)
  const errors = defs.flatMap((d) => {
    const p = problem(d, values[d.key] ?? '')
    return p ? [{ key: d.key, label: d.label, msg: p }] : []
  })
  const set = (k: string) => (v: string | null) => setValues((x) => ({ ...x, [k]: v ?? '' }))
  const dirty = defs.some((d) => (values[d.key] ?? '') !== (initial[d.key] ?? ''))
  return { values, set, errors, checked, setChecked, refs, dirty, reset: () => (setValues(initial), setChecked(false)) }
}

type Rec = ReturnType<typeof useRecord>

function RecordField({ d, rec, dense }: { d: Def; rec: Rec; dense?: boolean }) {
  const v = rec.values[d.key] ?? ''
  const err = rec.checked && problem(d, v)
  return (
    <Field invalid={err ? true : undefined} className={cx('gap-1', d.wide && '@md:col-span-2')}>
      <FieldLabel data-part="Field label" className={cx('text-ink-2', dense ? 'text-xs' : 'text-sm')}>
        {d.required && <abbr title="required" className="me-0.5 no-underline">*</abbr>}
        {d.label}
      </FieldLabel>
      {d.options ? (
        <Pick items={d.options} value={v || null} onValueChange={rec.set(d.key)} className={dense ? 'h-7' : undefined} />
      ) : (
        <Input
          data-part="Input field"
          ref={(el: HTMLInputElement | null) => {
            rec.refs.current[d.key] = el
          }}
          value={v}
          onValueChange={rec.set(d.key)}
          className={cx('text-sm', dense ? 'h-7' : 'h-8')}
        />
      )}
      {err && <Err match>{err}</Err>}
    </Field>
  )
}

/** Variation: Dense multi-column record. CRM account edit with collapsible sections. */
export function DenseMultiColumnRecord() {
  const rec = useRecord(ACCOUNT_VALUES)
  const [saved, setSaved] = useState(false)
  const save = () => {
    rec.setChecked(true)
    setSaved(rec.errors.length === 0)
    if (rec.errors.length) rec.refs.current[rec.errors[0].key]?.focus()
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2.5">
        <OrgMark name="Acme" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">{rec.values.name || 'Untitled account'}</h2>
          <p className="truncate text-xs text-ink-3">Account · {rec.values.number} · Editing</p>
        </div>
        <div data-part="Action bar" className="flex items-center gap-2">
          {rec.checked && rec.errors.length > 0 && (
            <span className="hidden items-center gap-1 text-xs text-ink-2 @md:flex">
              <I name="alert" size={12} /> {rec.errors.length} to fix
            </span>
          )}
          {saved && <span role="status" className="hidden text-xs text-ink-2 @md:inline">Saved</span>}
          <Btn size="sm" variant="ghost" onClick={() => (rec.reset(), setSaved(false))}>Cancel</Btn>
          <Btn size="sm" variant="primary" onClick={save}>Save</Btn>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-auto px-4 py-2">
        <Accordion multiple defaultValue={ACCOUNT.map((s) => s.title)} className="w-full max-w-none">
          {ACCOUNT.map((s) => (
            <AccordionItem key={s.title} value={s.title} className="border-b border-line last:border-b-0">
              <AccordionHeader>
                <AccordionTrigger data-part="Section heading" className="flex h-9 w-full items-center justify-between text-sm font-semibold">
                  {s.title}
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 pb-4 @md:grid-cols-2 @xl:grid-cols-3">
                  {s.fields.map((d) => (
                    <RecordField key={d.key} d={d} rec={rec} dense />
                  ))}
                </div>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}

/** Variation: Sectioned settings. Each card explains itself on the left and saves on its own. */
export function SectionedSettings() {
  const [profile, setProfile] = useState({ name: 'Northwind', url: 'northwind' })
  const [prefs, setPrefs] = useState({ digest: true, mentions: true, marketing: false })
  const [region, setRegion] = useState<string | null>('Europe (Frankfurt)')
  const current = { profile: JSON.stringify(profile), prefs: JSON.stringify(prefs), region: String(region) }
  const [base, setBase] = useState(current)
  const [justSaved, setJustSaved] = useState('')
  const urlBad = !/^[a-z0-9-]{3,30}$/.test(profile.url)
  const section = (id: keyof typeof current, title: string, about: string, body: ReactNode, invalid = false) => {
    const changed = current[id] !== base[id]
    return (
      <section className="flex flex-col gap-3 border-b border-line py-5 last:border-b-0 @lg:flex-row @lg:gap-8 *:first:@lg:w-56 *:first:@lg:shrink-0 *:last:@lg:flex-1">
        <div>
          <h3 data-part="Section heading" className="text-sm font-semibold">{title}</h3>
          <p data-part="Hint text" className="mt-1 text-xs text-ink-3">{about}</p>
        </div>
        <form
          className="flex flex-col gap-3 rounded-(--radius) border border-line bg-surface p-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (invalid) return
            setBase((b) => ({ ...b, [id]: current[id] }))
            setJustSaved(id)
          }}
        >
          {body}
          <div data-part="Action bar" className="flex items-center justify-end gap-3 border-t border-line pt-3">
            <span role="status" className="text-xs text-ink-3">{changed ? 'Unsaved changes' : justSaved === id ? 'Saved' : ''}</span>
            <Btn type="submit" size="sm" variant={changed ? 'solid' : 'outline'} disabled={!changed || invalid}>
              Save
            </Btn>
          </div>
        </form>
      </section>
    )
  }
  const toggle = (k: keyof typeof prefs, label: string, hint: string) => (
    <Field className="flex-row items-start gap-3">
      <Switch data-part="Input field" checked={prefs[k]} onCheckedChange={(c) => setPrefs((p) => ({ ...p, [k]: c }))} className="mt-0.5">
        <SwitchThumb />
      </Switch>
      <div className="flex flex-col">
        <FieldLabel data-part="Field label" className="text-sm font-medium">{label}</FieldLabel>
        <FieldDescription data-part="Hint text" className={HINT}>{hint}</FieldDescription>
      </div>
    </Field>
  )
  return (
    <div className="flex h-full min-h-0 bg-paper">
      <nav aria-label="Settings" className="hidden w-48 shrink-0 flex-col gap-px border-e border-line p-2 @xl:flex">
        <NavLink icon="settings" label="General" active />
        <NavLink icon="users" label="Members" />
        <NavLink icon="card" label="Billing" />
        <NavLink icon="shield" label="Security" />
        <NavLink icon="zap" label="Integrations" />
      </nav>
      <div className="min-h-0 flex-1 overflow-auto px-4 @md:px-6">
        <h2 className="pt-5 text-lg font-semibold">General</h2>
        {section(
          'profile',
          'Workspace',
          'Shown on invites, emails and in the address of your workspace.',
          <>
            <Txt label="Workspace name" value={profile.name} onValueChange={(v) => setProfile((p) => ({ ...p, name: v }))} />
            <Txt
              label="Workspace URL"
              value={profile.url}
              onValueChange={(v) => setProfile((p) => ({ ...p, url: v.toLowerCase() }))}
              hint={`app.northwind.io/${profile.url || '…'}`}
              error={urlBad && '3–30 lowercase letters, numbers or dashes.'}
            />
          </>,
          urlBad,
        )}
        {section(
          'prefs',
          'Email notifications',
          'What we email members about. Each person can still turn these off for themselves.',
          <>
            {toggle('digest', 'Daily digest', 'A summary of open work at 9:00 local time.')}
            {toggle('mentions', 'Mentions', 'When someone @mentions you in a comment.')}
            {toggle('marketing', 'Product news', 'At most one email a month.')}
          </>,
        )}
        {section(
          'region',
          'Data region',
          'Where your files and records are stored. Moving takes up to 24 hours.',
          <PickField label="Region" items={['Europe (Frankfurt)', 'United States (Virginia)', 'Asia Pacific (Sydney)']} value={region} onValueChange={setRegion} />,
        )}
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** GOV.UK: question pages with a big heading as the label, sized inputs and a check-answers page. */
export function GovukQuestionPages() {
  const [step, setStep] = useState(0)
  const [a, setA] = useState({ name: '', day: '', month: '', year: '', postcode: '' })
  const [done, setDone] = useState(false)
  const set = (k: keyof typeof a) => (v: string) => setA((x) => ({ ...x, [k]: v }))
  const pages = ['What is your full name?', 'What is your date of birth?', 'What is your postcode?']
  const summary = [a.name, a.day && `${a.day} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(a.month) - 1] ?? ''} ${a.year}`, a.postcode.toUpperCase()]
  const dobErr = step === 1 && (() => {
    const d = new Date(Number(a.year), Number(a.month) - 1, Number(a.day))
    const ok = d.getDate() === Number(a.day) && d.getMonth() === Number(a.month) - 1 && Number(a.year) > 1900
    return ok ? (d > new Date(2026, 11, 17) ? 'Date of birth must be in the past' : '') : 'Date of birth must be a real date'
  })()
  const [tried, setTried] = useState(false)
  const next = (e: FormEvent) => {
    e.preventDefault()
    if (step === 1 && dobErr) return setTried(true)
    setTried(false)
    setStep(step + 1)
  }
  const back = (
    <a href="#" data-part="Back link" onClick={(e) => (prevent(e), step > 0 && setStep(step - 1))} className="inline-flex items-center gap-1 text-sm text-ink underline underline-offset-2">
      <I name="chevronLeft" size={14} /> Back
    </a>
  )
  const H = 'text-2xl font-bold leading-tight'
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center border-b-4 border-ink px-4 text-sm font-semibold">Apply for a parking permit</div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {done ? (
          <div className="flex flex-col gap-3">
            <div className="rounded-(--radius-sm) bg-ink p-4 text-paper">
              <p className="text-xl font-bold">Application complete</p>
              <p className="mt-1 text-sm">Your reference number is HDJ2123F</p>
            </div>
            <p className="text-sm">We have sent you a confirmation email.</p>
          </div>
        ) : step < pages.length ? (
          <form onSubmit={next} className="flex flex-col gap-5">
            {step > 0 && back}
            {step === 0 && (
              <Field>
                <FieldLabel data-part="Field label" render={<h1 />} className={H}>{pages[0]}</FieldLabel>
                <Input data-part="Input field" required autoComplete="name" value={a.name} onValueChange={set('name')} className="h-11 rounded-none border-2 border-ink text-base" />
                <Err match="valueMissing">Enter your full name</Err>
              </Field>
            )}
            {step === 1 && (
              <Field invalid={tried && dobErr ? true : undefined}>
                <FieldLabel data-part="Field label" className={H}>{pages[1]}</FieldLabel>
                <FieldDescription data-part="Hint text" className="text-sm text-ink-3">For example, 27 3 1985</FieldDescription>
                {tried && dobErr && <Err match>{dobErr}</Err>}
                <div className={cx('flex gap-3', tried && dobErr && 'border-s-4 border-ink ps-3')}>
                  {(['day', 'month', 'year'] as const).map((k) => (
                    <label key={k} className="flex flex-col gap-1 text-sm capitalize">
                      {k}
                      <Input
                        data-part="Input field"
                        inputMode="numeric"
                        maxLength={k === 'year' ? 4 : 2}
                        value={a[k]}
                        onValueChange={set(k)}
                        className={cx('h-11 rounded-none border-2 border-ink text-base', k === 'year' ? 'w-20' : 'w-12')}
                      />
                    </label>
                  ))}
                </div>
              </Field>
            )}
            {step === 2 && (
              <Field>
                <FieldLabel data-part="Field label" className={H}>{pages[2]}</FieldLabel>
                <FieldDescription data-part="Hint text" className="text-sm text-ink-3">The address where the car is kept</FieldDescription>
                <Input
                  data-part="Input field"
                  required
                  pattern="[A-Za-z]{1,2}[0-9][0-9A-Za-z]? ?[0-9][A-Za-z]{2}"
                  autoComplete="postal-code"
                  value={a.postcode}
                  onValueChange={set('postcode')}
                  className="h-11 w-32 rounded-none border-2 border-ink text-base uppercase"
                />
                <Err match="valueMissing">Enter your postcode</Err>
                <Err match="patternMismatch">Enter a real postcode, like SW1A 1AA</Err>
              </Field>
            )}
            <div data-part="Action bar">
              <Btn type="submit" variant="solid" className="h-11 rounded-none px-5 text-base">Continue</Btn>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            {back}
            <h1 className={H}>Check your answers before sending your application</h1>
            <dl data-part="Answer summary" className="border-t border-line text-sm">
              {['Name', 'Date of birth', 'Postcode'].map((q, i) => (
                <div key={q} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line py-3">
                  <dt className="w-28 font-semibold">{q}</dt>
                  <dd className="min-w-0 flex-1">{summary[i]}</dd>
                  <a href="#" onClick={(e) => (prevent(e), setStep(i))} className="underline underline-offset-2">
                    Change<span className="sr-only"> {q.toLowerCase()}</span>
                  </a>
                </div>
              ))}
            </dl>
            <Btn variant="solid" className="h-11 self-start rounded-none px-5 text-base" onClick={() => setDone(true)}>Accept and send</Btn>
          </div>
        )}
      </div>
    </div>
  )
}

/** Fiori: object page in edit mode. Key facts, anchored sections, pinned footer with a message list. */
export function FioriObjectPageEdit() {
  const rec = useRecord(ACCOUNT_VALUES)
  const scroller = useRef<HTMLDivElement>(null)
  const [msgOpen, setMsgOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const go = (title: string) => scroller.current?.querySelector(`[data-sec="${title}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  const save = () => {
    rec.setChecked(true)
    setSaved(!rec.errors.length)
    if (rec.errors.length) setMsgOpen(true)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <header data-part="Record header" className="shrink-0 border-b border-line bg-surface px-4 pt-3">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-semibold">{rec.values.name || 'Untitled account'}</h2>
            <p className="text-xs text-ink-3">Business partner {rec.values.number}</p>
          </div>
          <Badge tone="soft" icon="edit">Draft</Badge>
        </div>
        <dl className="mt-2 hidden gap-6 text-xs @md:flex">
          {[['Status', 'Active'], ['Credit limit', `€${rec.values.credit}`], ['Open orders', '14'], ['Overdue', '€8,420']].map(([k, v]) => (
            <div key={k}>
              <dt className="text-ink-3">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="Sections" className="-mb-px mt-2 flex gap-4 overflow-x-auto">
          {ACCOUNT.map((s) => (
            <a key={s.title} href="#" onClick={(e) => (prevent(e), go(s.title))} className="border-b-2 border-transparent py-2 text-sm whitespace-nowrap text-ink-2 hover:border-line-strong hover:text-ink">
              {s.title}
            </a>
          ))}
        </nav>
      </header>
      <div ref={scroller} className="min-h-0 flex-1 overflow-auto px-4 py-3">
        {ACCOUNT.map((s) => (
          <section key={s.title} data-sec={s.title} className="mb-3 scroll-mt-3 rounded-(--radius) border border-line bg-surface p-4">
            <h3 data-part="Section heading" className="mb-3 text-sm font-semibold">{s.title}</h3>
            <div className="grid grid-cols-1 gap-x-6 gap-y-3 @md:grid-cols-2 @xl:grid-cols-3">
              {s.fields.map((d) => (
                <RecordField key={d.key} d={d} rec={rec} dense />
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer data-part="Action bar" className="flex shrink-0 items-center gap-2 border-t border-line bg-surface px-4 py-2">
        <Popover open={msgOpen} onOpenChange={setMsgOpen}>
          <PopoverTrigger
            disabled={!rec.checked || !rec.errors.length}
            className={btn('outline', 'sm', 'data-disabled:hidden')}
            aria-label={`${rec.errors.length} messages`}
          >
            <I name="alert" size={14} />
            {rec.errors.length}
          </PopoverTrigger>
          <PopoverContent side="top" align="start" sideOffset={6} className="w-72 p-0 text-sm">
            <PopoverTitle className="border-b border-line px-3 py-2 text-xs font-semibold">Fix before saving</PopoverTitle>
            <ul className="max-h-56 overflow-auto py-1">
              {rec.errors.map((e) => (
                <li key={e.key}>
                  <a
                    href="#"
                    onClick={(ev) => {
                      prevent(ev)
                      setMsgOpen(false)
                      const el = rec.refs.current[e.key]
                      el?.scrollIntoView({ block: 'center' })
                      setTimeout(() => el?.focus(), 50)
                    }}
                    className="flex gap-2 px-3 py-1.5 hover:bg-muted"
                  >
                    <I name="xCircle" size={14} className="mt-0.5 text-ink-2" />
                    <span>
                      <span className="block font-medium">{e.label}</span>
                      <span className="block text-xs text-ink-3">{e.msg}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
        <span role="status" className="min-w-0 flex-1 truncate text-xs text-ink-3">{saved ? 'Saved. Draft discarded.' : rec.dirty ? 'Draft saved 1 min ago' : 'No changes'}</span>
        <Btn size="sm" variant="primary" onClick={save}>Save</Btn>
        <Btn size="sm" variant="ghost" onClick={() => (rec.reset(), setSaved(false))}>Discard draft</Btn>
      </footer>
    </div>
  )
}

/** Salesforce: record edit modal with collapsible two-column sections, lookups and Save & New. */
export function SalesforceRecordEdit() {
  const empty = { name: '', parent: '', owner: 'Tomás Ortega', type: 'Prospect', phone: '', website: '', street: '', city: '', notes: '' }
  const [v, setV] = useState(empty)
  const [tried, setTried] = useState(false)
  const [note, setNote] = useState('')
  const [byUser, setByUser] = useState(false)
  const set = (k: keyof typeof v) => (x: string | null) => setV((s) => ({ ...s, [k]: x ?? '' }))
  const errs = {
    name: !v.name.trim() && 'Complete this field.',
    phone: v.phone && !/^\+?[\d ()-]{7,}$/.test(v.phone) && 'Enter a valid phone number.',
    city: !v.city.trim() && 'Complete this field.',
  }
  const bad = Object.values(errs).filter(Boolean).length
  const submit = (andNew: boolean) => {
    setTried(true)
    if (bad) return
    setNote(`Account “${v.name}” was created.`)
    setTried(false)
    if (andNew) setV(empty)
  }
  const lookup = (label: string, k: 'parent' | 'owner', items: string[], required = false) => (
    <Field>
      <FieldLabel data-part="Field label" className="text-xs text-ink-2">
        {required && <abbr title="required" className="me-0.5 no-underline">*</abbr>}
        {label}
      </FieldLabel>
      <Combobox value={v[k] || null} onValueChange={(x) => set(k)(x as string | null)}>
        <div className="relative">
          <I name="search" size={14} className="pointer-events-none absolute start-2.5 top-2 text-ink-3" />
          <ComboboxInput data-part="Input field" placeholder={`Search ${label.toLowerCase()}…`} className="h-8 ps-8 text-sm" />
          <ComboboxTrigger aria-label={`Show ${label.toLowerCase()}`} className="absolute end-0 top-0 size-8" />
        </div>
        <ComboboxContent className="text-sm">
          <ComboboxEmpty className="px-3 py-2 text-ink-3">No matches</ComboboxEmpty>
          <ComboboxList>
            {items.map((i) => (
              <ComboboxItem key={i} value={i} label={i}>
                {k === 'owner' ? <Ava name={i} size="xs" /> : <OrgMark name={i} size="sm" />}
                <span className="flex-1">{i}</span>
                <ComboboxItemIndicator />
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
  const tx = (label: string, k: keyof typeof v, required = false, extra?: Partial<TxtProps>) => (
    <Field invalid={tried && errs[k as keyof typeof errs] ? true : undefined}>
      <FieldLabel data-part="Field label" className="text-xs text-ink-2">
        {required && <abbr title="required" className="me-0.5 no-underline">*</abbr>}
        {label}
      </FieldLabel>
      <Input data-part="Input field" value={v[k]} onValueChange={set(k)} className="h-8 text-sm" {...extra} />
      {tried && errs[k as keyof typeof errs] && <Err match>{errs[k as keyof typeof errs]}</Err>}
    </Field>
  )
  const section = (title: string, children: ReactNode) => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger data-part="Section heading" className="flex h-8 w-full flex-row-reverse items-center justify-end gap-2 rounded-(--radius-sm) bg-muted px-2 text-sm font-semibold">
        {title}
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 px-1 py-3 @md:grid-cols-2">{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  )
  return (
    <div className="relative h-full overflow-hidden bg-paper">
      <Dialog defaultOpen modal="trap-focus" onOpenChange={(o) => o && setByUser(true)}>
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
            <Glyphish />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-3">Accounts</p>
              <h2 className="text-sm font-semibold">Recently viewed</h2>
            </div>
            <DialogTrigger className={btn('outline', 'sm')}>New</DialogTrigger>
          </div>
          <ul className="divide-y divide-line bg-surface text-sm">
            {['Acme Logistics GmbH', 'Blue Harbor Foods', 'Kestrel Analytics', 'Oakline Hotels', 'Sunpeak Energy'].map((n) => (
              <li key={n} className="flex h-9 items-center gap-2 px-4">
                <OrgMark name={n} size="sm" />
                <span className="flex-1 truncate">{n}</span>
                <span className="text-xs text-ink-3">Customer</span>
              </li>
            ))}
          </ul>
          {note && <div className="p-4"><Status>{note}</Status></div>}
        </div>
        <DialogBackdrop className={INLINE.backdrop} />
        {/* design-lint-ignore wider than the default dialog: a two-column record form */}
        <DialogContent inline initialFocus={byUser ? '[data-part="Input field"]' : 'none'} className={cx(INLINE.center, 'flex w-[min(40rem,calc(100%-2rem))] flex-col gap-0 overflow-hidden p-0')}>
          <div className="relative border-b border-line px-5 py-3 text-center">
            <DialogTitle className="text-base font-semibold">New account</DialogTitle>
            <DialogClose render={<IconBtn label="Close" icon="x" size="sm" />} className="absolute end-3 top-2.5" />
          </div>
          <div className="min-h-0 flex-1 overflow-auto px-5 py-3">
            <p className="mb-2 text-end text-xs text-ink-3">
              <abbr title="required" className="no-underline">*</abbr> = Required information
            </p>
            {section(
              'Account information',
              <>
                {tx('Account name', 'name', true)}
                {lookup('Account owner', 'owner', PEOPLE.map((p) => p.name), true)}
                {lookup('Parent account', 'parent', ['Acme Holdings AG', 'Blue Harbor Group', 'Kestrel Partners'])}
                <PickField label="Type" labelClass="text-xs text-ink-2" items={['Prospect', 'Customer', 'Partner']} value={v.type} onValueChange={set('type')} />
                {tx('Phone', 'phone', false, { type: 'tel', placeholder: '+49 40 1234567' })}
                {tx('Website', 'website', false, { placeholder: 'https://' })}
              </>,
            )}
            {section(
              'Address information',
              <>
                {tx('Billing street', 'street')}
                {tx('Billing city', 'city', true)}
              </>,
            )}
            {section(
              'Description',
              <Field className="@md:col-span-2">
                <FieldLabel data-part="Field label" className="text-xs text-ink-2">Notes</FieldLabel>
                <Textarea data-part="Input field" value={v.notes} onValueChange={set('notes')} rows={2} className="min-h-16 text-sm" />
              </Field>,
            )}
          </div>
          <div data-part="Action bar" className="flex items-center justify-end gap-2 border-t border-line bg-muted px-5 py-3">
            {tried && bad > 0 && (
              <span role="alert" className="me-auto flex items-center gap-1 text-xs text-ink-2">
                <I name="alert" size={12} /> Review the {bad} {bad === 1 ? 'error' : 'errors'} on this page.
              </span>
            )}
            <DialogClose className={btn('outline')}>Cancel</DialogClose>
            <Btn onClick={() => submit(true)}>Save &amp; New</Btn>
            <Btn variant="primary" onClick={() => submit(false)}>Save</Btn>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Glyphish() {
  return (
    <span aria-hidden="true" className="grid size-8 place-items-center rounded-(--radius-sm) bg-ink text-paper">
      <I name="box" size={16} />
    </span>
  )
}

/** Shopify admin: annotated sections, with one contextual save bar that appears only after a change. */
export function ShopifyAdminSettingsSections() {
  const initial = { name: 'Northwind Supply', email: 'hello@northwind.io', phone: '', street: 'Keizersgracht 221', city: 'Amsterdam', currency: 'EUR', units: 'Metric system', weight: 'Kilogram (kg)', orderId: 'NW-1001' }
  const [base, setBase] = useState(initial)
  const [v, setV] = useState(initial)
  const [tried, setTried] = useState(false)
  const set = (k: keyof typeof v) => (x: string | null) => setV((s) => ({ ...s, [k]: x ?? '' }))
  const dirty = JSON.stringify(v) !== JSON.stringify(base)
  const emailBad = !/^\S+@\S+\.\S+$/.test(v.email)
  const nameBad = !v.name.trim()
  const save = () => {
    setTried(true)
    if (emailBad || nameBad) return
    setBase(v)
    setTried(false)
  }
  const row = (title: string, about: string, children: ReactNode) => (
    <section className="flex flex-col gap-3 @lg:flex-row @lg:gap-6 *:first:@lg:w-52 *:first:@lg:shrink-0 *:last:@lg:flex-1">
      <div>
        <h3 data-part="Section heading" className="text-sm font-semibold">{title}</h3>
        <p data-part="Hint text" className="mt-1 text-xs text-ink-3">{about}</p>
      </div>
      <div className="flex flex-col gap-3 rounded-(--radius) border border-line bg-surface p-4">{children}</div>
    </section>
  )
  return (
    <div data-skin="shopify" className="relative flex h-full min-h-0 flex-col bg-paper">
      <div
        data-part="Action bar"
        aria-hidden={!dirty}
        className={cx(
          'absolute inset-x-0 top-0 z-10 flex h-12 items-center gap-2 bg-ink px-4 text-paper transition-transform duration-150 motion-reduce:transition-none',
          dirty ? 'translate-y-0' : '-translate-y-full',
        )}
      >
        <I name="alert" size={14} />
        <span className="min-w-0 flex-1 truncate text-sm font-medium">Unsaved changes</span>
        <Btn size="sm" variant="ghost" tabIndex={dirty ? 0 : -1} className="text-paper hover:bg-transparent hover:text-paper hover:underline" onClick={() => (setV(base), setTried(false))}>
          Discard
        </Btn>
        <Btn size="sm" variant="primary" tabIndex={dirty ? 0 : -1} onClick={save}>Save</Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 py-5 @md:px-6">
        <div className="flex flex-col gap-5">
          <h2 className="text-lg font-semibold">Store details</h2>
          {row(
            'Profile',
            'Customers see this name and email on receipts and order updates.',
            <>
              <Txt label="Store name" value={v.name} onValueChange={set('name')} error={tried && nameBad && 'Store name can’t be blank.'} />
              <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
                <Txt label="Store email" type="email" value={v.email} onValueChange={set('email')} error={tried && emailBad && 'Enter a valid email.'} />
                <Txt label="Phone" type="tel" value={v.phone} onValueChange={set('phone')} placeholder="Optional" />
              </div>
            </>,
          )}
          {row(
            'Billing address',
            'Used on invoices from us and to work out tax.',
            <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
              <Txt label="Address" value={v.street} onValueChange={set('street')} />
              <Txt label="City" value={v.city} onValueChange={set('city')} />
            </div>,
          )}
          {row(
            'Standards and formats',
            'Defaults for prices, product weights and order numbers.',
            <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
              <PickField label="Currency" items={['EUR', 'USD', 'GBP', 'SEK']} value={v.currency} onValueChange={set('currency')} hint="Changing it affects new orders only." />
              <PickField label="Unit system" items={['Metric system', 'Imperial system']} value={v.units} onValueChange={set('units')} />
              <PickField label="Default weight unit" items={['Kilogram (kg)', 'Gram (g)', 'Pound (lb)', 'Ounce (oz)']} value={v.weight} onValueChange={set('weight')} />
              <Txt label="Order ID format" value={v.orderId} onValueChange={set('orderId')} hint={`Your next order: ${v.orderId.replace(/\d+$/, '') || 'NW-'}1042`} />
            </div>,
          )}
        </div>
      </div>
    </div>
  )
}

const luhn = (n: string) =>
  n.length >= 13 &&
  [...n].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 2 : 1)
    return s + (x > 9 ? x - 9 : x)
  }, 0) %
    10 ===
    0

/** Stripe: one narrow column, card number, expiry and CVC merged into one grouped control. */
export function StripeCheckoutSingleColumn() {
  const [card, setCard] = useState('')
  const [exp, setExp] = useState('')
  const [cvc, setCvc] = useState('')
  const [tried, setTried] = useState(false)
  const [paid, setPaid] = useState(false)
  const digits = card.replace(/\D/g, '')
  const [mm, yy] = exp.split(' / ').map(Number)
  const cardErr = !digits ? 'Your card number is incomplete.' : !luhn(digits) ? 'Your card number is invalid.' : ''
  const expErr = !mm || !yy || mm > 12 ? 'Your card’s expiration date is incomplete.' : 2000 + yy < 2026 || (2000 + yy === 2026 && mm < 12) ? 'Your card’s expiration year is in the past.' : ''
  const cvcErr = cvc.length < 3 ? 'Your card’s security code is incomplete.' : ''
  const groupErr = tried && (cardErr || expErr || cvcErr)
  const seg = 'h-9 rounded-none border-0 bg-transparent text-sm focus-visible:relative focus-visible:z-10'
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        setTried(true)
        if (!cardErr && !expErr && !cvcErr) setPaid(true)
      }}
    >
      <div>
        <p className="text-sm text-ink-3">Pay Northwind</p>
        <p className="text-2xl font-semibold tabular-nums">€49.00</p>
      </div>
      <Txt label="Email" type="email" name="email" required autoComplete="email" errors={[['valueMissing', 'Enter your email.'], ['typeMismatch', 'Your email address is invalid.']]} />
      <Field invalid={groupErr ? true : undefined}>
        <FieldLabel data-part="Field label" className={LABEL}>Card information</FieldLabel>
        <div data-part="Input field" className={cx('overflow-hidden rounded-(--radius-sm) border bg-surface', groupErr ? 'border-ink' : 'border-line-strong')}>
          <div className="relative border-b border-line">
            <Input
              aria-label="Card number"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 1234 1234 1234"
              value={card}
              onValueChange={(x) => setCard(x.replace(/\D/g, '').slice(0, 16).replace(/(.{4})(?=.)/g, '$1 '))}
              className={cx(seg, 'pe-12')}
            />
            <I name="card" size={18} className="absolute end-3 top-2.5 text-ink-3" />
          </div>
          <div className="grid grid-cols-2">
            <Input
              aria-label="Expiration date"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM / YY"
              value={exp}
              onValueChange={(x) => {
                const d = x.replace(/\D/g, '').slice(0, 4)
                setExp(d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d)
              }}
              className={cx(seg, 'border-e border-line')}
            />
            <Input aria-label="Security code" inputMode="numeric" autoComplete="cc-csc" placeholder="CVC" value={cvc} onValueChange={(x) => setCvc(x.replace(/\D/g, '').slice(0, 4))} className={seg} />
          </div>
        </div>
        {groupErr && <Err match>{groupErr}</Err>}
        <FieldDescription data-part="Hint text" className={HINT}>Test mode: use 4242 4242 4242 4242 and any future date.</FieldDescription>
      </Field>
      <Txt label="Name on card" name="ccname" required autoComplete="cc-name" errors={[['valueMissing', 'Enter the name on the card.']]} />
      <Field>
        <FieldLabel data-part="Field label" className={LABEL}>Country or region</FieldLabel>
        <div className="overflow-hidden rounded-(--radius-sm) border border-line-strong">
          <Pick items={COUNTRIES} defaultValue="Germany" label="Country or region" className="rounded-none border-0 border-b border-line" />
          <Input aria-label="Postcode" placeholder="Postcode" autoComplete="postal-code" className={seg} />
        </div>
      </Field>
      <div data-part="Action bar">
        <Btn type="submit" variant="solid" className="h-10 w-full text-base">
          {paid ? <><I name="check" /> Paid</> : 'Pay €49.00'}
        </Btn>
      </div>
    </form>
  )
}
