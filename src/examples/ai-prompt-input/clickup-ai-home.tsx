/**
 * Pattern as seen in ClickUp: the AI home opens on a large rounded composer with Ask and Agents tabs, context, skills,
 * model picker and mic inside the box, then starter cards and recent chats below.
 */
import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Btn, I } from '../_kit'
import type { IconName } from '../_kit'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame } from '../components/clickup'

const STARTERS: { title: string; line: string; icon: IconName }[] = [
  { title: 'Catch me up', line: 'What changed in my Spaces since Monday', icon: 'refresh' },
  { title: 'Plan my week', line: 'Order my tasks by due date and effort', icon: 'calendar' },
  { title: 'Write a brief', line: 'Draft a one-page brief from a task', icon: 'doc' },
]
const RECENT = ['Summarise launch risks', 'Draft webinar outline', 'Compare Q3 and Q4 spend']

export function ClickupAiHome() {
  const [sent, setSent] = useState<string | null>(null)
  return (
    <CuFrame className="p-1.5">
      <CuCard className="relative">
        <Btn size="sm" variant="ghost" icon="book" className="absolute end-2 top-2">
          Memory
        </Btn>
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col gap-4 overflow-auto px-4 pt-10 pb-4">
          <h1 className="text-center text-xl font-semibold">What can I help with, Maya?</h1>
          <AiComposer
            size="hero"
            modes={['Ask', 'Agents']}
            placeholder={{ Ask: 'Ask anything, @ to add a task, Doc or person', Agents: 'Describe a job for an agent to take on' }}
            tools={[
              { label: 'Add context', icon: 'plus' },
              { label: 'Attach file', icon: 'paperclip' },
            ]}
            onSend={(t) => setSent(t)}
          />
          {sent && (
            <p role="status" className="text-sm text-ink-2">
              <I name="sparkle" size={14} className="me-1 inline" />
              Working on “{sent}”…
            </p>
          )}
          <div className="grid shrink-0 gap-2 @lg:grid-cols-3">
            {STARTERS.map((s) => (
              <Button
                key={s.title}
                onClick={() => setSent(s.line)}
                className="flex h-auto min-w-0 flex-col items-start gap-1 rounded-(--radius) border border-line bg-surface p-3 text-start whitespace-normal hover:border-line-strong hover:bg-(--cu-hover)"
              >
                <I name={s.icon} size={16} className="text-ink-3" />
                <span className="text-sm font-semibold">{s.title}</span>
                <span className="text-xs text-ink-2">{s.line}</span>
              </Button>
            ))}
          </div>
          <section aria-label="Recent AI chats" className="flex shrink-0 flex-col gap-1">
            <h2 className="text-xs font-medium text-ink-3">Recent AI chats</h2>
            {RECENT.map((r) => (
              <a key={r} href="#" onClick={(e) => e.preventDefault()} className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink no-underline hover:bg-(--cu-hover)">
                <I name="message" size={14} className="text-ink-3" />
                {r}
              </a>
            ))}
          </section>
        </div>
      </CuCard>
    </CuFrame>
  )
}
