/**
 * MinimizedTray: a persistent bar of chips for parked work (tasks, docs, chats). A chip restores its item; the × on
 * hover or focus unpins it; Alt+←/→ moves the focused chip. Items past `max` fold into a "+N" menu.
 * Anatomy parts: Tray bar, Minimized item, Status cue, Overflow control.
 */
import type { CSSProperties, KeyboardEvent } from 'react'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { I, IconBtn, Tip, cx } from '../_kit'
import type { IconName } from '../_kit'
import { Button } from '@ui-sdk/react/button'

/** `dot` is a CSS colour, normally a skin variable such as var(--cu-status-azure); the label still names the status. */
export type TrayItem = { id: string; label: string; icon?: IconName; dot?: string; status?: string }

function Cue({ item }: { item: TrayItem }) {
  return item.dot ? (
    <span data-part="Status cue" aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--cue)" style={{ '--cue': item.dot } as CSSProperties} />
  ) : (
    <I name={item.icon ?? 'doc'} size={14} className="shrink-0 text-ink-3" />
  )
}

export function MinimizedTray({
  items,
  max = 4,
  active,
  onRestore,
  onUnpin,
  onMove,
  className,
}: {
  items: TrayItem[]
  max?: number
  /** id of the restored item, drawn pressed */
  active?: string | null
  onRestore: (item: TrayItem) => void
  onUnpin: (item: TrayItem) => void
  onMove?: (from: number, to: number) => void
  className?: string
}) {
  const shown = items.slice(0, max)
  const rest = items.slice(max)
  const key = (e: KeyboardEvent, k: number) => {
    if (!e.altKey || !onMove) return
    const to = e.key === 'ArrowLeft' ? k - 1 : e.key === 'ArrowRight' ? k + 1 : k
    if (to === k || to < 0 || to >= shown.length) return
    e.preventDefault()
    const bar = (e.currentTarget as HTMLElement).closest('[role="toolbar"]')
    onMove(k, to)
    requestAnimationFrame(() => bar?.children[to]?.querySelector<HTMLElement>('[data-part="Minimized item"]')?.focus())
  }
  return (
    <div role="toolbar" aria-label="Minimized items" data-part="Tray bar" className={cx('flex h-8 shrink-0 items-center gap-1 overflow-hidden px-2', className)}>
      {shown.map((it, k) => (
        <span key={it.id} className="group relative flex min-w-0 max-w-48 shrink items-center">
          <Tip label={`${it.status ? `${it.status} · ` : ''}Restore ${it.label}`}>
            <Button
              data-part="Minimized item"
              aria-pressed={active === it.id}
              onClick={() => onRestore(it)}
              onKeyDown={(e) => key(e, k)}
              className="flex h-6 min-w-0 items-center gap-1.5 rounded-(--radius-sm) border border-line bg-surface ps-2 pe-6 text-xs font-medium text-ink shadow-(--cu-e1,none) hover:bg-muted aria-pressed:border-line-strong aria-pressed:bg-muted"
            >
              <Cue item={it} />
              <span className="truncate">{it.label}</span>
            </Button>
          </Tip>
          <IconBtn size="sm" label={`Unpin ${it.label}`} icon="x" onClick={() => onUnpin(it)} className="absolute end-0.5 size-5 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100" />
        </span>
      ))}
      {rest.length > 0 && (
        <Menu>
          <MenuTrigger
            data-part="Overflow control"
            aria-label={`${rest.length} more minimized items`}
            className="flex h-6 shrink-0 items-center gap-0.5 rounded-(--radius-sm) px-1.5 text-xs font-medium text-ink-2 hover:bg-muted data-open:bg-muted"
          >
            +{rest.length}
            <I name="chevronUp" size={12} />
          </MenuTrigger>
          <MenuContent side="top" align="start" className="min-w-52">
            {rest.map((it) => (
              <MenuItem key={it.id} onClick={() => onRestore(it)} className="gap-2 text-sm">
                <Cue item={it} />
                {it.label}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      )}
    </div>
  )
}
