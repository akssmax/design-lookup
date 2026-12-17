import { Progress, ProgressTrack, ProgressIndicator } from '@ui-sdk/react/progress'
import { Ava, Btn, I, IconBtn, prevent } from '../_kit'
import { CuRoot, Chip, Due, EXP_C, Flag, StatusPill, byStatus, status } from '../_clickup'
import { CuLocation } from '../list-view/clickup-list'
import type { Candidate, StatusName } from '../_clickup'

const COLUMNS: StatusName[] = ['Applied', 'Screening', 'Interview', 'Offer']
/** Hiring steps done for a candidate at each stage, out of 5. */
const STEPS: Record<StatusName, number> = {
  Applied: 1,
  Screening: 2,
  Interview: 3,
  Offer: 4,
  Hired: 5,
  Declined: 5,
}

function Card({ c }: { c: Candidate }) {
  const done = STEPS[c.status]
  return (
    <article data-part="Task card" className="cu-e1 flex flex-col gap-2 rounded-(--radius) border border-line bg-paper p-2.5 hover:border-line-strong">
      <p className="flex min-w-0 items-center gap-1 text-xs text-ink-3">
        <I name="folder" size={12} />
        <span className="truncate">{c.role}</span>
      </p>
      <h3 className="text-sm font-medium leading-snug">
        <a href="#" onClick={prevent} className="hover:underline">
          {c.name}
        </a>
      </h3>
      <div data-part="Card meta row" className="flex items-center gap-2">
        <span>
          <Ava name={c.owner} size="xs" />
        </span>
        <span className="inline-flex items-center gap-1">
          <I name="calendar" size={12} className={c.overdue ? 'cu-late' : 'text-ink-3'} />
          <Due c={c} />
        </span>
        <span>
          <Flag level={c.priority} label={false} />
        </span>
      </div>
      <dl className="grid grid-cols-2 items-center gap-x-2 gap-y-1 text-xs">
        <dt className="text-ink-3">Experience</dt>
        <dd>
          <Chip c={EXP_C[c.exp]}>{c.exp}</Chip>
        </dd>
        <dt className="text-ink-3">Source</dt>
        <dd className="truncate text-ink-2">{c.source}</dd>
      </dl>
      {c.subtasks && (
        <a
          data-part="Subtask count"
          href="#"
          onClick={prevent}
          className="inline-flex w-fit items-center gap-1 rounded-(--radius-sm) text-xs text-ink-2 hover:text-ink"
        >
          <span aria-hidden>⤷</span>
          {c.subtasks} {c.subtasks === 1 ? 'subtask' : 'subtasks'}
        </a>
      )}
      <Progress value={done} max={5} aria-label={`Hiring steps done for ${c.name}`} className="flex items-center gap-2">
        <ProgressTrack className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <ProgressIndicator data-cu-c={status(c.status).c === 'open' ? 'grey' : status(c.status).c} className="cu-solid h-full rounded-full" />
        </ProgressTrack>
        <span aria-hidden className="text-xs tabular-nums text-ink-3">
          {done}/5
        </span>
      </Progress>
    </article>
  )
}

export function ClickupBoardPopulated() {
  return (
    <CuRoot className="flex flex-col">
      <CuLocation view="board" />
      <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-3">
        <span className="me-auto" />
        <Btn size="sm" variant="ghost" icon="layers" aria-label="Group: Status">
          <span className="hidden @md:inline">Group: Status</span>
        </Btn>
        <Btn size="sm" variant="ghost" icon="filter" aria-label="Filter">
          <span className="hidden @md:inline">Filter</span>
        </Btn>
      </div>
      <div className="relative flex min-h-0 flex-1 gap-2 overflow-x-auto p-2">
        {COLUMNS.map((name) => {
          const list = byStatus(name)
          const s = status(name)
          return (
            <section
              key={name}
              data-part="Tinted column"
              aria-label={`${name}, ${list.length} candidates`}
              data-cu-c={s.c}
              className="cu-wash flex min-h-0 w-64 shrink-0 flex-col rounded-(--radius)"
            >
              <header data-part="Column header" className="flex h-10 shrink-0 items-center gap-1 px-2">
                <StatusPill name={name} count={list.length} />
                <IconBtn label={`More actions for ${name}`} icon="more" size="sm" className="ms-auto" />
              </header>
              <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2">
                {list.map((c) => (
                  <Card key={c.id} c={c} />
                ))}
              </div>
              <div className="shrink-0 p-1">
                <Btn
                  data-part="Add task"
                  size="sm"
                  variant="ghost"
                  icon="plus"
                  className="w-full justify-start text-ink-2"
                >
                  Add task
                </Btn>
              </div>
            </section>
          )
        })}
      </div>
    </CuRoot>
  )
}
