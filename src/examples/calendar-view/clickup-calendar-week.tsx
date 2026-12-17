/**
 * Pattern as seen in ClickUp: a calendar of tasks with Day, 4 days, Week and Month periods. Blocks are sized by time
 * estimate and edged in their status colour; a tray on the right holds unscheduled and overdue tasks to place.
 */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Btn, I, IconBtn, btn, cx } from '../_kit'
import { CU_STATUS, CuCard, CuFrame, CuLocationHeader, CuStatusPill } from '../components/clickup'
import type { CuStatus } from '../components/clickup'

type Ev = { id: string; day: number; start: number; dur: number; name: string; status: CuStatus }
type View = 'day' | '4days' | 'week' | 'month'
const DAYS = [
  { d: 14, w: 'Mon' },
  { d: 15, w: 'Tue' },
  { d: 16, w: 'Wed' },
  { d: 17, w: 'Thu' },
  { d: 18, w: 'Fri' },
  { d: 19, w: 'Sat' },
  { d: 20, w: 'Sun' },
]
const TODAY = 17
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
const START: Ev[] = [
  { id: 'e1', day: 14, start: 10, dur: 1.5, name: 'Pricing page copy review', status: 'IN REVIEW' },
  { id: 'e2', day: 15, start: 9, dur: 2, name: 'Draft Q1 launch brief', status: 'IN PROGRESS' },
  { id: 'e3', day: 16, start: 13, dur: 1, name: 'Case study: Kestrel Metals', status: 'TO DO' },
  { id: 'e4', day: 17, start: 9.5, dur: 1, name: 'Partner webinar run sheet', status: 'IN REVIEW' },
  { id: 'e5', day: 17, start: 14, dur: 2, name: 'Retarget lapsed trial users', status: 'TO DO' },
  { id: 'e6', day: 18, start: 11, dur: 1, name: 'Holiday email sequence', status: 'TO DO' },
]
const TRAY: { id: string; name: string; status: CuStatus; overdue?: string }[] = [
  { id: 't1', name: 'Webinar follow-up email', status: 'TO DO' },
  { id: 't2', name: 'Refresh customer logos page', status: 'TO DO' },
  { id: 't3', name: 'Ad budget for January', status: 'IN PROGRESS' },
  { id: 't4', name: 'Press kit update', status: 'IN PROGRESS', overdue: 'Dec 11' },
  { id: 't5', name: 'Brand survey results', status: 'IN REVIEW', overdue: 'Dec 15' },
]
/** Which day columns a period shows. Week drops to the working days as the frame narrows. */
const dayClass = (view: View, i: number) => {
  if (view === 'day') return i === 3 ? 'flex' : 'hidden'
  if (view === '4days') return i >= 3 ? 'flex' : 'hidden'
  return ['hidden @md:flex', 'hidden @md:flex', 'flex', 'flex', 'flex', 'hidden @xl:flex', 'hidden @xl:flex'][i]
}
const rem = (h: number) => `${h * 2.5}rem`

