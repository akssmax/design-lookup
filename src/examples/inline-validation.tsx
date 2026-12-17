import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, FormEvent, ReactNode } from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { PasswordInput, PasswordInputControl, PasswordInputToggle } from '@ui-sdk/react/password-input'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Btn, I, cx, prevent } from './_kit'
import { OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

const LABEL = 'text-sm font-medium text-ink'
const HINT = 'text-xs text-ink-3'

function Err({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <FieldError match data-part="Error message" className={cx('flex items-center gap-1 text-xs', className)}>
      <I name="alert" size={12} />
      {children}
    </FieldError>
  )
}

function Ok({ children }: { children: ReactNode }) {
  return (
    <p data-part="Success indicator" className="flex items-center gap-1 text-xs text-ink-2">
      <I name="checkCircle" size={12} />
      {children}
    </p>
  )
}

function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-1 text-xs text-ink-3">
      <I name="refresh" size={12} className="animate-spin motion-reduce:animate-none" />
      {children}
    </p>
  )
}

/** Debounced fake server check: idle → pending → ok | taken. */
function useAsyncCheck(value: string, taken: (v: string) => boolean, enabled: boolean, delay = 450) {
  const [state, setState] = useState<{ for: string; result: 'ok' | 'taken' } | null>(null)
  useEffect(() => {
    if (!enabled) return
    const t = setTimeout(() => setState({ for: value, result: taken(value) ? 'taken' : 'ok' }), delay + 350)
    return () => clearTimeout(t)
  }, [value, enabled]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!enabled) return 'idle' as const
  return state?.for === value ? state.result : ('pending' as const)
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Validate on blur. Each field checks when you leave it and clears as soon as it's fixed. */
export function ValidateOnBlur() {
  const [v, setV] = useState({ name: '', email: '', phone: '' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const rules: Record<keyof typeof v, (x: string) => string> = {
    name: (x) => (x.trim().length < 2 ? 'Enter at least 2 characters.' : ''),
    email: (x) => (!x ? 'Enter your work email.' : !EMAIL.test(x) ? 'Enter an email like maya@northwind.io.' : ''),
    phone: (x) => (x && !/^\+?[\d\s()-]{7,15}$/.test(x) ? 'Use digits, spaces and an optional + only.' : ''),
  }
  const row = (k: keyof typeof v, label: string, hint: string, extra: ComponentProps<typeof Input> = {}) => {
    const err = touched[k] && rules[k](v[k])
    const good = touched[k] && !err && v[k]
    return (
      <Field invalid={err ? true : undefined}>
        <FieldLabel data-part="Field label" className={LABEL}>{label}</FieldLabel>
        <div className="relative">
          <Input
            data-part="Input field"
            value={v[k]}
            onValueChange={(x) => setV((s) => ({ ...s, [k]: x }))}
            onBlur={() => setTouched((t) => ({ ...t, [k]: true }))}
            className="h-8 pe-8 text-sm"
            {...extra}
          />
          {good && <I name="check" size={14} aria-hidden className="absolute end-2.5 top-2 text-ink-2" />}
        </div>
        {err ? <Err>{err}</Err> : <FieldDescription className={HINT}>{hint}</FieldDescription>}
      </Field>
    )
  }
  return (
    <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => (e.preventDefault(), setTouched({ name: true, email: true, phone: true }))}>
      {row('name', 'Display name', 'Shown on comments and mentions.', { autoComplete: 'name' })}
      {row('email', 'Work email', 'We send invites and digests here.', { type: 'email', autoComplete: 'email' })}
      {row('phone', 'Phone (optional)', 'Only used for on-call alerts.', { type: 'tel', autoComplete: 'tel' })}
      <Btn type="submit" variant="primary" className="self-start">Save profile</Btn>
    </form>
  )
}

/** Variation: Validate on submit with summary. Nothing nags until Send; then a summary links to each field. */
export function ValidateOnSubmitWithSummary() {
  const [v, setV] = useState({ company: '', email: '', size: null as string | null, message: '' })
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const summary = useRef<HTMLDivElement>(null)
  const refs = useRef<Record<string, HTMLElement | null>>({})
  const errs = {
    company: !v.company.trim() && 'Enter your company name',
    email: (!v.email && 'Enter your email address') || (!EMAIL.test(v.email) && 'Enter an email address in the correct format, like sam@acme.com'),
    size: !v.size && 'Select your team size',
    message: v.message.trim().length < 20 && 'Tell us a bit more: at least 20 characters',
  }
  const list = (Object.keys(errs) as (keyof typeof errs)[]).filter((k) => errs[k])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    setSent(list.length === 0)
    if (list.length) setTimeout(() => summary.current?.focus(), 0)
  }
  const show = (k: keyof typeof errs) => tried && errs[k]
  const label = (k: string, t: string) => (
    <FieldLabel data-part="Field label" className={LABEL}>
      {t}
      <span className="sr-only">{k}</span>
    </FieldLabel>
  )
  return (
    <form noValidate onSubmit={submit} className="flex w-full max-w-md flex-col gap-4">
      {tried && list.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" data-part="Error summary" className="rounded-(--radius-sm) border-2 border-ink p-3 outline-none">
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            <I name="alert" size={14} /> There {list.length === 1 ? 'is 1 problem' : `are ${list.length} problems`} with your request
          </p>
          <ul className="mt-1.5 flex flex-col gap-1 ps-5 text-sm">
            {list.map((k) => (
              <li key={k} className="list-disc">
                <a href="#" onClick={(e) => (prevent(e), refs.current[k]?.focus())} className="underline underline-offset-2">{errs[k]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {sent && (
        <p role="status" className="flex items-center gap-1.5 text-sm text-ink-2"><I name="checkCircle" size={14} /> Thanks, we’ll reply within one working day.</p>
      )}
      <div className="grid grid-cols-1 gap-4 @md:grid-cols-2">
        <Field invalid={show('company') ? true : undefined}>
          {label('', 'Company')}
          <Input data-part="Input field" ref={(el: HTMLInputElement | null) => void (refs.current.company = el)} value={v.company} onValueChange={(x) => setV({ ...v, company: x })} className="h-8 text-sm" />
          {show('company') && <Err>{errs.company}</Err>}
        </Field>
        <Field invalid={show('email') ? true : undefined}>
          {label('', 'Email')}
          <Input data-part="Input field" type="email" ref={(el: HTMLInputElement | null) => void (refs.current.email = el)} value={v.email} onValueChange={(x) => setV({ ...v, email: x })} className="h-8 text-sm" />
          {show('email') && <Err>{errs.email}</Err>}
        </Field>
      </div>
      <Field invalid={show('size') ? true : undefined}>
        {label('', 'Team size')}
        <Select value={v.size} onValueChange={(x) => setV({ ...v, size: x as string | null })} placeholder="Choose…">
          <SelectTrigger data-part="Input field" ref={(el: HTMLButtonElement | null) => void (refs.current.size = el)} className="h-8 w-full text-sm"><SelectValue /></SelectTrigger>
          <SelectContent className="text-sm">
            {['1–10', '11–50', '51–200', '200+'].map((s) => (
              <SelectItem key={s} value={s}>{s} people<SelectItemIndicator /></SelectItem>
            ))}
          </SelectContent>
        </Select>
        {show('size') && <Err>{errs.size}</Err>}
      </Field>
      <Field invalid={show('message') ? true : undefined}>
        {label('', 'What do you need help with?')}
        <Textarea data-part="Input field" ref={(el: HTMLTextAreaElement | null) => void (refs.current.message = el)} rows={3} value={v.message} onValueChange={(x) => setV({ ...v, message: x })} className="min-h-20 text-sm" />
        {show('message') ? <Err>{errs.message}</Err> : <FieldDescription className={HINT}>{v.message.trim().length} / 20 characters minimum</FieldDescription>}
      </Field>
      <Btn type="submit" variant="primary" className="self-start">Send request</Btn>
    </form>
  )
}

const PW_RULES = [
  { label: 'At least 12 characters', test: (p: string) => p.length >= 12 },
  { label: 'An uppercase and a lowercase letter', test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { label: 'A number', test: (p: string) => /\d/.test(p) },
  { label: 'Not your name or email', test: (p: string) => !!p && !/maya|chen|northwind/i.test(p) },
]

function PasswordChecklist({ title, button }: { title: string; button: string }) {
  const [pw, setPw] = useState('')
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(false)
  const met = PW_RULES.filter((r) => r.test(pw)).length
  const allMet = met === PW_RULES.length
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        setTried(true)
        setDone(allMet)
      }}
    >
      <Field invalid={tried && !allMet ? true : undefined}>
        <FieldLabel data-part="Field label" className={LABEL}>{title}</FieldLabel>
        <PasswordInput value={pw} onValueChange={(x) => (setPw(x), setDone(false))} autoComplete="new-password" className="relative">
          <PasswordInputControl data-part="Input field" className="h-8 w-full pe-10 text-sm" />
          <PasswordInputToggle aria-label="Show password" className="absolute end-1 top-1 grid size-6 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted">
            {(s) => <I name={s.visible ? 'lock' : 'eye'} size={14} />}
          </PasswordInputToggle>
        </PasswordInput>
        <ul data-part="Requirement hints" aria-label="Password requirements" className="mt-1 flex flex-col gap-1 text-xs">
          {PW_RULES.map((r) => {
            const ok = r.test(pw)
            return (
              <li key={r.label} className={cx('flex items-center gap-1.5', ok ? 'text-ink' : 'text-ink-3')} data-part={ok ? 'Success indicator' : undefined}>
                <I name={ok ? 'checkCircle' : 'circle'} size={14} />
                <span className="sr-only">{ok ? 'Done:' : 'To do:'}</span>
                {r.label}
              </li>
            )
          })}
        </ul>
        {tried && !allMet && <Err>{PW_RULES.length - met} {PW_RULES.length - met === 1 ? 'rule is' : 'rules are'} still open.</Err>}
      </Field>
      <Btn type="submit" variant="primary" className="self-start">{button}</Btn>
      {done && <Ok>Password updated. Other sessions were signed out.</Ok>}
    </form>
  )
}

/** Variation: Live requirement checklist. Rules are visible up front and tick off as you type. */
export function LiveRequirementChecklist() {
  return <PasswordChecklist title="New password" button="Update password" />
}

const TAKEN_WORKSPACES = ['acme', 'northwind', 'globex', 'initech', 'umbrella', 'design', 'admin']

/** Variation: Server-side async check. The workspace address is checked after a pause, with pending and result. */
export function ServerSideAsyncCheck() {
  const [slug, setSlug] = useState('acme')
  const format = !slug ? 'Choose an address.' : !/^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(slug) ? '3–30 lowercase letters, numbers or dashes; no dash at the ends.' : ''
  const check = useAsyncCheck(slug, (s) => TAKEN_WORKSPACES.includes(s), !format)
  const [created, setCreated] = useState('')
  return (
    <form className="flex w-full max-w-sm flex-col gap-3" onSubmit={(e) => (e.preventDefault(), check === 'ok' && setCreated(slug))}>
      <Field invalid={format || check === 'taken' ? true : undefined}>
        <FieldLabel data-part="Field label" className={LABEL}>Workspace address</FieldLabel>
        <div className="flex items-center overflow-hidden rounded-(--radius-sm) border border-line-strong focus-within:border-ink">
          <span className="border-e border-line bg-muted px-2.5 py-1.5 text-sm text-ink-3">app.northwind.io/</span>
          <Input data-part="Input field" value={slug} onValueChange={(x) => (setSlug(x.toLowerCase().replace(/\s/g, '-')), setCreated(''))} className="h-8 rounded-none border-0 text-sm" />
        </div>
        {format ? (
          <Err>{format}</Err>
        ) : check === 'pending' ? (
          <Pending>Checking availability…</Pending>
        ) : check === 'taken' ? (
          <Err>app.northwind.io/{slug} is taken. Try {slug}-team or {slug}-hq.</Err>
        ) : (
          <Ok>app.northwind.io/{slug} is available</Ok>
        )}
      </Field>
      <Btn type="submit" variant="primary" className="self-start" disabled={check !== 'ok'}>Create workspace</Btn>
      {created && <p role="status" className="text-sm text-ink-2">Workspace created at app.northwind.io/{created}</p>}
    </form>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** GOV.UK: a bordered summary at the top, and each message above its input with a thick left border. */
export function GovukErrorSummary() {
  const [v, setV] = useState({ ni: '', email: '' })
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(false)
  const summary = useRef<HTMLDivElement>(null)
  const refs = useRef<Record<string, HTMLInputElement | null>>({})
  const ni = v.ni.replace(/\s/g, '').toUpperCase()
  const errs = {
    ni: !ni ? 'Enter your National Insurance number' : !/^[A-CEGHJ-PR-TW-Z]{2}\d{6}[A-D]$/.test(ni) ? 'Enter a National Insurance number in the correct format' : '',
    email: !v.email ? 'Enter your email address' : !EMAIL.test(v.email) ? 'Enter an email address in the correct format, like name@example.com' : '',
  }
  const list = (Object.keys(errs) as (keyof typeof errs)[]).filter((k) => errs[k])
  const field = (k: keyof typeof errs, label: string, hint: string, cls: string) => {
    const err = tried && errs[k]
    return (
      <Field invalid={err ? true : undefined} className={cx('gap-1.5', err && 'border-s-4 border-ink ps-3')}>
        <FieldLabel data-part="Field label" className="text-base font-bold">{label}</FieldLabel>
        <FieldDescription data-part="Requirement hints" className="text-sm text-ink-3">{hint}</FieldDescription>
        {err && <Err className="text-sm font-bold"><span className="sr-only">Error:</span>{err}</Err>}
        <Input data-part="Input field" ref={(el: HTMLInputElement | null) => void (refs.current[k] = el)} value={v[k]} onValueChange={(x) => setV({ ...v, [k]: x })} className={cx('h-11 rounded-none border-2 border-ink text-base', cls)} />
      </Field>
    )
  }
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center border-b-4 border-ink px-4 text-sm font-semibold">Check your State Pension</div>
      <form
        noValidate
        className="min-h-0 flex-1 overflow-auto p-4"
        onSubmit={(e) => {
          e.preventDefault()
          setTried(true)
          setDone(!list.length)
          if (list.length) setTimeout(() => summary.current?.focus(), 0)
        }}
      >
        <div className="flex flex-col gap-5">
          {tried && list.length > 0 && (
            <div ref={summary} tabIndex={-1} role="alert" data-part="Error summary" className="border-4 border-ink p-4 outline-none focus-visible:outline-(--focus)">
              <h2 className="text-lg font-bold">There is a problem</h2>
              <ul className="mt-2 flex flex-col gap-1.5 text-base font-bold">
                {list.map((k) => (
                  <li key={k}>
                    <a href="#" onClick={(e) => (prevent(e), refs.current[k]?.focus())} className="underline underline-offset-2">{errs[k]}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {done ? (
            <p role="status" className="text-base"><span className="font-bold">Request sent.</span> We will email your forecast within 5 days.</p>
          ) : (
            <>
              <h1 className="text-2xl font-bold leading-tight">Your details</h1>
              {field('ni', 'National Insurance number', 'It’s on your National Insurance card or payslip. For example, QQ 12 34 56 C', 'w-44 uppercase')}
              {field('email', 'Email address', 'We’ll only use this to send your forecast', 'w-full')}
              <Btn type="submit" variant="solid" className="h-11 self-start rounded-none px-5 text-base">Continue</Btn>
            </>
          )}
        </div>
      </form>
    </div>
  )
}

const REPOS: Record<string, string[]> = {
  'maya-chen': ['dotfiles', 'portfolio', 'design-tokens'],
  northwind: ['web', 'api', 'design-system', 'infra', 'mobile'],
}

/** GitHub: the repository name is checked against the chosen owner after a pause, and again on Create. */
export function GithubRepoNameAsync() {
  const [owner, setOwner] = useState<string>('northwind')
  const [name, setName] = useState('design-system')
  const [vis, setVis] = useState<string | null>('private')
  const [created, setCreated] = useState('')
  const normalized = name.trim().replace(/[^A-Za-z0-9._-]+/g, '-')
  const format = !name.trim() ? 'Repository name is required.' : name.length > 100 ? 'Use at most 100 characters.' : ''
  const check = useAsyncCheck(`${owner}/${normalized}`, (s) => REPOS[owner].includes(s.split('/')[1].toLowerCase()), !format)
  const bad = format || check === 'taken'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 text-sm">
        <OrgMark name="Northwind" size="sm" />
        <span className="font-semibold">New repository</span>
      </div>
      <form
        className="min-h-0 flex-1 overflow-auto px-4 py-4 @md:px-6"
        onSubmit={(e) => {
          e.preventDefault()
          if (check === 'ok') setCreated(`${owner}/${normalized}`)
        }}
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold">Create a new repository</h2>
            <p className="text-sm text-ink-3">A repository holds all your project’s files and their history.</p>
          </div>
          <div className="flex flex-col gap-3 border-b border-line pb-4 @md:flex-row @md:items-start">
            <Field className="@md:w-44">
              <FieldLabel data-part="Field label" className={LABEL}>Owner</FieldLabel>
              <Select value={owner} onValueChange={(x) => x && setOwner(x as string)}>
                <SelectTrigger data-part="Input field" className="h-8 w-full text-sm"><SelectValue /></SelectTrigger>
                <SelectContent className="text-sm">
                  {Object.keys(REPOS).map((o) => <SelectItem key={o} value={o}>{o}<SelectItemIndicator /></SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
            <span aria-hidden="true" className="hidden pt-8 text-lg text-ink-3 @md:block">/</span>
            <Field invalid={bad ? true : undefined} className="min-w-0 flex-1">
              <FieldLabel data-part="Field label" className={LABEL}>Repository name <span className="text-ink-3">*</span></FieldLabel>
              <div className="relative">
                <Input data-part="Input field" value={name} onValueChange={(x) => (setName(x), setCreated(''))} className="h-8 pe-8 text-sm" />
                <span className="absolute end-2.5 top-2 text-ink-3">
                  {check === 'pending' ? <I name="refresh" size={14} className="animate-spin motion-reduce:animate-none" /> : check === 'ok' ? <I name="checkCircle" size={14} className="text-ink" /> : null}
                </span>
              </div>
              {format ? (
                <Err>{format}</Err>
              ) : check === 'taken' ? (
                <Err>The repository {normalized} already exists on this account.</Err>
              ) : check === 'pending' ? (
                <Pending>Checking availability…</Pending>
              ) : (
                <Ok>{normalized} is available.</Ok>
              )}
              {normalized !== name.trim() && !format && (
                <FieldDescription data-part="Requirement hints" className={HINT}>Your repository will be created as <strong>{normalized}</strong>. Only letters, numbers, ., - and _ are kept.</FieldDescription>
              )}
            </Field>
          </div>
          <Field>
            <FieldLabel className={LABEL}>Description <span className="font-normal text-ink-3">(optional)</span></FieldLabel>
            <Input className="h-8 text-sm" defaultValue="Tokens, components and docs for every Northwind app" />
          </Field>
          <Field>
            <FieldLabel className={LABEL}>Visibility</FieldLabel>
            <RadioGroup value={vis} onValueChange={(x) => setVis(x as string)} className="flex flex-col gap-2 @md:flex-row @md:gap-6">
              {[['public', 'Public', 'Anyone can see it'], ['private', 'Private', 'Only people you choose']].map(([val, t, d]) => (
                <label key={val} className="flex items-start gap-2 text-sm">
                  <Radio value={val} className="mt-0.5"><RadioIndicator /></Radio>
                  <span><span className="block font-medium">{t}</span><span className="block text-xs text-ink-3">{d}</span></span>
                </label>
              ))}
            </RadioGroup>
          </Field>
          <div className="flex items-center gap-3 border-t border-line pt-4">
            <Btn type="submit" variant="primary" disabled={check !== 'ok'}>Create repository</Btn>
            {created && <span role="status" className="text-sm text-ink-2">Created {created}</span>}
          </div>
        </div>
      </form>
    </div>
  )
}

/** Carbon: checks on blur, puts the icon inside the field, and swaps helper text for the message. Has a warning state too. */
export function CarbonInvalidOnBlur() {
  const [v, setV] = useState({ project: '', budget: '12000' })
  const [touched, setTouched] = useState<Record<string, boolean>>({ budget: true })
  const budget = Number(v.budget.replace(/[, ]/g, ''))
  const state = {
    project: !touched.project ? null : !/^[a-z][a-z0-9-]{2,29}$/.test(v.project) ? ({ kind: 'error', msg: 'Start with a letter; use 3–30 lowercase letters, numbers or dashes.' } as const) : null,
    budget: !touched.budget ? null : !v.budget || Number.isNaN(budget) ? ({ kind: 'error', msg: 'Enter a monthly budget in euros.' } as const) : budget > 10000 ? ({ kind: 'warn', msg: 'Above €10,000 a month needs finance approval.' } as const) : null,
  }
  const row = (k: keyof typeof v, label: string, help: string, extra: ComponentProps<typeof Input> = {}) => {
    const s = state[k]
    return (
      <Field invalid={s?.kind === 'error' ? true : undefined} className="gap-1">
        <FieldLabel data-part="Field label" className="text-xs text-ink-2">{label}</FieldLabel>
        <div className="relative">
          <Input
            data-part="Input field"
            value={v[k]}
            onValueChange={(x) => setV((o) => ({ ...o, [k]: x }))}
            onBlur={() => setTouched((t) => ({ ...t, [k]: true }))}
            className={cx('h-10 rounded-none border-0 border-b bg-muted pe-10 text-sm', s?.kind === 'warn' && 'border-b-2 border-ink')}
            aria-describedby={s?.kind === 'warn' ? `${k}-warn` : undefined}
            {...extra}
          />
          {s && <I name={s.kind === 'error' ? 'xCircle' : 'alert'} size={16} className="absolute end-3 top-3 text-ink" />}
        </div>
        {s?.kind === 'error' ? (
          <Err>{s.msg}</Err>
        ) : s?.kind === 'warn' ? (
          <p id={`${k}-warn`} className="flex items-center gap-1 text-xs text-ink"><span className="sr-only">Warning:</span>{s.msg}</p>
        ) : (
          <FieldDescription data-part="Requirement hints" className={HINT}>{help}</FieldDescription>
        )}
      </Field>
    )
  }
  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(e) => (e.preventDefault(), setTouched({ project: true, budget: true }))}>
      {row('project', 'Project ID', 'Lowercase, used in URLs and the API.', { placeholder: 'checkout-redesign' })}
      {row('budget', 'Monthly cloud budget (€)', 'Alerts fire at 80% of this amount.', { inputMode: 'numeric' })}
      <Btn type="submit" variant="solid" className="self-start rounded-none">Create project</Btn>
    </form>
  )
}
