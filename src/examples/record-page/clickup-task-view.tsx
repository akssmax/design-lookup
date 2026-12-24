/**
 * Pattern as seen in ClickUp: a task opens with breadcrumbs and previous/next on top, the title and two-column fields
 * on the left, and activity beside an icon rail on the right. Shared task content for the other task examples.
 */
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Ava, AvaStack, Btn, I, IconBtn, cx, prevent } from '../_kit'
import { PropertyList } from '../components/PropertyList'
import type { Property } from '../components/PropertyList'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame, CuPriority, CuStatusPill } from '../components/clickup'

export const TASK_TITLE = 'Draft Q1 launch brief'

export const TASK_FIELDS: Property[] = [
  { label: 'Status', icon: 'circleHalf', value: <CuStatusPill status="IN PROGRESS" /> },
  { label: 'Assignees', icon: 'users', value: <AvaStack names={['Maya Chen', 'Tomás Ortega']} size="xs" /> },
  { label: 'Dates', icon: 'calendar', value: <span className="text-sm whitespace-nowrap">Dec 15 → Dec 19</span> },
  { label: 'Priority', icon: 'flag', value: <CuPriority level="High" /> },
  { label: 'Track time', icon: 'clock', value: <span className="text-sm tabular-nums">2h 40m</span> },
  { label: 'Tags', icon: 'tag', value: <span className="rounded-(--radius-sm) bg-accent-soft px-1.5 text-xs font-medium">launch</span> },
]
export const TASK_HIDDEN: Property[] = [
  { label: 'Sprint points', icon: 'target' },
  { label: 'Relationships', icon: 'link' },
]
export const TASK_CUSTOM: Property[] = [
  { label: 'Channel', icon: 'megaphone', value: <span className="text-sm">Email, Web</span> },
  { label: 'Budget', icon: 'wallet', value: <span className="text-sm tabular-nums">$12,400</span> },
  { label: 'Region', icon: 'globe' },
]

/** One muted AI line under the title; output types are links. */
export function AiPromptLine({ onPick }: { onPick?: (kind: string) => void }) {
  return (
    <p data-part="AI prompt line" className="flex flex-wrap items-center gap-1 text-sm text-ink-3">
      <I name="sparkle" size={14} />
      Ask AI for a
      {['presentation', 'document', 'prototype'].map((k, i) => (
        <span key={k}>
          <a
            href="#"
            onClick={(e) => {
              prevent(e)
              onPick?.(k)
            }}
            className="text-(--cu-link) no-underline hover:underline"
          >
            {k}
          </a>
          {i < 1 ? ',' : i === 1 ? ' or' : ''}
        </span>
      ))}
    </p>
  )
}

export function TaskTop({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2 text-xs text-ink-2">
      <nav aria-label="Breadcrumbs" className="flex min-w-0 items-center gap-1">
        {['Marketing', 'Campaigns', 'Q1 launch'].map((c) => (
          <span key={c} className="flex items-center gap-1 truncate">
            <a href="#" onClick={prevent} className="truncate text-ink-2 no-underline hover:underline">
              {c}
            </a>
            <I name="chevronRight" size={12} className="text-ink-3" />
          </span>
        ))}
      </nav>
      <span className="flex-1" />
      <IconBtn size="sm" label="Previous task" icon="chevronUp" shortcut="K" />
      <IconBtn size="sm" label="Next task" icon="chevronDown" shortcut="J" />
      {children}
    </div>
  )
}

const ACTIVITY = [
  { who: 'Tomás Ortega', what: 'changed status from TO DO to IN PROGRESS', when: 'Dec 15' },
  { who: 'Maya Chen', what: 'Draft is in the Doc. Can someone check the pricing section before Thursday?', when: 'Dec 16', comment: true },
  { who: 'Dev Patel', what: 'Pricing looks right. One typo in the EMEA paragraph.', when: 'Dec 16', comment: true },
]

export function ClickupTaskView() {
  const [tab, setTab] = useState('Activity')
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <TaskTop>
          <Btn size="sm" variant="primary" icon="users">
            Share
          </Btn>
        </TaskTop>
        <div className="flex min-h-0 flex-1">
          <article data-part="Record header" aria-label={TASK_TITLE} className="flex min-w-0 flex-1 flex-col gap-3 overflow-auto px-5 py-4">
            <div className="flex items-center gap-2 text-xs text-ink-2">
              <span className="flex items-center gap-1 rounded-(--radius-sm) border border-line px-1.5 py-0.5">
                <I name="task" size={12} /> Task
              </span>
              <span className="text-ink-3">NW-2041</span>
            </div>
            <h1 className="text-xl font-semibold">{TASK_TITLE}</h1>
            <AiPromptLine />
            <div data-part="Key facts">
              <PropertyList items={TASK_FIELDS} hidden={TASK_HIDDEN} sections={[{ title: 'Custom fields', items: TASK_CUSTOM }]} />
            </div>
            <section data-part="Field sections" className="flex flex-col gap-1 border-t border-line pt-3">
              <h2 className="text-sm font-semibold">Description</h2>
              <p className="text-sm text-ink-2">One page for the Q1 launch: audience, three messages, channels and dates. Pricing is final from Dec 12.</p>
            </section>
          </article>
          <aside aria-label="Activity" className="hidden w-72 shrink-0 flex-col border-s border-line @xl:flex">
            <h2 className="flex h-10 shrink-0 items-center px-3 text-sm font-semibold">{tab}</h2>
            <ol data-part="Activity timeline" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 pb-2 text-xs">
              {ACTIVITY.map((a) => (
                <li key={a.what} className={cx('flex gap-2', a.comment && 'rounded-(--radius) border border-line bg-surface p-2')}>
                  <Ava name={a.who} size="xs" />
                  <p className="min-w-0 text-ink-2">
                    <span className="font-semibold text-ink">{a.who}</span> {a.what} <span className="text-ink-3">· {a.when}</span>
                  </p>
                </li>
              ))}
            </ol>
            <AiComposer size="chat" models={[]} mic={false} skills={false} placeholder="Write a comment, @ to mention" className="p-2" />
          </aside>
          <nav aria-label="Task panels" data-part="Activity icon rail" className="hidden w-11 shrink-0 flex-col items-center gap-1 border-s border-line py-2 @xl:flex">
            {(
              [
                ['Activity', 'message', 2],
                ['Links', 'link', 0],
                ['Files', 'paperclip', 0],
                ['AI', 'sparkle', 0],
              ] as const
            ).map(([l, icon, n]) => (
              <span key={l} className="relative">
                <IconBtn size="sm" label={n ? `${l}, ${n} unread` : l} icon={icon} aria-pressed={tab === l} onClick={() => setTab(l)} />
                {n ? <span aria-hidden="true" className="absolute end-0.5 top-0.5 size-1.5 rounded-full bg-accent" /> : null}
              </span>
            ))}
          </nav>
        </div>
      </CuCard>
    </CuFrame>
  )
}
