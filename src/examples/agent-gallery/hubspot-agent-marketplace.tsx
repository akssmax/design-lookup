/**
 * Pattern as seen in HubSpot: a marketplace of pre-built agents. A card opens its listing page with the builder,
 * what it does, the tools it uses, ratings and the credit price, all before the one "Add agent" button.
 */
import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Ava, Badge, Btn, I, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'

type Agent = {
  id: string
  name: string
  builder: string
  line: string
  icon: IconName
  credits: string
  monthly: string
  rating: number
  reviews: number
  features: string[]
  tools: [string, IconName][]
  quotes: [string, string][]
}

const AGENTS: Agent[] = [
  {
    id: 'prospect',
    name: 'Prospect researcher',
    builder: 'Northwind Labs',
    line: 'Researches target accounts and drafts first emails.',
    icon: 'search',
    credits: '5 credits per contact',
    monthly: 'About 250 credits a month for 50 contacts',
    rating: 4.6,
    reviews: 128,
    features: ['Reads company news and recent hires', 'Drafts a first email in your tone', 'Saves findings on the contact record'],
    tools: [
      ['CRM records', 'database'],
      ['Email', 'mail'],
      ['Web search', 'globe'],
    ],
    quotes: [
      ['Maya Chen', 'Cut our research time per account in half.'],
      ['Tomás Ortega', 'Drafts need a light edit, but the facts are right.'],
    ],
  },
  {
    id: 'replies',
    name: 'Help chat replies',
    builder: 'Tidewater Apps',
    line: 'Answers chat questions from your help articles.',
    icon: 'chat',
    credits: '2 credits per conversation',
    monthly: 'About 600 credits a month for 300 chats',
    rating: 4.4,
    reviews: 86,
    features: ['Answers only from your published articles', 'Hands off to a person when unsure', 'Tags each chat by topic'],
    tools: [
      ['Help articles', 'book'],
      ['Live chat', 'messages'],
    ],
    quotes: [
      ['Sam Okafor', 'Handles most shipping questions on its own.'],
      ['Priya Raman', 'Easy hand-off when it gets stuck.'],
    ],
  },
  {
    id: 'notes',
    name: 'Call notes',
    builder: 'Acme Studio',
    line: 'Turns call recordings into notes and next steps.',
    icon: 'mic',
    credits: '3 credits per call',
    monthly: 'About 180 credits a month for 60 calls',
    rating: 4.7,
    reviews: 203,
    features: ['Summarises each call in five lines', 'Creates follow-up tasks for the owner', 'Logs notes on the deal'],
    tools: [
      ['Call recordings', 'waveform'],
      ['Tasks', 'task'],
      ['Deals', 'target'],
    ],
    quotes: [
      ['Dev Patel', 'Next steps are the best part.'],
      ['Maya Chen', 'Notes land on the deal before I hang up.'],
    ],
  },
  {
    id: 'cleanup',
    name: 'Contact cleanup',
    builder: 'Northwind Labs',
    line: 'Merges duplicates and fills missing fields.',
    icon: 'users',
    credits: '1 credit per 10 records',
    monthly: 'About 100 credits a month for 1,000 records',
    rating: 4.2,
    reviews: 54,
    features: ['Finds likely duplicates by name and email', 'Fills job title and company size', 'Asks before merging'],
    tools: [
      ['CRM records', 'database'],
      ['Web search', 'globe'],
    ],
    quotes: [
      ['Aiko Tanaka', 'Found 300 duplicates in our first run.'],
      ['Jonas Weber', 'The ask-before-merge step saved us twice.'],
    ],
  },
  {
    id: 'social',
    name: 'Social post writer',
    builder: 'Lumen Works',
    line: 'Writes posts from your latest blog articles.',
    icon: 'megaphone',
    credits: '4 credits per post',
    monthly: 'About 80 credits a month for 20 posts',
    rating: 4.1,
    reviews: 37,
    features: ['Writes three versions per article', 'Suggests a time to post', 'Queues posts for approval'],
    tools: [
      ['Blog', 'doc'],
      ['Social accounts', 'globe'],
    ],
    quotes: [
      ['Priya Raman', 'Good first drafts, we pick one and tweak.'],
      ['Sam Okafor', 'Saves an hour a week.'],
    ],
  },
]

function Stars({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-2">
      <I name="star" size={14} aria-label={`Rated ${value} out of 5`} />
      <span aria-hidden="true" className="font-semibold text-ink tabular-nums">
        {value}
      </span>
      {count != null && <span className="tabular-nums">({count} reviews)</span>}
    </span>
  )
}

