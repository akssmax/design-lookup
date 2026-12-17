/**
 * Pattern as seen in ClickUp: a plain-language Delegate prompt tops the agent catalogue; department chips filter the
 * template cards; top agents show runs, value and time saved with a 7-day activity grid.
 */
import { useState } from 'react'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import type { IconName } from '../_kit'
import { AgentCard } from '../components/AgentCard'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame } from '../components/clickup'

const CATS = ['All', 'Projects', 'Marketing', 'Support', 'Personal', 'Certified']
const TEMPLATES: { name: string; line: string; icon: IconName; cat: string }[] = [
  { name: 'Weekly status writer', line: 'Posts a Friday summary of every List you follow.', icon: 'note', cat: 'Projects' },
  { name: 'Triage new requests', line: 'Tags, prioritises and assigns incoming tasks.', icon: 'triage', cat: 'Support' },
  { name: 'Launch checklist', line: 'Builds a checklist from a brief and chases owners.', icon: 'checklist', cat: 'Marketing' },
  { name: 'Standup notes', line: 'Collects updates in a channel each morning.', icon: 'messages', cat: 'Projects' },
  { name: 'Inbox zero helper', line: 'Sorts your inbox and drafts quick replies.', icon: 'inbox', cat: 'Personal' },
  { name: 'Refund checker', line: 'Checks refund requests against the policy Doc.', icon: 'receipt', cat: 'Support' },
]
const TOP = [
  {
    name: 'Weekly status writer',
    icon: 'note' as IconName,
    stats: [
      ['Runs', '128'],
      ['Value', '$2.1k'],
      ['Saved', '16h'],
    ],
    days: [0, 1, 2, 2, 3, 3, 1],
  },
  {
    name: 'Triage new requests',
    icon: 'triage' as IconName,
    stats: [
      ['Runs', '412'],
      ['Value', '$5.4k'],
      ['Saved', '41h'],
    ],
    days: [1, 3, 3, 2, 3, 2, 0],
  },
]

export function ClickupAgentGallery() {
  const [cat, setCat] = useState('All')
  const shown = TEMPLATES.filter((t) => cat === 'All' || t.cat === cat)
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4">
          <section aria-label="Delegate" className="mx-auto flex w-full max-w-2xl flex-col gap-2">
            <h1 className="text-lg font-semibold">Delegate to an agent</h1>
            <AiComposer data-part="Delegate prompt" size="panel" placeholder="Describe the job, e.g. “every Friday, summarise what shipped”" models={[]} mic={false} />
          </section>
          <ToggleGroup aria-label="Category" data-part="Category chips" value={[cat]} onValueChange={(v) => setCat(v[0] ?? 'All')} deselectable={false} className="flex flex-wrap gap-1.5">
            {CATS.map((c) => (
              <Toggle
                key={c}
                value={c}
                className="h-7 rounded-full border border-line bg-surface px-3 text-xs font-medium text-ink-2 hover:bg-muted data-pressed:border-transparent data-pressed:bg-ink data-pressed:text-paper"
              >
                {c}
              </Toggle>
            ))}
          </ToggleGroup>
          <div className="grid gap-2 @md:grid-cols-2 @xl:grid-cols-3">
            {shown.map((t) => (
              <AgentCard key={t.name} name={t.name} description={t.line} icon={t.icon} />
            ))}
          </div>
          <section aria-label="Top agents" className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold">Top agents · last 30 days</h2>
            <div className="grid gap-2 @lg:grid-cols-2">
              {TOP.map((a, k) => (
                <AgentCard
                  key={a.name}
                  name={a.name}
                  description="Running in Marketing and Product"
                  icon={a.icon}
                  rank={k + 1}
                  stats={a.stats.map(([label, value]) => ({ label, value }))}
                  activity={a.days}
                  action="Open"
                />
              ))}
            </div>
          </section>
        </div>
      </CuCard>
    </CuFrame>
  )
}
