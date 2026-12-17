import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarYearSelect,
} from '@ui-sdk/react/calendar'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter'
import { Ava, AvaStack, Badge, Btn, I, INLINE, IconBtn, Tip, cx } from './_kit'
import type { IconName } from './_kit'

/* ── dates ────────────────────────────────────────────────────────────── */

const TODAY = '2026-12-17'
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
const diffDays = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...o })
const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay()
const hhmm = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

/* ── shared bits ──────────────────────────────────────────────────────── */

type Kind = 'meeting' | 'release' | 'deadline' | 'ooo' | 'focus'
const KIND: Record<Kind, { icon: IconName; label: string; chip: string }> = {
  meeting: { icon: 'users', label: 'Meeting', chip: 'bg-muted text-ink-2' },
  release: { icon: 'box', label: 'Release', chip: 'bg-accent-soft text-ink' },
  deadline: { icon: 'flag', label: 'Deadline', chip: 'border border-line-strong bg-surface text-ink-2' },
  ooo: { icon: 'home', label: 'Out of office', chip: 'bg-paper text-ink-3 border border-dashed border-line-strong' },
  focus: { icon: 'clock', label: 'Focus time', chip: 'bg-paper text-ink-2 border border-line' },
}

function ViewSwitch<T extends string>({ value, onChange, options, label = 'View' }: { value: T; onChange: (v: T) => void; options: [T, string][]; label?: string }) {
  return (
    <SegmentedControl data-part="View switcher" aria-label={label} value={value} onValueChange={(v) => v && onChange(v as T)} className="shrink-0">
      <SegmentedControlIndicator />
      {options.map(([v, l]) => (
        <SegmentedControlItem key={v} value={v} className="h-6 px-2 text-xs">
          {l}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

const NAV_BTN = 'inline-flex size-7 min-h-0 min-w-0 shrink-0 items-center justify-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink'

/* ── month data ───────────────────────────────────────────────────────── */

type MonthEvent = { date: string; title: string; time?: string; kind: Kind }
const MONTH_EVENTS: MonthEvent[] = [
  { date: '2026-12-01', title: 'Sprint 24 planning', time: '10:00', kind: 'meeting' },
  { date: '2026-12-03', title: 'Design review', time: '14:00', kind: 'meeting' },
  { date: '2026-12-03', title: 'Acme renewal call', time: '16:30', kind: 'meeting' },
  { date: '2026-12-04', title: 'Maya out', kind: 'ooo' },
  { date: '2026-12-08', title: 'Release 4.12', kind: 'release' },
  { date: '2026-12-09', title: 'Security review', time: '11:00', kind: 'meeting' },
  { date: '2026-12-10', title: 'Hiring panel', time: '09:30', kind: 'meeting' },
  { date: '2026-12-10', title: 'Board deck due', kind: 'deadline' },
  { date: '2026-12-10', title: '1:1 Jonas', time: '15:00', kind: 'meeting' },
  { date: '2026-12-11', title: 'Focus block', time: '09:00', kind: 'focus' },
  { date: '2026-12-14', title: 'Sprint 25 planning', time: '10:00', kind: 'meeting' },
  { date: '2026-12-15', title: 'Q1 roadmap draft', kind: 'deadline' },
  { date: '2026-12-16', title: 'Design crit', time: '13:00', kind: 'meeting' },
  { date: '2026-12-17', title: 'Standup', time: '09:30', kind: 'meeting' },
  { date: '2026-12-17', title: 'Payments sync', time: '11:00', kind: 'meeting' },
  { date: '2026-12-17', title: 'Launch checklist', kind: 'deadline' },
  { date: '2026-12-17', title: 'Holiday party', time: '17:00', kind: 'meeting' },
  { date: '2026-12-18', title: 'Release 4.13', kind: 'release' },
  { date: '2026-12-21', title: 'Code freeze', kind: 'deadline' },
  { date: '2026-12-22', title: 'Sprint 25 retro', time: '15:00', kind: 'meeting' },
  { date: '2026-12-23', title: 'Priya out', kind: 'ooo' },
  { date: '2026-12-24', title: 'Office closed', kind: 'ooo' },
  { date: '2026-12-25', title: 'Office closed', kind: 'ooo' },
  { date: '2026-12-30', title: 'Year-end close', kind: 'deadline' },
  { date: '2026-12-31', title: 'Office closed', kind: 'ooo' },
  { date: '2027-01-04', title: 'Sprint 26 kickoff', time: '10:00', kind: 'meeting' },
  { date: '2026-11-30', title: 'Budget review', time: '14:00', kind: 'meeting' },
]
const eventsOn = (d: string, list: MonthEvent[] = MONTH_EVENTS) => list.filter((e) => e.date === d)

function Chip({ e, className }: { e: MonthEvent; className?: string }) {
  return (
    <span data-part="Event block" className={cx('flex h-4 min-w-0 items-center gap-1 rounded-sm px-1 text-xs leading-none', KIND[e.kind].chip, className)}>
      <I name={KIND[e.kind].icon} size={10} />
      <span className="min-w-0 truncate">
        {e.time && <span className="tabular-nums text-ink-3">{e.time} </span>}
        {e.title}
      </span>
    </span>
  )
}

/* ── month calendar shell on ui-sdk Calendar ──────────────────────────── */

type DayState = { date: string; label: string; selected: boolean; today: boolean; outside: boolean }

function MonthCalendar({
  value,
  onValue,
  month,
  onMonth,
  day,
  toolbar,
  heading,
  body,
  dayClass,
}: {
  value: string | null
  onValue: (v: string) => void
  month: string
  onMonth: (m: string) => void
  day: (s: DayState) => ReactNode
  toolbar?: ReactNode
  heading?: ReactNode
  body?: ReactNode
  dayClass?: string
}) {
  return (
    <Calendar
      value={value}
      onValueChange={(v) => typeof v === 'string' && onValue(v)}
      month={month}
      onMonthChange={(m) => onMonth(m)}
      today={TODAY}
      weekStartsOn={1}
      weekdayFormat="short"
      className="flex h-full min-h-0 min-w-0 flex-1 flex-col gap-0 rounded-none border-0 bg-transparent p-0 text-sm"
    >
      <div data-part="Date navigation" className="flex h-11 shrink-0 items-center gap-1 self-stretch border-b border-line px-3">
        <Btn
          size="sm"
          onClick={() => {
            onMonth(TODAY.slice(0, 7))
            onValue(TODAY)
          }}
        >
          Today
        </Btn>
        <CalendarPrevious aria-label="Previous month" className={NAV_BTN}>
          <I name="chevronLeft" />
        </CalendarPrevious>
        <CalendarNext aria-label="Next month" className={NAV_BTN}>
          <I name="chevronRight" />
        </CalendarNext>
        {heading ?? <CalendarHeading className="ms-1 min-w-0 truncate text-start text-sm font-semibold" />}
        <div className="flex-1" />
        {toolbar}
      </div>
      {body ?? (
        <div className="min-h-0 flex-1">
          <CalendarGrid data-part="Day grid" className="h-full w-full table-fixed">
            {(grid) => (
              <>
                <thead>
                  <tr>
                    {grid.weekdays.map((w, i) => (
                      <CalendarWeekday key={w} index={i} className="h-7 w-auto border-b border-line px-2 text-start text-xs font-medium" />
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {grid.weeks.map((week) => (
                    <tr key={week[0]!.date}>
                      {week.map((cell) =>
                        cell.hidden ? (
                          <td key={cell.date} className="border border-line" />
                        ) : (
                          <CalendarDay
                            key={cell.date}
                            value={cell.date}
                            className={cx(
                              'relative h-auto w-auto border border-line p-0 align-top text-xs no-underline first:border-s-0 last:border-e-0 data-selected:bg-accent-soft data-selected:text-ink data-outside:bg-paper',
                              dayClass,
                            )}
                          >
                            {(s) => day(s)}
                          </CalendarDay>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </>
            )}
          </CalendarGrid>
        </div>
      )}
    </Calendar>
  )
}

function DayNumber({ s, extra }: { s: DayState; extra?: ReactNode }) {
  return (
    <span className="flex h-5 items-center justify-between gap-1">
      <span
        data-part={s.today ? 'Today marker' : undefined}
        className={cx('grid h-5 min-w-5 place-items-center rounded-full px-1 tabular-nums', s.today ? 'bg-accent font-semibold text-(--accent-ink)' : s.outside ? 'text-ink-3' : 'text-ink-2')}
      >
        {s.label}
      </span>
      {extra}
    </span>
  )
}

function Agenda({ date, list = MONTH_EVENTS }: { date: string; list?: MonthEvent[] }) {
  const items = eventsOn(date, list)
  return (
    <aside aria-label="Selected day" className="hidden w-56 shrink-0 flex-col border-s border-line bg-paper @2xl:flex">
      <div className="flex h-11 shrink-0 items-center border-b border-line px-3">
        <h3 className="truncate text-sm font-semibold">{fmt(date, { weekday: 'long', month: 'short', day: 'numeric' })}</h3>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-auto p-3">
        {items.length === 0 && <li className="text-xs text-ink-3">Nothing scheduled.</li>}
        {items.map((e) => (
          <li key={e.title} className="flex items-start gap-2 rounded-(--radius-sm) border border-line bg-surface p-2">
            <I name={KIND[e.kind].icon} size={14} className="mt-0.5 text-ink-3" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{e.title}</span>
              <span className="block text-xs text-ink-3">
                {e.time ?? 'All day'} · {KIND[e.kind].label}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

/* ── Variation: Month grid ────────────────────────────────────────────── */

export function MonthGrid() {
  const [value, setValue] = useState<string>(TODAY)
  const [month, setMonth] = useState('2026-12')
  const [view, setView] = useState<'month' | 'list'>('month')
  const listDays = [...new Set(MONTH_EVENTS.filter((e) => e.date.startsWith(month)).map((e) => e.date))].sort()
  return (
    <div className="flex h-full min-h-0">
      <MonthCalendar
        value={value}
        onValue={setValue}
        month={month}
        onMonth={setMonth}
        toolbar={<ViewSwitch value={view} onChange={setView} options={[['month', 'Month'], ['list', 'List']]} />}
        body={
          view === 'list' ? (
            <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
              {listDays.map((d) => (
                <li key={d} className="flex gap-3 px-4 py-2">
                  <span className={cx('w-16 shrink-0 text-xs', d === TODAY ? 'font-semibold text-ink' : 'text-ink-3')}>{fmt(d, { weekday: 'short', day: 'numeric' })}</span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    {eventsOn(d).map((e) => (
                      <Chip key={e.title} e={e} className="h-5 self-start" />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          ) : undefined
        }
        day={(s) => {
          const ev = eventsOn(s.date)
          const more = ev.length - 2
          return (
            <div className="flex h-full flex-col gap-0.5 overflow-hidden p-1">
              <DayNumber s={s} extra={more > 0 && <span data-part="Overflow link" className="hidden truncate text-xs font-medium text-ink-2 underline @md:inline">+{more} more</span>} />
              <span className="hidden min-w-0 flex-col gap-0.5 @md:flex">
                {ev.slice(0, 2).map((e) => (
                  <Chip key={e.title} e={e} />
                ))}
              </span>
              {ev.length > 0 && (
                <span aria-label={`${ev.length} events`} className="flex gap-0.5 px-1 @md:hidden">
                  {ev.slice(0, 3).map((e) => (
                    <span key={e.title} className="size-1.5 rounded-full bg-ink-3" />
                  ))}
                </span>
              )}
            </div>
          )
        }}
      />
      <Agenda date={value} />
    </div>
  )
}

/* ── week time grid ───────────────────────────────────────────────────── */

type TimedEvent = { id: string; day: number; start: number; end: number; title: string; kind: Kind; who?: string[]; where?: string; col?: number; cols?: number }
const WEEK_START = '2026-12-14'
const DAY0 = 8
const DAY1 = 18
const NOW = 10 + 40 / 60
const WEEK_EVENTS: TimedEvent[] = [
  { id: 'w1', day: 0, start: 10, end: 11, title: 'Sprint 25 planning', kind: 'meeting', who: ['Jonas Weber', 'Priya Raman', 'Maya Chen', 'Lena Novak'], where: 'Room Atlas' },
  { id: 'w2', day: 0, start: 13, end: 15, title: 'Focus: checkout fix', kind: 'focus' },
  { id: 'w3', day: 1, start: 9, end: 9.5, title: 'Standup', kind: 'meeting', who: ['Jonas Weber', 'Priya Raman', 'Lena Novak'] },
  { id: 'w4', day: 1, start: 11, end: 12.5, title: 'Q1 roadmap review', kind: 'meeting', who: ['Tomás Ortega', 'Maya Chen'], where: 'Video call' },
  { id: 'w5', day: 1, start: 15, end: 16, title: 'Acme renewal call', kind: 'meeting', who: ['Dev Patel', 'Sam Okafor'], where: 'Video call' },
  { id: 'w6', day: 2, start: 9, end: 9.5, title: 'Standup', kind: 'meeting', who: ['Jonas Weber', 'Priya Raman'] },
  { id: 'w7', day: 2, start: 13, end: 14, title: 'Design crit', kind: 'meeting', who: ['Maya Chen', 'Tomás Ortega'], where: 'Room Juno', col: 0, cols: 2 },
  { id: 'w8', day: 2, start: 13.5, end: 15, title: 'Interview: frontend', kind: 'meeting', who: ['Priya Raman'], where: 'Room Vega', col: 1, cols: 2 },
  { id: 'w9', day: 3, start: 9.5, end: 10, title: 'Standup', kind: 'meeting', who: ['Jonas Weber', 'Priya Raman'] },
  { id: 'w10', day: 3, start: 11, end: 12, title: 'Payments sync', kind: 'meeting', who: ['Priya Raman', 'Lena Novak', 'Dev Patel'], where: 'Room Atlas' },
  { id: 'w11', day: 3, start: 14, end: 16, title: 'Focus: launch checklist', kind: 'focus' },
  { id: 'w12', day: 3, start: 17, end: 18, title: 'Holiday party', kind: 'meeting', where: 'Rooftop' },
  { id: 'w13', day: 4, start: 9, end: 9.5, title: 'Standup', kind: 'meeting', who: ['Jonas Weber'] },
  { id: 'w14', day: 4, start: 10, end: 11, title: 'Release 4.13 go/no-go', kind: 'release', who: ['Jonas Weber', 'Tomás Ortega', 'Sam Okafor'] },
  { id: 'w15', day: 4, start: 15.5, end: 16.5, title: 'Sprint demo', kind: 'meeting', who: ['Tomás Ortega', 'Maya Chen', 'Priya Raman', 'Aiko Tanaka', 'Lena Novak'] },
]
const pct = (h: number) => `${((h - DAY0) / (DAY1 - DAY0)) * 100}%`

function EventBlock({ e }: { e: TimedEvent }) {
  const cols = e.cols ?? 1
  const col = e.col ?? 0
  return (
    <Popover>
      <PopoverTrigger
        data-part="Event block"
        style={{ top: pct(e.start), height: `calc(${pct(e.end + DAY0 - e.start)} - 2px)`, left: `calc(${(col / cols) * 100}% + 2px)`, width: `calc(${100 / cols}% - 4px)` }}
        className={cx('absolute flex flex-col items-start overflow-hidden rounded-(--radius-sm) px-1.5 py-0.5 text-start text-xs leading-tight hover:brightness-95', KIND[e.kind].chip)}
      >
        <span className="w-full truncate font-medium text-ink">{e.title}</span>
        {e.end - e.start >= 1 && <span className="w-full truncate tabular-nums text-ink-3">{`${hhmm(e.start)}–${hhmm(e.end)}`}</span>}
      </PopoverTrigger>
      <PopoverContent sideOffset={6} className="flex w-64 flex-col gap-2 p-3">
        <PopoverTitle className="text-sm font-semibold">{e.title}</PopoverTitle>
        <PopoverDescription className="flex items-center gap-1.5 text-xs text-ink-2">
          <I name="clock" size={12} />
          {fmt(addDays(WEEK_START, e.day), { weekday: 'short', month: 'short', day: 'numeric' })}, {hhmm(e.start)}–{hhmm(e.end)}
        </PopoverDescription>
        {e.where && (
          <p className="flex items-center gap-1.5 text-xs text-ink-2">
            <I name="map" size={12} />
            {e.where}
          </p>
        )}
        {e.who && <AvaStack names={e.who} size="xs" />}
      </PopoverContent>
    </Popover>
  )
}

function WeekGrid({ events, days = 5 }: { events: TimedEvent[]; days?: number }) {
  const hours = Array.from({ length: DAY1 - DAY0 }, (_, i) => DAY0 + i)
  const todayIdx = diffDays(WEEK_START, TODAY)
  const dayHidden = (d: number) => (d < 2 ? 'hidden @md:flex' : 'flex')
  return (
    <div data-part="Day grid" className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 border-b border-line ps-12">
        {Array.from({ length: days }, (_, d) => {
          const date = addDays(WEEK_START, d)
          const today = d === todayIdx
          return (
            <div key={d} aria-current={today ? 'date' : undefined} className={cx('h-11 min-w-0 flex-1 flex-col items-center justify-center border-s border-line', dayHidden(d))}>
              <span className="text-xs text-ink-3">{fmt(date, { weekday: 'short' })}</span>
              <span className={cx('grid size-6 place-items-center rounded-full text-sm tabular-nums', today ? 'bg-accent font-semibold text-(--accent-ink)' : 'text-ink')}>{fmt(date, { day: 'numeric' })}</span>
            </div>
          )
        })}
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <div className="relative flex">
          <div className="w-12 shrink-0">
            {hours.map((h) => (
              <div key={h} className="relative h-12 text-end">
                <span className="absolute -top-2 end-2 text-xs tabular-nums text-ink-3">{h === DAY0 ? '' : `${h}:00`}</span>
              </div>
            ))}
          </div>
          {Array.from({ length: days }, (_, d) => (
            <div key={d} className={cx('relative min-w-0 flex-1 flex-col border-s border-line', dayHidden(d), d === todayIdx && 'bg-paper')}>
              {hours.map((h) => (
                <div key={h} className="h-12 shrink-0 border-b border-line" />
              ))}
              {events
                .filter((e) => e.day === d)
                .map((e) => (
                  <EventBlock key={e.id} e={e} />
                ))}
              {d === todayIdx && (
                <div data-part="Today marker" aria-label={`Now, ${hhmm(NOW)}`} role="img" className="pointer-events-none absolute inset-x-0 z-10 flex items-center" style={{ top: pct(NOW) }}>
                  <span className="-ms-1 size-2 rounded-full bg-accent" />
                  <span className="h-0.5 flex-1 bg-accent" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function WeekHeader({ children, title = 'Dec 14 – 18, 2026' }: { children?: ReactNode; title?: string }) {
  return (
    <div data-part="Date navigation" className="flex h-11 shrink-0 items-center gap-1 self-stretch border-b border-line px-3">
      <Btn size="sm">Today</Btn>
      <IconBtn size="sm" label="Previous week" icon="chevronLeft" />
      <IconBtn size="sm" label="Next week" icon="chevronRight" />
      <h2 className="ms-1 min-w-0 truncate text-sm font-semibold">{title}</h2>
      <div className="flex-1" />
      {children}
    </div>
  )
}

/** Variation: Week time grid. Days as columns, hours as rows, blocks sized by duration. */
export function WeekTimeGrid() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week')
  return (
    <div className="flex h-full min-h-0 flex-col">
      <WeekHeader>
        <ViewSwitch value={view} onChange={setView} options={[['day', 'Day'], ['week', 'Week'], ['month', 'Month']]} />
      </WeekHeader>
      <WeekGrid events={WEEK_EVENTS} />
    </div>
  )
}

/* ── resource rows ────────────────────────────────────────────────────── */

type Booking = { id: string; start: number; len: number; title: string; kind: Kind; time?: string }

function lanes<T extends { start: number; len: number }>(items: T[]) {
  const ends: number[] = []
  return [...items]
    .sort((a, b) => a.start - b.start)
    .map((it) => {
      let lane = ends.findIndex((e) => e <= it.start + 0.001)
      if (lane === -1) lane = ends.length
      ends[lane] = it.start + it.len
      return { ...it, lane }
    })
}

function ResourceRow({ person, items, cols, todayCol, meter, compact }: { person: string; items: Booking[]; cols: number; todayCol: number; meter: { value: number; label: string }; compact?: boolean }) {
  const placed = lanes(items.filter((b) => b.start + b.len > 0 && b.start < cols))
  const laneCount = Math.max(1, ...placed.map((p) => p.lane + 1))
  const over = meter.value > 100
  const laneH = compact ? 20 : 24
  return (
    <div className="flex border-b border-line">
      <div className="flex w-28 shrink-0 flex-col justify-center gap-1 border-e border-line px-2 py-1.5 @lg:w-44">
        <span className="flex min-w-0 items-center gap-2">
          <Ava name={person} size="xs" />
          <span className="min-w-0 truncate text-sm font-medium">{person}</span>
        </span>
        <Meter value={Math.min(meter.value, 100)} aria-label={`${person} capacity`} aria-valuetext={meter.label} className="flex items-center gap-1.5">
          <MeterTrack className="h-1 min-w-0 flex-1 rounded-full bg-muted">
            <MeterIndicator className={cx('h-full rounded-full', over ? 'bg-accent' : 'bg-ink-2')} />
          </MeterTrack>
          <span className={cx('flex shrink-0 items-center gap-0.5 text-xs tabular-nums', over ? 'font-semibold text-ink' : 'text-ink-3')}>
            {over && <I name="alert" size={11} />}
            {meter.label}
          </span>
        </Meter>
      </div>
      <div className="relative min-w-0 flex-1" style={{ height: laneCount * laneH + 12 }}>
        <div aria-hidden="true" className="absolute inset-0 flex">
          {Array.from({ length: cols }, (_, c) => (
            <div key={c} className={cx('flex-1 border-e border-line last:border-e-0', c === todayCol && 'bg-paper')} />
          ))}
        </div>
        {placed.map((b) => {
          const s = Math.max(0, b.start)
          const e = Math.min(cols, b.start + b.len)
          return (
            <Tip key={b.id} label={`${b.title}${b.time ? ` · ${b.time}` : ''} · ${KIND[b.kind].label}`}>
              <Button
                data-part="Event block"
                className={cx('absolute flex items-center gap-1 overflow-hidden rounded-sm px-1.5 text-start text-xs hover:brightness-95', KIND[b.kind].chip)}
                style={{ left: `calc(${(s / cols) * 100}% + 2px)`, width: `calc(${((e - s) / cols) * 100}% - 4px)`, top: 6 + b.lane * laneH, height: laneH - 4 }}
              >
                <I name={KIND[b.kind].icon} size={11} />
                <span className="min-w-0 truncate">
                  {b.time && <span className="tabular-nums text-ink-3">{b.time} </span>}
                  {b.title}
                </span>
              </Button>
            </Tip>
          )
        })}
        {todayCol >= 0 && todayCol < cols && (
          <span data-part="Today marker" aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${((todayCol + 0.5) / cols) * 100}%` }} />
        )}
      </div>
    </div>
  )
}

function workdays(from: string, n: number) {
  const out: string[] = []
  for (let d = from; out.length < n; d = addDays(d, 1)) if (weekday(d) % 6 !== 0) out.push(d)
  return out
}

const ALLOC: { person: string; items: { from: string; to: string; title: string; kind: Kind }[] }[] = [
  { person: 'Maya Chen', items: [
    { from: '2026-12-07', to: '2026-12-16', title: 'Onboarding redesign', kind: 'meeting' },
    { from: '2026-12-17', to: '2026-12-23', title: 'Checkout UX audit', kind: 'meeting' },
    { from: '2026-12-24', to: '2027-01-01', title: 'Holiday', kind: 'ooo' },
  ] },
  { person: 'Jonas Weber', items: [
    { from: '2026-12-07', to: '2026-12-31', title: 'Platform migration', kind: 'meeting' },
    { from: '2026-12-15', to: '2026-12-18', title: 'Release 4.13 on-call', kind: 'release' },
    { from: '2026-12-21', to: '2026-12-22', title: 'Hiring panels', kind: 'focus' },
  ] },
  { person: 'Priya Raman', items: [
    { from: '2026-12-09', to: '2026-12-18', title: 'Checkout bug sprint', kind: 'meeting' },
    { from: '2026-12-21', to: '2026-12-25', title: 'Leave', kind: 'ooo' },
  ] },
  { person: 'Lena Novak', items: [
    { from: '2026-12-14', to: '2026-12-16', title: 'Security training', kind: 'focus' },
    { from: '2026-12-17', to: '2027-01-08', title: 'Invoice export API', kind: 'meeting' },
  ] },
  { person: 'Tomás Ortega', items: [
    { from: '2026-12-10', to: '2026-12-17', title: 'Q1 planning', kind: 'meeting' },
    { from: '2026-12-16', to: '2026-12-18', title: 'Customer visits', kind: 'deadline' },
    { from: '2026-12-21', to: '2026-12-23', title: 'Roadmap write-up', kind: 'meeting' },
  ] },
  { person: 'Aiko Tanaka', items: [
    { from: '2026-12-14', to: '2026-12-18', title: 'Churn analysis', kind: 'meeting' },
    { from: '2026-12-28', to: '2027-01-01', title: 'Holiday', kind: 'ooo' },
  ] },
]

/** Variation: Resource planning calendar. People as rows, work days as columns, bookings as bars. */
export function ResourcePlanningCalendar() {
  const [week, setWeek] = useState(0)
  const [span, setSpan] = useState<'1' | '2'>('2')
  const cols = Number(span) * 5
  const days = workdays(addDays('2026-12-14', week * 7), cols)
  const col = (iso: string) => {
    const i = days.findIndex((d) => d >= iso)
    return i === -1 ? cols + (diffDays(days[cols - 1]!, iso) * 5) / 7 : i
  }
  const todayCol = days.indexOf(TODAY)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div data-part="Date navigation" className="flex h-11 shrink-0 items-center gap-1 self-stretch border-b border-line px-3">
        <Btn size="sm" onClick={() => setWeek(0)}>
          Today
        </Btn>
        <IconBtn size="sm" label="Previous week" icon="chevronLeft" onClick={() => setWeek(week - 1)} />
        <IconBtn size="sm" label="Next week" icon="chevronRight" onClick={() => setWeek(week + 1)} />
        <h2 className="ms-1 min-w-0 truncate text-sm font-semibold">
          {fmt(days[0]!, { month: 'short', day: 'numeric' })} – {fmt(days[cols - 1]!, { month: 'short', day: 'numeric' })}
        </h2>
        <div className="flex-1" />
        <ViewSwitch value={span} onChange={setSpan} options={[['1', '1 week'], ['2', '2 weeks']]} label="Range" />
      </div>
      <div data-part="Day grid" className="flex min-h-0 flex-1 flex-col overflow-auto">
        <div className="sticky top-0 z-20 flex border-b border-line bg-surface">
          <div className="flex w-28 shrink-0 items-center border-e border-line px-2 text-xs font-medium text-ink-3 @lg:w-44">Team · capacity</div>
          {days.map((d, i) => (
            <div key={d} aria-current={i === todayCol ? 'date' : undefined} className={cx('flex h-9 min-w-0 flex-1 flex-col items-center justify-center border-e border-line text-xs last:border-e-0', i === todayCol && 'bg-paper')}>
              <span className="truncate text-ink-3">{fmt(d, { weekday: cols > 5 ? 'narrow' : 'short' })}</span>
              <span className={cx('tabular-nums', i === todayCol ? 'rounded-full bg-accent px-1.5 font-semibold text-(--accent-ink)' : 'text-ink')}>{fmt(d, { day: 'numeric' })}</span>
            </div>
          ))}
        </div>
        {ALLOC.map((p) => {
          const items = p.items.map((b, i) => ({ id: `${p.person}${i}`, start: col(b.from), len: col(addDays(b.to, 1)) - col(b.from), title: b.title, kind: b.kind }))
          const booked = items.filter((b) => b.kind !== 'ooo').reduce((a, b) => a + Math.max(0, Math.min(cols, b.start + b.len) - Math.max(0, b.start)), 0)
          const out = items.filter((b) => b.kind === 'ooo').reduce((a, b) => a + Math.max(0, Math.min(cols, b.start + b.len) - Math.max(0, b.start)), 0)
          const avail = Math.max(cols - out, 0.5)
          const v = Math.round((booked / avail) * 100)
          return <ResourceRow key={p.person} person={p.person} items={items} cols={cols} todayCol={todayCol} meter={{ value: v, label: `${v}%` }} />
        })}
      </div>
    </div>
  )
}

/* ── Variant: Ant Design calendar ─────────────────────────────────────── */

const DOT_TONE: Record<Kind, string> = { meeting: 'bg-ink-3', release: 'bg-accent', deadline: 'bg-ink', ooo: 'border border-ink-3', focus: 'bg-line-strong' }

export function AntCalendar() {
  const [value, setValue] = useState<string>(TODAY)
  const [month, setMonth] = useState('2026-12')
  const [mode, setMode] = useState<'month' | 'year'>('month')
  const year = month.slice(0, 4)
  const SELECT = 'h-7 rounded-(--radius-sm) border border-line-strong bg-surface px-1.5 text-xs text-ink'
  return (
    <MonthCalendar
      value={value}
      onValue={setValue}
      month={month}
      onMonth={setMonth}
      heading={<CalendarHeading className="sr-only" />}
      toolbar={
        <div className="flex items-center gap-1.5">
          <CalendarYearSelect aria-label="Year" className={SELECT} />
          {mode === 'month' && <CalendarMonthSelect aria-label="Month" className={cx(SELECT, 'hidden @sm:block')} />}
          <ViewSwitch value={mode} onChange={setMode} options={[['month', 'Month'], ['year', 'Year']]} label="Panel mode" />
        </div>
      }
      body={
        mode === 'year' ? (
          <div data-part="Day grid" className="grid min-h-0 flex-1 grid-cols-3 gap-px overflow-auto bg-line @lg:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => {
              const m = `${year}-${String(i + 1).padStart(2, '0')}`
              const ev = MONTH_EVENTS.filter((e) => e.date.startsWith(m))
              const current = TODAY.startsWith(m)
              return (
                <Button
                  key={m}
                  aria-current={current ? 'date' : undefined}
                  onClick={() => {
                    setMonth(m)
                    setMode('month')
                  }}
                  className={cx('flex min-h-16 flex-col items-start gap-1 bg-surface p-2 text-start hover:bg-muted', current && 'border-t-2 border-accent')}
                >
                  <span className="text-sm font-medium">{fmt(`${m}-01`, { month: 'long' })}</span>
                  <span className="text-xs text-ink-3">{ev.length ? `${ev.length} events` : 'No events'}</span>
                </Button>
              )
            })}
          </div>
        ) : undefined
      }
      dayClass="border-t-2 border-t-transparent data-today:border-t-accent"
      day={(s) => {
        const ev = eventsOn(s.date)
        return (
          <div className="flex h-full flex-col gap-0.5 overflow-hidden p-1">
            <span data-part={s.today ? 'Today marker' : undefined} className={cx('self-end px-1 tabular-nums', s.today ? 'font-semibold text-ink' : s.outside ? 'text-ink-3' : 'text-ink-2')}>
              {s.label}
            </span>
            <ul className="flex min-w-0 flex-col gap-0.5 overflow-hidden">
              {ev.slice(0, 3).map((e) => (
                <li key={e.title} data-part="Event block" className="flex min-w-0 items-center gap-1 px-1 text-xs leading-4">
                  <span aria-hidden="true" className={cx('size-1.5 shrink-0 rounded-full', DOT_TONE[e.kind])} />
                  <span className="hidden min-w-0 truncate @md:inline">{e.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      }}
    />
  )
}

/* ── Variant: Asana calendar (multi-day bars) ─────────────────────────── */

type Task = { id: string; title: string; from: string; to: string; who: string; done?: boolean }
const TASKS: Task[] = [
  { id: 't1', title: 'Holiday campaign assets', from: '2026-12-01', to: '2026-12-04', who: 'Maya Chen' },
  { id: 't2', title: 'Vendor contract review', from: '2026-12-02', to: '2026-12-02', who: 'Dev Patel', done: true },
  { id: 't3', title: 'Pricing page copy', from: '2026-12-03', to: '2026-12-08', who: 'Tomás Ortega', done: true },
  { id: 't4', title: 'Webinar dry run', from: '2026-12-09', to: '2026-12-09', who: 'Sam Okafor', done: true },
  { id: 't5', title: 'Newsletter: December', from: '2026-12-10', to: '2026-12-10', who: 'Aiko Tanaka', done: true },
  { id: 't6', title: 'Launch blog post', from: '2026-12-14', to: '2026-12-17', who: 'Maya Chen' },
  { id: 't7', title: 'Partner outreach', from: '2026-12-15', to: '2026-12-22', who: 'Dev Patel' },
  { id: 't8', title: 'Social calendar Q1', from: '2026-12-17', to: '2026-12-17', who: 'Aiko Tanaka' },
  { id: 't9', title: 'Press kit refresh', from: '2026-12-17', to: '2026-12-18', who: 'Sam Okafor' },
  { id: 't10', title: 'Approve ad spend', from: '2026-12-17', to: '2026-12-17', who: 'Tomás Ortega' },
  { id: 't11', title: 'Case study: Acme', from: '2026-12-21', to: '2026-12-23', who: 'Maya Chen' },
  { id: 't12', title: 'Year in review email', from: '2026-12-28', to: '2026-12-30', who: 'Aiko Tanaka' },
  { id: 't13', title: 'Q1 kickoff deck', from: '2026-12-30', to: '2027-01-05', who: 'Tomás Ortega' },
]
const LANE_H = 18
const MAX_LANES = 3

export function AsanaCalendar() {
  const [value, setValue] = useState<string>(TODAY)
  const [month, setMonth] = useState('2026-12')
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState<Record<string, boolean>>(Object.fromEntries(TASKS.map((t) => [t.id, !!t.done])))
  const weekStart = (d: string) => addDays(d, -((weekday(d) + 6) % 7))
  // segments per week, with lanes, computed once per week start
  const segs = (ws: string) => {
    const we = addDays(ws, 6)
    const items = TASKS.filter((t) => t.from <= we && t.to >= ws).map((t) => {
      const s = t.from < ws ? ws : t.from
      const e = t.to > we ? we : t.to
      return { ...t, start: diffDays(ws, s), len: diffDays(s, e) + 1, cont: t.from < ws }
    })
    return lanes(items)
  }
  const dayTasks = TASKS.filter((t) => t.from <= value && t.to >= value)
  return (
    <div className="relative h-full">
      <MonthCalendar
        value={value}
        onValue={(v) => {
          setValue(v)
          setOpen(true)
        }}
        month={month}
        onMonth={setMonth}
        toolbar={<Badge tone="outline" className="@max-md:hidden">Marketing · Due dates</Badge>}
        day={(s) => {
          const ws = weekStart(s.date)
          const all = segs(ws)
          const col = diffDays(ws, s.date)
          const covering = all.filter((g) => g.start <= col && g.start + g.len > col)
          const hidden = covering.filter((g) => g.lane >= MAX_LANES).length
          const starting = all.filter((g) => g.start === col && g.lane < MAX_LANES)
          return (
            <div className="flex h-full flex-col p-1">
              <DayNumber s={s} extra={hidden > 0 && <span data-part="Overflow link" className="truncate text-xs font-medium text-ink-2 underline">+{hidden} more</span>} />
              {starting.map((g) => (
                <span
                  key={g.id}
                  data-part="Event block"
                  className={cx(
                    'pointer-events-none absolute z-10 flex items-center gap-1 overflow-hidden rounded-sm px-1 text-xs leading-none',
                    done[g.id] ? 'bg-muted text-ink-3 line-through' : 'border border-line-strong bg-surface text-ink',
                    g.cont && 'rounded-s-none',
                  )}
                  style={{ top: 26 + g.lane * LANE_H, left: 3, height: LANE_H - 3, width: `calc(${g.len * 100}% + ${g.len - 1}px - 6px)` }}
                >
                  <I name={done[g.id] ? 'checkCircle' : 'circle'} size={10} className="text-ink-3" />
                  <span className="truncate">{g.title}</span>
                </span>
              ))}
            </div>
          )
        }}
      />
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <DialogBackdrop className={INLINE.backdrop} />
        <DialogContent inline className={INLINE.right}>
          <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
            <DialogTitle className="min-w-0 flex-1 truncate text-sm font-semibold">{fmt(value, { weekday: 'long', month: 'long', day: 'numeric' })}</DialogTitle>
            <DialogClose aria-label="Close" className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
              <I name="x" />
            </DialogClose>
          </div>
          <ul className="flex flex-col divide-y divide-line overflow-auto">
            {dayTasks.length === 0 && <li className="p-3 text-sm text-ink-3">No tasks due.</li>}
            {dayTasks.map((t) => (
              <li key={t.id} className="flex items-center gap-2 px-3 py-2">
                <Checkbox
                  aria-label={`Mark ${t.title} complete`}
                  checked={done[t.id]}
                  onCheckedChange={(c) => setDone({ ...done, [t.id]: !!c })}
                  className="grid size-4 shrink-0 place-items-center rounded-full border border-line-strong data-checked:border-ink data-checked:bg-ink data-checked:text-paper"
                >
                  <CheckboxIndicator>
                    <I name="check" size={10} />
                  </CheckboxIndicator>
                </Checkbox>
                <span className={cx('min-w-0 flex-1 truncate text-sm', done[t.id] && 'text-ink-3 line-through')}>{t.title}</span>
                <span className="shrink-0 text-xs text-ink-3">{t.from === t.to ? '' : `${fmt(t.from, { month: 'short', day: 'numeric' })} – ${fmt(t.to, { day: 'numeric' })}`}</span>
                <Ava name={t.who} size="xs" />
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-line p-3">
            <Btn size="sm" icon="plus" variant="ghost">
              Add task
            </Btn>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Variant: Fiori planning calendar ─────────────────────────────────── */

type Appt = { person: string; day: number; start: number; end: number; title: string; kind: Kind }
const APPTS: Appt[] = [
  { person: 'Sam Okafor', day: 0, start: 9, end: 10, title: 'Queue review', kind: 'meeting' },
  { person: 'Sam Okafor', day: 1, start: 10, end: 12, title: 'Escalation: Acme', kind: 'deadline' },
  { person: 'Sam Okafor', day: 3, start: 9, end: 10, title: 'Queue review', kind: 'meeting' },
  { person: 'Sam Okafor', day: 3, start: 13, end: 17, title: 'On-site: Globex', kind: 'focus' },
  { person: 'Sam Okafor', day: 3, start: 10.5, end: 12, title: 'Agent coaching', kind: 'meeting' },
  { person: 'Dev Patel', day: 0, start: 11, end: 12, title: 'QBR prep', kind: 'meeting' },
  { person: 'Dev Patel', day: 2, start: 8, end: 18, title: 'Travel to Berlin', kind: 'focus' },
  { person: 'Dev Patel', day: 3, start: 9, end: 12, title: 'QBR: Initech', kind: 'deadline' },
  { person: 'Dev Patel', day: 3, start: 14, end: 15, title: 'Renewal: Acme', kind: 'meeting' },
  { person: 'Dev Patel', day: 4, start: 9, end: 17, title: 'Travel back', kind: 'focus' },
  { person: 'Aiko Tanaka', day: 1, start: 9, end: 17, title: 'Training: SQL', kind: 'focus' },
  { person: 'Aiko Tanaka', day: 3, start: 10, end: 11, title: 'Churn readout', kind: 'meeting' },
  { person: 'Aiko Tanaka', day: 3, start: 15, end: 16, title: 'Data sync', kind: 'meeting' },
  { person: 'Lena Novak', day: 0, start: 8, end: 18, title: 'Out of office', kind: 'ooo' },
  { person: 'Lena Novak', day: 3, start: 9.5, end: 10, title: 'Standup', kind: 'meeting' },
  { person: 'Lena Novak', day: 3, start: 11, end: 12, title: 'Payments sync', kind: 'meeting' },
  { person: 'Lena Novak', day: 4, start: 13, end: 14, title: 'API design', kind: 'meeting' },
  { person: 'Priya Raman', day: 3, start: 9.5, end: 10, title: 'Standup', kind: 'meeting' },
  { person: 'Priya Raman', day: 3, start: 11, end: 12, title: 'Payments sync', kind: 'meeting' },
  { person: 'Priya Raman', day: 3, start: 12, end: 13, title: 'Interview', kind: 'meeting' },
  { person: 'Priya Raman', day: 3, start: 14, end: 17, title: 'Bug bash', kind: 'deadline' },
]
const FIORI_KIND: Partial<Record<Kind, string>> = { meeting: 'Internal', deadline: 'Customer', focus: 'Travel / training', ooo: 'Absence' }

export function FioriPlanningCalendar() {
  const [view, setView] = useState<'hours' | 'days'>('hours')
  const people = [...new Set(APPTS.map((a) => a.person))]
  const todayIdx = diffDays(WEEK_START, TODAY)
  const hoursCols = DAY1 - DAY0
  const cols = view === 'hours' ? hoursCols : 5
  const headers =
    view === 'hours'
      ? Array.from({ length: hoursCols }, (_, i) => ({ key: String(i), top: `${DAY0 + i}`, bottom: ':00', today: false }))
      : Array.from({ length: 5 }, (_, d) => ({ key: String(d), top: fmt(addDays(WEEK_START, d), { weekday: 'short' }), bottom: fmt(addDays(WEEK_START, d), { day: 'numeric' }), today: d === todayIdx }))
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div data-part="Date navigation" className="flex h-11 shrink-0 items-center gap-1 self-stretch border-b border-line px-3">
        <Btn size="sm">Today</Btn>
        <IconBtn size="sm" label={view === 'hours' ? 'Previous day' : 'Previous week'} icon="chevronLeft" />
        <IconBtn size="sm" label={view === 'hours' ? 'Next day' : 'Next week'} icon="chevronRight" />
        <h2 className="ms-1 min-w-0 truncate text-sm font-semibold">{view === 'hours' ? fmt(TODAY, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'Dec 14 – 18, 2026'}</h2>
        <div className="flex-1" />
        <ViewSwitch value={view} onChange={setView} options={[['hours', 'Hours'], ['days', 'Days']]} />
      </div>
      <div data-part="Day grid" className="min-h-0 flex-1 overflow-auto">
        <div className="sticky top-0 z-20 flex border-b border-line bg-surface">
          <div className="flex w-28 shrink-0 items-center border-e border-line px-2 text-xs font-medium text-ink-3 @lg:w-44">Support & success</div>
          {headers.map((h) => (
            <div key={h.key} className={cx('flex h-9 min-w-0 flex-1 flex-col items-center justify-center border-e border-line text-xs last:border-e-0', h.today && 'bg-paper')}>
              <span className={cx('tabular-nums', h.today ? 'font-semibold text-ink' : 'text-ink-2')}>{h.top}</span>
              <span className="text-ink-3">{h.bottom}</span>
            </div>
          ))}
        </div>
        {people.map((p) => {
          const mine = APPTS.filter((a) => a.person === p && (view === 'days' || a.day === todayIdx))
          const items: Booking[] = mine.map((a, i) =>
            view === 'hours'
              ? { id: `${p}${i}`, start: a.start - DAY0, len: a.end - a.start, title: a.title, kind: a.kind }
              : { id: `${p}${i}`, start: a.day + (a.start - DAY0) / 100, len: 1 - (a.start - DAY0) / 100, title: a.title, kind: a.kind, time: hhmm(a.start) },
          )
          const hours = mine.filter((a) => a.kind !== 'ooo').reduce((s, a) => s + a.end - a.start, 0)
          const cap = view === 'hours' ? 8 : 40
          const v = Math.round((hours / cap) * 100)
          return (
            <ResourceRow
              key={p}
              person={p}
              items={items}
              cols={cols}
              todayCol={view === 'hours' ? NOW - DAY0 - 0.5 : -1}
              meter={{ value: v, label: `${hours}/${cap}h` }}
              compact
            />
          )
        })}
      </div>
      <div className="flex h-9 shrink-0 items-center gap-3 overflow-hidden border-t border-line px-3 text-xs text-ink-2">
        {(Object.keys(FIORI_KIND) as Kind[]).map((k) => (
          <span key={k} className="flex shrink-0 items-center gap-1">
            <span className={cx('grid size-4 place-items-center rounded-sm', KIND[k].chip)}>
              <I name={KIND[k].icon} size={10} />
            </span>
            {FIORI_KIND[k]}
          </span>
        ))}
      </div>
    </div>
  )
}
