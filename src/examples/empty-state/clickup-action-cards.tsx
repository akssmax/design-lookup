/** Pattern as seen in ClickUp: a new channel offers two or three tinted action cards (icon, verb title, one line) above an open composer. */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Button } from '@ui-sdk/react/button'
import { I } from '../_kit'
import type { IconName } from '../_kit'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame } from '../components/clickup'

const CARDS: { title: string; line: string; icon: IconName; tint: string }[] = [
  { title: 'Track tasks', line: 'Turn messages into tasks with owners and dates.', icon: 'checkCircle', tint: 'var(--cu-status-purple)' },
  { title: 'Add a Doc', line: 'Pin the brief or notes the channel works from.', icon: 'doc', tint: 'var(--cu-status-azure)' },
  { title: 'Start a call', line: 'Talk it through now; notes land in the channel.', icon: 'headphones', tint: 'var(--cu-status-teal)' },
]

export function ClickupActionCards() {
  const [done, setDone] = useState<string | null>(null)
  return (
    <CuFrame className="p-1.5">
      <CuCard data-part="Context frame">
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <I name="hash" size={16} className="text-ink-3" />
          <h2 className="text-sm font-semibold">partner-launch</h2>
        </header>
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-auto p-4 text-center">
          <span data-part="Illustration" aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent-soft text-ink">
            <I name="hash" size={22} />
          </span>
          <div>
            <h3 data-part="Headline" className="text-base font-semibold">
              Welcome to #partner-launch
            </h3>
            <p data-part="Explanation" className="text-sm text-ink-2">
              This is the start of the channel. Pick a first step, or just say hello.
            </p>
          </div>
          <div data-part="Action cards" className="grid w-full max-w-2xl gap-2 @lg:grid-cols-3">
            {CARDS.map((c, k) => (
              <Button
                key={c.title}
                data-part={k === 0 ? 'Primary action' : undefined}
                onClick={() => setDone(c.title)}
                style={{ '--tint': c.tint } as CSSProperties}
                // design-lint-ignore card tint is the action colour mixed into the surface, so it follows light and dark
                className="flex h-auto items-start gap-2.5 rounded-(--radius) border border-line whitespace-normal bg-[color-mix(in_srgb,var(--tint)_8%,var(--surface))] p-3 text-start hover:border-line-strong"
              >
                {/* design-lint-ignore card tint is the action colour mixed into the surface, so it follows light and dark */}
                <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-[color-mix(in_srgb,var(--tint)_18%,var(--surface))] text-ink">
                  <I name={c.icon} size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{c.title}</span>
                  <span className="block text-xs text-ink-2">{c.line}</span>
                </span>
              </Button>
            ))}
          </div>
          <p role="status" className="text-xs text-ink-3">
            {done ? `${done}: opening…` : ''}
          </p>
        </div>
        <AiComposer size="chat" models={[]} skills={false} mic={false} placeholder="Write to #partner-launch, press 'space' for AI" className="shrink-0 border-t border-line p-2" />
      </CuCard>
    </CuFrame>
  )
}
