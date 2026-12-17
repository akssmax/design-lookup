/**
 * Pattern as seen in ClickUp: under a task title, one muted AI line names concrete outputs, and the empty description
 * reads "Add description, or write with AI". Writing with AI drafts in place; Keep or Discard decides.
 */
import { useState } from 'react'
import { Btn, I, prevent } from '../_kit'
import { PropertyList } from '../components/PropertyList'
import { CuCard, CuFrame } from '../components/clickup'
import { AiPromptLine, TASK_FIELDS, TASK_TITLE, TaskTop } from '../record-page/clickup-task-view'

const DRAFT =
  'Goal: launch the Q1 plan to existing customers first. Audience: admins on Business plans. Messages: faster setup, shared dashboards, clearer billing. Channels: email, in-app, webinar on Jan 14.'

export function ClickupInlineAiEntry({ state }: { state?: string }) {
  const [phase, setPhase] = useState<'empty' | 'draft' | 'kept'>(state === 'Draft' ? 'draft' : 'empty')
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <TaskTop />
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-5 py-4">
          <h1 className="text-xl font-semibold">{TASK_TITLE}</h1>
          <AiPromptLine onPick={setPicked} />
          {picked && (
            <p role="status" className="text-xs text-ink-2">
              Drafting a {picked} from this task… it will open as a new Doc.
            </p>
          )}
          <PropertyList items={TASK_FIELDS.slice(0, 4)} />
          <section className="flex flex-col gap-2 border-t border-line pt-3">
            <h2 className="text-sm font-semibold">Description</h2>
            {phase === 'empty' && (
              <p data-part="Empty field AI hint" className="text-sm text-ink-3">
                Add description, or{' '}
                <a
                  href="#"
                  onClick={(e) => {
                    prevent(e)
                    setPhase('draft')
                  }}
                  className="inline-flex items-center gap-1 text-(--cu-link) no-underline hover:underline"
                >
                  <I name="sparkle" size={14} /> write with AI
                </a>
              </p>
            )}
            {phase !== 'empty' && (
              <div className="flex flex-col gap-2">
                <p className={phase === 'draft' ? 'rounded-(--radius) border border-dashed border-line-strong bg-(--cu-subtle) p-3 text-sm text-ink-2' : 'text-sm text-ink'}>{DRAFT}</p>
                {phase === 'draft' && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-xs text-ink-3">
                      <I name="sparkle" size={12} /> AI draft from the task fields
                    </span>
                    <span className="flex-1" />
                    <Btn size="sm" variant="ghost" onClick={() => setPhase('empty')}>
                      Discard
                    </Btn>
                    <Btn size="sm" variant="primary" onClick={() => setPhase('kept')}>
                      Keep
                    </Btn>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </CuCard>
    </CuFrame>
  )
}
