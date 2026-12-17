/**
 * Pattern as seen in ClickUp: a rich board card. Location breadcrumb, title, tags, stacked custom fields, subtask
 * progress, then assignees, due date, priority and property counts. Customize sets the card size and what it shows.
 */
import { useState } from 'react'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { AvaEmpty, AvaStack, I, btn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuLocationHeader, CuPriority, CuStatusPill } from '../components/clickup'
import type { CuStatus, CuTask } from '../components/clickup'

type Card = {
  id: string
  name: string
  where: string[]
  people: string[]
  due: string
  late?: boolean
  priority: NonNullable<CuTask['priority']>
  tags: string[]
  fields: [string, string][]
  sub?: [number, number]
  counts: [IconName, number, string][]
}
const COLUMNS: { status: CuStatus; cards: Card[] }[] = [
  {
    status: 'TO DO',
    cards: [
      {
        id: 'a',
        name: 'Retarget lapsed trial users',
        where: ['Marketing', 'Campaigns'],
        people: [],
        due: 'Dec 23',
        priority: 'Normal',
        tags: ['email'],
        fields: [['Budget', '$3,200']],
        counts: [['message', 1, 'comment']],
      },
      {
        id: 'b',
        name: 'Holiday email sequence',
        where: ['Marketing', 'Content calendar'],
        people: ['Dev Patel'],
        due: 'Dec 20',
        priority: 'Low',
        tags: ['email', 'copy'],
        fields: [['Channel', 'Email']],
        counts: [],
      },
    ],
  },
  {
    status: 'IN PROGRESS',
    cards: [
      {
        id: 'c',
        name: 'Draft Q1 launch brief',
        where: ['Marketing', 'Campaigns', 'Q1 launch'],
        people: ['Maya Chen', 'Tomás Ortega'],
        due: 'Dec 16',
        late: true,
        priority: 'High',
        tags: ['launch', 'copy'],
        fields: [
          ['Budget', '$12,400'],
          ['Channel', 'Paid social'],
        ],
        sub: [2, 5],
        counts: [
          ['layers', 5, 'subtasks'],
          ['message', 4, 'comments'],
          ['paperclip', 2, 'attachments'],
        ],
      },
    ],
  },
  {
    status: 'IN REVIEW',
    cards: [
      {
        id: 'd',
        name: 'Partner webinar run sheet',
        where: ['Marketing', 'Webinars'],
        people: ['Priya Raman'],
        due: 'Dec 22',
        priority: 'Urgent',
        tags: ['event'],
        fields: [['Attendees', '180']],
        sub: [4, 4],
        counts: [['message', 7, 'comments']],
      },
    ],
  },
]

type Size = 'compact' | 'default'

