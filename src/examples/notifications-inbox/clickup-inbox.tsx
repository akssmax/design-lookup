import { useState } from 'react'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Btn, I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'

type Bucket = 'primary' | 'other' | 'later' | 'cleared'
interface Note {
  id: string
  who: string
  what: string
  task: string
  where: string
  when: string
  unread: boolean
  bucket: Bucket
}

const NOTES: Note[] = [
  {
    id: 'n1',
    who: 'Jonas Weber',
    what: 'commented on',
    task: 'Q1 launch checklist',
    where: 'Marketing › Launches',
    when: '4m',
    unread: true,
    bucket: 'primary',
  },
  {
    id: 'n2',
    who: 'Priya Raman',
    what: 'assigned you',
    task: 'Fix invoice PDF margins',
    where: 'Product › Billing',
    when: '22m',
    unread: true,
    bucket: 'primary',
  },
  {
    id: 'n3',
    who: 'Tomás Ortega',
    what: 'changed the due date of',
    task: 'Pricing page copy',
    where: 'Marketing › Website',
    when: '1h',
    unread: true,
    bucket: 'primary',
  },
  {
    id: 'n4',
    who: 'Aiko Tanaka',
    what: 'mentioned you in',
    task: 'Weekly metrics review',
    where: 'Data › Reports',
    when: '3h',
    unread: false,
    bucket: 'primary',
  },
  {
    id: 'n5',
    who: 'Sam Okafor',
    what: 'replied to',
    task: 'Refund policy wording',
    where: 'Support › Macros',
    when: 'Yesterday',
    unread: false,
    bucket: 'primary',
  },
  { id: 'n8', who: 'Grace Kim', what: 'completed', task: 'Holiday promo recap', where: 'Marketing › Email', when: 'Yesterday', unread: false, bucket: 'primary' },
  { id: 'n9', who: 'Omar Haddad', what: 'moved', task: 'Search filters spec', where: 'Product › Discovery', when: 'Tue', unread: false, bucket: 'primary' },
  { id: 'n10', who: 'Ruth Mensah', what: 'commented on', task: 'Churn survey results', where: 'Data › Research', when: 'Mon', unread: false, bucket: 'primary' },
  { id: 'n11', who: 'Ivan Petrov', what: 'assigned you', task: 'Update status page copy', where: 'Support › Docs', when: 'Dec 12', unread: false, bucket: 'primary' },
  {
    id: 'n6',
    who: 'Lena Novak',
    what: 'added you as a watcher on',
    task: 'Rotate API keys',
    where: 'Engineering › Ops',
    when: 'Mon',
    unread: true,
    bucket: 'other',
  },
  { id: 'n7', who: 'Dev Patel', what: 'shared', task: 'Northwind onboarding doc', where: 'Customer success', when: 'Dec 11', unread: false, bucket: 'later' },
]

const TABS: [Bucket, string, IconName][] = [
  ['primary', 'Primary', 'inbox'],
  ['other', 'Other', 'bell'],
  ['later', 'Later', 'clock'],
  ['cleared', 'Cleared', 'check'],
]

// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupInbox({ state = 'Primary' }: { state?: string }) {
  return <ClickupInboxView key={state} state={state} />
}

