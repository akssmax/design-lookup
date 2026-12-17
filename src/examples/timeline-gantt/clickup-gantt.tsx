import { useRef, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Toggle } from '@ui-sdk/react/toggle'
import { Btn, I, IconBtn, Tip, cx } from '../_kit'
import { CuRoot, StatusIcon, status } from '../_clickup'
import { CuLocation } from '../list-view/clickup-list'
import type { StatusName } from '../_clickup'

const DAYS = Array.from({ length: 21 }, (_, i) => {
  const jan = i >= 18
  return {
    n: jan ? i - 17 : 14 + i,
    label: jan ? `Jan ${i - 17}` : `Dec ${14 + i}`,
    weekend: i % 7 >= 5,
    d: 'MTWTFSS'[i % 7],
  }
})
const WEEKS = [
  { label: 'W51', range: 'Dec 14–20' },
  { label: 'W52', range: 'Dec 21–27' },
  { label: 'W53', range: 'Dec 28–Jan 3' },
]
const TODAY_I = 3
const ZOOM = [20, 28, 36, 48, 64]
const ROW = 32

type Item = {
  id: string
  name: string
  step: string
  status: StatusName
  start: number
  len: number
  milestone?: boolean
  critical?: boolean
}
type Group = { role: string; items: Item[] }

const START: Group[] = [
  {
    role: 'Senior frontend engineer',
    items: [
      {
        id: 'NW-201',
        name: 'Rhea Kapoor',
        step: 'Panel interview',
        status: 'Interview',
        start: 0,
        len: 3,
        critical: true,
      },
      {
        id: 'NW-204',
        name: 'Kofi Mensah',
        step: 'Take-home task',
        status: 'Applied',
        start: 4,
        len: 4,
        critical: true,
      },
    ],
  },
  {
    role: 'Product designer',
    items: [
      {
        id: 'NW-202',
        name: 'Marcus Bell',
        step: 'Portfolio review',
        status: 'Screening',
        start: 2,
        len: 3,
      },
      {
        id: 'NW-207',
        name: 'Amara Nwosu',
        step: 'Recruiter call',
        status: 'Applied',
        start: 7,
        len: 3,
      },
    ],
  },
  {
    role: 'Data analyst',
    items: [
      {
        id: 'NW-203',
        name: 'Ines Duarte',
        step: 'Offer and references',
        status: 'Offer',
        start: 3,
        len: 4,
      },
      {
        id: 'ms-1',
        name: 'Offer deadline',
        step: 'Milestone',
        status: 'Offer',
        start: 8,
        len: 0,
        milestone: true,
      },
    ],
  },
]
const DEP = ['NW-201', 'NW-204']

const pct = (days: number) => `${(days / DAYS.length) * 100}%`
const span = (it: Item) => (it.milestone ? DAYS[it.start].label : `${DAYS[it.start].label} – ${DAYS[it.start + it.len - 1].label}`)

function Diamond({ className }: { className?: string }) {
  return <span aria-hidden className={cx('inline-block size-3 shrink-0 rotate-45 bg-ink', className)} />
}

