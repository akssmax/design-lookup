/**
 * Pattern as seen in ClickUp: AI Mode opens a split panel beside the List (not an overlay), so the page stays usable.
 * The empty chat offers typed quick actions; Ask, Research and Create tabs sit on the composer; context defaults to
 * the List in view.
 */
import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { I, IconBtn } from '../_kit'
import type { IconName } from '../_kit'
import { AiComposer } from '../components/AiComposer'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

const QUICK: [string, IconName][] = [
  ['Search', 'search'],
  ['Task', 'addSquare'],
  ['Image', 'image'],
  ['Slides', 'monitor'],
]

export function ClickupAiModeSplit({ state }: { state?: string }) {
  const [on, setOn] = useState(state !== 'Closed')
  const [log, setLog] = useState<string[]>([])
  return (
    <CuFrame>
      <CuTopBar aiMode={on} onAiMode={setOn} />
      <div className="flex min-h-0 flex-1 gap-1.5 px-1.5 pb-1.5">
        <CuSpacePage className="flex-1" shown={3} />
        {on && (
          // design-lint-ignore the split panel never takes more than 60% of the frame
          <aside aria-label="AI" className="flex w-80 max-w-[60%] shrink-0 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--cu-e1)">
            <header className="flex h-10 shrink-0 items-center gap-1 border-b border-line ps-3 pe-1">
              <h2 className="flex-1 text-sm font-semibold">New chat</h2>
              <IconBtn size="sm" label="Expand" icon="expand" />
              <IconBtn size="sm" label="Close AI Mode" icon="x" onClick={() => setOn(false)} />
            </header>
            <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-3">
              {log.length === 0 ? (
                <div data-part="Suggested prompts" className="mt-auto grid grid-cols-2 gap-1.5">
                  {QUICK.map(([l, icon]) => (
                    <Button
                      key={l}
                      onClick={() => setLog([`${l}: Q1 launch`])}
                      className="flex h-9 items-center gap-2 rounded-(--radius-sm) border border-line bg-surface px-2 text-sm hover:bg-(--cu-hover)"
                    >
                      <I name={icon} size={14} className="text-ink-3" />
                      {l}
                    </Button>
                  ))}
                </div>
              ) : (
                log.map((m) => (
                  <p key={m} className="self-end rounded-(--radius) bg-muted px-3 py-2 text-sm">
                    {m}
                  </p>
                ))
              )}
            </div>
            <AiComposer
              data-part="Prompt box"
              size="panel"
              modes={['Ask', 'Research', 'Create']}
              placeholder="Ask about this List, @ to mention"
              context={
                <span className="flex h-6 items-center gap-1 rounded-(--radius-sm) bg-muted px-1.5 text-xs">
                  <I name="list" size={12} /> Q1 launch
                </span>
              }
              onSend={(t) => setLog((l) => [...l, t])}
              className="shrink-0 p-2"
            />
          </aside>
        )}
      </div>
    </CuFrame>
  )
}
