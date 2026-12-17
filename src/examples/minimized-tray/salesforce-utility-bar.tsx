/**
 * Pattern as seen in Salesforce Lightning: a fixed utility bar along the bottom of every page. A utility opens a panel
 * docked just above its button, with minimize and pop-out; only one is open at a time. A dot or a count flags
 * unsaved or missed work, always with words for screen readers.
 */
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Ava, Btn, I, IconBtn, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/salesforce.css'

type Util = 'history' | 'notes' | 'recent' | 'calls'
const UTILS: { id: Util; label: string; icon: IconName }[] = [
  { id: 'history', label: 'History', icon: 'clock' },
  { id: 'notes', label: 'Notes', icon: 'note' },
  { id: 'recent', label: 'Recent items', icon: 'files' },
  { id: 'calls', label: 'Calls', icon: 'phone' },
]

const FIELDS: [string, ReactNode][] = [
  ['Phone', '(415) 555-0142'],
  ['Website', 'northwind.example'],
  ['Industry', 'Food distribution'],
  ['Type', 'Customer'],
  ['Annual revenue', '$4,800,000'],
  [
    'Account owner',
    <span key="o" className="inline-flex items-center gap-1.5">
      <Ava name="Maya Chen" size="xs" />
      Maya Chen
    </span>,
  ],
]
const OPPS = [
  ['Northwind 2027 renewal', 'Negotiation', '$120,000'],
  ['Cold chain add-on', 'Proposal', '$38,500'],
  ['East region pilot', 'Closed won', '$22,000'],
]

function Body({ id, draft, setDraft, saved, onSave }: { id: Util; draft: string; setDraft: (v: string) => void; saved: boolean; onSave: () => void }) {
  if (id === 'notes')
    return (
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">
        <Field className="flex flex-col gap-1">
          <FieldLabel className="text-xs text-ink-2">Title</FieldLabel>
          <Input defaultValue="Renewal call prep" className="h-8 w-full text-sm" />
        </Field>
        <Field className="flex min-h-0 flex-1 flex-col gap-1">
          <FieldLabel className="text-xs text-ink-2">Note</FieldLabel>
          <Textarea value={draft} onValueChange={setDraft} className="min-h-0 w-full flex-1 resize-none text-sm" />
        </Field>
        <div className="flex items-center gap-2">
          <span className="flex-1 text-xs text-ink-3">{saved ? 'Saved to Northwind Traders' : 'Not saved yet'}</span>
          <Btn variant="primary" size="sm" disabled={saved} onClick={onSave}>
            Save
          </Btn>
        </div>
      </div>
    )
  const rows: [IconName, string, string][] =
    id === 'history'
      ? [
          ['edit', 'Changed Type to Customer', 'Today 10:12'],
          ['mail', 'Email sent to Tomás Ortega', 'Yesterday'],
          ['task', 'Task completed: send price sheet', 'Dec 14'],
        ]
      : id === 'recent'
        ? [
            ['store', 'Northwind Traders', 'Account'],
            ['target', 'Northwind 2027 renewal', 'Opportunity'],
            ['user', 'Tomás Ortega', 'Contact'],
            ['receipt', 'Invoice 10482', 'Invoice'],
          ]
        : [
            ['phone', 'Tomás Ortega · missed', '09:40'],
            ['phone', 'Dev Patel · missed', '08:55'],
            ['phone', 'Priya Raman · 6 min', 'Yesterday'],
          ]
  return (
    <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
      {rows.map(([icon, text, meta]) => (
        <li key={text} className="flex h-10 items-center gap-2 px-3 text-sm">
          <I name={icon} className="text-ink-3" />
          <a href="#" onClick={prevent} className="min-w-0 flex-1 truncate text-accent hover:underline">
            {text}
          </a>
          <span className="shrink-0 text-xs text-ink-3">{meta}</span>
        </li>
      ))}
    </ul>
  )
}

export function SalesforceUtilityBar({ state }: { state?: string }) {
  return <Page key={state} initial={state === 'Open' ? 'notes' : null} />
}

