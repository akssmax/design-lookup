/**
 * Pattern as seen in Salesforce Agentforce: New Agent on the Agents tab starts from a template card. The template
 * pre-fills subagents you can remove, and a preview with sample data comes before Activate.
 */
import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Badge, Btn, I, IconBtn, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/salesforce.css'

type Sub = { name: string; line: string }
type Template = { id: string; name: string; line: string; icon: IconName; subs: Sub[]; ask: string; reply: string }

const TEMPLATES: Template[] = [
  {
    id: 'service',
    name: 'Service agent',
    line: 'Answers order and account questions for customers.',
    icon: 'headphones',
    subs: [
      { name: 'Order lookup', line: 'Finds an order and its delivery date.' },
      { name: 'Returns and refunds', line: 'Starts a return within the 30-day policy.' },
      { name: 'Account updates', line: 'Changes address, phone or email.' },
      { name: 'Hand off to a person', line: 'Passes the chat to the support queue.' },
    ],
    ask: 'Where is order 10482? It was due yesterday.',
    reply: 'It left the warehouse on Dec 15 and arrives Dec 19. Want tracking updates by text?',
  },
  {
    id: 'coach',
    name: 'Sales coach',
    line: 'Role-plays pitches with reps and scores them.',
    icon: 'target',
    subs: [
      { name: 'Pitch practice', line: 'Plays the buyer for a chosen opportunity.' },
      { name: 'Objection handling', line: 'Pushes back on price and timing.' },
      { name: 'Call scoring', line: 'Scores the pitch and lists two fixes.' },
    ],
    ask: 'Practise my pitch for the Northwind Traders renewal.',
    reply: 'I’m their buyer. Our budget is flat next year, so why should we renew at the new price?',
  },
  {
    id: 'sdr',
    name: 'Lead replies',
    line: 'Answers inbound leads and books first meetings.',
    icon: 'mail',
    subs: [
      { name: 'Qualify the lead', line: 'Checks size, region and need.' },
      { name: 'Book a meeting', line: 'Offers times from the owner’s calendar.' },
      { name: 'Follow-up emails', line: 'Nudges twice if there is no reply.' },
    ],
    ask: 'Hi, we have 40 stores and want a demo next week.',
    reply: 'Happy to help. Priya can show you around on Tuesday at 10:00 or Wednesday at 14:00. Which suits you?',
  },
  {
    id: 'custom',
    name: 'Custom agent',
    line: 'Describe the job in your own words.',
    icon: 'sparkle',
    subs: [{ name: 'General questions', line: 'Answers from your knowledge articles.' }],
    ask: 'What are your opening hours over the holidays?',
    reply: 'We’re open 9:00–17:00 every day except Dec 25 and Jan 1.',
  },
]

const STEPS = ['Template', 'Review', 'Preview'] as const
type Step = 'list' | (typeof STEPS)[number]

const AGENTS = [
  { name: 'Northwind Order Help', kind: 'Service agent', on: true },
  { name: 'Renewal Coach', kind: 'Sales coach', on: false },
]

function Path({ step }: { step: Step }) {
  const at = STEPS.indexOf(step as (typeof STEPS)[number])
  return (
    <ol aria-label={`Step ${at + 1} of ${STEPS.length}`} className="grid shrink-0 grid-cols-3 gap-1 px-4 pb-3">
      {STEPS.map((s, k) => (
        <li
          key={s}
          aria-current={k === at ? 'step' : undefined}
          className={cx(
            'flex h-8 items-center justify-center gap-1.5 rounded-full text-xs font-semibold',
            k === at ? 'bg-accent text-(--accent-ink)' : k < at ? 'bg-accent-soft text-ink' : 'bg-muted text-ink-2',
          )}
        >
          {k < at && <I name="check" size={14} aria-label="Done" />}
          {s}
        </li>
      ))}
    </ol>
  )
}

