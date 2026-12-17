/** Navigation pieces shared by side-navigation, navigation-rail and nav-tree examples. */
import { Button } from '@ui-sdk/react/button'
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import type { ReactNode } from 'react'
import { Ava, I, IconBtn, Tip, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { useActive } from './_shell'

/* ── Tree ─────────────────────────────────────────────────────────────── */

export type TreeNode = {
  value: string
  label: string
  icon: IconName
  /** trailing count or status letter, e.g. 12 or "M" */
  trail?: string | number
  children?: TreeNode[]
}

export const ancestors = (v: string) =>
  v
    .split('/')
    .map((_, i, a) => a.slice(0, i + 1).join('/'))
    .slice(0, -1)

export function findLabel(nodes: TreeNode[], v: string): string {
  for (const n of nodes) {
    if (n.value === v) return n.label
    const c = n.children && findLabel(n.children, v)
    if (c) return c
  }
  return ''
}

/**
 * ui-sdk Tree for navigation: arrow keys move, Right/Left open and close, Enter opens.
 * `guides` draws indent lines; `hoverActions` shows add/more buttons on hover (mouse shortcuts only).
 */
export function NavTree({
  items,
  current,
  onCurrent,
  label,
  guides,
  hoverActions,
  dense,
  part = 'Nested tree',
  rowPart,
  selectedPart = 'Active indicator',
  extra,
}: {
  items: TreeNode[]
  current: string
  onCurrent: (v: string) => void
  label: string
  guides?: boolean
  hoverActions?: boolean
  dense?: boolean
  part?: string
  /** data-part for each row, e.g. "Tree item" */
  rowPart?: string
  /** data-part on the current row's label */
  selectedPart?: string
  /** extra props for the ui-sdk Tree root, e.g. loadChildren */
  extra?: Partial<React.ComponentProps<typeof Tree>>
}) {
  const render = (nodes: TreeNode[]) =>
    nodes.map((n) => (
      <TreeItem key={n.value} value={n.value} label={n.label} data-part={rowPart}>
        {/* design-lint-ignore indent follows --tree-level, set by ui-sdk Tree */}
        <TreeItemLabel data-part={n.value === current ? selectedPart : undefined} className={cx('group relative flex items-center gap-1.5 rounded-(--radius-sm) pe-1.5 ps-[calc((var(--tree-level)-1)*0.875rem+0.25rem)] text-sm text-ink-2 hover:bg-muted data-current:bg-muted data-current:font-semibold data-current:text-ink', dense ? 'h-6' : 'h-7')}>
          {guides && (
            <span aria-hidden="true" data-part="Indent guide" className="pointer-events-none absolute inset-y-0 start-0 flex">
              {/* design-lint-ignore one hairline per depth level */}
              <span className="ms-[calc((var(--tree-level)-1)*0.875rem-0.375rem)] border-s border-line" />
            </span>
          )}
          {n.children ? (
            <TreeItemIndicator data-part="Expand toggle" className="grid size-4 place-items-center text-ink-3">
              <I name="chevronDown" size={12} />
            </TreeItemIndicator>
          ) : (
            <span className="size-4 shrink-0" />
          )}
          <span data-part="Leading icon" className="inline-flex text-ink-3">
            <I name={n.icon} size={15} />
          </span>
          <span className="min-w-0 flex-1 truncate">{n.label}</span>
          {hoverActions && (
            <span data-part="Hover actions" className="hidden items-center group-hover:flex">
              <IconBtn size="sm" tabIndex={-1} label={`More for ${n.label}`} icon="more" className="size-5" />
              <IconBtn size="sm" tabIndex={-1} label={`Add page inside ${n.label}`} icon="plus" className="size-5" />
            </span>
          )}
          {n.trail !== undefined && (
            <span data-part="Trailing status" className={cx('text-xs tabular-nums text-ink-3', typeof n.trail === 'string' && 'font-mono font-semibold', hoverActions && 'group-hover:hidden')}>
              {n.trail}
            </span>
          )}
        </TreeItemLabel>
        {n.children && <TreeGroup>{render(n.children)}</TreeGroup>}
      </TreeItem>
    ))
  return (
    <Tree aria-label={label} current={current} defaultExpanded={ancestors(current)} onAction={(v) => onCurrent(v)} expandOnPress={false} className="flex flex-col gap-px" data-part={part} {...extra}>
      {render(items)}
    </Tree>
  )
}

/* ── Rail ─────────────────────────────────────────────────────────────── */

export type RailItem = { icon: IconName; label: string; badge?: number | 'dot' }

function BadgeMark({ value, inline }: { value: number | 'dot'; inline?: boolean }) {
  return (
    <span
      data-part="Badge"
      className={cx(
        'grid place-items-center rounded-full bg-accent font-semibold leading-none text-(--accent-ink)',
        value === 'dot' ? 'size-2' : 'h-4 min-w-4 px-1 text-xs',
        !inline && 'absolute end-2 top-0',
      )}
    >
      <span aria-hidden="true">{value === 'dot' ? '' : value}</span>
      <span className="sr-only">{value === 'dot' ? ', new activity' : `, ${value} new`}</span>
    </span>
  )
}

/**
 * Material-style rail: menu button, FAB, then destinations with an active pill and badges.
 * `expanded` shows labels inline (the "expanded rail" / drawer replacement).
 */
export function Rail({
  items,
  active,
  onActive,
  expanded,
  onToggle,
  fab,
  bottom,
  secondary,
}: {
  items: RailItem[]
  active: string
  onActive: (l: string) => void
  expanded?: boolean
  onToggle?: () => void
  fab?: { icon: IconName; label: string }
  bottom?: ReactNode
  secondary?: ReactNode
}) {
  return (
    <nav aria-label="Main" data-part="Icon rail" className={cx('flex h-full shrink-0 flex-col gap-3 bg-paper py-3', expanded ? 'w-56 px-3' : 'w-20 items-center')}>
      {onToggle && (
        <IconBtn data-part="Menu button" data-part-also="Collapse toggle" label={expanded ? 'Collapse navigation' : 'Expand navigation'} aria-expanded={!!expanded} icon="menu" onClick={onToggle} className="size-10 rounded-full" />
      )}
      {fab && (
        <Tip label={fab.label}>
          <Button
            data-part="FAB"
            aria-label={expanded ? undefined : fab.label}
            className={cx('flex h-14 shrink-0 items-center gap-3 rounded-2xl border-0 bg-accent-soft text-sm font-semibold text-ink hover:brightness-95', expanded ? 'w-fit px-4' : 'w-14 justify-center p-0')}
          >
            <I name={fab.icon} size={20} />
            {expanded && fab.label}
          </Button>
        </Tip>
      )}
      <div className={cx('flex flex-col', expanded ? 'gap-0.5' : 'gap-3')}>
        {items.map(({ icon, label, badge }) => {
          const on = active === label
          return (
            <a
              key={label}
              href="#"
              data-part="Destination"
              aria-current={on ? 'page' : undefined}
              data-active={on ? '' : undefined}
              onClick={(e) => {
                prevent(e)
                onActive(label)
              }}
              className={cx(
                'group flex text-ink-2 no-underline',
                expanded ? 'h-12 items-center gap-3 rounded-full px-4 data-active:bg-accent-soft data-active:font-semibold data-active:text-ink' : 'flex-col items-center gap-1 text-xs',
              )}
            >
              <span data-part={on && !expanded ? 'Active indicator' : undefined} className={cx('relative grid place-items-center', !expanded && 'h-8 w-14 rounded-full group-data-active:bg-accent-soft group-data-active:text-ink')}>
                <I name={icon} size={20} />
                {badge !== undefined && !expanded && <BadgeMark value={badge} />}
              </span>
              <span data-part={on && expanded ? 'Active indicator' : undefined} className={cx(expanded ? 'flex-1 text-sm' : 'font-medium group-data-active:font-semibold group-data-active:text-ink')}>
                {label}
              </span>
              {badge !== undefined && expanded && <BadgeMark value={badge} inline />}
            </a>
          )
        })}
      </div>
      {expanded && secondary}
      <div className="flex-1" />
      {bottom && (
        <div data-part="Bottom actions" className={cx('flex flex-col gap-2', !expanded && 'items-center')}>
          {bottom}
        </div>
      )}
    </nav>
  )
}

/** Icon-only activity bar (editor style): each icon swaps the side panel beside it. */
export function ActivityBar({ items, active, onActive }: { items: RailItem[]; active: string; onActive: (l: string) => void }) {
  return (
    <nav aria-label="Views" data-part="Icon rail" className="flex h-full w-12 shrink-0 flex-col items-center border-e border-line bg-muted py-1">
      {items.map(({ icon, label, badge }) => {
        const on = active === label
        return (
          <Tip key={label} label={label}>
            <a
              href="#"
              aria-label={label}
              aria-current={on ? 'page' : undefined}
              data-active={on ? '' : undefined}
              data-part="Destination"
              onClick={(e) => {
                prevent(e)
                onActive(label)
              }}
              className="relative grid size-12 place-items-center border-s-2 border-transparent text-ink-3 hover:text-ink data-active:border-ink data-active:text-ink"
            >
              <I name={icon} size={22} />
              {on && <span data-part="Active indicator" className="sr-only">current</span>}
              {badge !== undefined && <BadgeMark value={badge} />}
            </a>
          </Tip>
        )
      })}
      <div className="flex-1" />
      <div data-part="Bottom actions" className="flex flex-col items-center gap-1 pb-1">
        <IconBtn label="Accounts" icon="user" className="size-10" />
        <IconBtn label="Manage" icon="settings" className="size-10" />
      </div>
    </nav>
  )
}

/** Files and folders for editor-style trees, with git-like status letters. */
export const REPO: TreeNode[] = [
  {
    value: 'src', label: 'src', icon: 'folder', children: [
      {
        value: 'src/checkout', label: 'checkout', icon: 'folder', children: [
          { value: 'src/checkout/CouponField.tsx', label: 'CouponField.tsx', icon: 'code', trail: 'M' },
          { value: 'src/checkout/GiftCard.tsx', label: 'GiftCard.tsx', icon: 'code', trail: 'U' },
          { value: 'src/checkout/totals.ts', label: 'totals.ts', icon: 'code' },
        ],
      },
      { value: 'src/components', label: 'components', icon: 'folder', children: [{ value: 'src/components/Button.tsx', label: 'Button.tsx', icon: 'code' }] },
      { value: 'src/main.tsx', label: 'main.tsx', icon: 'code' },
    ],
  },
  { value: 'tests', label: 'tests', icon: 'folder', children: [{ value: 'tests/checkout.test.ts', label: 'checkout.test.ts', icon: 'code', trail: 'A' }] },
  { value: 'package.json', label: 'package.json', icon: 'file' },
  { value: 'README.md', label: 'README.md', icon: 'doc' },
]

export function CodePane({ file }: { file: string }) {
  const lines = [
    'export function applyCoupon(total: Money, code: string) {',
    '  const coupon = coupons.get(code.trim().toUpperCase())',
    '  if (!coupon) return { total, error: "Code not found" }',
    '  if (giftCard.applied && !coupon.stacksWithGiftCards)',
    '    return { total, error: "Can’t combine with a gift card" }',
    '  return { total: total.minus(coupon.amount) }',
    '}',
  ]
  return (
    <section aria-label={file} className="flex min-w-0 flex-1 flex-col bg-surface">
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-3 text-xs">
        <I name="code" size={14} className="text-ink-3" />
        <span className="truncate font-mono">{file.split('/').pop()}</span>
      </div>
      <pre className="min-h-0 flex-1 overflow-auto p-3 font-mono text-xs leading-relaxed text-ink-2">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-4">
            <span className="w-4 shrink-0 text-right text-ink-3">{i + 1}</span>
            <span className="whitespace-pre">{l}</span>
          </div>
        ))}
      </pre>
    </section>
  )
}

export function UserChip({ name = 'Maya Chen', email = 'maya@northwind.io' }: { name?: string; email?: string }) {
  return (
    <div data-part="Sidebar footer" className="flex items-center gap-2 rounded-(--radius-sm) p-1.5 hover:bg-muted">
      <Ava name={name} size="md" />
      <span className="min-w-0 text-xs">
        <span className="block truncate font-semibold text-ink">{name}</span>
        <span className="block truncate text-ink-3">{email}</span>
      </span>
    </div>
  )
}

export { useActive }