function Page({ initial }: { initial: Util | null }) {
  const [open, setOpen] = useState<Util | null>(initial)
  const [popped, setPopped] = useState(false)
  const [draft, setDraft] = useState('Ask about cold chain volumes for Q1.\nThey may move the renewal to February.')
  const [saved, setSaved] = useState(false)
  const missed = 2

  const toggle = (id: Util) => {
    setPopped(false)
    setOpen((o) => (o === id ? null : id))
  }

  return (
    <div data-skin="salesforce" className="relative flex h-full flex-col overflow-hidden bg-paper text-ink">
      <nav aria-label="App" className="flex h-10 shrink-0 items-center gap-1 border-b border-line bg-surface px-3 text-sm">
        <I name="grid" className="text-ink-2" />
        <span className="me-3 font-semibold">Sales</span>
        {['Home', 'Accounts', 'Opportunities', 'Reports'].map((t) => (
          <a
            key={t}
            href="#"
            onClick={prevent}
            aria-current={t === 'Accounts' ? 'page' : undefined}
            data-active={t === 'Accounts' ? '' : undefined}
            className={cx(
              'h-10 items-center border-b-2 border-transparent px-2 text-ink-2 hover:text-ink data-active:border-accent data-active:font-semibold data-active:text-ink',
              t === 'Accounts' ? 'inline-flex' : 'hidden @md:inline-flex',
            )}
          >
            {t}
          </a>
        ))}
      </nav>

      <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
        <header className="flex items-center gap-3 rounded-(--radius) border border-line bg-surface p-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-accent text-(--accent-ink)">
            <I name="store" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink-3">Account</p>
            <h1 className="truncate text-base font-semibold">Northwind Traders</h1>
          </div>
          <span className="hidden @md:contents">
            <Btn size="sm" icon="plus">
              Follow
            </Btn>
          </span>
          <Btn size="sm">Edit</Btn>
        </header>
        <div className="grid gap-3 @3xl:grid-cols-2">
          <section aria-label="Details" className="rounded-(--radius) border border-line bg-surface p-3">
            <h2 className="mb-2 text-sm font-semibold">Details</h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {FIELDS.map(([k, v]) => (
                <div key={k} className="min-w-0 border-b border-line pb-1">
                  <dt className="text-xs text-ink-3">{k}</dt>
                  <dd className="truncate">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-label="Opportunities" className="rounded-(--radius) border border-line bg-surface p-3">
            <h2 className="mb-2 text-sm font-semibold">Opportunities (3)</h2>
            <ul className="divide-y divide-line text-sm">
              {OPPS.map(([n, stage, amt]) => (
                <li key={n} className="flex h-10 items-center gap-2">
                  <a href="#" onClick={prevent} className="min-w-0 flex-1 truncate text-accent hover:underline">
                    {n}
                  </a>
                  <span className="hidden text-xs text-ink-3 @md:inline">{stage}</span>
                  <span className="text-xs tabular-nums">{amt}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {popped && open && <div aria-hidden="true" className="absolute inset-0 z-20 bg-(--scrim)" />}
      <footer role="toolbar" aria-label="Utility bar" data-part="Tray bar" className="flex h-10 shrink-0 items-stretch border-t border-line-strong bg-surface px-1">
        {UTILS.map((u) => {
          const cue = u.id === 'notes' ? !saved : u.id === 'calls' ? missed > 0 : false
          return (
            <div key={u.id} className={cx('flex', !popped && '@2xl:relative')}>
              <Button
                data-part="Minimized item"
                aria-pressed={open === u.id}
                aria-expanded={open === u.id}
                onClick={() => toggle(u.id)}
                className="flex h-10 items-center gap-1.5 rounded-none border-0 border-t-2 border-transparent bg-transparent px-2 text-xs font-medium text-ink hover:bg-muted aria-pressed:border-accent aria-pressed:bg-accent-soft @md:px-3"
              >
                <I name={u.icon} size={14} className="text-ink-2" />
                {u.label}
                {cue && u.id === 'notes' && (
                  <span data-part="Status cue" className="size-2 rounded-full bg-accent">
                    <span className="sr-only">, unsaved note</span>
                  </span>
                )}
                {cue && u.id === 'calls' && (
                  <span data-part="Status cue" className="grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-xs leading-none text-(--accent-ink) tabular-nums">
                    {missed}
                    <span className="sr-only"> missed calls</span>
                  </span>
                )}
              </Button>
              {open === u.id && (
                <section
                  aria-label={u.label}
                  data-part="Docked panel"
                  className={cx(
                    'absolute z-30 flex flex-col overflow-hidden rounded-t-(--radius) border border-line-strong bg-surface shadow-(--shadow-pop)',
                    popped
                      ? 'inset-x-4 top-4 bottom-12 rounded-b-(--radius)'
                      : cx('inset-x-2 bottom-10 border-b-0 @2xl:inset-x-auto @2xl:start-0 @2xl:bottom-full @2xl:w-80', u.id === 'notes' ? 'h-64' : 'max-h-64'),
                  )}
                >
                  <header className="flex h-10 shrink-0 items-center gap-1 border-b border-line bg-muted ps-3 pe-1">
                    <I name={u.icon} size={14} className="text-ink-2" />
                    <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{u.label}</h2>
                    <IconBtn size="sm" label={popped ? 'Dock' : 'Pop out'} icon={popped ? 'arrowDown' : 'expand'} aria-pressed={popped} onClick={() => setPopped((p) => !p)} />
                    <IconBtn size="sm" label="Minimize" icon="minus" onClick={() => (setOpen(null), setPopped(false))} />
                  </header>
                  <Body id={u.id} draft={draft} setDraft={(v) => (setDraft(v), setSaved(false))} saved={saved} onSave={() => setSaved(true)} />
                </section>
              )}
            </div>
          )
        })}
      </footer>
    </div>
  )
}
