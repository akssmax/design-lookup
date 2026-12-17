import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Tabs } from '@ui-sdk/react/tabs'
import { Ava, Btn, I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuLocationHeader, CuRail, CuStatusPill, CuViewsBar } from '../components/clickup'
import type { CuStatus } from '../components/clickup'

const TASKS = [
  { name: 'Draft the January newsletter and send it to the review group', status: 'IN PROGRESS', where: 'Marketing › Email', who: 'Maya Chen' },
  { name: 'Pricing page copy', status: 'IN PROGRESS', where: 'Marketing › Website', who: 'Tom Okafor' },
  { name: 'Customer story: Acme Labs', status: 'TO DO', where: 'Marketing › Content', who: 'Ana Torres' },
  { name: 'Webinar landing page', status: 'TO DO', where: 'Marketing › Website', who: 'Priya Rao' },
  { name: 'Holiday promo recap', status: 'DONE', where: 'Marketing › Email', who: 'Sam Osei' },
]
const STATUSES: CuStatus[] = ['IN PROGRESS', 'TO DO', 'IN REVIEW', 'DONE']

type Opts = Record<'empty' | 'wrap' | 'locations' | 'closed' | 'autosave' | 'pin' | 'private' | 'protect' | 'default', boolean>

function ToggleRow({ label, icon, on, set }: { label: string; icon: IconName; on: boolean; set: (v: boolean) => void }) {
  return (
    <label data-part="Toggle row" className="flex h-9 cursor-pointer items-center gap-2 px-3 text-xs font-medium hover:bg-muted">
      <I name={icon} size={14} className="text-ink-3" />
      <span className="flex-1">{label}</span>
      <Switch checked={on} onCheckedChange={set}>
        <SwitchThumb />
      </Switch>
    </label>
  )
}

function DrillRow({ label, icon, value }: { label: string; icon: IconName; value?: string }) {
  return (
    <Button
      data-part="Drill-in row"
      className="flex h-9 w-full items-center gap-2 rounded-none border-0 bg-transparent px-3 text-start text-xs font-medium text-ink hover:bg-muted"
    >
      <I name={icon} size={14} className="text-ink-3" />
      <span className="flex-1">{label}</span>
      {value && <span className="text-xs text-ink-3">{value}</span>}
      <I name="chevronRight" size={14} className="text-ink-3" />
    </Button>
  )
}

export function ClickupCustomizeView() {
  const [name, setName] = useState('List')
  const [rail, setRail] = useState('Home')
  const [o, setO] = useState<Opts>({
    empty: false,
    wrap: false,
    locations: true,
    closed: false,
    autosave: true,
    pin: false,
    private: false,
    protect: false,
    default: true,
  })
  const set = (k: keyof Opts) => (v: boolean) => setO({ ...o, [k]: v })
  const groups = STATUSES.filter((s) => (o.closed || s !== 'DONE') && (o.empty || TASKS.some((t) => t.status === s)))
  return (
    <CuFrame className="flex-row">
      <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
      <div className="flex min-w-0 flex-1 p-1.5">
        <CuCard>
          <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Content calendar" />
          <Tabs defaultValue="list" className="shrink-0">
            <CuViewsBar shown={3} />
          </Tabs>
          <div className="flex min-h-0 flex-1">
            <main className="hidden min-w-0 flex-1 flex-col @lg:flex">
              <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-line px-3 text-xs font-medium text-ink-2">
                <I name="list" size={14} />
                {name || 'Untitled view'}
                {o.pin && <I name="pin" size={12} aria-label="Pinned" role="img" />}
                {o.private && <I name="lock" size={12} aria-label="Private" role="img" />}
              </div>
              <div className="min-h-0 flex-1 overflow-auto p-3">
                {groups.map((s) => {
                  const rows = TASKS.filter((t) => t.status === s)
                  return (
                    <section key={s} className="mb-3">
                      <h4 className="mb-1 flex items-center gap-2 text-xs font-medium">
                        <CuStatusPill status={s} />
                        <span className="text-ink-3">{rows.length}</span>
                      </h4>
                      <ul className="rounded-(--radius) border border-line bg-surface">
                        {rows.length === 0 && <li className="px-3 py-2 text-xs text-ink-3">No tasks</li>}
                        {rows.map((t) => (
                          <li key={t.name} className="flex items-start gap-2 border-b border-line px-3 py-1.5 last:border-b-0">
                            <I name="circle" size={14} className="mt-0.5 text-ink-3" />
                            <div className="min-w-0 flex-1">
                              <p className={cx('text-sm', !o.wrap && 'truncate')}>{t.name}</p>
                              {o.locations && <p className="truncate text-xs text-ink-3">{t.where}</p>}
                            </div>
                            <Ava name={t.who} size="xs" className="shrink-0" />
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
                })}
              </div>
            </main>
            <aside aria-label="Customize view" className="flex w-full shrink-0 flex-col border-s border-line bg-surface @lg:w-80">
              <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
                <h3 className="flex-1 text-sm font-semibold">Customize view</h3>
                <IconBtn size="sm" icon="x" label="Close" />
              </header>
              <div className="min-h-0 flex-1 overflow-auto py-2">
                <div className="px-3 pb-2">
                  <Input
                    data-part="View name"
                    aria-label="View name"
                    value={name}
                    onChange={(e) => setName(e.currentTarget.value)}
                    className="h-8 w-full text-sm"
                  />
                </div>
                <DrillRow label="Data source" icon="database" value="Marketing" />
                <hr className="my-2 border-line" />
                <ToggleRow label="Show empty statuses" icon="circleDashed" on={o.empty} set={set('empty')} />
                <ToggleRow label="Wrap text" icon="menu" on={o.wrap} set={set('wrap')} />
                <ToggleRow label="Show task locations" icon="folder" on={o.locations} set={set('locations')} />
                <ToggleRow label="Show closed tasks" icon="checkCircle" on={o.closed} set={set('closed')} />
                <hr className="my-2 border-line" />
                <DrillRow label="Fields" icon="layers" value="3 shown" />
                <DrillRow label="Filter" icon="filter" value="None" />
                <DrillRow label="Group" icon="list" value="Status" />
                <DrillRow label="Subtasks" icon="git" value="Collapsed" />
                <DrillRow label="Templates" icon="files" />
                <hr className="my-2 border-line" />
                <ToggleRow label="Autosave view" icon="refresh" on={o.autosave} set={set('autosave')} />
                <ToggleRow label="Pin view" icon="pin" on={o.pin} set={set('pin')} />
                <ToggleRow label="Private view" icon="lock" on={o.private} set={set('private')} />
                <ToggleRow label="Protect view" icon="shield" on={o.protect} set={set('protect')} />
                <ToggleRow label="Default view" icon="star" on={o.default} set={set('default')} />
              </div>
              <footer data-part="Footer links" className="flex shrink-0 gap-2 border-t border-line p-3">
                <Btn size="sm" icon="link" className="flex-1">
                  Copy link
                </Btn>
                <Btn size="sm" icon="star" className="flex-1">
                  Favorite
                </Btn>
              </footer>
            </aside>
          </div>
        </CuCard>
      </div>
    </CuFrame>
  )
}
