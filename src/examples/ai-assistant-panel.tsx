import { useEffect, useMemo, useRef, useState } from 'react'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Textarea } from '@ui-sdk/react/textarea'
import { Toggle } from '@ui-sdk/react/toggle'
import { Menu, MenuContent, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Toast, ToastAction, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast'
import { Ava, Badge, Btn, I, IconBtn, Tip, btn, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/* ── chat engine: local, simulated, streamed ──────────────────────────── */

type Src = { title: string; meta: string }
type Reply = { text: string; sources?: Src[]; kind?: 'confirm' | 'clarify'; role?: 'ai' | 'person'; who?: string }
type Msg = { id: number; role: 'user' | 'ai' | 'person' | 'system'; text: string; done: boolean; sources?: Src[]; kind?: Reply['kind']; who?: string }

let seq = 0
const nextId = () => ++seq
const done = (role: Msg['role'], text: string, extra: Partial<Msg> = {}): Msg => ({ id: nextId(), role, text, done: true, ...extra })

function useChat(initial: Msg[], reply: (q: string) => Reply) {
  const [msgs, setMsgs] = useState(initial)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms: number) => void timers.current.push(window.setTimeout(fn, ms))
  const busy = msgs.some((m) => !m.done)
  const stream = (r: Reply, extra: Partial<Msg> = {}, delay = 600) => {
    const id = nextId()
    setMsgs((m) => [...m, { id, role: r.role ?? 'ai', who: r.who, text: '', done: false, sources: r.sources, kind: r.kind, ...extra }])
    const words = r.text.split(/(?<=\s)/)
    const total = 600 + Math.ceil(words.length / 2) * 45
    let i = 0
    const tick = () => {
      i = Math.min(words.length, i + 2)
      setMsgs((m) => m.map((x) => (x.id === id ? { ...x, text: words.slice(0, i).join(''), done: i >= words.length } : x)))
      if (i < words.length) later(tick, 45)
    }
    later(tick, delay)
    return total - 600 + delay
  }
  const send = (q: string) => {
    if (!q.trim() || busy) return false
    setMsgs((m) => [...m, done('user', q.trim())])
    stream(reply(q))
    return true
  }
  const stop = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setMsgs((m) => m.map((x) => (x.done ? x : { ...x, done: true, text: x.text ? `${x.text.trimEnd()} … (stopped)` : 'Stopped before answering.' })))
  }
  const retry = (id: number) => {
    const at = msgs.findIndex((m) => m.id === id)
    const q = msgs.slice(0, at).reverse().find((m) => m.role === 'user')
    if (!q || busy) return
    setMsgs((m) => m.filter((x) => x.id !== id))
    stream(reply(q.text))
  }
  return { msgs, setMsgs, send, stream, stop, retry, busy, later }
}

const pick = (q: string, table: [RegExp, Reply][], fallback: Reply) => table.find(([re]) => re.test(q))?.[1] ?? fallback

function useStickToBottom(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (el) el.scrollTop = el.scrollHeight
  }, [dep])
  return ref
}

/* ── toasts inside the frame ──────────────────────────────────────────── */

function useFrameToaster() {
  const [toaster] = useState(() => createToaster<ReactNode>())
  useEffect(() => () => void toaster.dismiss(), [toaster])
  return toaster
}
type Toaster = ReturnType<typeof useFrameToaster>

function FrameToasts({ toaster }: { toaster: Toaster }) {
  return (
    <ToastRegion toaster={toaster} side="bottom" align="center" className="absolute inset-x-0 bottom-20 m-0 mx-auto w-64 max-w-full">
      {() => (
        <Toast className="flex min-h-10 items-center gap-3 rounded-(--radius) bg-ink px-3 py-2 text-sm text-paper shadow-(--shadow-pop)">
          <ToastTitle className="min-w-0 flex-1 font-medium" />
          <ToastAction className="h-7 rounded-(--radius-sm) px-2 text-xs font-semibold text-paper underline underline-offset-2" />
        </Toast>
      )}
    </ToastRegion>
  )
}

/* ── message parts ────────────────────────────────────────────────────── */

