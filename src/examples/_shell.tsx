/** Shared pieces for desktop shell examples (side nav, app shell, settings…). Token classes only. */
import { useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { Tooltip, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Ava, Badge, I, ISSUES, PriorityIcon, STATUS, TipContent, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/** Current item state for a nav: `[active, setActive]`. */
export const useActive = (initial: string) => useState(initial)

type NavLinkProps = Omit<ComponentProps<'a'>, 'onSelect'> & {
  icon?: IconName
  label: string
  count?: number | string
  active?: boolean
  /** icon-only rail: hides the label and shows it as a tooltip */
  collapsed?: boolean
  onSelect?: (label: string) => void
  depth?: number
  strong?: boolean
}

/** A sidebar link. Active = `aria-current="page"`, a muted fill and semibold text. */
export function NavLink({ icon, label, count, active, collapsed, onSelect, depth = 0, strong, className, ...rest }: NavLinkProps) {
  const link = (
    <a
      href="#"
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      data-part={active ? 'Active indicator' : undefined}
      aria-label={collapsed ? label : undefined}
      onClick={(e) => {
        prevent(e)
        onSelect?.(label)
      }}
      className={cx(
        'group flex min-w-0 items-center gap-2 rounded-(--radius-sm) text-sm text-ink-2 no-underline outline-offset-0 hover:bg-muted hover:text-ink',
        'data-active:bg-muted data-active:font-semibold data-active:text-ink',
        collapsed ? 'size-8 shrink-0 justify-center' : 'h-7 px-2',
        strong && 'font-semibold text-ink',
        className,
      )}
      style={depth ? { paddingInlineStart: `${8 + depth * 14}px` } : undefined}
      {...rest}
    >
      {icon && <I name={icon} size={16} className="text-ink-3 group-data-active:text-ink" />}
      {!collapsed && <span className="min-w-0 flex-1 truncate">{label}</span>}
      {!collapsed && count !== undefined && <span className="text-xs tabular-nums text-ink-3">{count}</span>}
    </a>
  )
  if (!collapsed) return link
  return (
    <Tooltip delay={200}>
      <TooltipTrigger render={link} />
      <TipContent>{label}</TipContent>
    </Tooltip>
  )
}

export function NavHeading({ children, action, ...rest }: ComponentProps<'div'> & { action?: ReactNode }) {
  return (
    <div className="flex h-7 items-center justify-between px-2 pt-2 text-xs font-medium text-ink-3" {...rest}>
      <span className="truncate">{children}</span>
      {action}
    </div>
  )
}

/** Square workspace mark from initials, no logos. */
export function OrgMark({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  return (
    <span aria-hidden="true" className={cx('grid shrink-0 place-items-center rounded-(--radius-sm) bg-ink font-semibold text-paper', size === 'sm' ? 'size-5 text-xs' : 'size-6 text-xs')}>
      {name[0]}
    </span>
  )
}

/** A realistic, compact work list to fill the content area of a shell. */
export function IssueRows({ count = 10, dense = true }: { count?: number; dense?: boolean }) {
  return (
    <ul className="min-w-0 divide-y divide-line">
      {ISSUES.slice(0, count).map((i) => (
        <li key={i.key} className={cx('flex min-w-0 items-center gap-2.5 px-4 text-sm', dense ? 'h-9' : 'h-11')}>
          <PriorityIcon level={i.priority} />
          <span className="hidden w-14 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{i.key}</span>
          <I name={STATUS[i.status].icon} size={14} className="text-ink-2" />
          <span className="min-w-0 flex-1 truncate">{i.title}</span>
          <span className="hidden gap-1 @xl:flex">
            {i.labels.map((l) => (
              <Badge key={l} tone="outline">
                {l}
              </Badge>
            ))}
          </span>
          <span className="hidden w-12 text-right text-xs text-ink-3 @md:inline">{i.due}</span>
          <Ava name={i.assignee} size="xs" />
        </li>
      ))}
    </ul>
  )
}

/** Content area with a slim page header and a list. */
export function ContentPane({ title, children, actions, part = 'Content area' }: { title: string; children?: ReactNode; actions?: ReactNode; part?: string }) {
  return (
    <main data-part={part} className="flex min-w-0 flex-1 flex-col overflow-hidden bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
        {actions}
      </div>
      <div className="min-h-0 flex-1 overflow-auto">{children ?? <IssueRows />}</div>
    </main>
  )
}
