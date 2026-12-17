import { useState } from 'react'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Badge, Btn, I } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar, RAIL_BOTTOM } from '../components/clickup'

const HOW: [IconName, string, string][] = [
  ['zap', 'Early access', 'New features land here weeks before release.'],
  ['eye', 'Only for you', 'Experiments change your view, not your team’s.'],
  ['refresh', 'Switch off any time', 'Turn one off and things go back as they were.'],
  ['message', 'Shape what ships', 'Each experiment has a short feedback form.'],
]

const EXPERIMENTS: { id: string; icon: IconName; name: string; what: string; tag: string; on: boolean }[] = [
  { id: 'split', icon: 'sidebar', name: 'Split task view', what: 'Open a task beside the list instead of over it.', tag: 'New', on: true },
  { id: 'agenda', icon: 'calendar', name: 'Agenda in Home', what: 'Show today’s meetings above My tasks.', tag: 'Beta', on: false },
  { id: 'voice', icon: 'mic', name: 'Talk to text in comments', what: 'Dictate a comment and edit the transcript.', tag: 'Beta', on: false },
  { id: 'dense', icon: 'list', name: 'Compact list rows', what: 'Fit about 30% more tasks on screen.', tag: 'Alpha', on: false },
]

// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupLabs({ state = 'Joined' }: { state?: string }) {
  return <ClickupLabsView key={state} state={state} />
}

function ClickupLabsView({ state }: { state: string }) {
  const [joined, setJoined] = useState(state === 'Joined')
  const [on, setOn] = useState(() => Object.fromEntries(EXPERIMENTS.map((e) => [e.id, e.on])))
  const active = EXPERIMENTS.filter((e) => on[e.id]).length
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active="Labs" onSelect={() => {}} bottom={[{ label: 'Labs', icon: 'target' }, ...RAIL_BOTTOM]} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard className="overflow-auto">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4">
              <section
                data-part="Labs hero"
                className="flex flex-col gap-3 rounded-(--radius) border border-line bg-accent-soft p-5 @md:flex-row @md:items-center"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-(--radius) bg-surface">
                  <I name="zap" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold">Labs</h2>
                  <p className="text-sm text-ink-2">Try experimental features in Northwind before they ship to everyone.</p>
                </div>
                {joined ? (
                  <Btn size="sm" variant="ghost" onClick={() => setJoined(false)}>
                    Leave Labs
                  </Btn>
                ) : (
                  <Btn variant="primary" onClick={() => setJoined(true)}>
                    Join Labs
                  </Btn>
                )}
              </section>
              <section data-part="How it works" aria-labelledby="labs-how" className="flex flex-col gap-2">
                <h3 id="labs-how" className="text-sm font-semibold">
                  How Labs works
                </h3>
                <ul className="grid grid-cols-1 gap-2 @sm:grid-cols-2 @xl:grid-cols-4">
                  {HOW.map(([icon, t, d]) => (
                    <li key={t} className="flex flex-col gap-1 rounded-(--radius) border border-line bg-surface p-3">
                      <I name={icon} size={16} />
                      <p className="text-sm font-medium">{t}</p>
                      <p className="text-xs text-ink-3">{d}</p>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="labs-exp" className="flex flex-col gap-2">
                <h3 id="labs-exp" className="flex items-center gap-2 text-sm font-semibold">
                  Experiments <span className="font-normal text-ink-3">{joined ? `${active} on` : 'Join Labs to turn these on'}</span>
                </h3>
                <ul className="rounded-(--radius) border border-line bg-surface">
                  {EXPERIMENTS.map((e) => (
                    <li key={e.id} data-part="Experiment row" className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
                      <I name={e.icon} size={16} className="shrink-0 text-ink-3" />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-2 text-sm font-medium">
                          {e.name}
                          <Badge tone="outline">{e.tag}</Badge>
                        </p>
                        <p className="text-xs text-ink-3">{e.what}</p>
                      </div>
                      <Switch
                        data-part="Opt-in toggle"
                        aria-label={e.name}
                        disabled={!joined}
                        checked={joined && on[e.id]}
                        onCheckedChange={(v) => setOn({ ...on, [e.id]: v })}
                      >
                        <SwitchThumb />
                      </Switch>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