export function ClickupGanttSplit() {
  const [groups, setGroups] = useState(START)
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [zoom, setZoom] = useState(2)
  const [fit, setFit] = useState(false)
  const [critical, setCritical] = useState(true)
  const scroller = useRef<HTMLDivElement>(null)
  const dw = ZOOM[zoom]
  const scale = dw >= 48 ? 'Day' : dw <= 20 ? 'Month' : 'Week'
  const isOpen = (role: string) => open[role] ?? true

  const rows = groups.flatMap((g) => [
    { kind: 'group' as const, g },
    ...(isOpen(g.role) ? [...g.items.map((it) => ({ kind: 'item' as const, g, it })), { kind: 'add' as const, g }] : []),
  ])
  const rowOf = (id: string) => rows.findIndex((r) => r.kind === 'item' && r.it.id === id)
  const [a, b] = DEP.map(rowOf)
  const items = groups.flatMap((g) => g.items)
  const [from, to] = DEP.map((id) => items.find((it) => it.id === id)!)

  const setZ = (z: number) => {
    setFit(false)
    setZoom(Math.min(Math.max(z, 0), ZOOM.length - 1))
  }
  const toToday = () => {
    const el = scroller.current
    if (el) el.scrollLeft = ((TODAY_I + 0.5) / DAYS.length) * el.scrollWidth - el.clientWidth / 3
  }
  const addTask = (role: string) =>
    setGroups(
      groups.map((g) =>
        g.role === role
          ? {
              ...g,
              items: [
                ...g.items,
                {
                  id: `new-${g.items.length}-${role}`,
                  name: 'New task',
                  step: 'Not started',
                  status: 'Applied',
                  start: TODAY_I,
                  len: 2,
                },
              ],
            }
          : g,
      ),
    )

  return (
    <CuRoot className="flex flex-col">
      <CuLocation view="gantt" />
      <div data-part="Gantt toolbar" className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2">
        <Btn size="sm" onClick={toToday}>
          Today
        </Btn>
        <Menu>
          <MenuTrigger
            aria-label={`Scale: ${scale}`}
            className="ms-1 flex h-7 items-center gap-1 rounded-(--radius-sm) px-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-open:bg-(--cu-fill)"
          >
            {scale}
            <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent className="min-w-32 shadow-(--shadow-pop)">
            <MenuRadioGroup value={scale} onValueChange={(v) => setZ({ Day: 4, Week: 2, Month: 0 }[v as 'Day'] ?? 2)}>
              {['Day', 'Week', 'Month'].map((s) => (
                <MenuRadioItem key={s} value={s} className="text-sm">
                  {s}
                  <MenuItemIndicator className="ms-auto">
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <Btn
          size="sm"
          variant="ghost"
          icon="expand"
          aria-label="Auto fit"
          onClick={() => setFit(true)}
          data-active={fit ? '' : undefined}
          className="data-active:bg-(--cu-fill)"
        >
          <span className="hidden @md:inline">Auto fit</span>
        </Btn>
        <span className="hidden @lg:contents">
          <Toggle
            pressed={critical}
            onPressedChange={setCritical}
            className="inline-flex h-7 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-pressed:bg-(--cu-fill) data-pressed:text-ink"
          >
            <I name="git" size={14} />
            Critical path
          </Toggle>
        </span>
        <span className="hidden @sm:contents">
          <Btn size="sm" variant="ghost" icon="download" aria-label="Export">
            <span className="hidden @xl:inline">Export</span>
          </Btn>
        </span>
        <div data-part="Zoom control" role="group" aria-label="Zoom" className="ms-auto flex items-center rounded-(--radius-sm) border border-line">
          <IconBtn label="Zoom out" icon="minus" size="sm" disabled={!fit && zoom === 0} onClick={() => setZ(zoom - 1)} />
          <IconBtn label="Zoom in" icon="plus" size="sm" disabled={!fit && zoom === ZOOM.length - 1} onClick={() => setZ(zoom + 1)} />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-y-auto">
        <div data-part="Task tree" className="hidden w-56 shrink-0 border-e border-line @lg:block @3xl:w-72">
          <div className="sticky top-0 z-10 flex h-14 items-end border-b border-line bg-paper px-3 pb-1.5 text-xs font-medium text-ink-2">Name</div>
          {groups.map((g) => (
            <Collapsible key={g.role} open={isOpen(g.role)} onOpenChange={(o) => setOpen({ ...open, [g.role]: o })}>
              <CollapsibleTrigger className="group flex h-8 min-h-0 w-full items-center justify-start gap-1.5 rounded-none border-0 bg-transparent px-2 text-xs font-semibold text-ink hover:bg-(--cu-fill)">
                <I name="chevronRight" size={12} className="text-ink-3 transition-transform duration-150 group-aria-expanded:rotate-90" />
                <span className="truncate">{g.role}</span>
                <span className="font-normal text-ink-3">{g.items.length}</span>
              </CollapsibleTrigger>
              <CollapsiblePanel>
                {g.items.map((it) => (
                  <div key={it.id} className="flex h-8 items-center gap-2 ps-6 pe-3">
                    {it.milestone ? <Diamond className="mx-1" /> : <StatusIcon name={it.status} size={14} />}
                    <span className="truncate">{it.name}</span>
                    <span className="ms-auto hidden truncate text-xs text-ink-3 @3xl:block">{it.step}</span>
                  </div>
                ))}
                <div className="flex h-8 items-center ps-6">
                  <Btn size="sm" variant="ghost" icon="plus" onClick={() => addTask(g.role)} className="text-ink-3">
                    Add task
                  </Btn>
                </div>
              </CollapsiblePanel>
            </Collapsible>
          ))}
        </div>

        <div ref={scroller} className="min-w-0 flex-1 overflow-x-auto">
          <div className="relative min-w-full" style={{ width: fit ? '100%' : DAYS.length * dw }}>
            <div data-part="Time scale" className="flex h-14 flex-col border-b border-line text-xs text-ink-2">
              <div className="flex h-6">
                {WEEKS.map((w) => (
                  <div key={w.label} className="flex min-w-0 flex-1 items-center gap-1 truncate border-e border-line px-2">
                    <span className="font-semibold text-ink">{w.label}</span>
                    {dw >= 28 && <span className="truncate">{w.range}</span>}
                  </div>
                ))}
              </div>
              <div className="flex h-8">
                {DAYS.map((d, i) => (
                  <div
                    key={d.label}
                    title={d.label}
                    className={cx('flex min-w-0 flex-1 flex-col items-center justify-center leading-none', d.weekend && 'cu-weekend')}
                  >
                    {dw >= 28 && <span className="text-xs text-ink-3">{d.d}</span>}
                    <span
                      className={cx(
                        'flex h-4 min-w-5 items-center justify-center rounded-full px-1 tabular-nums',
                        i === TODAY_I && 'cu-today-bubble font-semibold',
                      )}
                    >
                      {d.n}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative" style={{ height: rows.length * ROW }}>
              {DAYS.map((d, i) => (
                <div
                  key={d.label}
                  aria-hidden
                  data-part={d.weekend ? 'Weekend shading' : undefined}
                  className={cx('absolute inset-y-0 border-e border-line', d.weekend && 'cu-weekend')}
                  style={{ left: pct(i), width: pct(1) }}
                />
              ))}
              <div
                data-part="Today line"
                aria-hidden
                className="cu-today-line absolute inset-y-0 w-0.5 -translate-x-1/2"
                style={{ left: pct(TODAY_I + 0.5) }}
              />

              {rows.map((r, ri) => {
                const top = ri * ROW
                if (r.kind === 'group') {
                  const s = Math.min(...r.g.items.map((it) => it.start))
                  const e = Math.max(...r.g.items.map((it) => it.start + Math.max(it.len, 1)))
                  return (
                    <div key={r.g.role} className="absolute inset-x-0" style={{ top, height: ROW }}>
                      <span className="absolute start-2 top-1 text-xs font-semibold text-ink-2 @lg:hidden">{r.g.role}</span>
                      <span aria-hidden className="absolute bottom-1.5 h-1 rounded-full bg-line-strong" style={{ left: pct(s), width: pct(e - s) }} />
                    </div>
                  )
                }
                if (r.kind === 'add') return null
                const it = r.it
                if (it.milestone)
                  return (
                    <div
                      key={it.id}
                      className="absolute flex items-center gap-2"
                      style={{
                        top,
                        height: ROW,
                        left: `calc(${pct(it.start + 0.5)} - 6px)`,
                      }}
                    >
                      <Diamond />
                      <span className="whitespace-nowrap text-xs font-medium">{it.name}</span>
                    </div>
                  )
                const s = status(it.status)
                const crit = critical && it.critical
                return (
                  <Tip key={it.id} label={`${it.step} · ${span(it)}`}>
                    <Button
                      data-cu-c={s.c}
                      aria-label={`${it.name}, ${it.step}, ${s.name}, ${span(it)}`}
                      className={cx(
                        'cu-solid absolute flex h-6 min-h-0 items-center justify-start gap-1 overflow-hidden rounded-(--radius-sm) border-0 px-2 text-left text-xs font-medium',
                        crit && 'ring-2 ring-(--tone-critical-solid) ring-offset-1 ring-offset-paper',
                      )}
                      style={{
                        top: top + 4,
                        left: pct(it.start),
                        width: pct(it.len),
                      }}
                    >
                      <span className="truncate">{it.name}</span>
                    </Button>
                  </Tip>
                )
              })}

              {a >= 0 && b >= 0 && (
                <div aria-hidden className={depClass(critical)}>
                  <span
                    className="absolute border-t border-e border-current"
                    style={{
                      top: a * ROW + ROW / 2,
                      height: (b - a) * ROW,
                      left: pct(from.start + from.len),
                      width: pct((to.start - from.start - from.len) / 2),
                    }}
                  />
                  <span
                    className="absolute border-t border-current"
                    style={{
                      top: b * ROW + ROW / 2,
                      left: pct(from.start + from.len + (to.start - from.start - from.len) / 2),
                      width: pct((to.start - from.start - from.len) / 2),
                    }}
                  />
                  <span
                    className="absolute"
                    style={{
                      top: b * ROW + ROW / 2 - 6,
                      left: `calc(${pct(to.start)} - 10px)`,
                    }}
                  >
                    <I name="chevronRight" size={12} strokeWidth={2} />
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CuRoot>
  )
}

const depClass = (on: boolean) => cx('pointer-events-none', on ? 'cu-late' : 'text-ink-3')
