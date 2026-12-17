import { useState } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Rating, RatingItem } from '@ui-sdk/react/rating'
import { Btn, I, cx, prevent } from '../_kit'
import { CANDIDATES, CuRoot, StatusIcon, StatusPill, byStatus } from '../_clickup'
import { CuLocation } from './clickup-list'
import type { StatusName } from '../_clickup'

const GROUPS: StatusName[] = ['Offer', 'Interview', 'Screening', 'Hired']
const CRITERIA = [
  { label: 'Culture', show: 'hidden @md:flex' },
  { label: 'Skills', show: 'flex' },
  { label: 'Communication', show: 'hidden @lg:flex' },
]
const NOTES: Record<string, string> = {
  'NW-201': 'Strong system design, wants hybrid',
  'NW-202': 'Good case study, thin on research',
  'NW-203': 'Clear SQL, asked sharp questions',
  'NW-205': 'Calm under pressure, great with escalations',
  'NW-206': 'Solid basics, needs mentoring',
  'NW-208': 'Signed, starts Jan 12',
  'NW-209': 'Fast learner, quiet in panel',
  'NW-212': 'Led two re-orgs, salary at top of band',
}
const COL = {
  rating: 'w-28 shrink-0 items-center',
  avg: 'w-14 shrink-0 text-right',
  notes: 'hidden w-60 shrink-0 @xl:block',
}

function Stars({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <Rating aria-label={label} value={value} onValueChange={(v) => v !== null && onChange(v)} className="inline-flex gap-0.5">
      <RatingItem>
        {({ fill }) => (
          <span className={fill > 0 ? 'cu-star' : 'text-line-strong'}>
            <I name="star" size={14} className={fill > 0 ? 'fill-current' : undefined} />
          </span>
        )}
      </RatingItem>
    </Rating>
  )
}

export function ClickupScorecard() {
  const [scores, setScores] = useState(() => Object.fromEntries(CANDIDATES.map((c) => [c.id, c.scores])))
  const rate = (id: string, i: number, v: number) =>
    setScores({
      ...scores,
      [id]: scores[id].map((s, j) => (j === i ? v : s)) as [number, number, number],
    })

  return (
    <CuRoot className="flex flex-col">
      <CuLocation />
      <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-3">
        <h3 className="me-auto truncate text-xs font-medium text-ink-2">Interview scorecards</h3>
        <Btn size="sm" variant="ghost" icon="sort" aria-label="Sort by average">
          <span className="hidden @md:inline">Sort: Average</span>
        </Btn>
        <Btn size="sm" variant="ghost" icon="filter" aria-label="Filter">
          <span className="hidden @md:inline">Filter</span>
        </Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        <div className="sticky top-0 z-10 flex h-8 items-center gap-3 border-b border-line bg-paper ps-3 pe-2 text-xs font-medium text-ink-3">
          <span aria-hidden className="w-3.5 shrink-0" />
          <span className="min-w-0 flex-1">Name</span>
          {CRITERIA.map((k) => (
            <span key={k.label} className={cx(COL.rating, k.show)}>
              {k.label}
            </span>
          ))}
          <span className={COL.avg}>Average</span>
          <span className={COL.notes}>Notes</span>
        </div>
        {GROUPS.map((g) => {
          const rows = byStatus(g)
          return (
            <Collapsible key={g} defaultOpen className="mt-2">
              <div data-part="Group header" className="flex h-9 items-center gap-1">
                <CollapsibleTrigger
                  aria-label={`${g}, ${rows.length} candidates`}
                  className="group flex h-7 min-h-0 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-1 hover:bg-(--cu-fill)"
                >
                  <I name="chevronRight" size={12} className="text-ink-3 transition-transform duration-150 group-aria-expanded:rotate-90" />
                  <StatusPill name={g} />
                  <span className="px-1 text-xs text-ink-3">{rows.length}</span>
                </CollapsibleTrigger>
              </div>
              <CollapsiblePanel>
                <ul>
                  {rows.map((c) => {
                    const s = scores[c.id]
                    const avg = (s[0] + s[1] + s[2]) / 3
                    return (
                      <li key={c.id} className="flex h-9 items-center gap-3 border-b border-line ps-3 pe-2 hover:bg-(--cu-fill)">
                        <StatusIcon name={c.status} size={14} />
                        <a href="#" onClick={prevent} className="min-w-0 flex-1 truncate text-sm hover:underline">
                          {c.name}
                        </a>
                        {CRITERIA.map((k, i) => (
                          <span key={k.label} data-part="Rating cell" className={cx(COL.rating, k.show)}>
                            <Stars label={`${k.label} for ${c.name}`} value={s[i]} onChange={(v) => rate(c.id, i, v)} />
                          </span>
                        ))}
                        <span data-part="Number cell" className={cx(COL.avg, 'text-sm font-semibold tabular-nums')}>
                          {avg.toFixed(1)}
                        </span>
                        <span data-part="Text cell" className={cx(COL.notes, 'truncate text-xs text-ink-2')}>
                          {NOTES[c.id] ?? '—'}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </CollapsiblePanel>
            </Collapsible>
          )
        })}
      </div>
    </CuRoot>
  )
}