function TaskCard({ c, size, show }: { c: Card; size: Size; show: { where: boolean; fields: boolean } }) {
  const rich = size === 'default'
  return (
    <article aria-label={c.name} className="flex flex-col gap-2 rounded-(--radius) border border-line bg-surface p-3 text-sm shadow-(--cu-e1) hover:border-line-strong">
      {rich && show.where && (
        <p data-part="Location breadcrumb" className="flex min-w-0 items-center gap-1 text-xs text-ink-2">
          <I name="list" size={12} className="shrink-0" />
          <span className="truncate">{c.where.join(' › ')}</span>
        </p>
      )}
      <h4 data-part="Card title" className="font-medium">
        {c.name}
      </h4>
      {rich && c.tags.length > 0 && (
        <ul data-part="Labels" aria-label="Tags" className="flex flex-wrap gap-1">
          {c.tags.map((t) => (
            <li key={t} className="rounded-(--radius-sm) bg-accent-soft px-1.5 py-0.5 text-xs text-ink">
              {t}
            </li>
          ))}
        </ul>
      )}
      {rich && show.fields && (
        <dl data-part="Custom fields" className="flex flex-col gap-1 text-xs">
          {c.fields.map(([k, v]) => (
            <div key={k} className="flex items-center gap-2">
              <dt className="w-16 shrink-0 text-ink-2">{k}</dt>
              <dd className="truncate">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {rich && c.sub && (
        <Progress data-part="Progress" value={c.sub[0]} max={c.sub[1]} getValueLabel={() => `${c.sub?.[0]} of ${c.sub?.[1]} subtasks done`} className="flex items-center gap-2">
          <ProgressTrack className="h-1 flex-1 overflow-hidden rounded-full bg-(--cu-fill)">
            <ProgressIndicator className="h-full rounded-full bg-accent" />
          </ProgressTrack>
          <span className="text-xs text-ink-2 tabular-nums">
            {c.sub[0]}/{c.sub[1]}
          </span>
        </Progress>
      )}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span data-part="Assignee avatar">{c.people.length ? <AvaStack names={c.people} size="xs" /> : <AvaEmpty size="xs" />}</span>
        <span data-part="Due date" className={cx('flex shrink-0 items-center gap-1 text-xs whitespace-nowrap', c.late ? 'text-(--tone-critical-ink)' : 'text-ink-2')}>
          <I name="calendar" size={12} />
          {c.due}
          {c.late && <span className="sr-only">, overdue</span>}
        </span>
        <span data-part="Priority indicator">
          <CuPriority level={c.priority} />
        </span>
        {c.counts.length > 0 && (
          <span data-part="Task properties" className="ms-auto flex items-center gap-2 text-xs text-ink-2">
            {c.counts.map(([icon, n, label]) => (
              <span key={label} className="flex items-center gap-0.5">
                <I name={icon} size={12} aria-hidden="true" />
                {n}
                <span className="sr-only"> {label}</span>
              </span>
            ))}
          </span>
        )}
      </div>
    </article>
  )
}

export function ClickupCard() {
  const [size, setSize] = useState<Size>('default')
  const [show, setShow] = useState({ where: true, fields: true })
  return (
    <CuFrame className="p-1.5">
      <CuCard className="@container">
        <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Campaign board">
          <Popover>
            <PopoverTrigger className={btn('outline', 'sm', 'gap-1.5')}>
              <I name="sliders" size={14} /> Customize
            </PopoverTrigger>
            <PopoverContent
              inline
              // design-lint-ignore the panel hangs from its button inside the frame
              className="absolute top-11 end-3 z-30 flex w-64 flex-col gap-3 rounded-(--radius) border border-line bg-surface p-3 text-sm shadow-(--shadow-pop)"
            >
              <PopoverTitle className="text-sm font-semibold">Cards</PopoverTitle>
              <SegmentedControl aria-label="Card size" value={size} onValueChange={(v) => v && setSize(v as Size)} className="w-full p-0.5">
                <SegmentedControlIndicator />
                <SegmentedControlItem value="compact" className="h-7 min-h-0 flex-1 text-xs">
                  Compact
                </SegmentedControlItem>
                <SegmentedControlItem value="default" className="h-7 min-h-0 flex-1 text-xs">
                  Default
                </SegmentedControlItem>
              </SegmentedControl>
              {(
                [
                  ['where', 'Location breadcrumbs'],
                  ['fields', 'Custom fields'],
                ] as const
              ).map(([k, l]) => (
                <label key={k} className="flex items-center justify-between gap-2">
                  {l}
                  <Switch checked={show[k]} disabled={size === 'compact'} onCheckedChange={(v) => setShow((s) => ({ ...s, [k]: v }))}>
                    <SwitchThumb />
                  </Switch>
                </label>
              ))}
            </PopoverContent>
          </Popover>
        </CuLocationHeader>
        <div className="flex min-h-0 flex-1 gap-2 overflow-auto bg-(--cu-subtle) p-3">
          {COLUMNS.map((col, k) => (
            <section key={col.status} aria-label={col.status} className={cx('w-full min-w-0 flex-col gap-2 @md:w-64 @md:shrink-0', ['flex', 'hidden @md:flex', 'hidden @xl:flex'][k])}>
              <header className="flex h-7 items-center gap-2">
                <CuStatusPill status={col.status} />
                <span className="text-xs text-ink-2 tabular-nums">{col.cards.length}</span>
              </header>
              {col.cards.map((c) => (
                <TaskCard key={c.id} c={c} size={size} show={show} />
              ))}
            </section>
          ))}
        </div>
      </CuCard>
    </CuFrame>
  )
}
