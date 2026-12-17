/**
 * Pattern as seen in ClickUp: minimized tasks, Docs and chats sit as chips along the bottom on every page. A chip
 * restores its item docked above the tray; × unpins it; Alt+←/→ reorders; "+N" holds the rest.
 */
import { useState } from 'react'
import { IconBtn } from '../_kit'
import { MinimizedTray } from '../components/MinimizedTray'
import type { TrayItem } from '../components/MinimizedTray'
import { CuFrame, CuSpacePage } from '../components/clickup'

const ITEMS: TrayItem[] = [
  { id: 'a', label: 'Draft Q1 launch brief', dot: 'var(--cu-pill-azure)', status: 'In progress' },
  { id: 'b', label: 'Launch messaging', icon: 'doc' },
  { id: 'c', label: 'Pricing page copy review', dot: 'var(--cu-status-violet)', status: 'In review' },
  { id: 'd', label: 'Chat with Dev Patel', icon: 'message' },
  { id: 'e', label: 'Holiday email sequence', dot: 'var(--cu-status-open)', status: 'To do' },
  { id: 'f', label: 'Webinar run sheet', icon: 'doc' },
  { id: 'g', label: 'Weekly status writer', icon: 'bot' },
]

export function ClickupMinimizedTray({ state }: { state?: string }) {
  const [items, setItems] = useState(ITEMS)
  const [open, setOpen] = useState<string | null>(state === 'Restored' ? 'a' : null)
  const current = items.find((i) => i.id === open)
  return (
    <CuFrame>
      <div className="relative flex min-h-0 flex-1 px-1.5 pt-1.5">
        <CuSpacePage className="flex-1" shown={3} />
        {current && (
          <section aria-label={current.label} data-part="Docked panel" className="absolute end-3 bottom-1 z-10 flex w-72 flex-col rounded-(--radius) border border-line bg-surface shadow-(--cu-e4)">
            <header className="flex h-9 items-center gap-1 border-b border-line ps-3 pe-1">
              <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{current.label}</h2>
              <IconBtn size="sm" label="Minimize" icon="minus" onClick={() => setOpen(null)} />
            </header>
            <p className="p-3 text-sm text-ink-2">{current.status ? `${current.status} · due Dec 19 · Maya Chen` : 'Last edited 2 hours ago by Maya Chen.'}</p>
          </section>
        )}
      </div>
      <MinimizedTray
        items={items}
        active={open}
        onRestore={(it) => setOpen((o) => (o === it.id ? null : it.id))}
        onUnpin={(it) => {
          setItems((all) => all.filter((x) => x.id !== it.id))
          if (open === it.id) setOpen(null)
        }}
        onMove={(from, to) =>
          setItems((all) => {
            const next = [...all]
            const [m] = next.splice(from, 1)
            next.splice(to, 0, m)
            return next
          })
        }
        className="h-10"
      />
    </CuFrame>
  )
}
