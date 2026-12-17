/**
 * AgentCard: an AI agent or agent template as a card. Template cards show icon, name and one line; "top agent" cards
 * add a rank, stat rows and a 7-day activity grid (one cell per day, level 0–3, each with a text label).
 * Anatomy parts: Template card, Agent stats, Activity grid.
 */
import type { ReactNode } from 'react'
import { Btn, I, cx } from '../_kit'
import type { IconName } from '../_kit'

export type AgentStat = { label: string; value: string }

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const LEVEL = ['bg-muted', 'bg-accent-soft', 'bg-accent/60', 'bg-accent']
const LEVEL_WORD = ['no runs', 'a few runs', 'some runs', 'many runs']

export function ActivityGrid({ days, className }: { days: number[]; className?: string }) {
  return (
    <div data-part="Activity grid" className={cx('flex flex-col gap-1', className)}>
      <ol aria-label="Runs in the last 7 days" className="grid grid-cols-7 gap-1">
        {days.map((lvl, k) => (
          <li key={DAYS[k]} title={`${DAYS[k]}: ${LEVEL_WORD[lvl] ?? LEVEL_WORD[0]}`} className="flex flex-col items-center gap-0.5">
            <span className={cx('h-3 w-full rounded-(--radius-sm)', LEVEL[lvl] ?? LEVEL[0])} />
            <span className="text-xs leading-none text-ink-3" aria-hidden="true">
              {DAYS[k][0]}
            </span>
            <span className="sr-only">
              {DAYS[k]}: {LEVEL_WORD[lvl] ?? LEVEL_WORD[0]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function AgentCard({
  name,
  description,
  icon,
  rank,
  stats,
  activity,
  action = 'Use template',
  onAction,
  footer,
  className,
}: {
  name: string
  description: string
  icon: IconName
  rank?: number
  stats?: AgentStat[]
  activity?: number[]
  action?: string | null
  onAction?: () => void
  footer?: ReactNode
  className?: string
}) {
  return (
    <article data-part="Template card" aria-label={name} className={cx('flex min-w-0 flex-col gap-3 rounded-(--radius) border border-line bg-surface p-3 shadow-(--cu-e1,none)', className)}>
      <header className="flex items-start gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-accent-soft text-ink">
          <I name={icon} size={16} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-ink">{name}</h3>
          <p className="line-clamp-2 text-xs text-ink-2">{description}</p>
        </div>
        {rank != null && <span className="shrink-0 rounded-full bg-muted px-1.5 text-xs font-semibold text-ink-2 tabular-nums">#{rank}</span>}
      </header>
      {stats && (
        <dl data-part="Agent stats" className="grid grid-cols-3 gap-2 text-xs">
          {stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <dt className="truncate text-ink-3">{s.label}</dt>
              <dd className="font-semibold text-ink tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {activity && <ActivityGrid days={activity} />}
      {(action || footer) && (
        <footer className="mt-auto flex items-center gap-2">
          {footer}
          {action && (
            <Btn size="sm" className="ms-auto" onClick={onAction}>
              {action}
            </Btn>
          )}
        </footer>
      )}
    </article>
  )
}