export function HubspotAgentMarketplace() {
  const [sel, setSel] = useState<string | null>(AGENTS[0].id)
  const [added, setAdded] = useState<string[]>([])
  const [q, setQ] = useState('')
  const shown = AGENTS.filter((a) => `${a.name} ${a.line} ${a.builder}`.toLowerCase().includes(q.toLowerCase()))
  const agent = AGENTS.find((a) => a.id === sel)
  const isAdded = agent ? added.includes(agent.id) : false

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-paper text-ink">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-surface px-4">
        <I name="store" className="text-ink-2" />
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold">Agent marketplace</h1>
        <label className="relative flex items-center">
          <span className="sr-only">Search agents</span>
          <I name="search" size={14} className="pointer-events-none absolute start-2 text-ink-3" />
          <Input value={q} onValueChange={setQ} placeholder="Search agents" className="h-8 w-36 ps-8 text-sm @md:w-56" />
        </label>
      </header>

      <div className="flex min-h-0 flex-1">
        <ul
          aria-label="Agents"
          className={cx('min-h-0 content-start gap-2 overflow-auto', agent ? 'hidden w-80 shrink-0 flex-col border-e border-line p-3 @3xl:flex' : 'grid flex-1 p-4 @lg:grid-cols-2 @3xl:grid-cols-3')}
        >
          {shown.map((a) => (
            <li key={a.id}>
              <Button
                data-part="Template card"
                aria-pressed={sel === a.id}
                onClick={() => setSel(a.id)}
                className="flex h-auto w-full items-start justify-start gap-3 whitespace-normal rounded-(--radius) border border-line bg-surface p-3 text-start font-normal text-ink hover:bg-muted aria-pressed:border-accent aria-pressed:bg-accent-soft"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-(--radius-sm) border border-line bg-paper text-ink-2">
                  <I name={a.icon} size={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-sm font-semibold">{a.name}</span>
                  <span className="truncate text-xs text-ink-2">by {a.builder}</span>
                  <span className="line-clamp-1 text-xs text-ink-2">{a.line}</span>
                  <span className="mt-1 flex items-center gap-2">
                    <Badge tone="outline" icon="wallet">
                      {a.credits}
                    </Badge>
                    {added.includes(a.id) && (
                      <Badge tone="strong" icon="check">
                        Added
                      </Badge>
                    )}
                  </span>
                </span>
              </Button>
            </li>
          ))}
          {shown.length === 0 && <li className="p-3 text-sm text-ink-3">No agents match “{q}”.</li>}
        </ul>

        {agent && (
          <article data-part="Listing page" aria-label={agent.name} className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-auto bg-surface p-4">
            <Btn size="sm" variant="ghost" icon="chevronLeft" className="self-start" onClick={() => setSel(null)}>
              All agents
            </Btn>
            <header className="flex items-start gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-(--radius) border border-line bg-paper text-ink-2">
                <I name={agent.icon} size={24} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold">{agent.name}</h2>
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-ink-2">
                  by {agent.builder}
                  <Badge tone="neutral" icon="shield">
                    Verified builder
                  </Badge>
                </p>
                <Stars value={agent.rating} count={agent.reviews} />
              </div>
            </header>

            <div className="flex flex-col gap-4 @5xl:flex-row-reverse @5xl:items-start">
              <aside aria-label="Pricing" className="flex flex-col gap-2 rounded-(--radius) border border-line p-3 @5xl:w-64 @5xl:shrink-0">
                <p className="text-sm font-semibold">{agent.credits}</p>
                <p className="text-xs text-ink-2">{agent.monthly}. Credits come from your plan’s monthly pool.</p>
                <Btn variant="primary" disabled={isAdded} icon={isAdded ? 'check' : 'plus'} onClick={() => setAdded((a) => [...a, agent.id])}>
                  {isAdded ? 'Added' : 'Add agent'}
                </Btn>
                {isAdded && (
                  <p role="status" className="text-xs text-ink-2">
                    Added to My agents. Its instructions are yours to change.{' '}
                    <a href="#" onClick={prevent} className="font-medium text-ink underline">
                      Edit instructions
                    </a>
                  </p>
                )}
              </aside>

              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <section className="flex flex-col gap-2">
                  <h3 className="text-xs font-semibold text-ink-2">What it does</h3>
                  <ul className="flex flex-col gap-1.5 text-sm">
                    {agent.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <I name="checkCircle" size={16} className="mt-0.5 text-ink-2" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="flex flex-col gap-2">
                  <h3 className="text-xs font-semibold text-ink-2">Tools it uses</h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {agent.tools.map(([t, icon]) => (
                      <li key={t}>
                        <Badge tone="neutral" icon={icon}>
                          {t}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="flex flex-col gap-2">
                  <h3 className="text-xs font-semibold text-ink-2">Reviews</h3>
                  <ul className="flex flex-col gap-2">
                    {agent.quotes.map(([who, text]) => (
                      <li key={who} className="flex items-start gap-2 text-sm">
                        <Ava name={who} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold">{who}</p>
                          <p className="text-ink-2">{text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  )
}
