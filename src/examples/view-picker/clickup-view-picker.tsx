import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import type { IconSvgElement } from '@hugeicons/react'
import { Activity01Icon, ChartGanttIcon, FormIcon, HierarchyIcon, ShapesIcon, SheetIcon } from '@hugeicons/core-free-icons'
import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Tabs, TabsPanel } from '@ui-sdk/react/tabs'
import { I, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CuBoard, CuCard, CuFrame, CuLocationHeader, CuRail, CuTaskList, CuViewsBar } from '../components/clickup'
import type { CuView } from '../components/clickup'

type Tile = { label: string; icon: IconName | IconSvgElement; hint: string }

const TASK_VIEWS: Tile[] = [
  { label: 'List', icon: 'list', hint: 'Tasks grouped in rows' },
  { label: 'Gantt', icon: ChartGanttIcon, hint: 'Bars on a date axis' },
  { label: 'Calendar', icon: 'calendar', hint: 'Tasks by due date' },
  { label: 'Board', icon: 'board', hint: 'Columns by status' },
  { label: 'Dashboard', icon: 'dashboard', hint: 'Charts and cards' },
  { label: 'Table', icon: 'table', hint: 'Spreadsheet of fields' },
  { label: 'Timeline', icon: 'timeline', hint: 'Lanes over time' },
  { label: 'Activity', icon: Activity01Icon, hint: 'Feed of changes' },
  { label: 'Workload', icon: 'chartBar', hint: 'Capacity per person' },
  { label: 'Mind map', icon: HierarchyIcon, hint: 'Tasks as a tree' },
  { label: 'Team', icon: 'team', hint: 'Who is on what' },
  { label: 'Map', icon: 'map', hint: 'Tasks with a location' },
  { label: 'Gallery', icon: 'gallery', hint: 'Cards with covers' },
]

const FILE_VIEWS: Tile[] = [
  { label: 'Doc', icon: 'doc', hint: 'Pages and wikis' },
  { label: 'Whiteboard', icon: ShapesIcon, hint: 'Free-form canvas' },
  { label: 'Sheet', icon: SheetIcon, hint: 'Rows and formulas' },
  { label: 'Form', icon: FormIcon, hint: 'Collect requests' },
  { label: 'Embed', icon: 'code', hint: 'Another site or file' },
  { label: 'Collection', icon: 'files', hint: 'Saved set of items' },
]

function Ico({ icon }: { icon: Tile['icon'] }) {
  return typeof icon === 'string' ? <I name={icon} /> : <HugeiconsIcon icon={icon} size={16} strokeWidth={1.5} aria-hidden="true" />
}