export function ClickupCalendarWeek() {
  const [view, setView] = useState<View>('week')
  const [events, setEvents] = useState(START)
  const [tray, setTray] = useState(TRAY)
  const schedule = (id: string, day: number) => {
    const t = tray.find((x) => x.id === id)
    if (!t) return
    const busy = events.filter((e) => e.day === day)
    const start = HOURS.find((h) => h < 17 && !busy.some((e) => h < e.start + e.dur && h + 1 > e.start)) ?? 16
    setEvents((e) => [...e, { id, day, start, dur: 1, name: t.name, status: t.status }])
    setTray((x) => x.filter((y) => y.id !== id))
  }
  const trayList = (items: typeof tray) =>
    items.length ? (
      <ul className="flex flex-col gap-1.5">
        {items.map((t) => (
          <li key={t.id} className="flex flex-col gap-1.5 rounded-(--radius-sm) border border-line bg-surface p-2 text-xs">
            <span className="font-medium">{t.name}</span>
            <span className="flex items-center gap-1.5">
              <CuStatusPill status={t.status} icon={false} />
              {t.overdue && <span className="text-(--tone-critical-ink)">Due {t.overdue}</span>}
              <Menu>
                <MenuTrigger aria-label={`Schedule ${t.name}`} className={btn('ghost', 'sm', 'ms-auto h-6 px-1.5 text-xs')}>
                  <I name="calendar" size={12} /> Schedule
                </MenuTrigger>
                <MenuContent align="end" className="min-w-36">
                  {[
                    ['Today', 17],
                    ['Tomorrow', 18],
                    ['Monday', 14],
                  ].map(([l, d]) => (
                    <MenuItem key={l} onClick={() => schedule(t.id, Number(d))} className="text-sm">
                      {l}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            </span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="p-2 text-xs text-ink-2">Nothing left to place.</p>
    )
  return (
    <CuFrame className="p-1.5">
      <CuCard className="@container">
        <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Q1 launch" />
        <div className="flex h-10 shrink-0 items-center gap-2 border-y border-line px-3">
          <div data-part="Date navigation" className="flex min-w-0 items-center gap-1">
            <Btn size="sm" className="h-7">
              Today
            </Btn>
            <IconBtn size="sm" label="Previous week" icon="chevronLeft" />
            <IconBtn size="sm" label="Next week" icon="chevronRight" />
            <h3 className="ms-1 truncate text-sm font-semibold">December 2026</h3>
          </div>
          <SegmentedControl data-part="View switcher" aria-label="Period" value={view} onValueChange={(v) => v && setView(v as View)} className="ms-auto p-0.5">
            <SegmentedControlIndicator />
            {(
              [
                ['day', 'Day'],
                ['4days', '4 days'],
                ['week', 'Week'],
                ['month', 'Month'],
              ] as const
            ).map(([v, l]) => (
              <SegmentedControlItem key={v} value={v} className={cx('h-6 min-h-0 px-2 text-xs', v === '4days' && 'hidden @md:inline-flex')}>
                {l}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <div className="flex min-h-0 flex-1">
          {view === 'month' ? (
            <p className="m-auto max-w-xs p-4 text-center text-sm text-ink-2">December has 23 scheduled tasks. Month view shows one line per task on each day.</p>
          ) : (
            <div data-part="Day grid" className="flex min-h-0 min-w-0 flex-1 overflow-y-auto">
              <div aria-hidden="true" className="flex w-12 shrink-0 flex-col">
                <span className="sticky top-0 z-10 h-9 shrink-0 bg-surface" />
                {HOURS.map((h) => (
                  <span key={h} className="h-10 shrink-0 pe-2 text-end text-xs text-ink-2 tabular-nums">
                    {h > 12 ? h - 12 : h} {h >= 12 ? 'pm' : 'am'}
                  </span>
                ))}
              </div>
              {DAYS.map((day, i) => (
                <section key={day.d} aria-label={`${day.w} December ${day.d}`} className={cx('min-w-0 flex-1 flex-col border-s border-line', dayClass(view, i))}>
                  <h4 className="sticky top-0 z-10 flex h-9 shrink-0 items-center justify-center gap-1.5 border-b border-line bg-surface text-xs text-ink-2">
                    {day.w}
                    <span
                      data-part={day.d === TODAY ? 'Today marker' : undefined}
                      className={cx('grid size-6 place-items-center rounded-full text-sm', day.d === TODAY ? 'bg-accent font-semibold text-(--accent-ink)' : 'text-ink')}
                    >
                      {day.d}
                    </span>
                  </h4>
                  <div className="relative">
                    {HOURS.map((h) => (
                      <div key={h} className="h-10 border-b border-line" />
                    ))}
                    {day.d === TODAY && <span aria-hidden="true" className="absolute inset-x-0 top-(--top) z-10 h-0.5 bg-accent" style={{ '--top': rem(11 + 1 / 3 - 8) } as CSSProperties} />}
                    {events
                      .filter((e) => e.day === day.d)
                      .map((e) => (
                        <a
                          key={e.id}
                          href="#"
                          onClick={(ev) => ev.preventDefault()}
                          data-part="Event block"
                          className="absolute inset-x-0.5 top-(--top) flex h-(--h) min-h-0 flex-col overflow-hidden rounded-(--radius-sm) border border-s-4 border-line border-s-(--ev) bg-surface px-1.5 py-1 text-xs text-ink no-underline shadow-(--cu-e1) hover:border-line-strong"
                          style={{ '--top': rem(e.start - 8), '--h': rem(e.dur), '--ev': CU_STATUS[e.status].on === 'open' ? 'var(--line-strong)' : CU_STATUS[e.status].color } as CSSProperties}
                        >
                          <span className="truncate font-medium">{e.name}</span>
                          <span className="truncate text-ink-2">
                            {e.status.toLowerCase()} · {e.dur}h
                          </span>
                        </a>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          )}
          <aside data-part="Unscheduled tray" aria-label="Tasks to schedule" className="hidden w-60 shrink-0 flex-col border-s border-line bg-(--cu-subtle) @lg:flex">
            <Tabs defaultValue="unscheduled" className="flex min-h-0 flex-1 flex-col">
              <TabsList className="flex shrink-0 gap-3 border-b border-line px-3">
                {(
                  [
                    ['unscheduled', 'Unscheduled', tray.filter((t) => !t.overdue).length],
                    ['overdue', 'Overdue', tray.filter((t) => t.overdue).length],
                  ] as const
                ).map(([v, l, n]) => (
                  <TabsTab
                    key={v}
                    value={v}
                    className="-mb-px h-9 min-h-0 gap-1 rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 text-xs font-medium text-ink-2 data-selected:border-accent data-selected:text-ink"
                  >
                    {l} <span className="tabular-nums">{n}</span>
                  </TabsTab>
                ))}
              </TabsList>
              <TabsPanel value="unscheduled" className="min-h-0 flex-1 overflow-auto p-2">
                {trayList(tray.filter((t) => !t.overdue))}
              </TabsPanel>
              <TabsPanel value="overdue" className="min-h-0 flex-1 overflow-auto p-2">
                {trayList(tray.filter((t) => t.overdue))}
              </TabsPanel>
            </Tabs>
          </aside>
        </div>
      </CuCard>
    </CuFrame>
  )
}
