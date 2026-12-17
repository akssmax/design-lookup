import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Tabs, TabsPanel } from '@ui-sdk/react/tabs'
import { AvaStack, I, IconBtn, cx } from '../_kit'
import { CuCard, CuFrame, CuLocationHeader, CuRail, CuStatusPill, CuTaskList, CuViewsBar } from '../components/clickup'
import type { CuStatus } from '../components/clickup'

interface Task {
  id: string
  name: string
  who: string[]
  due?: string
  sub?: number
}

const PILL: Record<string, CuStatus> = {
  'To do': 'TO DO',
  'In progress': 'IN PROGRESS',
  'In review': 'IN REVIEW',
  Complete: 'DONE',
}

const START: {
  status: string
  limit?: number
  icon: 'circleDashed' | 'circleHalf' | 'eye' | 'checkCircle'
  tasks: Task[]
}[] = [
  {
    status: 'To do',
    icon: 'circleDashed',
    tasks: [
      {
        id: 't1',
        name: 'Customer story: Acme Labs',
        who: ['Aiko Tanaka'],
        due: 'Dec 22',
      },
      {
        id: 't2',
        name: 'Webinar landing page',
        who: ['Priya Raman', 'Maya Chen'],
        due: 'Dec 23',
        sub: 3,
      },
      { id: 't3', name: 'Q1 social calendar', who: ['Sam Okafor'] },
    ],
  },
  {
    status: 'In progress',
    limit: 3,
    icon: 'circleHalf',
    tasks: [
      {
        id: 't4',
        name: 'Pricing page copy',
        who: ['Tomás Ortega'],
        due: 'Dec 18',
        sub: 2,
      },
      {
        id: 't5',
        name: 'January newsletter',
        who: ['Maya Chen'],
        due: 'Dec 19',
      },
    ],
  },
  {
    status: 'In review',
    limit: 2,
    icon: 'eye',
    tasks: [
      {
        id: 't6',
        name: 'Brand refresh one-pager',
        who: ['Jonas Weber', 'Lena Novak'],
        due: 'Dec 17',
      },
    ],
  },
  {
    status: 'Complete',
    icon: 'checkCircle',
    tasks: [
      {
        id: 't7',
        name: 'Holiday promo recap',
        who: ['Sam Okafor'],
        due: 'Dec 12',
      },
      {
        id: 't8',
        name: 'Northwind case study PDF',
        who: ['Dev Patel'],
        due: 'Dec 10',
      },
    ],
  },
]

export function ClickupBoard() {
  const [cols, setCols] = useState(START)
  const [adding, setAdding] = useState<string | null>(null)
  const [rail, setRail] = useState('Home')
  const [draft, setDraft] = useState('')
  const add = (status: string) => {
    const name = draft.trim()
    if (name)
      setCols(
        cols.map((c) =>
          c.status === status
            ? {
                ...c,
                tasks: [...c.tasks, { id: `n${Date.now()}`, name, who: ['Maya Chen'] }],
              }
            : c,
        ),
      )
    setDraft('')
    setAdding(null)
  }
  return (
    <CuFrame>
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5">
          <CuCard className="@container">
            <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Q1 launch" />
            <Tabs defaultValue="board" className="flex min-h-0 flex-1 flex-col">
              <CuViewsBar shown={3} />
              {['overview', 'list', 'calendar', 'gantt', 'table'].map((v) => (
                <TabsPanel key={v} value={v} className="min-h-0 flex-1 p-0">
                  {v === 'list' ? <CuTaskList className="h-full" /> : <p className="p-4 text-sm text-ink-2">8 tasks in Q1 launch, due Dec 10 to Dec 23.</p>}
                </TabsPanel>
              ))}
              <TabsPanel value="board" className="flex min-h-0 flex-1 flex-col p-0">
                <div className="flex min-h-0 flex-1 gap-2 overflow-x-auto p-3">
                  {cols.map((c) => (
                    <section key={c.status} data-part="Status column" aria-label={c.status} className="flex w-60 shrink-0 flex-col rounded-(--radius) bg-(--cu-fill)">
                      <header data-part="Column header" className="flex h-9 shrink-0 items-center gap-2 px-2">
                        <CuStatusPill status={PILL[c.status]} />
                        {c.limit ? (
                          <span
                            data-part="WIP limit"
                            aria-label={`${c.tasks.length} of ${c.limit} allowed${c.tasks.length > c.limit ? ', over the limit' : ''}`}
                            className={cx('flex-1 text-xs tabular-nums', c.tasks.length > c.limit ? 'font-semibold text-ink' : 'text-ink-2')}
                          >
                            {c.tasks.length} / {c.limit}
                            {c.tasks.length > c.limit && <I name="alert" size={12} className="ms-1 inline" />}
                          </span>
                        ) : (
                          <span className="flex-1 text-xs text-ink-2">{c.tasks.length}</span>
                        )}
                        <IconBtn size="sm" icon="more" label={`${c.status} options`} />
                      </header>
                      <ul className="flex min-h-0 flex-col gap-1.5 overflow-auto px-2">
                        {c.tasks.map((t) => (
                          <li key={t.id} data-part="Card" className="flex flex-col gap-2 rounded-(--radius) border border-line bg-surface p-2.5 shadow-(--cu-e1)">
                            <p className={cx('text-sm', c.status === 'Complete' && 'text-ink-3 line-through')}>{t.name}</p>
                            <div className="flex items-center gap-2 text-xs text-ink-3">
                              <AvaStack names={t.who} size="xs" />
                              {t.due && (
                                <span className="inline-flex items-center gap-1">
                                  <I name="calendar" size={12} />
                                  {t.due}
                                </span>
                              )}
                              {t.sub && (
                                <span className="inline-flex items-center gap-1">
                                  <I name="git" size={12} />
                                  {t.sub}
                                </span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="p-2">
                        {adding === c.status ? (
                          <Input
                            autoFocus
                            aria-label={`New task in ${c.status}`}
                            placeholder="Task name, Enter to save"
                            value={draft}
                            onChange={(e) => setDraft(e.currentTarget.value)}
                            onBlur={() => add(c.status)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') add(c.status)
                              if (e.key === 'Escape') setAdding(null)
                            }}
                            className="h-8 w-full text-sm"
                          />
                        ) : (
                          <Button
                            data-part="Add task"
                            onClick={() => setAdding(c.status)}
                            className="flex h-8 w-full items-center gap-1.5 rounded-(--radius-sm) border-0 bg-transparent px-2 text-sm text-ink-2 hover:bg-(--cu-fill-hover) hover:text-ink"
                          >
                            <I name="plus" size={14} />
                            Add task
                          </Button>
                        )}
                      </div>
                    </section>
                  ))}
                  <Button
                    data-part="Add group"
                    className="flex h-10 w-40 shrink-0 items-center gap-1.5 rounded-(--radius) border border-dashed border-line-strong bg-transparent px-3 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) hover:text-ink"
                  >
                    <I name="plus" size={14} />
                    Add group
                  </Button>
                </div>
              </TabsPanel>
            </Tabs>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