export function ClickupViewPicker() {
  const [rail, setRail] = useState('Home')
  const [tabs, setTabs] = useState<CuView[]>([
    { value: 'list', label: 'List', icon: 'list' },
    { value: 'board', label: 'Board', icon: 'board' },
  ])
  const [tab, setTab] = useState('list')
  const [picking, setPicking] = useState(true)
  const [q, setQ] = useState('')
  const match = (t: Tile) => t.label.toLowerCase().includes(q.trim().toLowerCase())
  const sections = [
    { title: 'Views for tasks', tint: 'bg-accent-soft text-ink', items: TASK_VIEWS.filter(match) },
    { title: 'Files', tint: 'bg-muted text-ink-2', items: FILE_VIEWS.filter(match) },
  ]
  const add = (t: Tile) => {
    const label = tabs.some((x) => x.label === t.label) ? `${t.label} 2` : t.label
    setTabs([...tabs, { value: label, label, icon: typeof t.icon === 'string' ? t.icon : 'view' }])
    setTab(label)
    setPicking(false)
    setQ('')
  }

  return (
    <CuFrame className="@container flex-row">
      <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
      <div className="flex min-w-0 flex-1 p-1.5">
        <CuCard className="@container">
          <CuLocationHeader crumbs={['Northwind', 'Product']} title="Sprint 14" meta="7 tasks" />
          <Tabs
            value={tab}
            onValueChange={(v) => {
              if (!v) return
              setTab(v)
              setPicking(false)
            }}
            className="flex min-h-0 flex-1 flex-col"
          >
            {/* the shared views bar has no add handler, so catch its + View press here */}
            <div
              onClickCapture={(e) => (e.target as Element).closest('[data-part="Add view button"]') && setPicking(true)}
              // design-lint-ignore marks the shared + View button as the open one
              className={cx(picking && `[&_[data-part='Add_view_button']]:bg-(--cu-fill) [&_[data-part='Add_view_button']]:text-ink`)}
            >
              <CuViewsBar views={tabs} shown={5} />
            </div>
            {!picking &&
              tabs.map((t) => (
                <TabsPanel key={t.value} value={t.value} className="min-h-0 flex-1 p-0">
                  {t.value === 'board' ? <CuBoard /> : <CuTaskList className="h-full" />}
                </TabsPanel>
              ))}
            {picking && (
              <div className="min-h-0 flex-1 overflow-auto">
                <div className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
                  <div className="flex flex-col gap-2 @lg:flex-row @lg:items-center">
                    <InputGroup data-part="View search" className="h-9 min-w-0 flex-1 gap-2 bg-surface px-2.5">
                      <I name="sparkle" className="text-accent" />
                      <Input aria-label="Search or describe your view" value={q} onValueChange={setQ} placeholder="Search or describe your view" className="h-8 text-sm" />
                      <InputClear aria-label="Clear" className="grid size-5 place-items-center rounded-full text-ink-3 hover:bg-muted">
                        <I name="x" size={12} />
                      </InputClear>
                    </InputGroup>
                    <div className="flex items-center gap-4 text-sm">
                      <div data-part="Privacy options" role="group" aria-label="View privacy" className="flex items-center gap-4">
                        {['Private', 'Pin'].map((o) => (
                          <label key={o} className="flex items-center gap-1.5">
                            <Checkbox defaultChecked={o === 'Pin'}>
                              <CheckboxIndicator>
                                <I name="check" size={12} />
                              </CheckboxIndicator>
                            </Checkbox>
                            {o}
                          </label>
                        ))}
                      </div>
                      <a data-part="Templates link" href="#" onClick={prevent} className="ms-auto flex items-center gap-1 text-ink-2 hover:text-ink @lg:ms-0">
                        <I name="layers" size={14} />
                        Templates
                      </a>
                    </div>
                  </div>

                  {sections.map(
                    (s) =>
                      s.items.length > 0 && (
                        <section key={s.title} aria-label={s.title} className="flex flex-col gap-2">
                          <h3 data-part="Section heading" className="text-xs font-semibold text-ink-3">
                            {s.title}
                          </h3>
                          <div className="grid grid-cols-1 gap-1 @sm:grid-cols-2 @lg:grid-cols-3">
                            {s.items.map((t) => (
                              <Button
                                key={t.label}
                                data-part="View tile"
                                onClick={() => add(t)}
                                className="flex h-12 items-center justify-start gap-2.5 rounded-(--radius-sm) border border-transparent bg-transparent px-2 text-start hover:border-line hover:bg-surface"
                              >
                                <span aria-hidden="true" className={cx('grid size-8 shrink-0 place-items-center rounded-(--radius-sm)', s.tint)}>
                                  <Ico icon={t.icon} />
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-medium">{t.label}</span>
                                  <span className="block truncate text-xs text-ink-3">{t.hint}</span>
                                </span>
                              </Button>
                            ))}
                          </div>
                        </section>
                      ),
                  )}
                  {sections.every((s) => s.items.length === 0) && (
                    <p role="status" className="flex items-center gap-2 rounded-(--radius) border border-dashed border-line-strong p-4 text-sm text-ink-2">
                      <I name="sparkle" className="text-accent" />
                      No view matches “{q}”. Try List, Board or Doc.
                    </p>
                  )}
                </div>
              </div>
            )}
          </Tabs>
        </CuCard>
      </div>
    </CuFrame>
  )
}
