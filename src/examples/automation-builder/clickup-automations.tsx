import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Button } from '@ui-sdk/react/button'
import { Btn, I, INLINE, IconBtn, btn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CANDIDATES, CuRoot, Due, StatusIcon, StatusPill } from '../_clickup'
import type { CuColor, StatusName } from '../_clickup'
import { useDialog } from '../components/Dialog'
import { CuLocation } from '../list-view/clickup-list'

const SUGGESTIONS: { title: string; line: string; icon: IconName; c: CuColor }[] = [
  { title: 'Run a workflow', line: 'Chain steps when a candidate changes stage', icon: 'timeline', c: 'purple' },
  { title: 'Assign incoming tasks automatically', line: 'New applicants go to the recruiter on rota', icon: 'users', c: 'blue' },
  { title: 'Daily standup', line: 'Post what moved yesterday at 9:00 each morning', icon: 'clock', c: 'teal' },
  { title: 'Weekly roll-up', line: 'Sum up hires and open roles every Friday', icon: 'chartBar', c: 'orange' },
  { title: 'Stale check', line: 'Flag candidates with no update for 5 days', icon: 'alert', c: 'red' },
  { title: 'Repeat until done', line: 'Re-open a reminder until the task is closed', icon: 'cycle', c: 'green' },
]

/** The hiring list behind the panel. */
function Page() {
  const groups: StatusName[] = ['Interview', 'Screening', 'Offer']
  return (
    <div className="flex h-full flex-col">
      <CuLocation
        end={
          <DialogTrigger className={btn('ghost', 'sm')}>
            <I name="zap" size={14} />
            Automations
          </DialogTrigger>
        }
      />
      <div className="min-h-0 flex-1 overflow-auto bg-paper px-3 py-2">
        {groups.map((g) => {
          const rows = CANDIDATES.filter((c) => c.status === g)
          return (
            <section key={g} className="mb-3">
              <StatusPill name={g} count={rows.length} />
              <ul className="mt-1">
                {rows.map((c) => (
                  <li key={c.id} className="flex h-9 items-center gap-2 border-b border-line px-1 text-sm">
                    <StatusIcon name={c.status} size={14} />
                    <span className="min-w-0 flex-1 truncate">{c.name}</span>
                    <span className="hidden w-48 truncate text-xs text-ink-2 @md:block">{c.role}</span>
                    <Due c={c} className="w-14" />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

/** Abstract rule rows: trigger → action, drawn from tokens. */
function Illustration() {
  return (
    <div aria-hidden="true" className="flex w-full max-w-60 flex-col gap-1.5 rounded-(--radius) border border-line bg-muted p-3">
      {[
        ['w-16', 'w-10'],
        ['w-12', 'w-14'],
        ['w-20', 'w-8'],
      ].map(([a, b], i) => (
        <div key={a + b} className={cx('flex items-center gap-2 rounded-(--radius-sm) bg-surface px-2 py-1.5 cu-e1', i > 0 && 'opacity-60')}>
          <span className={cx('grid size-5 place-items-center rounded-(--radius-sm)', i === 0 ? 'bg-accent text-(--accent-ink)' : 'bg-muted text-ink-3')}>
            <I name="zap" size={12} />
          </span>
          <span className={cx('h-1.5 rounded-full bg-line-strong', a)} />
          <I name="arrowRight" size={12} className="text-ink-3" />
          <span className={cx('h-1.5 rounded-full bg-line-strong', b)} />
        </div>
      ))}
    </div>
  )
}

const TAB =
  'relative flex h-full items-center gap-1.5 border-0 bg-transparent px-2 text-sm font-medium text-ink-2 hover:text-ink data-selected:text-ink after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full data-selected:after:bg-accent'

export function ClickupAutomations() {
  const panel = useDialog(true)
  return (
    <CuRoot>
      <Dialog open={panel.open} onOpenChange={panel.setOpen} modal="trap-focus">
        <Page />
        <DialogContent inline initialFocus={panel.byUser ? 'auto' : 'none'} className={cx(INLINE.right, 'flex flex-col bg-paper')}>
          <Tabs defaultValue="automations" className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-12 shrink-0 items-center gap-1 border-b border-line ps-2 pe-2">
              <TabsList data-part="Automation tabs" aria-label="Automations" className="flex h-full min-w-0 flex-1 items-stretch gap-0.5 border-0">
                <TabsTab value="automations" className={TAB}>
                  <I name="zap" size={14} className="hidden @sm:block" />
                  <DialogTitle render={<span />}>Automations</DialogTitle>
                </TabsTab>
                <TabsTab value="manage" className={TAB}>
                  Manage
                </TabsTab>
                <TabsTab value="activity" className={TAB}>
                  Activity
                </TabsTab>
              </TabsList>
              <IconBtn label="Close" icon="x" size="sm" onClick={() => panel.setOpen(false)} />
            </div>

            <TabsPanel value="automations" className="min-h-0 flex-1 overflow-auto">
              <section data-part="Empty state" className="flex flex-col items-center gap-3 px-5 pt-5 pb-4 text-center">
                <Illustration />
                <h3 className="text-base font-semibold">
                  Let's create your first task automation
                </h3>
                <p className="text-sm text-ink-2">
                  Let the list move, assign and remind for you when something changes.
                </p>
                <Btn variant="primary" icon="plus">
                  Add automation
                </Btn>
              </section>
              <div className="border-t border-line px-3 pt-3 pb-4">
                <p id="auto-suggestions" className="px-2 pb-1 text-xs font-semibold text-ink-3">
                  Suggested for this List
                </p>
                <ul data-part="Recipe list" aria-labelledby="auto-suggestions" className="flex flex-col">
                  {SUGGESTIONS.map((s) => (
                    <li key={s.title}>
                      <Button data-part="Recipe item" className="group flex h-auto w-full items-center gap-3 rounded-(--radius-sm) border-0 bg-transparent px-2 py-2 text-start whitespace-normal hover:bg-(--cu-hover)">
                        <span data-cu-c={s.c} className="cu-chip grid size-8 shrink-0 place-items-center rounded-(--radius-sm)">
                          <I name={s.icon} size={16} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ink">{s.title}</span>
                          <span className="block truncate text-xs text-ink-3">{s.line}</span>
                        </span>
                        <I name="chevronRight" size={14} className="text-ink-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsPanel>
            <TabsPanel value="manage" className="min-h-0 flex-1 overflow-auto p-5 text-sm text-ink-2">
              No automations on this List yet. The ones you add show here, with an on/off switch each.
            </TabsPanel>
            <TabsPanel value="activity" className="min-h-0 flex-1 overflow-auto p-5 text-sm text-ink-2">
              Nothing has run yet. Each run is logged here with what it changed.
            </TabsPanel>
          </Tabs>
        </DialogContent>
      </Dialog>
    </CuRoot>
  )
}
