/**
 * Pattern as seen in Zapier: "New agent" opens one dialog with two ways in. Write instructions in plain words, or pick a
 * template card; a template pre-fills the instructions and lists the apps it needs. Everything stays editable.
 */
import { useState } from 'react'
import { DialogTrigger } from '@ui-sdk/react/dialog'
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Textarea } from '@ui-sdk/react/textarea'
import { Badge, Btn, I, IconBtn, btn } from '../_kit'
import type { IconName } from '../_kit'
import { AgentCard } from '../components/AgentCard'
import { CancelButton, DialogBody, DialogFooter, DialogHeader, Modal, useDialog } from '../components/Dialog'

type App = { name: string; icon: IconName }
const APPS: Record<string, App> = {
  mail: { name: 'Email', icon: 'mail' },
  calendar: { name: 'Calendar', icon: 'calendar' },
  chat: { name: 'Team chat', icon: 'messages' },
  crm: { name: 'CRM', icon: 'database' },
  sheet: { name: 'Spreadsheet', icon: 'table' },
  docs: { name: 'Docs', icon: 'doc' },
}

const TEMPLATES: { name: string; line: string; icon: IconName; apps: string[]; prompt: string }[] = [
  {
    name: 'Lead follow-up',
    line: 'Emails new leads within the hour and logs it.',
    icon: 'target',
    apps: ['mail', 'crm'],
    prompt: 'When a new lead lands in the CRM, send a short, friendly email from me within an hour.\nMention what they asked about and offer two times to talk.\nLog the email on the lead record.',
  },
  {
    name: 'Meeting prep',
    line: 'Sends a one-page brief before outside meetings.',
    icon: 'calendar',
    apps: ['calendar', 'mail', 'docs'],
    prompt: 'Thirty minutes before any meeting with people outside Northwind, write a one-page brief.\nInclude who is coming, our last three emails with them and open questions.\nEmail it to me.',
  },
  {
    name: 'Ticket triage',
    line: 'Sorts new tickets and flags urgent ones in chat.',
    icon: 'triage',
    apps: ['sheet', 'chat'],
    prompt: 'Read each new row in the Support tickets sheet.\nSet its category and urgency.\nPost anything urgent to the #support channel with a one-line summary.',
  },
]

const AGENTS = [
  { name: 'Invoice chaser', apps: 'Email, Spreadsheet', on: true },
  { name: 'Weekly sales digest', apps: 'CRM, Team chat', on: true },
  { name: 'Onboarding welcome', apps: 'Email', on: false },
]

export function ZapierAgentTemplates({ state }: { state?: string }) {
  const dialog = useDialog(state !== 'Closed')
  const [agents, setAgents] = useState(AGENTS)
  const [picked, setPicked] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')
  const [apps, setApps] = useState<string[]>([])
  const [linked, setLinked] = useState<string[]>([])

  const pick = (t: (typeof TEMPLATES)[number]) => {
    setPicked(t.name)
    setPrompt(t.prompt)
    setApps(t.apps)
  }
  const create = () => {
    setAgents((a) => [{ name: picked ?? 'New agent', apps: apps.map((k) => APPS[k].name).join(', ') || 'No apps yet', on: true }, ...a])
    setPicked(null)
    setPrompt('')
    setApps([])
    dialog.setOpen(false)
  }

  return (
    <div className="relative h-full overflow-hidden">
      <Modal
        state={dialog}
        size="lg"
        page={
          <div className="flex h-full min-h-0 flex-col bg-surface">
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
              <h2 className="text-sm font-semibold text-ink">Agents</h2>
              <span className="text-xs text-ink-3">Northwind</span>
              <span className="flex-1" />
              <DialogTrigger className={btn('primary', 'sm')}>
                <I name="plus" size={14} />
                New agent
              </DialogTrigger>
            </div>
            <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
              {agents.map((a) => (
                <li key={a.name} className="flex h-10 items-center gap-3 px-4 text-sm">
                  <I name="bot" className="text-ink-3" />
                  <span className="min-w-0 flex-1 truncate text-ink">{a.name}</span>
                  <span className="hidden truncate text-xs text-ink-3 @md:inline">{a.apps}</span>
                  <Badge tone={a.on ? 'soft' : 'outline'} icon={a.on ? 'checkCircle' : 'pause'}>
                    {a.on ? 'On' : 'Paused'}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <DialogHeader title="New agent" description="Say what it should do, or start from a template. You can change everything later." />
        <DialogBody>
          <Field className="flex flex-col gap-1.5">
            <FieldLabel className="text-xs font-medium text-ink-2">Instructions</FieldLabel>
            <Textarea
              data-part="Delegate prompt"
              rows={4}
              value={prompt}
              onValueChange={setPrompt}
              placeholder="e.g. Every Monday, email me a summary of last week's new leads"
              className="w-full text-sm"
            />
            {apps.length > 0 && <FieldDescription className="text-xs text-ink-2">From the “{picked}” template. Edit anything.</FieldDescription>}
          </Field>
          {apps.length > 0 && (
            <section aria-label="Apps to connect" className="flex flex-col gap-1.5">
              <h3 className="text-xs font-medium text-ink-2">Apps to connect</h3>
              <ul className="flex flex-wrap gap-2">
                {apps.map((k) => {
                  const app = APPS[k]
                  const ok = linked.includes(k)
                  return (
                    <li key={k} className="flex h-8 items-center gap-1.5 rounded-(--radius-sm) border border-line ps-2 text-sm text-ink">
                      <I name={app.icon} size={14} className="text-ink-2" />
                      {app.name}
                      {ok ? (
                        <Badge tone="soft" icon="check">
                          Connected
                        </Badge>
                      ) : (
                        <Btn size="sm" variant="ghost" className="h-6" onClick={() => setLinked((l) => [...l, k])}>
                          Connect
                        </Btn>
                      )}
                      <IconBtn size="sm" label={`Remove ${app.name}`} icon="x" onClick={() => setApps((a) => a.filter((x) => x !== k))} />
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
          <section aria-label="Templates" className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-ink-2">Or start from a template</h3>
            <div className="grid gap-2 @lg:grid-cols-3">
              {TEMPLATES.map((t) => (
                <AgentCard
                  key={t.name}
                  name={t.name}
                  description={t.line}
                  icon={t.icon}
                  action={picked === t.name ? 'In use' : 'Use'}
                  onAction={() => pick(t)}
                  className={picked === t.name ? 'border-accent' : undefined}
                  footer={
                    <span className="flex items-center gap-1 text-ink-2" aria-label={`Needs ${t.apps.map((k) => APPS[k].name).join(', ')}`} role="img">
                      {t.apps.map((k) => (
                        <span key={k} className="grid size-6 place-items-center rounded-(--radius-sm) bg-muted">
                          <I name={APPS[k].icon} size={14} />
                        </span>
                      ))}
                    </span>
                  }
                />
              ))}
            </div>
          </section>
        </DialogBody>
        <DialogFooter>
          <CancelButton />
          <Btn variant="primary" disabled={!prompt.trim()} onClick={create}>
            Create agent
          </Btn>
        </DialogFooter>
      </Modal>
    </div>
  )
}
