import { useState } from 'react'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Toggle } from '@ui-sdk/react/toggle'
import { Ava, Btn, I, IconBtn } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'

const COMMENTS = [
  { who: 'Jonas Weber', text: 'Can you confirm the launch date before Friday?', task: 'Q1 launch checklist', when: '2h', resolved: false, mine: true },
  { who: 'Priya Raman', text: 'Please review the new invoice layout.', task: 'Invoice PDF margins', when: 'Yesterday', resolved: false, mine: true },
  { who: 'Maya Chen', text: 'Swap the hero image for the winter one.', task: 'Pricing page copy', when: 'Dec 14', resolved: false, mine: false },
  { who: 'Sam Okafor', text: 'Can we reuse last quarter’s refund macro?', task: 'Refund policy wording', when: 'Dec 13', resolved: false, mine: true },
  { who: 'Grace Kim', text: 'Added the final open rates to the recap.', task: 'Holiday promo recap', when: 'Dec 12', resolved: false, mine: true },
  { who: 'Omar Haddad', text: 'Filters spec is ready for a second look.', task: 'Search filters spec', when: 'Dec 11', resolved: false, mine: true },
  { who: 'Aiko Tanaka', text: 'Numbers are in, ready to publish.', task: 'Weekly metrics review', when: 'Dec 9', resolved: true, mine: true },
]

const CAL = [
  { name: 'Work calendar', what: 'Meetings from your work email account' },
  { name: 'Personal calendar', what: 'Events from a personal account' },
]

// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupHome({ state = 'Not connected' }: { state?: string }) {
  return <ClickupHomeView key={state} state={state} />
}

function ClickupHomeView({ state }: { state: string }) {
  const [connected, setConnected] = useState<string[]>(state === 'Connected' ? ['Work calendar'] : [])
  const [tab, setTab] = useState('me')
  const [resolved, setResolved] = useState(false)
  const [rail, setRail] = useState('Home')
  const list = COMMENTS.filter((c) => (tab === 'me' ? c.mine : !c.mine) && c.resolved === resolved)
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard>
            <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
              <I name="checklist" size={16} />
              <h2 className="flex-1 text-sm font-semibold">My Tasks</h2>
              <Btn data-part="Manage cards" size="sm" variant="primary" icon="dashboard">
                Manage cards
              </Btn>
            </header>
            <div className="min-h-0 flex-1 overflow-auto">
              <div className="flex flex-col gap-3 p-3">
                <h3 data-part="Greeting" className="text-base font-semibold">
                  Good afternoon, Maya
                </h3>
                <div className="flex flex-col gap-3">
                  <section data-part="Agenda card" aria-labelledby="home-agenda" className="flex flex-col rounded-(--radius) border border-line bg-surface">
                    <header className="flex h-10 items-center gap-2 border-b border-line px-3">
                      <h3 id="home-agenda" className="flex-1 text-sm font-semibold">
                        Agenda
                      </h3>
                      <IconBtn size="sm" icon="more" label="Agenda card options" />
                    </header>
                    {connected.length ? (
                      <ul className="flex flex-col gap-1 p-3 text-sm">
                        {[
                          ['09:30', 'Marketing standup'],
                          ['11:00', 'Launch review with Jonas'],
                          ['15:00', 'Pricing page walkthrough'],
                        ].map(([t, n]) => (
                          <li key={t} className="flex items-center gap-3 rounded-(--radius-sm) px-2 py-1.5 hover:bg-muted">
                            <span className="w-12 text-xs text-ink-3 tabular-nums">{t}</span>
                            <span className="h-5 w-1 rounded-full bg-accent" aria-hidden />
                            {n}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex flex-col gap-3 p-4">
                        <p className="text-sm text-ink-2">Connect a calendar to see today’s meetings next to your tasks.</p>
                        <ul data-part="Connect calendar" className="rounded-(--radius-sm) border border-line">
                          {CAL.map((c) => (
                            <li key={c.name} className="flex items-center gap-3 border-b border-line px-3 py-2 last:border-b-0">
                              <I name="calendar" size={16} className="text-ink-3" />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm">{c.name}</p>
                                <p className="truncate text-xs text-ink-3">{c.what}</p>
                              </div>
                              <Btn size="sm" onClick={() => setConnected([...connected, c.name])}>
                                Connect
                              </Btn>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                  <section data-part="Comments card" aria-labelledby="home-comments" className="flex flex-col rounded-(--radius) border border-line bg-surface">
                    <header className="flex h-10 items-center gap-2 border-b border-line px-3">
                      <h3 id="home-comments" className="flex-1 text-sm font-semibold">
                        Assigned comments
                      </h3>
                      <IconBtn size="sm" icon="more" label="Comments card options" />
                    </header>
                    <div className="flex flex-wrap items-center gap-2 px-3 pt-2">
                      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
                        <TabsList aria-label="Comments assigned" className="flex gap-1 border-0">
                          {[
                            ['me', 'To me'],
                            ['others', 'By me'],
                          ].map(([v, l]) => (
                            <TabsTab
                              key={v}
                              value={v}
                              className="h-7 rounded-(--radius-sm) border-0 px-2 text-xs data-selected:bg-muted data-selected:font-semibold"
                            >
                              {l}
                            </TabsTab>
                          ))}
                        </TabsList>
                      </Tabs>
                      <span className="flex-1" />
                      <Toggle
                        pressed={resolved}
                        onPressedChange={setResolved}
                        className="h-7 rounded-full border border-line px-2.5 text-xs data-pressed:border-accent data-pressed:bg-accent-soft"
                      >
                        Resolved
                      </Toggle>
                      <Btn size="sm" variant="ghost" icon="calendar">Last 90 days</Btn>
                    </div>
                    <ul className="flex flex-col p-2">
                      {list.length === 0 && <li className="p-3 text-xs text-ink-3">No comments here.</li>}
                      {list.map((c) => (
                        <li key={c.text} className="flex gap-2 rounded-(--radius-sm) px-2 py-2 hover:bg-muted">
                          <Ava name={c.who} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm">{c.text}</p>
                            <p className="truncate text-xs text-ink-3">
                              {c.task} · {c.when}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            </div>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
