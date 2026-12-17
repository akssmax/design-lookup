import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Ava, INLINE, IconBtn, cx } from './_kit'
import { ContentPane } from './_shell'
import { ActivityBar, CodePane, NavTree, REPO, Rail, useActive } from './_nav'
import type { RailItem } from './_nav'

const MAIL: RailItem[] = [
  { icon: 'inbox', label: 'Inbox', badge: 12 },
  { icon: 'message', label: 'Chat', badge: 'dot' },
  { icon: 'users', label: 'Spaces' },
  { icon: 'calendar', label: 'Meet' },
]

const bottom = (
  <>
    <IconBtn label="Settings" icon="settings" className="size-10" />
    <Ava name="Maya Chen" size="md" />
  </>
)

/** Variation: Collapsed rail. Icons over one-word labels, always visible, with a FAB on top. */
export function CollapsedRail() {
  const [active, setActive] = useActive('Inbox')
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="flex h-full min-h-0">
      <Rail items={MAIL} active={active} onActive={setActive} expanded={expanded} onToggle={() => setExpanded(!expanded)} fab={{ icon: 'edit', label: 'Compose' }} bottom={bottom} />
      <ContentPane title={active} />
    </div>
  )
}

/** Variation: Expanded rail. The menu button widens the rail to show labels and secondary items. */
export function ExpandedRail() {
  const [active, setActive] = useActive('Inbox')
  const [expanded, setExpanded] = useState(true)
  return (
    <div className="flex h-full min-h-0">
      <Rail
        items={MAIL}
        active={active}
        onActive={setActive}
        expanded={expanded}
        onToggle={() => setExpanded(!expanded)}
        fab={{ icon: 'edit', label: 'Compose' }}
        bottom={expanded ? undefined : bottom}
        secondary={
          <div className="border-t border-line pt-2">
            <p className="px-4 pb-1 text-xs font-medium text-ink-3">Labels</p>
            {['Receipts', 'Travel', 'Hiring'].map((l) => (
              <a key={l} href="#" onClick={(e) => e.preventDefault()} className="flex h-10 items-center gap-3 rounded-full px-4 text-sm text-ink-2 no-underline hover:bg-muted">
                {l}
              </a>
            ))}
          </div>
        }
      />
      <ContentPane title={active} />
    </div>
  )
}

/** Variation: Activity bar. An icon-only strip swaps the side panel beside it. */
export function ActivityBarRail() {
  const [view, setView] = useActive('Explorer')
  const [file, setFile] = useState('src/checkout/CouponField.tsx')
  return (
    <div className="flex h-full min-h-0">
      <ActivityBar
        items={[
          { icon: 'copy', label: 'Explorer' },
          { icon: 'search', label: 'Search' },
          { icon: 'git', label: 'Source control', badge: 3 },
          { icon: 'play', label: 'Run and debug' },
          { icon: 'grid', label: 'Extensions', badge: 1 },
        ]}
        active={view}
        onActive={setView}
      />
      <aside aria-label={view} className="hidden w-52 shrink-0 flex-col border-e border-line bg-paper @md:flex">
        <div className="flex h-9 items-center px-3 text-xs font-semibold text-ink-2">{view}</div>
        {view === 'Explorer' ? (
          <div className="min-h-0 flex-1 overflow-auto px-1">
            <NavTree items={REPO} current={file} onCurrent={setFile} label="Files" dense />
          </div>
        ) : view === 'Source control' ? (
          <ul className="px-2 text-sm">
            {['CouponField.tsx M', 'GiftCard.tsx U', 'checkout.test.ts A'].map((f) => (
              <li key={f} className="flex h-7 items-center justify-between rounded-(--radius-sm) px-2 hover:bg-muted">
                <span>{f.split(' ')[0]}</span>
                <span className="tabular-nums text-xs font-semibold text-ink-3">{f.split(' ')[1]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-3 text-xs text-ink-3">{view}</p>
        )}
      </aside>
      <CodePane file={file} />
    </div>
  )
}

/** Pattern as seen in Material 3: the menu button opens a wide modal rail over the content. */
export function MaterialExpandedModalRail() {
  const [active, setActive] = useActive('Inbox')
  const [open, setOpen] = useState(true)
  // Opens on load to show the pattern; only take focus once the user opens it.
  const [byUser, setByUser] = useState(false)
  return (
    <div className="relative flex h-full min-h-0">
      <Rail
        items={MAIL}
        active={active}
        onActive={setActive}
        onToggle={() => {
          setByUser(true)
          setOpen(true)
        }}
        fab={{ icon: 'edit', label: 'Compose' }}
        bottom={bottom}
      />
      <ContentPane title={active} />
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <DialogBackdrop className={INLINE.backdrop} />
        <DialogContent inline initialFocus={byUser ? 'auto' : 'none'} className={cx(INLINE.left, 'w-64 rounded-e-2xl bg-paper')}>
          <DialogTitle className="sr-only">Navigation</DialogTitle>
          <Rail
            items={MAIL}
            active={active}
            onActive={(l) => {
              setActive(l)
              setOpen(false)
            }}
            expanded
            onToggle={() => setOpen(false)}
            fab={{ icon: 'edit', label: 'Compose' }}
            secondary={
              <div className="border-t border-line pt-2">
                <p className="px-4 pb-1 text-xs font-medium text-ink-3">Labels</p>
                {['Receipts', 'Travel'].map((l) => (
                  <a key={l} href="#" onClick={(e) => e.preventDefault()} className="flex h-10 items-center rounded-full px-4 text-sm text-ink-2 no-underline hover:bg-muted">
                    {l}
                  </a>
                ))}
              </div>
            }
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** Pattern as seen in Slack: a narrow strip of Home, DMs, Activity and Files, with More and your avatar at the bottom. */
export function SlackTabRail() {
  const [active, setActive] = useActive('Home')
  return (
    <div className="flex h-full min-h-0">
      <Rail
        items={[
          { icon: 'home', label: 'Home', badge: 'dot' },
          { icon: 'message', label: 'DMs', badge: 2 },
          { icon: 'bell', label: 'Activity', badge: 5 },
          { icon: 'file', label: 'Files' },
          { icon: 'more', label: 'More' },
        ]}
        active={active}
        onActive={setActive}
        bottom={
          <>
            <IconBtn label="New message" icon="plus" className="size-10 rounded-full bg-muted" />
            <Ava name="Maya Chen" size="md" />
          </>
        }
      />
      <ContentPane title={active} />
    </div>
  )
}
