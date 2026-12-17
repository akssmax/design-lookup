/**
 * Pattern as seen in ClickUp: a dashboard built from cards over one source (a List here). The header names the source,
 * shows when it last refreshed with an Auto refresh toggle, and + Card adds more. Every card has its own menu and drills
 * down to the tasks behind it.
 */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Btn, I, Tip, btn } from '../_kit'
import type { IconName } from '../_kit'
import { CU_STATUS, CuCard, CuFrame, CuStatusPill } from '../components/clickup'
import type { CuStatus } from '../components/clickup'

const KPIS: [string, string, string, IconName][] = [
  ['Open tasks', '20', '4 more than last week', 'checklist'],
  ['Overdue', '3', 'Oldest is 4 days late', 'alert'],
  ['Done this week', '14', 'Best week this quarter', 'checkCircle'],
  ['Time logged', '62h', 'Across 6 people', 'clock'],
]
const BY_STATUS: [CuStatus, number][] = [
  ['TO DO', 9],
  ['IN PROGRESS', 6],
  ['IN REVIEW', 3],
  ['BLOCKED', 2],
  ['DONE', 14],
]
const OVERDUE = [
  ['Pricing page copy review', 'Tomás Ortega', '2 days late'],
  ['Partner webinar run sheet', 'Dev Patel', '4 days late'],
  ['Retarget lapsed trial users', 'Priya Raman', '1 day late'],
]
/** bar colour per status; To do uses a darker grey than its pill so the bar stays visible */
const BAR: Partial<Record<CuStatus, string>> = { 'TO DO': 'var(--ink-3)' }

function WidgetMenu({ title }: { title: string }) {
  return (
    <Menu>
      <MenuTrigger data-part="Widget menu" aria-label={`${title} card options`} className={btn('ghost', 'sm', 'ms-auto size-7 px-0')}>
        <I name="more" size={14} />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-44">
        {['Edit card', 'Duplicate', 'Full screen', 'Remove card'].map((m) => (
          <MenuItem key={m} className="text-sm">
            {m}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

// design-lint-ignore bar rows: status pill, bar, count
const BAR_COLS = 'grid-cols-[7rem_1fr_2rem]'
const CARD = 'flex min-w-0 flex-col gap-2 rounded-(--radius) border border-line bg-surface p-3'

export function ClickupDashboardCards() {
  const [auto, setAuto] = useState(true)
  const [drill, setDrill] = useState<string | null>(null)
  const total = BY_STATUS.reduce((n, [, v]) => n + v, 0)
  const max = Math.max(...BY_STATUS.map(([, v]) => v))
  return (
    <CuFrame className="p-1.5">
      <CuCard className="@container">
        <header data-part="Page header" className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5">
          <h1 className="text-base font-semibold">Q1 launch dashboard</h1>
          <span className="flex items-center gap-1 rounded-(--radius-sm) bg-(--cu-fill) px-1.5 text-xs text-ink-2">
            <I name="list" size={12} /> Source: Q1 launch
          </span>
          <span className="me-auto text-xs text-ink-2">Refreshed 2 min ago</span>
          <label className="flex items-center gap-2 text-xs text-ink-2">
            <Switch checked={auto} onCheckedChange={setAuto}>
              <SwitchThumb />
            </Switch>
            Auto refresh
          </label>
          <Btn size="sm" variant="primary" icon="plus">
            Card
          </Btn>
        </header>
        <div className="grid min-h-0 flex-1 auto-rows-min gap-2 overflow-auto bg-(--cu-subtle) p-3 grid-cols-2 @lg:grid-cols-4">
          <section data-part="KPI tiles" aria-label="Key numbers" className="contents">
            {KPIS.map(([label, value, note, icon]) => (
              <div key={label} className={CARD}>
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink-2">
                  <I name={icon} size={14} />
                  {label}
                </span>
                <span className="text-2xl font-semibold tabular-nums">{value}</span>
                <span className="text-xs text-ink-2">{note}</span>
              </div>
            ))}
          </section>
          <section data-part="Chart widgets" aria-labelledby="by-status" className={`${CARD} col-span-2`}>
            <header className="flex items-center gap-2">
              <h2 id="by-status" className="text-sm font-semibold">
                Tasks by status
              </h2>
              <span className="text-xs text-ink-2 tabular-nums">{total} tasks</span>
              <WidgetMenu title="Tasks by status" />
            </header>
            <ul className="flex flex-col gap-1">
              {BY_STATUS.map(([s, n]) => (
                <li key={s}>
                  <Tip label={`${n} tasks · ${Math.round((n / total) * 100)}% of ${total}`}>
                    <Button
                      onClick={() => setDrill(`${n} ${s.toLowerCase()} tasks`)}
                      className={`grid h-auto w-full ${BAR_COLS} items-center gap-2 rounded-(--radius-sm) border-0 bg-transparent px-1 py-1 text-start hover:bg-(--cu-hover)`}
                    >
                      <CuStatusPill status={s} className="justify-self-start" />
                      <span aria-hidden="true" className="h-2 rounded-e-sm bg-(--bar)" style={{ width: `${(n / max) * 100}%`, '--bar': BAR[s] ?? CU_STATUS[s].color } as CSSProperties} />
                      <span className="text-end text-sm tabular-nums">{n}</span>
                    </Button>
                  </Tip>
                </li>
              ))}
            </ul>
          </section>
          <section data-part="List widgets" aria-labelledby="overdue" className={`${CARD} col-span-2`}>
            <header className="flex items-center gap-2">
              <h2 id="overdue" className="text-sm font-semibold">
                Overdue tasks
              </h2>
              <span className="text-xs text-ink-2 tabular-nums">{OVERDUE.length}</span>
              <WidgetMenu title="Overdue tasks" />
            </header>
            <ul className="flex flex-col">
              {OVERDUE.map(([name, who, late]) => (
                <li key={name} className="flex h-9 items-center gap-2 border-b border-line text-sm last:border-0">
                  <a href="#" onClick={(e) => (e.preventDefault(), setDrill(name))} className="min-w-0 flex-1 truncate text-ink no-underline hover:underline">
                    {name}
                  </a>
                  <span className="hidden text-xs text-ink-2 @md:inline">{who}</span>
                  <span className="text-xs font-medium text-(--tone-critical-ink)">{late}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        {drill && (
          <p role="status" className="absolute end-4 bottom-4 rounded-(--radius) bg-ink px-3 py-1.5 text-xs text-paper shadow-(--shadow-pop)">
            Opening {drill}…
          </p>
        )}
      </CuCard>
    </CuFrame>
  )
}