function AiMark({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  return (
    <span aria-hidden="true" className={cx('grid shrink-0 place-items-center rounded-full bg-accent-soft text-ink', size === 'sm' ? 'size-6' : 'size-8')}>
      <I name="sparkle" size={size === 'sm' ? 13 : 16} />
    </span>
  )
}

const TOGGLE = 'grid size-7 place-items-center rounded-(--radius-sm) text-ink-3 hover:bg-muted hover:text-ink data-pressed:bg-muted data-pressed:text-ink'

function ResponseActions({ text, toaster, onRetry }: { text: string; toaster?: Toaster; onRetry?: () => void }) {
  return (
    <div data-part="Response actions" className="mt-1 flex items-center gap-0.5">
      {toaster && (
        <IconBtn
          size="sm"
          label="Copy"
          icon="copy"
          onClick={() => {
            navigator.clipboard?.writeText(text).catch(() => {})
            toaster('Copied to clipboard')
          }}
        />
      )}
      <Tip label="Good response">
        <Toggle aria-label="Good response" className={TOGGLE}>
          <I name="thumbUp" size={14} />
        </Toggle>
      </Tip>
      <Tip label="Bad response">
        <Toggle aria-label="Bad response" className={TOGGLE}>
          <I name="thumbUp" size={14} className="rotate-180" />
        </Toggle>
      </Tip>
      {onRetry && <IconBtn size="sm" label="Try again" icon="refresh" onClick={onRetry} />}
    </div>
  )
}

function Sources({ sources }: { sources: Src[] }) {
  return (
    <ol data-part="Sources and citations" aria-label="Sources" className="mt-2 flex flex-wrap gap-1.5">
      {sources.map((s, i) => (
        <li key={s.title}>
          <a href="#" onClick={prevent} className="inline-flex h-6 max-w-56 items-center gap-1.5 rounded-full border border-line bg-paper pe-2.5 ps-1 text-xs text-ink-2 no-underline hover:border-line-strong hover:text-ink">
            <span className="grid size-4 place-items-center rounded-full bg-muted text-xs font-semibold tabular-nums">{i + 1}</span>
            <span className="truncate">{s.title}</span>
            <span className="hidden shrink-0 text-ink-3 @md:inline">· {s.meta}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

function Thinking() {
  return (
    <span role="status" className="inline-flex items-center gap-1.5 text-sm text-ink-3">
      <I name="sparkle" size={13} className="animate-pulse motion-reduce:animate-none" />
      Thinking…
    </span>
  )
}

/** One message. `bubble` = user messages in a muted bubble, AI as plain text with actions. */
function Message({ m, toaster, onRetry, actions = true, aiLabel, children }: { m: Msg; toaster?: Toaster; onRetry?: () => void; actions?: boolean; aiLabel?: boolean; children?: ReactNode }) {
  if (m.role === 'user')
    return (
      <div className="flex justify-end">
        <p className="max-w-md whitespace-pre-line rounded-(--radius) bg-muted px-3 py-2 text-sm">{m.text}</p>
      </div>
    )
  if (m.role === 'system')
    return (
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-3">
        <I name="checkCircle" size={12} />
        {m.text}
      </p>
    )
  return (
    <div className="flex gap-2.5">
      {m.role === 'person' ? <Ava name={m.who ?? 'Support'} /> : <AiMark />}
      <div className="min-w-0 flex-1 pt-0.5">
        {(aiLabel || m.role === 'person') && (
          <p className="mb-0.5 flex items-center gap-1.5 text-xs text-ink-3">
            <span className="font-medium text-ink-2">{m.role === 'person' ? m.who : 'Assistant'}</span>
            <Badge tone={m.role === 'person' ? 'outline' : 'soft'} className="h-4 px-1.5">
              {m.role === 'person' ? 'Billing team' : 'AI'}
            </Badge>
          </p>
        )}
        {m.text ? (
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink">
            {m.text}
            {!m.done && <span aria-hidden="true" className="ms-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-ink-3 motion-reduce:animate-none" />}
          </p>
        ) : (
          <Thinking />
        )}
        {m.done && children}
        {m.done && m.sources && <Sources sources={m.sources} />}
        {m.done && actions && m.role === 'ai' && <ResponseActions text={m.text} toaster={toaster} onRetry={onRetry} />}
      </div>
    </div>
  )
}

function Chip({ icon, children, onRemove }: { icon: IconName; children: string; onRemove?: () => void }) {
  return (
    <span className="inline-flex h-6 max-w-full items-center gap-1 rounded-full border border-line bg-paper ps-2 pe-1 text-xs text-ink-2">
      <I name={icon} size={12} />
      <span className="truncate">{children}</span>
      {onRemove ? (
        <Button aria-label={`Remove ${children}`} onClick={onRemove} className="grid size-4 min-h-0 min-w-0 shrink-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink">
          <I name="x" size={10} />
        </Button>
      ) : (
        <span className="w-1" />
      )}
    </span>
  )
}

function PromptBox({ onSend, busy, onStop, placeholder = 'Ask anything…', chips, tools, className }: { onSend: (q: string) => boolean; busy: boolean; onStop: () => void; placeholder?: string; chips?: ReactNode; tools?: ReactNode; className?: string }) {
  const [v, setV] = useState('')
  const submit = () => {
    if (onSend(v)) setV('')
  }
  return (
    <div data-part="Prompt box" className={cx('rounded-(--radius) border border-line-strong bg-surface focus-within:border-ink', className)}>
      {chips && (
        <div data-part="Context chips" className="flex flex-wrap gap-1.5 px-2 pt-2">
          {chips}
        </div>
      )}
      <Textarea
        aria-label="Message"
        value={v}
        onValueChange={setV}
        autoResize
        rows={1}
        submitShortcut="enter"
        onSubmit={submit}
        placeholder={placeholder}
        className="block max-h-24 min-h-9 w-full resize-none border-0 bg-transparent px-3 py-2 text-sm shadow-none outline-none focus-visible:outline-none"
      />
      <div className="flex items-center gap-1 px-1.5 pb-1.5">
        {tools}
        <span className="flex-1" />
        {busy ? (
          <IconBtn size="sm" label="Stop generating" icon="stop" onClick={onStop} className="border-line-strong" />
        ) : (
          <IconBtn size="sm" label="Send" icon="arrowUp" disabled={!v.trim()} onClick={submit} className="rounded-full bg-ink text-paper hover:bg-ink hover:text-paper disabled:bg-line-strong disabled:text-ink-3" />
        )}
      </div>
    </div>
  )
}

function Suggestions({ items, onPick, className }: { items: string[]; onPick: (s: string) => void; className?: string }) {
  return (
    <div data-part="Suggested prompts" className={cx('flex flex-wrap gap-1.5', className)}>
      {items.map((s) => (
        <Btn key={s} size="sm" variant="outline" className="h-auto min-h-7 whitespace-normal py-1 text-start font-normal" onClick={() => onPick(s)}>
          {s}
        </Btn>
      ))}
    </div>
  )
}

const MENU = 'min-w-48 text-sm'

function RadioMenu({ label, value, onChange, options, heading, className }: { label: string; value: string; onChange: (v: string) => void; options: [string, string?][]; heading?: string; className?: string }) {
  return (
    <Menu>
      <MenuTrigger aria-label={`${label}: ${value}`} className={cx(btn('ghost', 'sm', 'w-max gap-1 px-1.5 font-normal'), className)}>
        {value}
        <I name="chevronDown" size={12} />
      </MenuTrigger>
      <MenuContent className={MENU}>
        <MenuRadioGroup value={value} onValueChange={(v) => onChange(v as string)}>
          {heading && <MenuGroupLabel className="text-xs text-ink-3">{heading}</MenuGroupLabel>}
          {options.map(([v, hint]) => (
            <MenuRadioItem key={v} value={v} className="items-start">
              <MenuItemIndicator className="mt-0.5">
                <I name="check" size={14} />
              </MenuItemIndicator>
              <span className="flex flex-col">
                <span>{v}</span>
                {hint && <span className="text-xs text-ink-3">{hint}</span>}
              </span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

/* ── content ──────────────────────────────────────────────────────────── */

const SPEND_REPLIES: [RegExp, Reply][] = [
  [/note|email|owner|draft/i, { text: 'Here is a short note for Aiko Tanaka, the Facilities budget owner:\n\n“Facilities closed November at $312,400, 14% over budget. Most of the gap is the $22,400 HVAC repair and the Leeds lease uplift. Can we agree by Dec 20 whether to absorb the repair or move it to the capex request?”', sources: [{ title: 'Cost centre owners', meta: 'Finance wiki' }] }],
  [/october|compare/i, { text: 'October came in at $281,900, 3% over budget. November is $30,500 higher: the HVAC repair explains $22,400 of that, and the lease uplift ran for a full month for the first time.', sources: [{ title: 'Oct-2026 cost centre report.xlsx', meta: 'Sheet 4410' }] }],
  [/contract|renew/i, { text: 'Three Facilities contracts renew in Q1:\n• Brightline Cleaning — Jan 31, $58,000 a year\n• Northgate HVAC maintenance — Feb 28, $41,500\n• Leeds office lease — break clause on Mar 15', sources: [{ title: 'Contract register', meta: 'Procurement' }] }],
]
const SPEND_FALLBACK: Reply = { text: 'Looking at the November ledger for cost centre 4410, nothing else stands out: the remaining lines are within 2% of last month.', sources: [{ title: 'Nov-2026 cost centre report.xlsx', meta: 'Sheet 4410' }] }

/* ── Variation: Full-page chat ────────────────────────────────────────── */

export function FullPageChat() {
  const toaster = useFrameToaster()
  const chat = useChat(
    [
      done('user', 'Which vendors drove the November overspend in Facilities?'),
      done(
        'ai',
        'Facilities (cost centre 4410) closed November at $312,400, 14% over its $274,000 budget. Three vendors explain most of it:\n• Northgate HVAC — $22,400 emergency repair, not budgeted\n• Leeds office lease — $9,150 uplift that started in October\n• Brightline Cleaning — $4,800 for extra cleans before the audit',
        { sources: [{ title: 'Nov-2026 cost centre report.xlsx', meta: 'Sheet 4410' }, { title: 'Lease schedule FY26', meta: 'PDF, p. 3' }] },
      ),
    ],
    (q) => pick(q, SPEND_REPLIES, SPEND_FALLBACK),
  )
  const [files, setFiles] = useState(['Nov-2026 cost centre report.xlsx'])
  const [model, setModel] = useState('Balanced')
  const scroller = useStickToBottom(chat.msgs)
  const last = chat.msgs[chat.msgs.length - 1]
  const recent = ['November vendor spend', 'Kessler accrual for Q4', 'Globex renewal call notes', 'PO justification: laptops', 'Leeds lease under IFRS 16']
  return (
    <div className="relative flex h-full min-h-0">
      <nav aria-label="Chats" className="hidden w-56 shrink-0 flex-col gap-1 border-e border-line bg-paper p-2 @xl:flex">
        <Btn variant="outline" icon="edit" className="justify-start">
          New chat
        </Btn>
        <p className="px-2 pt-3 text-xs font-medium text-ink-3">Projects</p>
        {['FY27 budget', 'Vendor renewals'].map((p) => (
          <a key={p} href="#" onClick={prevent} className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted">
            <I name="folder" size={14} className="text-ink-3" />
            {p}
          </a>
        ))}
        <p className="px-2 pt-3 text-xs font-medium text-ink-3">Recent</p>
        {recent.map((r, i) => (
          <a key={r} href="#" onClick={prevent} aria-current={i === 0 ? 'page' : undefined} data-active={i === 0 ? '' : undefined} className="flex h-8 items-center truncate rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-medium data-active:text-ink">
            {r}
          </a>
        ))}
      </nav>
      <main className="flex min-w-0 flex-1 flex-col bg-surface">
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">November vendor spend</h2>
          <IconBtn size="sm" label="Share" icon="link" />
          <IconBtn size="sm" label="More" icon="more" />
        </header>
        <div ref={scroller} data-part="Conversation thread" className="min-h-0 flex-1 overflow-auto">
          <div className="mx-auto flex max-w-2xl flex-col gap-5 px-4 py-5">
            {chat.msgs.map((m) => (
              <Message key={m.id} m={m} toaster={toaster} onRetry={() => chat.retry(m.id)} />
            ))}
            {last.role === 'ai' && last.done && <Suggestions className="ps-8" items={['Draft a note to the budget owner', 'Compare with October', 'Which Facilities contracts renew in Q1?']} onPick={chat.send} />}
          </div>
        </div>
        <div className="mx-auto w-full max-w-2xl px-4 pb-3">
          <PromptBox
            onSend={chat.send}
            busy={chat.busy}
            onStop={chat.stop}
            placeholder="Ask about spend, budgets or contracts…"
            chips={files.length ? files.map((f) => <Chip key={f} icon="file" onRemove={() => setFiles(files.filter((x) => x !== f))}>{f}</Chip>) : undefined}
            tools={
              <>
                <IconBtn size="sm" label="Attach a file" icon="paperclip" onClick={() => setFiles((f) => [...new Set([...f, 'Lease schedule FY26.pdf'])])} />
                <RadioMenu label="Model" heading="Model" value={model} onChange={setModel} options={[['Fast', 'Quick answers'], ['Balanced', 'Good for most work'], ['Deep research', 'Reads more sources, takes minutes']]} />
              </>
            }
          />
        </div>
      </main>
      <FrameToasts toaster={toaster} />
    </div>
  )
}

/* ── Variation: Docked side panel ─────────────────────────────────────── */

const DEAL_REPLIES: [RegExp, Reply][] = [
  [/summar/i, { text: 'Globex wants to renew for two years at $184,000 a year, flat on FY26. Hana Sato (Head of Procurement) is the champion; legal has the MSA redlines. Close is set for Dec 22.', sources: [{ title: 'Call notes', meta: 'Dec 9' }, { title: 'MSA-2291 redlines', meta: 'Contract' }] }],
  [/risk/i, { text: 'Two risks to a Dec 22 close:\n• The CFO hasn’t joined any call, and spend over $150k needs her sign-off.\n• The security questionnaire is still open with their IT team (sent Dec 4).\nSuggest booking a 20-minute CFO call this week.', sources: [{ title: 'Email from Hana Sato', meta: 'Dec 12' }, { title: 'Security review task', meta: 'Open' }] }],
  [/email|follow/i, { text: 'Draft to the Globex CFO:\n\n“Hi Elena — Hana and I have agreed terms for the two-year renewal. Could we take 20 minutes on Thursday to walk you through pricing and the security review? Tomás”', sources: [{ title: 'Contact: Elena Ruiz', meta: 'CFO' }] }],
]

export function DockedSidePanel() {
  const toaster = useFrameToaster()
  const [open, setOpen] = useState(true)
  const chat = useChat([], (q) => pick(q, DEAL_REPLIES, { text: 'From this record: stage Negotiation, 70% probability, last activity on Dec 12. Ask me to summarise, find risks or draft an email.' }))
  const scroller = useStickToBottom(chat.msgs)
  const fields: [string, string][] = [
    ['Amount', '$184,000'],
    ['Close date', 'Dec 22, 2026'],
    ['Stage', 'Negotiation'],
    ['Probability', '70%'],
    ['Owner', 'Tomás Ortega'],
    ['Next step', 'Legal review of MSA'],
  ]
  return (
    <div className="relative flex h-full min-h-0">
      <main className={cx('min-w-0 flex-1 flex-col overflow-auto bg-surface', open ? 'hidden @lg:flex' : 'flex')}>
        <header className="flex shrink-0 items-start gap-3 border-b border-line px-5 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink-3">Opportunity</p>
            <h2 className="truncate text-base font-semibold">Globex Corporation — FY27 renewal</h2>
          </div>
          <Toggle pressed={open} onPressedChange={setOpen} className={btn('outline', 'md', 'data-pressed:bg-muted')}>
            <I name="sparkle" size={15} />
            Assistant
          </Toggle>
        </header>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 px-5 py-4 text-sm @xl:grid-cols-3">
          {fields.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-ink-3">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <h3 className="border-t border-line px-5 pb-1 pt-3 text-xs font-semibold text-ink-2">Activity</h3>
        <ul className="px-5 pb-4 text-sm">
          {[
            ['mail', 'Hana Sato replied about MSA redlines', 'Dec 12'],
            ['phone', 'Call with Hana Sato and legal, 45 min', 'Dec 9'],
            ['doc', 'Security questionnaire sent to Globex IT', 'Dec 4'],
            ['calendar', 'Renewal kickoff meeting', 'Nov 26'],
          ].map(([icon, t, d]) => (
            <li key={t} className="flex h-9 items-center gap-2.5 border-b border-line last:border-0">
              <I name={icon as IconName} size={14} className="text-ink-3" />
              <span className="min-w-0 flex-1 truncate">{t}</span>
              <span className="text-xs text-ink-3">{d}</span>
            </li>
          ))}
        </ul>
      </main>
      {open && (
        <aside aria-label="Assistant" className="flex w-full shrink-0 flex-col border-s border-line bg-paper @lg:w-80">
          <header className="flex h-11 shrink-0 items-center gap-1 border-b border-line ps-3 pe-1.5">
            <AiMark />
            <h2 className="ms-1.5 flex-1 text-sm font-semibold">Assistant</h2>
            <IconBtn size="sm" label="New chat" icon="edit" onClick={() => chat.setMsgs([])} />
            <IconBtn size="sm" label="Close assistant" icon="x" onClick={() => setOpen(false)} />
          </header>
          <div ref={scroller} data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-3">
            {chat.msgs.length === 0 ? (
              <div className="mt-auto">
                <p className="text-sm font-medium">Ask about this opportunity</p>
                <p className="mb-3 text-xs text-ink-3">I can read its fields, activity, emails and files.</p>
                <div data-part="Suggested prompts" className="flex flex-col gap-1.5">
                  {['Summarise this deal', 'What could stop it closing by Dec 22?', 'Draft a follow-up email to the CFO'].map((s) => (
                    <Btn key={s} size="sm" className="justify-start font-normal" icon="sparkle" onClick={() => chat.send(s)}>
                      {s}
                    </Btn>
                  ))}
                </div>
              </div>
            ) : (
              chat.msgs.map((m) => <Message key={m.id} m={m} toaster={toaster} onRetry={() => chat.retry(m.id)} />)
            )}
          </div>
          <div className="p-3 pt-0">
            <PromptBox onSend={chat.send} busy={chat.busy} onStop={chat.stop} placeholder="Ask about this deal…" chips={<Chip icon="tag">Globex renewal</Chip>} />
          </div>
        </aside>
      )}
      <FrameToasts toaster={toaster} />
    </div>
  )
}

/* ── Floating messenger shell ─────────────────────────────────────────── */

function PageBehind({ title, cols, rows }: { title: string; cols: string[]; rows: string[][] }) {
  const data = useMemo<Row[]>(() => rows.map((r) => ({ id: r[0], ...Object.fromEntries(r.map((c, i) => [`c${i}`, c])) })), [rows])
  const t = useExampleTable(data)
  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-5">
        <span aria-hidden="true" className="grid size-6 place-items-center rounded-(--radius-sm) bg-ink text-xs font-semibold text-paper">
          N
        </span>
        <h2 className="flex-1 text-sm font-semibold">{title}</h2>
        <Ava name="Maya Chen" size="xs" />
      </header>
      <div className="min-h-0 flex-1 overflow-auto px-5 py-3">
        <table className="w-full text-sm">
          <thead>
            <tr className="h-8 border-b border-line text-xs text-ink-3">
              {cols.map((c, i) => (
                <th key={c} scope="col" className={cx('align-middle font-medium', i === 0 ? 'text-start' : 'text-end', i > 1 && 'hidden @md:table-cell')}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.paged.map((r) => (
              <tr key={r.id} className="h-9 border-b border-line">
                {cols.map((c, i) => (
                  <td key={c} className={cx('align-middle', i === 0 ? 'text-start font-mono text-xs' : 'text-end tabular-nums', i > 1 && 'hidden @md:table-cell')}>
                    {r[`c${i}`]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const INVOICES = [
  ['INV-20977', '$4,820.00', 'Dec 1, 2026', 'Paid'],
  ['INV-20931', '$4,820.00', 'Nov 30, 2026', 'Paid'],
  ['INV-20512', '$4,210.00', 'Nov 1, 2026', 'Paid'],
  ['INV-20108', '$4,210.00', 'Oct 1, 2026', 'Paid'],
  ['INV-19740', '$3,960.00', 'Sep 1, 2026', 'Paid'],
  ['INV-19388', '$3,960.00', 'Aug 1, 2026', 'Paid'],
  ['INV-19011', '$3,960.00', 'Jul 1, 2026', 'Paid'],
]

/** Corner launcher plus an in-frame chat window (an inline Popover). */
function Messenger({ page, label, header, children, footer }: { page: ReactNode; label: string; header: ReactNode; children: ReactNode; footer: ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="relative h-full">
      {page}
      <Popover open={open} onOpenChange={setOpen} modal={false}>
        <PopoverTrigger aria-label={open ? `Close ${label}` : `Open ${label}`} className="absolute bottom-4 end-4 z-20 grid size-12 place-items-center rounded-full bg-ink text-paper shadow-(--shadow-pop) hover:opacity-90">
          <I name={open ? 'chevronDown' : 'message'} size={20} />
        </PopoverTrigger>
        {/* design-lint-ignore the window is sized relative to the example frame */}
        <PopoverContent inline aria-label={label} className="absolute bottom-20 end-4 z-30 m-0 flex h-[min(23rem,calc(100%-6rem))] w-[min(21rem,calc(100%-2rem))] flex-col overflow-hidden rounded-(--radius) border border-line bg-surface p-0 shadow-(--shadow-pop)">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line ps-3 pe-1.5">
            {header}
            <PopoverClose aria-label={`Close ${label}`} className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
              <I name="x" size={14} />
            </PopoverClose>
          </div>
          {children}
          <div className="shrink-0 p-2.5 pt-0">{footer}</div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/* ── Variation: Floating messenger ────────────────────────────────────── */

const HELP_REPLIES: [RegExp, Reply][] = [
  [/up|increase|more/i, { text: 'Your December invoice is $610 higher because 5 seats were added on Nov 18. Seats are billed from the day they are added, so this invoice includes 12 days of November for them.', sources: [{ title: 'How seat proration works', meta: 'Help article' }, { title: 'INV-20977', meta: 'Invoice' }] }],
  [/po|purchase order/i, { text: 'Go to Billing → Billing details and add the PO number under “Reference”. It appears on every invoice from the next one on.', sources: [{ title: 'Add a PO number to invoices', meta: 'Help article' }] }],
  [/email/i, { text: 'Admins can change the billing email in Billing → Contacts. Invoices go to up to three addresses.', sources: [{ title: 'Billing contacts', meta: 'Help article' }] }],
]

export function FloatingMessenger() {
  const chat = useChat([done('ai', 'Hi Maya. I can answer questions about invoices, payments and your plan.')], (q) => pick(q, HELP_REPLIES, { text: 'I couldn’t find that in our billing help. Would you like me to pass it to the billing team?' }))
  const scroller = useStickToBottom(chat.msgs)
  return (
    <Messenger
      label="Billing help"
      page={<PageBehind title="Invoices" cols={['Invoice', 'Amount', 'Date', 'Status']} rows={INVOICES} />}
      header={
        <>
          <AiMark />
          <p className="min-w-0 flex-1 text-sm font-semibold">
            Billing help <span className="font-normal text-ink-3">· AI</span>
          </p>
        </>
      }
      footer={<PromptBox onSend={chat.send} busy={chat.busy} onStop={chat.stop} placeholder="Ask a question…" />}
    >
      <div ref={scroller} data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
        {chat.msgs.map((m) => (
          <Message key={m.id} m={m} actions={m.id !== chat.msgs[0].id} />
        ))}
        {chat.msgs.length === 1 && <Suggestions className="ps-8" items={['Why did my invoice go up?', 'Add a PO number to invoices', 'Change the billing email']} onPick={chat.send} />}
      </div>
    </Messenger>
  )
}

/* ── Variation: Agent with approvals ──────────────────────────────────── */

type Change = { id: string; record: string; amount: string; fields: [string, string, string][] }
const CHANGES: Change[] = [
  { id: 'globex', record: 'Globex Corporation — FY27 renewal', amount: '$184,000', fields: [['Close date', 'Dec 19, 2026', 'Jan 16, 2027'], ['Next step', '—', 'Book CFO call']] },
  { id: 'kessler', record: 'Kessler Logistics — Fleet expansion', amount: '$212,500', fields: [['Close date', 'Dec 22, 2026', 'Jan 23, 2027'], ['Next step', 'Send proposal', 'Re-confirm budget owner']] },
  { id: 'orion', record: 'Orion Freight — Platform upsell', amount: '$96,000', fields: [['Close date', 'Dec 31, 2026', 'Jan 30, 2027'], ['Forecast', 'Commit', 'Best case']] },
  { id: 'baltic', record: 'Baltic Line — Pilot conversion', amount: '$119,500', fields: [['Close date', 'Dec 18, 2026', 'Jan 16, 2027'], ['Next step', '—', 'Share pilot results']] },
]

type Decision = 'kept' | 'undone'

function DecisionBar({ state, onKeep, onUndo, label }: { state?: Decision; onKeep: () => void; onUndo: () => void; label: string }) {
  if (state)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2">
        <I name={state === 'kept' ? 'checkCircle' : 'arrowLeft'} size={13} />
        {state === 'kept' ? 'Kept' : 'Undone'}
        <Button onClick={state === 'kept' ? onUndo : onKeep} className="ms-1 border-0 bg-transparent p-0 text-xs text-ink-3 underline underline-offset-2 hover:text-ink">
          Change
        </Button>
      </span>
    )
  return (
    <span className="flex gap-1">
      <Btn size="sm" variant="ghost" aria-label={`Undo ${label}`} onClick={onUndo}>
        Undo
      </Btn>
      <Btn size="sm" variant="outline" aria-label={`Keep ${label}`} icon="check" className="w-max" onClick={onKeep}>
        Keep
      </Btn>
    </span>
  )
}

export function AgentWithApprovals() {
  const [decided, setDecided] = useState<Record<string, Decision>>({})
  const chat = useChat(
    [
      done('user', 'Push Q4 deals with no activity in 30 days to January, and set a next step on each.'),
      done('ai', 'I found 4 open opportunities closing this quarter with no logged activity since Nov 17. I moved their close dates to January and added next steps. Nothing is saved until you keep it.'),
    ],
    () => ({ text: 'Noted. I’ll leave the pending changes as they are until you keep or undo them.' }),
  )
  const pending = CHANGES.filter((c) => !decided[c.id]).length
  const setAll = (d: Decision) => setDecided(Object.fromEntries(CHANGES.map((c) => [c.id, d])))
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <section aria-label="Assistant" className="hidden w-80 shrink-0 flex-col border-e border-line bg-paper @xl:flex">
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <AiMark />
          <h2 className="text-sm font-semibold">CRM agent</h2>
        </header>
        <div data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-3">
          {chat.msgs.map((m) => (
            <Message key={m.id} m={m} />
          ))}
        </div>
        <div className="p-3 pt-0">
          <PromptBox onSend={chat.send} busy={chat.busy} onStop={chat.stop} placeholder="Ask for another change…" chips={<Chip icon="filter">Pipeline: Q4 open</Chip>} />
        </div>
      </section>
      <main data-part="Action preview" className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-11 shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-1.5">
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold">Pending changes</h2>
            <p className="text-xs text-ink-3">
              {pending ? `${pending} of 4 opportunities to review · $612,000 moves to Q1` : 'All changes reviewed'}
            </p>
          </div>
          <Btn size="sm" variant="ghost" disabled={!pending} onClick={() => setAll('undone')}>
            Undo all
          </Btn>
          <Btn size="sm" variant="primary" icon="check" disabled={!pending} onClick={() => setAll('kept')}>
            Keep all
          </Btn>
        </header>
        <ul className="min-h-0 flex-1 space-y-2 overflow-auto p-3">
          {CHANGES.map((c) => {
            const d = decided[c.id]
            return (
              <li key={c.id} className={cx('rounded-(--radius) border bg-surface', d ? 'border-line' : 'border-line-strong')}>
                <div className="flex flex-wrap items-center gap-2 px-3 pb-1 pt-2">
                  <I name="star" size={14} className="text-ink-3" />
                  <a href="#" onClick={prevent} className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                    {c.record}
                  </a>
                  <span className="text-xs tabular-nums text-ink-3">{c.amount}</span>
                  <DecisionBar state={d} label={c.record} onKeep={() => setDecided({ ...decided, [c.id]: 'kept' })} onUndo={() => setDecided({ ...decided, [c.id]: 'undone' })} />
                </div>
                <dl className={cx('grid gap-x-3 px-3 pb-2 text-xs @md:grid-cols-4', d === 'undone' && 'opacity-60')}>
                  {c.fields.map(([f, from, to]) => (
                    <div key={f} className="contents">
                      <dt className="pt-1 text-ink-3">{f}</dt>
                      <dd className="flex flex-wrap items-center gap-1.5 pt-1 @md:col-span-3">
                        <span className="text-ink-3 line-through">{from}</span>
                        <I name="arrowRight" size={12} className="text-ink-3" aria-label="changes to" />
                        <span className={cx('rounded-(--radius-sm) px-1', d === 'undone' ? 'text-ink-2' : 'bg-accent-soft font-medium text-ink')}>{d === 'undone' ? from : to}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}

/* ── Variant: Notion Agent panel (page context, ask before writing) ───── */

const DOC_REPLIES: [RegExp, Reply][] = [
  [/email|send/i, { text: 'I drafted the summary email. Sending it is a write action, so please check it first.', kind: 'confirm' }],
  [/summar/i, { text: 'Kessler met 96% of on-time deliveries this year, up from 91%. Costs rose 4% after the fuel surcharge. The team recommends a 2-year renewal if the surcharge is capped at 3%.', sources: [{ title: 'Vendor review — Kessler Logistics', meta: 'This page' }] }],
  [/action|todo|open/i, { text: 'Open action items on this page:\n• Aiko Tanaka — cap the fuel surcharge in the draft terms (Dec 19)\n• Jonas Weber — confirm the insurance certificate (Dec 20)\n• Tomás Ortega — book the renewal sign-off (Jan 6)', sources: [{ title: 'Vendor review — Kessler Logistics', meta: 'Action items' }] }],
]

export function NotionAgentPanel() {
  const [mode, setMode] = useState<'sidebar' | 'floating'>('sidebar')
  const [scope, setScope] = useState('This page')
  const [model, setModel] = useState('Auto')
  const [pageCtx, setPageCtx] = useState(true)
  const [outcome, setOutcome] = useState<Record<number, 'sent' | 'cancelled'>>({})
  const chat = useChat([], (q) => pick(q, DOC_REPLIES, { text: 'From this page: the review covers delivery, cost and risk for Kessler Logistics in 2026. Ask me to summarise it or list the action items.' }))
  const scroller = useStickToBottom([chat.msgs, outcome])
  const panel = (
    <aside
      aria-label="Agent"
      className={cx(
        'flex flex-col bg-paper',
        mode === 'sidebar' ? 'w-full shrink-0 border-s border-line @lg:w-80' : 'absolute bottom-3 end-3 z-10 h-80 w-80 max-w-[calc(100%-1.5rem)] rounded-(--radius) border border-line shadow-(--shadow-pop)', // design-lint-ignore floating window fits the frame
      )}
    >
      <header className="flex h-11 shrink-0 items-center gap-1 ps-3 pe-1.5">
        <AiMark />
        <h2 className="ms-1.5 flex-1 text-sm font-semibold">Agent</h2>
        <IconBtn size="sm" label={mode === 'sidebar' ? 'Open as floating window' : 'Dock as sidebar'} icon={mode === 'sidebar' ? 'expand' : 'sidebar'} onClick={() => setMode(mode === 'sidebar' ? 'floating' : 'sidebar')} />
        <IconBtn size="sm" label="New chat" icon="edit" onClick={() => (chat.setMsgs([]), setOutcome({}))} />
      </header>
      <div ref={scroller} data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-3 pb-3">
        {chat.msgs.length === 0 && (
          <div data-part="Suggested prompts" className="mt-auto flex flex-col">
            <p className="mb-1 px-2 text-xs text-ink-3">Get started</p>
            {[
              ['doc', 'Summarise this page'],
              ['list', 'List open action items'],
              ['mail', 'Email the summary to finance'],
            ].map(([icon, s]) => (
              <Btn key={s} variant="ghost" className="justify-start font-normal" icon={icon as IconName} onClick={() => chat.send(s)}>
                {s}
              </Btn>
            ))}
          </div>
        )}
        {chat.msgs.map((m) => (
          <Message key={m.id} m={m} actions={m.kind !== 'confirm'}>
            {m.kind === 'confirm' && (
              <div className="mt-2 rounded-(--radius) border border-line-strong bg-surface p-3 text-xs">
                <p className="text-ink-3">
                  To <span className="text-ink">finance-ops@northwind.io</span>
                </p>
                <p className="mt-1 font-medium text-ink">Kessler Logistics vendor review — summary</p>
                <p className="mt-1 text-ink-2">On-time deliveries 96%, costs +4%. We recommend a 2-year renewal with the fuel surcharge capped at 3%.</p>
                {outcome[m.id] ? (
                  <p className="mt-2 inline-flex items-center gap-1.5 font-medium text-ink-2">
                    <I name={outcome[m.id] === 'sent' ? 'checkCircle' : 'xCircle'} size={13} />
                    {outcome[m.id] === 'sent' ? 'Sent' : 'Not sent'}
                  </p>
                ) : (
                  <div className="mt-2.5 flex gap-1.5">
                    <Btn size="sm" variant="primary" icon="send" onClick={() => setOutcome({ ...outcome, [m.id]: 'sent' })}>
                      Send email
                    </Btn>
                    <Btn size="sm" onClick={() => setOutcome({ ...outcome, [m.id]: 'cancelled' })}>
                      Cancel
                    </Btn>
                  </div>
                )}
              </div>
            )}
          </Message>
        ))}
      </div>
      <div className="p-2 pt-0">
        <PromptBox
          onSend={chat.send}
          busy={chat.busy}
          onStop={chat.stop}
          placeholder="Ask, search, or make anything…"
          chips={pageCtx ? <Chip icon="at" onRemove={() => setPageCtx(false)}>Vendor review — Kessler</Chip> : undefined}
          tools={
            <>
              <IconBtn size="sm" label="Mention a page or person" icon="at" onClick={() => setPageCtx(true)} />
              <RadioMenu label="Sources" heading="Search in" value={scope} onChange={setScope} options={[['This page'], ['All sources', 'Workspace, mail and drive'], ['Web']]} />
              <RadioMenu label="Model" value={model} onChange={setModel} options={[['Auto', 'Picks for each request'], ['Fast'], ['Thorough']]} />
            </>
          }
        />
      </div>
    </aside>
  )
  return (
    <div className="relative flex h-full min-h-0 bg-surface">
      <article className={cx('min-w-0 flex-1 overflow-auto px-6 py-5 text-sm @xl:px-10', mode === 'sidebar' && 'hidden @lg:block')}>
        <p className="text-xs text-ink-3">Procurement / Vendor reviews</p>
        <h1 className="mt-1 text-2xl font-semibold">Vendor review — Kessler Logistics</h1>
        <dl className="mt-3 grid grid-cols-4 gap-y-1.5 text-sm">
          <dt className="text-ink-3">Owner</dt>
          <dd className="col-span-3">Aiko Tanaka</dd>
          <dt className="text-ink-3">Status</dt>
          <dd className="col-span-3">
            <Badge tone="soft" icon="circleHalf">
              In review
            </Badge>
          </dd>
          <dt className="text-ink-3">Contract</dt>
          <dd className="col-span-3">$1.4M / year · renews Feb 1, 2027</dd>
        </dl>
        <h2 className="mt-5 text-base font-semibold">Summary</h2>
        <p className="mt-1 leading-relaxed text-ink-2">On-time delivery reached 96% this year, up from 91%. Unit costs rose 4% after the fuel surcharge in Q2. Two damaged-goods claims were settled within the SLA.</p>
        <h2 className="mt-4 text-base font-semibold">Action items</h2>
        <ul className="mt-1 list-disc ps-5 text-ink-2">
          <li>Cap the fuel surcharge at 3% in the draft terms</li>
          <li>Confirm the insurance certificate</li>
          <li>Book the renewal sign-off</li>
        </ul>
      </article>
      {panel}
    </div>
  )
}

/* ── Variant: Intercom Fin (clarify, cite, hand off to a person) ──────── */

const REFUND_ANSWER: Reply = {
  text: 'INV-20977 repeats INV-20931: both bill your December seats, $4,820 each. Refunds over $1,000 need a person to approve, so I’m passing this to the billing team with the details.',
  sources: [{ title: 'Refunds and credits', meta: 'Help article' }, { title: 'INV-20931 and INV-20977', meta: 'Invoices' }],
}

export function IntercomFinMessenger() {
  const [handedOff, setHandedOff] = useState(false)
  const chat = useChat(
    [
      done('ai', 'Hi Maya. I’m the billing AI agent. What can I help with?'),
      done('user', 'I think I was charged twice this month.'),
      done('ai', 'I can check that. Which charge looks like a duplicate?', { kind: 'clarify' }),
    ],
    () => (handedOff ? { role: 'person', who: 'Sam Okafor', text: 'Thanks — I’ve added that to the refund note.' } : { text: 'I can help with invoices and payments. If you’d rather talk to someone, choose Talk to a person.' }),
  )
  const scroller = useStickToBottom(chat.msgs)
  const handOff = (after = 0) =>
    chat.later(() => {
      setHandedOff(true)
      chat.setMsgs((m) => [...m, done('system', 'Sam Okafor from the billing team joined. They can see this conversation.')])
      chat.stream({ role: 'person', who: 'Sam Okafor', text: 'Hi Maya, I can see the duplicate. I’m refunding $4,820 to the card ending 4417 today; it shows in 3–5 working days.' }, {}, 1400)
    }, after)
  const answer = (choice: string) => {
    chat.setMsgs((m) => [...m.map((x) => (x.kind === 'clarify' ? { ...x, kind: undefined } : x)), done('user', choice)])
    handOff(chat.stream(REFUND_ANSWER) + 900)
  }
  return (
    <Messenger
      label="Support chat"
      page={<PageBehind title="Invoices" cols={['Invoice', 'Amount', 'Date', 'Status']} rows={INVOICES} />}
      header={
        handedOff ? (
          <>
            <Ava name="Sam Okafor" />
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Sam Okafor</span> <span className="text-ink-3">· Billing team</span>
            </p>
          </>
        ) : (
          <>
            <AiMark />
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Billing</span> <span className="text-ink-3">· AI agent</span>
            </p>
            <Btn size="sm" variant="ghost" onClick={() => handOff()} disabled={chat.busy}>
              Talk to a person
            </Btn>
          </>
        )
      }
      footer={<PromptBox onSend={chat.send} busy={chat.busy} onStop={chat.stop} placeholder={handedOff ? 'Message Sam…' : 'Ask a question…'} />}
    >
      <div ref={scroller} data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
        {chat.msgs.map((m, i) => (
          <Message key={m.id} m={m} aiLabel actions={m.role === 'ai' && i > 2}>
            {m.kind === 'clarify' && (
              <div role="group" aria-label="Choose a charge" className="mt-2 flex flex-col gap-1.5">
                {['INV-20977 · $4,820 · Dec 1', 'INV-20931 · $4,820 · Nov 30', 'I’m not sure'].map((c) => (
                  <Btn key={c} size="sm" className="justify-start font-normal" onClick={() => answer(c)}>
                    {c}
                  </Btn>
                ))}
              </div>
            )}
          </Message>
        ))}
      </div>
    </Messenger>
  )
}

/* ── Variant: Carbon AI Chat (home screen with starters, AI label) ───── */

const PROC_REPLIES: [RegExp, Reply][] = [
  [/purchase request|raise/i, { text: 'Sure. What are you buying, roughly how much will it cost, and which cost centre pays? I’ll fill in the request form and show it to you before submitting.' }],
  [/status|PO-/i, { text: 'PO-88412 (40 laptops, $58,400) was approved by Jonas Weber on Dec 14 and sent to the supplier. Delivery is expected on Jan 8.', sources: [{ title: 'PO-88412', meta: 'Purchase order' }] }],
  [/limit|software/i, { text: 'Software up to $10,000 a year needs your manager’s approval. Above that, IT security and finance also approve, which takes about 5 working days.', sources: [{ title: 'Procurement policy §4.2', meta: 'Policy' }] }],
]

function AiLabel() {
  return (
    <Tip label="Answers are generated by AI">
      <Button aria-label="About AI answers" className="h-5 rounded-(--radius-sm) border border-line-strong bg-transparent px-1.5 text-xs font-semibold tracking-wide text-ink-2">
        AI
      </Button>
    </Tip>
  )
}

export function CarbonAiChat() {
  const [view, setView] = useState<'home' | 'chat'>('home')
  const chat = useChat([], (q) => pick(q, PROC_REPLIES, { text: 'I can help with purchase requests, orders and the procurement policy. Could you say a bit more about what you need?' }))
  const scroller = useStickToBottom(chat.msgs)
  const send = (q: string) => {
    const ok = chat.send(q)
    if (ok) setView('chat')
    return ok
  }
  return (
    <Messenger
      label="Procurement assistant"
      page={<PageBehind title="Purchase requests" cols={['Request', 'Amount', 'Submitted', 'Status']} rows={[['PR-5521', '$58,400', 'Dec 2', 'Approved'], ['PR-5530', '$12,900', 'Dec 9', 'In review'], ['PR-5544', '$3,250', 'Dec 12', 'Draft'], ['PR-5547', '$27,000', 'Dec 14', 'In review'], ['PR-5552', '$940', 'Dec 15', 'Approved'], ['PR-5560', '$18,600', 'Dec 16', 'Draft']]} />}
      header={
        <>
          {view === 'chat' && <IconBtn size="sm" label="Back to home" icon="chevronLeft" onClick={() => setView('home')} />}
          <p className="min-w-0 flex-1 truncate text-sm font-semibold">Procurement assistant</p>
          <AiLabel />
          <Menu>
            <MenuTrigger aria-label="Chat options" className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
              <I name="moreV" size={14} />
            </MenuTrigger>
            <MenuContent className={MENU}>
              <MenuItem onSelect={() => setView('chat')}>Chat history</MenuItem>
              <MenuItem onSelect={() => setView('home')}>Disclaimer</MenuItem>
              <MenuSeparator />
              <MenuItem onSelect={() => (chat.setMsgs([]), setView('home'))}>Restart conversation</MenuItem>
            </MenuContent>
          </Menu>
        </>
      }
      footer={<PromptBox onSend={send} busy={chat.busy} onStop={chat.stop} placeholder="Type something…" />}
    >
      {view === 'home' ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-auto p-4">
          <AiMark size="md" />
          <p className="mt-3 text-base font-semibold">Hi Maya, how can I help?</p>
          <p className="mt-1 text-sm text-ink-2">I can raise requests, check orders and explain the procurement policy.</p>
          <div data-part="Suggested prompts" className="mt-4 flex flex-col gap-1.5">
            {['Raise a purchase request', 'Check the status of PO-88412', 'What’s the approval limit for software?'].map((s) => (
              <Btn key={s} className="justify-between font-normal" onClick={() => send(s)}>
                {s}
                <I name="arrowRight" size={14} className="text-ink-3" />
              </Btn>
            ))}
          </div>
          <p className="mt-auto pt-4 text-xs text-ink-3">AI answers can be wrong. Check approvals and amounts before you act.</p>
        </div>
      ) : (
        <div ref={scroller} data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
          {chat.msgs.map((m) => (
            <Message key={m.id} m={m} aiLabel onRetry={() => chat.retry(m.id)} />
          ))}
        </div>
      )}
    </Messenger>
  )
}

/* ── Variant: VS Code agent edits with Keep / Undo ────────────────────── */

type Hunk = { id: string; file: string; at: number; lines: [' ' | '+' | '-', string][] }
const FILES: { path: string; add: number; del: number }[] = [
  { path: 'src/approvals/limits.ts', add: 5, del: 2 },
  { path: 'src/approvals/route.ts', add: 3, del: 1 },
  { path: 'test/limits.test.ts', add: 9, del: 0 },
]
const HUNKS: Hunk[] = [
  { id: 'h1', file: 'src/approvals/limits.ts', at: 4, lines: [[' ', 'export const APPROVAL_LIMITS = {'], ['-', '  manager: 5_000,'], ['-', '  director: 25_000,'], ['+', '  manager: 10_000,'], ['+', '  director: 50_000,'], ['+', '  cfo: 250_000,'], [' ', '} as const']] },
  { id: 'h2', file: 'src/approvals/limits.ts', at: 12, lines: [[' ', 'export function needsCfo(amount: number) {'], ['+', '  // Board approval above the CFO limit'], ['+', '  return amount > APPROVAL_LIMITS.cfo'], [' ', '}']] },
  { id: 'h3', file: 'src/approvals/route.ts', at: 21, lines: [[' ', 'const level = pickApprover(po.amount)'], ['-', 'if (level === "director") notify(po.director)'], ['+', 'if (level === "director") notify(po.director)'], ['+', 'if (needsCfo(po.amount)) notify(FINANCE.cfo)'], ['+', 'audit.log("approval.routed", { po: po.id, level })']] },
  { id: 'h4', file: 'test/limits.test.ts', at: 1, lines: [['+', 'test("routes $60k to a director", () => {'], ['+', '  expect(pickApprover(60_000)).toBe("director")'], ['+', '})'], ['+', 'test("asks the CFO above $250k", () => {'], ['+', '  expect(needsCfo(260_000)).toBe(true)'], ['+', '})']] },
]

export function VscodeAgentReview() {
  const [decided, setDecided] = useState<Record<string, Decision>>({})
  const [file, setFile] = useState(FILES[0].path)
  const [cursor, setCursor] = useState(0)
  const chat = useChat(
    [
      done('user', 'Raise the PO approval limits to $10k manager and $50k director, add a CFO tier at $250k, and cover it with tests.'),
      done('ai', 'Done. I raised both limits, added the CFO tier and routing, and wrote two tests. 4 edits across 3 files are waiting for review.'),
    ],
    () => ({ text: 'I’ll wait until you’ve kept or undone the pending edits before changing anything else.' }),
  )
  const keep = (ids: string[], d: Decision) => setDecided((x) => ({ ...x, ...Object.fromEntries(ids.map((i) => [i, d])) }))
  const fileHunks = (p: string) => HUNKS.filter((h) => h.file === p).map((h) => h.id)
  const pendingIn = (p: string) => fileHunks(p).filter((h) => !decided[h]).length
  const pendingAll = HUNKS.filter((h) => !decided[h.id]).length
  const go = (dir: 1 | -1) => {
    const n = (cursor + dir + HUNKS.length) % HUNKS.length
    setCursor(n)
    setFile(HUNKS[n].file)
  }
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <section aria-label={file} className="hidden min-w-0 flex-1 flex-col border-e border-line @xl:flex">
        <header className="flex h-9 shrink-0 items-center gap-2 border-b border-line ps-3 pe-1.5">
          <I name="code" size={14} className="text-ink-3" />
          <span className="min-w-0 flex-1 truncate font-mono text-xs">{file}</span>
          <span className="text-xs tabular-nums text-ink-3">
            Edit {cursor + 1} of {HUNKS.length}
          </span>
          <IconBtn size="sm" label="Previous edit" icon="arrowUp" onClick={() => go(-1)} />
          <IconBtn size="sm" label="Next edit" icon="arrowDown" onClick={() => go(1)} />
        </header>
        <div className="min-h-0 flex-1 overflow-auto py-2 font-mono text-xs">
          {HUNKS.filter((h) => h.file === file).map((h) => {
            const d = decided[h.id]
            const lines = h.lines.filter(([s]) => (d === 'undone' ? s !== '+' : d === 'kept' ? s !== '-' : true))
            return (
              <div key={h.id} data-part="Action preview" className={cx('group relative mb-3', HUNKS[cursor].id === h.id && 'outline-1 -outline-offset-1 outline-line-strong')}>
                {lines.map(([sign, text], i) => (
                  <div key={i} className={cx('flex h-5 items-center whitespace-pre pe-3', !d && sign === '+' && 'bg-accent-soft', !d && sign === '-' && 'bg-muted text-ink-3 line-through')}>
                    <span className="w-10 shrink-0 pe-2 text-end text-ink-3 tabular-nums">{h.at + i}</span>
                    <span className="w-4 shrink-0 text-ink-3">{d ? ' ' : sign}</span>
                    {text}
                  </div>
                ))}
                <div className="absolute end-2 top-0 flex gap-1">
                  {d ? (
                    <Badge tone="outline" icon={d === 'kept' ? 'check' : 'arrowLeft'}>
                      {d === 'kept' ? 'Kept' : 'Undone'}
                    </Badge>
                  ) : (
                    <>
                      <Btn size="sm" variant="ghost" className="h-6 bg-surface" onClick={() => keep([h.id], 'undone')}>
                        Undo
                      </Btn>
                      <Btn size="sm" variant="solid" className="h-6" onClick={() => keep([h.id], 'kept')}>
                        Keep
                      </Btn>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>
      <aside aria-label="Chat" className="flex w-full shrink-0 flex-col bg-paper @xl:w-80">
        <header className="flex h-9 shrink-0 items-center border-b border-line px-3 text-xs font-semibold uppercase tracking-wide text-ink-2">Chat</header>
        <div data-part="Conversation thread" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
          <Tip label="Restores files to before this request. Terminal commands are not undone.">
            <Button className="flex h-6 items-center gap-1.5 self-start rounded-(--radius-sm) border-0 bg-transparent px-1 text-xs text-ink-3 hover:bg-muted hover:text-ink">
              <I name="refresh" size={12} />
              Restore checkpoint
            </Button>
          </Tip>
          {chat.msgs.map((m) => (
            <Message key={m.id} m={m} actions={false} />
          ))}
          <div className="rounded-(--radius) border border-line bg-surface">
            <div className="flex items-center gap-2 border-b border-line px-2.5 py-1.5">
              <span className="flex-1 text-xs font-medium">{pendingAll ? `${FILES.length} files changed` : 'All edits reviewed'}</span>
              <Btn size="sm" variant="ghost" className="h-6" disabled={!pendingAll} onClick={() => keep(HUNKS.map((h) => h.id), 'undone')}>
                Undo all
              </Btn>
              <Btn size="sm" variant="primary" className="h-6" disabled={!pendingAll} onClick={() => keep(HUNKS.map((h) => h.id), 'kept')}>
                Keep all
              </Btn>
            </div>
            <ul aria-label="Changed files">
              {FILES.map((f) => {
                const left = pendingIn(f.path)
                return (
                  <li key={f.path} className={cx('group flex h-8 items-center gap-1.5 px-2.5 text-xs hover:bg-muted', file === f.path && 'bg-muted')}>
                    <a href="#" onClick={(e) => (prevent(e), setFile(f.path), setCursor(HUNKS.findIndex((h) => h.file === f.path)))} className="flex min-w-0 flex-1 items-center gap-1.5 text-ink no-underline">
                      <I name="file" size={13} className="text-ink-3" />
                      <span className="truncate font-mono">{f.path.split('/').pop()}</span>
                      <span className="shrink-0 font-mono tabular-nums text-ink-3">
                        +{f.add} −{f.del}
                      </span>
                    </a>
                    {left ? (
                      <span className="flex opacity-60 group-hover:opacity-100 focus-within:opacity-100">
                        <IconBtn size="sm" className="size-6" label={`Undo edits in ${f.path}`} icon="arrowLeft" onClick={() => keep(fileHunks(f.path), 'undone')} />
                        <IconBtn size="sm" className="size-6" label={`Keep edits in ${f.path}`} icon="check" onClick={() => keep(fileHunks(f.path), 'kept')} />
                      </span>
                    ) : (
                      <I name="checkCircle" size={13} className="text-ink-2" aria-label="Reviewed" />
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="p-2.5 pt-0">
          <PromptBox onSend={chat.send} busy={chat.busy} onStop={chat.stop} placeholder="Ask for a follow-up edit…" chips={<Chip icon="code">{file.split('/').pop() ?? file}</Chip>} />
        </div>
      </aside>
    </div>
  )
}
