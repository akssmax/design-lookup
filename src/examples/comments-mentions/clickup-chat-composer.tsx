/**
 * Pattern as seen in ClickUp: Message, Post and Ask tabs sit right above the channel composer, whose placeholder names
 * the space-for-AI and slash shortcuts. Replies stay in threads so the channel stays scannable.
 */
import { useState } from 'react'
import { Ava, Btn, I } from '../_kit'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame } from '../components/clickup'

type Msg = { who: string; text: string; when: string; replies?: number; reactions?: [string, number][]; kind?: string }

const START: Msg[] = [
  { who: 'Tomás Ortega', text: 'Launch date for EMEA moves to Jan 14. Webinar stays on the 14th too.', when: '9:12 AM', replies: 3, reactions: [['👍', 4]] },
  {
    who: 'Maya Chen',
    text: 'Brief is ready for review, link in the task. Pricing section needs one more pass.',
    when: '10:40 AM',
    replies: 1,
    reactions: [
      ['🎉', 2],
      ['👀', 1],
    ],
  },
  { who: 'Dev Patel', text: 'Partners get the deck on Friday.', when: '11:05 AM' },
]

const PH = {
  Message: "Write to #launch-planning, press 'space' for AI, '/' for commands",
  Post: 'Write a post: choose a type, then add a title',
  Ask: 'Ask AI about this channel, @ to mention a task or Doc',
}

export function ClickupChatComposer() {
  const [msgs, setMsgs] = useState(START)
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <I name="hash" size={16} className="text-ink-3" />
          <h2 className="text-sm font-semibold">launch-planning</h2>
          <span className="text-xs text-ink-3">9 members</span>
        </header>
        <ol aria-label="Messages" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 py-3">
          {msgs.map((m, k) => (
            <li key={k} data-part="Comment item" className="flex gap-2.5">
              <Ava name={m.who} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="flex items-baseline gap-2 text-sm">
                  <span className="font-semibold">{m.who}</span>
                  <span className="text-xs text-ink-3">{m.when}</span>
                  {m.kind && <span className="rounded-(--radius-sm) bg-accent-soft px-1.5 text-xs font-medium">{m.kind}</span>}
                </p>
                <p className="text-sm text-ink-2">{m.text}</p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  {m.reactions && (
                    <span data-part="Reactions" className="flex gap-1">
                      {m.reactions.map(([e, n]) => (
                        <Btn key={e} size="sm" variant="outline" aria-label={`${e} ${n}`} className="h-6 rounded-full px-1.5">
                          {e} <span className="tabular-nums">{n}</span>
                        </Btn>
                      ))}
                    </span>
                  )}
                  {m.replies && (
                    <Btn size="sm" variant="ghost" data-part="Thread replies" className="h-6 px-1.5 text-(--cu-link)">
                      {m.replies} {m.replies === 1 ? 'reply' : 'replies'}
                    </Btn>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <AiComposer
          data-part="Comment composer"
          size="chat"
          modes={['Message', 'Post', 'Ask']}
          placeholder={PH}
          tools={[
            { label: 'Attach', icon: 'paperclip' },
            { label: 'Mention', icon: 'at' },
            { label: 'Emoji', icon: 'smile' },
            { label: 'Record clip', icon: 'video' },
            { label: 'Create task', icon: 'addSquare' },
          ]}
          skills={false}
          models={[]}
          onSend={(text, mode) => setMsgs((all) => [...all, { who: 'Maya Chen', text, when: 'now', kind: mode === 'Message' ? undefined : mode }])}
          className="shrink-0 border-t border-line p-2"
        />
      </CuCard>
    </CuFrame>
  )
}