function ClickupInboxView({ state }: { state: string }) {
  const [notes, setNotes] = useState(() =>
    state === 'Inbox Zero' ? NOTES.map((n) => (n.bucket === 'primary' ? { ...n, bucket: 'cleared' as Bucket, unread: false } : n)) : NOTES,
  )
  const [tab, setTab] = useState<Bucket>('primary')
  const [rail, setRail] = useState('Home')
  const move = (id: string, bucket: Bucket) => setNotes((all) => all.map((n) => (n.id === id ? { ...n, bucket, unread: false } : n)))
  const list = notes.filter((n) => n.bucket === tab)
  const sub = (b: Bucket) => {
    const items = notes.filter((n) => n.bucket === b)
    const unread = items.filter((n) => n.unread).length
    const count = `${items.length} item${items.length === 1 ? '' : 's'}`
    if (b === 'cleared') return count
    return unread ? `${unread} unread` : items.length ? count : 'Empty'
  }
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard>
            <Tabs value={tab} onValueChange={(v) => setTab(v as Bucket)} className="flex min-h-0 flex-1 flex-col">
              <TabsList data-part="Inbox tabs" aria-label="Inbox" className="grid shrink-0 grid-cols-4 border-b border-line">
                {TABS.map(([v, label, icon]) => (
                  <TabsTab
                    key={v}
                    value={v}
                    className="flex h-14 min-w-0 flex-col items-center justify-center gap-0.5 rounded-none border-0 border-b-2 border-transparent px-1 text-ink-2 data-selected:border-accent data-selected:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-1.5 text-sm font-medium">
                      <I name={icon} size={14} />
                      <span className="truncate">{label}</span>
                    </span>
                    <span data-part="Tab count" className="truncate text-xs text-ink-3">
                      {sub(v)}
                    </span>
                  </TabsTab>
                ))}
              </TabsList>
              <div role="toolbar" aria-label="Inbox actions" className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2">
                <Btn size="sm" variant="ghost" icon="filter">
                  Filter
                </Btn>
                <span className="flex-1" />
                <IconBtn size="sm" icon="settings" label="Inbox settings" />
                <Btn
                  data-part="Clear all"
                  size="sm"
                  variant="ghost"
                  icon="check"
                  disabled={tab === 'cleared' || list.length === 0}
                  onClick={() => list.forEach((n) => move(n.id, 'cleared'))}
                >
                  Clear all
                </Btn>
              </div>
              <div className="flex min-h-0 flex-1 flex-col overflow-auto">
                {list.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4 text-center">
                    <div aria-hidden className="relative grid h-36 w-full max-w-sm place-items-center rounded-(--radius) bg-accent-soft">
                      <div className="absolute inset-x-10 top-6 flex flex-col gap-2 opacity-60">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="flex h-6 items-center gap-2 rounded-(--radius-sm) bg-surface px-2">
                            <span className="size-3 rounded-full bg-muted" />
                            <span className="h-1.5 flex-1 rounded-full bg-muted" />
                          </span>
                        ))}
                      </div>
                      <span className="relative grid size-16 place-items-center rounded-full bg-accent text-(--accent-ink) shadow-(--shadow-pop)">
                        <I name="check" size={32} />
                      </span>
                    </div>
                    <p className="text-base font-semibold">{tab === 'primary' ? 'Inbox Zero' : 'Nothing here'}</p>
                    <p className="max-w-xs text-sm text-ink-2">
                      {tab === 'primary' ? 'You’re all caught up. New mentions and assignments land here.' : 'Items you move here will show up in this tab.'}
                    </p>
                  </div>
                ) : (
                  <ul>
                    {list.map((n) => (
                      <li key={n.id} data-part="Notification row" className="group flex items-center gap-3 border-b border-line px-3 py-2 hover:bg-muted">
                        <span
                          className={cx('size-2 shrink-0 rounded-full', n.unread ? 'bg-accent' : 'bg-transparent')}
                          aria-label={n.unread ? 'Unread' : undefined}
                          role={n.unread ? 'img' : undefined}
                        />
                        <Ava name={n.who} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className={cx('truncate text-sm', n.unread && 'font-semibold')}>
                            {n.who.split(' ')[0]} <span className="font-normal text-ink-2">{n.what}</span> {n.task}
                          </p>
                          <p className="truncate text-xs text-ink-3">{n.where}</p>
                        </div>
                        <span className="shrink-0 text-xs text-ink-3">{n.when}</span>
                        {tab !== 'cleared' && (
                          <div className="flex shrink-0 items-center opacity-0 group-first:opacity-100 group-hover:opacity-100 focus-within:opacity-100">
                            {tab !== 'later' && <IconBtn size="sm" icon="clock" label="Later" onClick={() => move(n.id, 'later')} />}
                            <IconBtn size="sm" icon="check" label="Clear" onClick={() => move(n.id, 'cleared')} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Tabs>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