export function SalesforceAgentTemplates() {
  const [step, setStep] = useState<Step>('Template')
  const [tpl, setTpl] = useState<Template>(TEMPLATES[0])
  const [name, setName] = useState('')
  const [subs, setSubs] = useState<Sub[]>([])
  const [about, setAbout] = useState('')
  const [agents, setAgents] = useState(AGENTS)
  const [done, setDone] = useState<string | null>(null)

  const choose = (t: Template) => {
    setTpl(t)
    setName(`Northwind ${t.name}`)
    setSubs(t.subs)
    setAbout('')
    setStep('Review')
  }
  const activate = () => {
    setAgents((a) => [{ name: name || tpl.name, kind: tpl.name, on: true }, ...a])
    setDone(name || tpl.name)
    setStep('list')
  }
  const canPreview = subs.length > 0 && (tpl.id !== 'custom' || about.trim().length > 0)

  return (
    <div data-skin="salesforce" className="relative flex h-full flex-col overflow-hidden bg-paper text-ink">
      <nav aria-label="App" className="flex h-10 shrink-0 items-center gap-1 border-b border-line bg-surface px-3 text-sm">
        <I name="grid" className="text-ink-2" />
        <span className="me-3 font-semibold">Service</span>
        {['Home', 'Agents', 'Accounts', 'Reports'].map((t) => (
          <a
            key={t}
            href="#"
            onClick={prevent}
            aria-current={t === 'Agents' ? 'page' : undefined}
            data-active={t === 'Agents' ? '' : undefined}
            className={cx(
              'h-10 items-center border-b-2 px-2 text-ink-2 hover:text-ink data-active:border-accent data-active:font-semibold data-active:text-ink',
              t === 'Agents' ? 'inline-flex' : 'hidden border-transparent @md:inline-flex',
            )}
          >
            {t}
          </a>
        ))}
      </nav>

      <div className="flex min-h-0 flex-1 flex-col p-3">
        <section aria-label="Agents" className="flex min-h-0 flex-1 flex-col rounded-(--radius) border border-line bg-surface">
          <header className="flex shrink-0 items-center gap-3 p-4">
            <span className="grid size-8 place-items-center rounded-(--radius-sm) bg-accent text-(--accent-ink)">
              <I name="bot" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-3">Agents</p>
              <h1 className="truncate text-base font-semibold">{step === 'list' ? 'All agents' : step === 'Template' ? 'New agent' : name || tpl.name}</h1>
            </div>
            {step === 'list' && (
              <Btn variant="primary" onClick={() => setStep('Template')}>
                New Agent
              </Btn>
            )}
          </header>

          {step !== 'list' && <Path step={step} />}

          <div className="min-h-0 flex-1 overflow-auto border-t border-line p-4">
            {step === 'list' && (
              <div className="flex flex-col gap-3">
                {done && (
                  <p role="status" className="flex items-center gap-2 rounded-(--radius-sm) bg-accent-soft px-3 py-2 text-sm text-ink">
                    <I name="checkCircle" />
                    {done} is active.
                  </p>
                )}
                <ul className="divide-y divide-line rounded-(--radius-sm) border border-line">
                  {agents.map((a) => (
                    <li key={a.name} className="flex h-10 items-center gap-3 px-3 text-sm">
                      <a href="#" onClick={prevent} className="min-w-0 flex-1 truncate font-medium text-accent hover:underline">
                        {a.name}
                      </a>
                      <span className="hidden text-xs text-ink-3 @md:inline">{a.kind}</span>
                      <Badge tone={a.on ? 'soft' : 'outline'} icon={a.on ? 'checkCircle' : 'circleDashed'}>
                        {a.on ? 'Active' : 'Draft'}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step === 'Template' && (
              <div className="grid gap-3 @lg:grid-cols-2 @3xl:grid-cols-4">
                {TEMPLATES.map((t) => (
                  <Button
                    key={t.id}
                    data-part="Template card"
                    onClick={() => choose(t)}
                    className="flex h-auto flex-col items-start justify-start gap-2 whitespace-normal rounded-(--radius) border border-line bg-surface p-3 text-start font-normal text-ink hover:border-accent hover:bg-surface"
                  >
                    <span className="flex w-full items-center gap-2">
                      <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-accent-soft text-ink">
                        <I name={t.icon} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{t.name}</span>
                    </span>
                    <span className="text-xs text-ink-2">{t.line}</span>
                    <span className="mt-auto text-xs text-ink-3">{t.id === 'custom' ? 'Start from a description' : `${t.subs.length} subagents included`}</span>
                  </Button>
                ))}
              </div>
            )}

            {step === 'Review' && (
              <div className="flex flex-col gap-4">
                <Field className="flex flex-col gap-1.5">
                  <FieldLabel className="text-xs font-medium text-ink-2">Agent name</FieldLabel>
                  <Input value={name} onValueChange={setName} className="h-8 w-full max-w-sm text-sm" />
                </Field>
                {tpl.id === 'custom' && (
                  <Field className="flex flex-col gap-1.5">
                    <FieldLabel className="text-xs font-medium text-ink-2">What should it do?</FieldLabel>
                    <Textarea value={about} onValueChange={setAbout} rows={2} placeholder="e.g. Answer store-hours and delivery questions from our help articles" className="w-full text-sm" />
                  </Field>
                )}
                <section aria-label="Subagents" className="flex flex-col gap-2">
                  <h2 className="text-xs font-semibold text-ink-2">Subagents ({subs.length})</h2>
                  {subs.length === 0 ? (
                    <p className="text-sm text-ink-3">No subagents left. Go back to start again from the template.</p>
                  ) : (
                    <ul className="grid gap-2 @xl:grid-cols-2">
                      {subs.map((s) => (
                        <li key={s.name} className="flex items-center gap-2 rounded-(--radius-sm) border border-line py-1.5 ps-3 pe-1">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{s.name}</p>
                            <p className="truncate text-xs text-ink-3">{s.line}</p>
                          </div>
                          <IconBtn size="sm" label={`Remove ${s.name}`} icon="x" onClick={() => setSubs((all) => all.filter((x) => x !== s))} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            )}

            {step === 'Preview' && (
              <div className="mx-auto flex max-w-xl flex-col gap-3">
                <p className="flex items-center gap-2 text-xs text-ink-3">
                  <I name="eye" size={14} />
                  Sample data only. Nothing is sent to customers.
                </p>
                <p className="ms-auto max-w-sm rounded-(--radius) bg-muted px-3 py-2 text-sm text-ink">{tpl.ask}</p>
                <div className="flex max-w-sm flex-col gap-1">
                  <p className="rounded-(--radius) border border-line px-3 py-2 text-sm text-ink">{tpl.reply}</p>
                  <p className="text-xs text-ink-3">Handled by {subs[0]?.name}</p>
                </div>
              </div>
            )}
          </div>

          {step !== 'list' && (
            <footer className="flex shrink-0 items-center gap-2 border-t border-line px-4 py-2.5">
              <Btn variant="ghost" onClick={() => setStep('list')}>
                Cancel
              </Btn>
              <span className="flex-1" />
              {step !== 'Template' && <Btn onClick={() => setStep(step === 'Preview' ? 'Review' : 'Template')}>Back</Btn>}
              {step === 'Review' && (
                <Btn variant="primary" disabled={!canPreview} onClick={() => setStep('Preview')}>
                  Preview with sample data
                </Btn>
              )}
              {step === 'Preview' && (
                <Btn variant="primary" onClick={activate}>
                  Activate
                </Btn>
              )}
            </footer>
          )}
        </section>
      </div>
    </div>
  )
}
