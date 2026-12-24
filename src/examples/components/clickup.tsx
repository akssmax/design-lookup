/**
 * ClickUp look-alike chrome, shared by every clickup-* example (Role 7 and Role 4). Structure only: no logo, mascot
 * or product names in the UI; content is made up (Northwind). Skin: skins/clickup.css, applied by CuFrame.
 *   CuFrame            data-skin root: #f9f9f9 shell with a white content card (CuCard)
 *   CuTopBar           workspace menu · centred search ⌘K + AI Mode toggle · global actions · account
 *   CuWorkspaceMenu    avatar menu: settings and apps, switch list, Create Workspace
 *   CuRail             saturated 56px rail, icon over a small label; Invite and Upgrade at the bottom
 *   CuLocationHeader   breadcrumbs, title + star, Automations / Ask / Share
 *   CuViewsBar         icon+label view tabs with underline, "N more" menu, + View
 *   CuStatusPill       solid uppercase status pill
 *   CuTaskList         list view grouped by status, + column picker, Add task row
 *   CuSpacesTree       Spaces → Folders → Lists tree (ui-sdk Tree, navigation mode) with counts
 *   CuHomeSidebar      Home sidebar: Inbox and friends, Favorites, Spaces tree
 *   CU_WORKFLOW        statuses in their Not started / Active / Done / Closed groups, for pickers
 */
import { useState } from 'react'
import type { CSSProperties, ComponentProps, ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Toggle } from '@ui-sdk/react/toggle'
import { Button } from '@ui-sdk/react/button'
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import { useTable } from '@tanstack/react-table'
import type { ExpandedState, RowSelectionState, SortingState } from '@tanstack/react-table'
import { NavHeading, NavLink } from '../_shell'
import { CuBulkBar, CuCheck, CuSortButton, PRIORITY_ORDER, ariaSort, cuColumns, cuFeatures, dueKey, openGroups, setIds } from './cuTable'
import { Ava, AvaEmpty, Btn, I, IconBtn, Kbd, Tip, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/clickup.css'

/* ── frame ─────────────────────────────────────────────────────────────── */

export function CuFrame({ className, children, ...rest }: ComponentProps<'div'>) {
  return (
    <div data-skin="clickup" className={cx('relative flex h-full min-h-0 flex-col overflow-hidden bg-(--cu-shell) font-(family-name:--font-sans) text-ink', className)} {...rest}>
      {children}
    </div>
  )
}

/** The floating white content card on the shell. */
export function CuCard({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cx('flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--cu-e1)', className)} {...rest} />
}

/* ── status ────────────────────────────────────────────────────────────── */

export type CuStatus = 'TO DO' | 'IN PROGRESS' | 'IN REVIEW' | 'BLOCKED' | 'DONE' | 'PAID' | 'READY'
export const CU_STATUS: Record<CuStatus, { color: string; icon: IconName; on?: 'light' | 'open' }> = {
  'TO DO': { color: 'var(--cu-fill)', icon: 'circleDashed', on: 'open' },
  'IN PROGRESS': { color: 'var(--cu-pill-azure)', icon: 'circleHalf' },
  'IN REVIEW': { color: 'var(--cu-status-violet)', icon: 'eye' },
  BLOCKED: { color: 'var(--cu-status-red)', icon: 'xCircle' },
  READY: { color: 'var(--cu-status-yellow)', icon: 'circleDot', on: 'light' },
  DONE: { color: 'var(--cu-pill-green)', icon: 'checkCircle' },
  PAID: { color: 'var(--cu-pill-green)', icon: 'checkCircle' },
}

/** The ClickUp status colours by name, each with a fill and the text colour that passes 4.5:1 on it. */
export type CuColor = 'red' | 'pink' | 'violet' | 'purple' | 'blue' | 'azure' | 'teal' | 'mint' | 'green' | 'yellow' | 'orange' | 'brown' | 'grey' | 'open'
const ON = 'var(--cu-status-on)'
const ON_LIGHT = 'var(--cu-status-on-light)'
export const CU_COLOR: Record<CuColor, { fill: string; ink: string }> = {
  red: { fill: 'var(--cu-status-red)', ink: ON },
  pink: { fill: 'var(--cu-status-pink)', ink: ON },
  violet: { fill: 'var(--cu-status-violet)', ink: ON },
  purple: { fill: 'var(--cu-status-purple)', ink: ON },
  blue: { fill: 'var(--cu-status-blue)', ink: ON },
  azure: { fill: 'var(--cu-pill-azure)', ink: ON },
  teal: { fill: 'var(--cu-status-teal)', ink: ON },
  mint: { fill: 'var(--cu-status-mint)', ink: ON_LIGHT },
  green: { fill: 'var(--cu-pill-green)', ink: ON },
  yellow: { fill: 'var(--cu-status-yellow)', ink: ON_LIGHT },
  orange: { fill: 'var(--cu-status-orange)', ink: ON_LIGHT },
  brown: { fill: 'var(--cu-status-brown)', ink: ON_LIGHT },
  grey: { fill: 'var(--cu-status-grey)', ink: ON },
  open: { fill: 'var(--cu-fill)', ink: 'var(--ink-2)' },
}

/** Any solid ClickUp pill: a label in a status colour, with an optional icon so state never rests on colour alone. */
export function CuPill({
  label,
  color,
  icon,
  trailing,
  className,
  ...rest
}: Omit<ComponentProps<'span'>, 'color'> & {
  label: ReactNode
  color: CuColor
  icon?: IconName
  /** after the label, outside it (a count, a chevron), so it never wraps under a long name */
  trailing?: ReactNode
}) {
  const c = CU_COLOR[color]
  return (
    <span
      data-part="Container"
      className={cx(
        'inline-flex h-(--sb-h) shrink-0 items-center gap-1 rounded-(--sb-radius) bg-(--pill) px-(--sb-pad) text-(length:--sb-font) leading-none font-(--sb-weight) tracking-(--sb-track) text-(--pill-ink) uppercase',
        className,
      )}
      style={{ '--pill': c.fill, '--pill-ink': c.ink } as CSSProperties}
      {...rest}
    >
      {icon && <I name={icon} size={12} aria-hidden="true" />}
      <span data-part="Label">{label}</span>
      {trailing}
    </span>
  )
}

const STATUS_COLOR: Record<CuStatus, CuColor> = { 'TO DO': 'open', 'IN PROGRESS': 'azure', 'IN REVIEW': 'violet', BLOCKED: 'red', READY: 'yellow', DONE: 'green', PAID: 'green' }

/** A pill for a task status. Built-in statuses bring their colour and icon; a custom one (a hiring pipeline, say) passes `color` and, if it wants one, `icon`. */
export function CuStatusPill({
  status,
  color,
  icon = true,
  ...rest
}: Omit<ComponentProps<'span'>, 'color'> & { status: CuStatus | (string & {}); color?: CuColor; icon?: boolean | IconName; trailing?: ReactNode }) {
  const known = Object.hasOwn(CU_STATUS, status) ? (status as CuStatus) : undefined
  const glyph = typeof icon === 'string' ? icon : icon && known ? CU_STATUS[known].icon : undefined
  return <CuPill label={status} color={color ?? (known ? STATUS_COLOR[known] : 'grey')} icon={glyph} {...rest} />
}

/* ── workspace menu ────────────────────────────────────────────────────── */

export const WORKSPACES = ['Northwind', 'Northwind Labs', 'Acme Retail']

export function CuWorkspaceMenu({ defaultOpen, compact }: { defaultOpen?: boolean; compact?: boolean }) {
  const [ws, setWs] = useState(WORKSPACES[0])
  return (
    <Menu defaultOpen={defaultOpen}>
      <MenuTrigger
        data-part="Current workspace trigger"
        data-part-also="Workspace switcher"
        aria-label={`Workspace: ${ws}`}
        className="flex h-8 min-w-0 items-center gap-2 rounded-(--radius-sm) px-1.5 text-sm font-semibold text-ink hover:bg-(--cu-fill) data-open:bg-(--cu-fill)"
      >
        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-(--radius-sm) bg-accent text-xs font-bold text-(--accent-ink)">
          {ws[0]}
        </span>
        {!compact && <span className="hidden truncate @md:block">{ws}</span>}
        <I name="chevronDown" size={14} className="shrink-0 text-ink-3" />
      </MenuTrigger>
      <MenuContent align="start" className="w-72">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-(--radius-sm) bg-accent text-sm font-bold text-(--accent-ink)">
            {ws[0]}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{ws}</p>
            <p className="text-xs text-ink-3">Business plan · 24 members</p>
          </div>
        </div>
        <MenuGroup data-part="Workspace settings">
          <MenuItem className="gap-2 text-sm">
            <I name="settings" size={16} /> Settings
          </MenuItem>
          <MenuItem className="gap-2 text-sm">
            <I name="users" size={16} /> Manage people
          </MenuItem>
          <MenuItem className="gap-2 text-sm">
            <I name="puzzle" size={16} /> Apps
          </MenuItem>
          <MenuItem className="gap-2 text-sm">
            <I name="zap" size={16} /> Automations
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup data-part="Workspace list">
          <MenuGroupLabel className="px-2 py-1 text-xs font-medium text-ink-3">Switch workspaces</MenuGroupLabel>
          <MenuRadioGroup value={ws} onValueChange={(v) => setWs(String(v))}>
            {WORKSPACES.map((w) => (
              <MenuRadioItem key={w} value={w} className="gap-2 text-sm">
                <span aria-hidden="true" className="grid size-5 place-items-center rounded-(--radius-sm) bg-muted text-xs font-semibold text-ink-2">
                  {w[0]}
                </span>
                {w}
                <MenuItemIndicator className="ms-auto">
                  <I name="check" size={14} />
                </MenuItemIndicator>
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem data-part="Create workspace" className="gap-2 text-sm">
          <I name="plus" size={16} /> Create Workspace
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

/* ── top bar ───────────────────────────────────────────────────────────── */

export function CuTopBar({
  onSearch,
  aiMode,
  onAiMode,
  workspaceOpen,
  searchPart = 'Search',
  className,
  ...rest
}: Omit<ComponentProps<'header'>, 'children'> & {
  onSearch?: () => void
  aiMode?: boolean
  onAiMode?: (on: boolean) => void
  workspaceOpen?: boolean
  /** the anatomy name for the search box, when a pattern calls it something else */
  searchPart?: string
}) {
  return (
    <header className={cx('flex h-11 shrink-0 items-center gap-2 px-2', className)} {...rest}>
      <div className="flex min-w-0 flex-1 basis-0 items-center">
        <CuWorkspaceMenu defaultOpen={workspaceOpen} />
      </div>
      <div className="flex min-w-0 shrink items-center gap-1.5">
        <Button
          data-part={searchPart}
          onClick={onSearch}
          aria-keyshortcuts="Meta+K"
          className="flex h-8 w-40 min-w-0 items-center gap-2 rounded-(--radius-sm) border border-line bg-surface px-2.5 text-xs text-ink-3 shadow-(--cu-e1) hover:border-line-strong @xl:w-80"
        >
          <I name="search" size={14} />
          <span className="flex-1 truncate text-start">Search</span>
          <span className="hidden @md:contents">
            <Kbd>⌘K</Kbd>
          </span>
        </Button>
        <Toggle
          data-part="AI Mode toggle"
          pressed={aiMode}
          onPressedChange={onAiMode}
          className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-medium text-ink-2 hover:text-ink data-pressed:border-transparent data-pressed:bg-accent data-pressed:text-(--accent-ink)"
        >
          <I name="sparkle" size={14} />
          <span className="hidden @md:inline">AI Mode</span>
        </Toggle>
      </div>
      <div className="flex min-w-0 flex-1 basis-0 items-center justify-end gap-0.5">
        <div data-part="Global actions" className="hidden items-center gap-0.5 @lg:flex">
          <IconBtn size="sm" label="Create task" icon="addSquare" />
          <IconBtn size="sm" label="My work" icon="checklist" />
          <IconBtn size="sm" label="Notepad" icon="note" />
          <IconBtn size="sm" label="Reminder" icon="clock" />
        </div>
        <Tip label="Maya Chen">
          <Button data-part="Account menu" aria-label="Account" className="ms-1 grid size-8 place-items-center rounded-full border-0 bg-transparent p-0 hover:bg-(--cu-fill)">
            <Ava name="Maya Chen" size="xs" />
          </Button>
        </Tip>
      </div>
    </header>
  )
}

/* ── rail ──────────────────────────────────────────────────────────────── */

export type RailItem = { label: string; icon: IconName; badge?: number }
export const RAIL: RailItem[] = [
  { label: 'Home', icon: 'home', badge: 3 },
  { label: 'Planner', icon: 'calendar' },
  { label: 'AI', icon: 'sparkle' },
  { label: 'Teams', icon: 'users' },
  { label: 'Docs', icon: 'doc' },
  { label: 'Dashboards', icon: 'dashboard' },
  { label: 'Whiteboards', icon: 'grid' },
  { label: 'More', icon: 'more' },
]
export const RAIL_BOTTOM: RailItem[] = [
  { label: 'Invite', icon: 'user' },
  { label: 'Upgrade', icon: 'zap' },
]

/** One rail destination: icon over a small label, white on the saturated rail. */
function RailLink({ item, active, onSelect, onPreview }: { item: RailItem; active: boolean; onSelect: (l: string) => void; onPreview?: (l: string) => void }) {
  return (
    <a
      href="#"
      data-part="Destination"
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      onClick={(e) => {
        prevent(e)
        onSelect(item.label)
      }}
      onMouseEnter={() => onPreview?.(item.label)}
      onFocus={() => onPreview?.(item.label)}
      className="group relative flex w-full flex-col items-center gap-0.5 rounded-(--radius-sm) py-1 text-(--cu-rail-ink) no-underline opacity-80 hover:opacity-100 data-active:opacity-100"
    >
      <span
        data-part={active ? 'Active indicator' : undefined}
        className="relative grid size-8 place-items-center rounded-(--radius-sm) group-hover:bg-(--cu-rail-ink)/15 group-data-active:bg-(--cu-rail-ink)/25"
      >
        <I name={item.icon} size={18} />
        {item.badge ? (
          <span
            data-part="Badge"
            className="absolute -end-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-(--tone-critical-solid) px-1 text-xs leading-none font-semibold text-(--tone-critical-on) tabular-nums"
          >
            {item.badge}
            <span className="sr-only"> unread</span>
          </span>
        ) : null}
      </span>
      {/* design-lint-ignore 10px: the longest rail label (Whiteboards) has to fit the rail */}
      <span className="max-w-full truncate text-[0.625rem] leading-tight font-medium">{item.label}</span>
    </a>
  )
}

export function CuRail({
  active,
  onSelect,
  onPreview,
  items = RAIL,
  bottom = RAIL_BOTTOM,
  className,
}: {
  active: string
  onSelect: (label: string) => void
  /** hover or focus, for a flyout preview */
  onPreview?: (label: string) => void
  items?: RailItem[]
  bottom?: RailItem[]
  className?: string
}) {
  return (
    <nav aria-label="Global" className={cx('flex min-h-0 w-16 shrink-0 flex-col items-center gap-1 bg-(--cu-rail-bg) py-2', className)}>
      <IconBtn size="sm" label="Collapse sidebar" icon="sidebar" data-part="Menu button" className="mb-1 shrink-0 text-(--cu-rail-ink) hover:bg-(--cu-rail-ink)/15 hover:text-(--cu-rail-ink)" />
      {/* In a short frame the top items scroll; the bottom actions stay pinned. */}
      <div className="cu-rail-scroll flex min-h-0 w-full flex-1 flex-col items-center gap-1 overflow-y-auto">
        {items.map((it) => (
          <RailLink key={it.label} item={it} active={active === it.label} onSelect={onSelect} onPreview={onPreview} />
        ))}
      </div>
      <div data-part="Bottom actions" className="flex w-full shrink-0 flex-col items-center gap-1">
        {bottom.map((it) => (
          <RailLink key={it.label} item={it} active={active === it.label} onSelect={onSelect} />
        ))}
      </div>
    </nav>
  )
}

/* ── location header + views bar ───────────────────────────────────────── */

export function CuLocationHeader({
  crumbs,
  title,
  meta,
  children,
  part = 'Location header',
  className,
}: {
  crumbs: string[]
  title: string
  meta?: ReactNode
  children?: ReactNode
  /** the anatomy name for the header, e.g. "Page header" */
  part?: string
  className?: string
}) {
  const [starred, setStarred] = useState(false)
  return (
    <div data-part={part} className={cx('flex min-h-11 shrink-0 items-center gap-2 px-3', className)}>
      <nav aria-label="Breadcrumbs" data-part="Breadcrumbs" className="hidden min-w-0 items-center gap-1 overflow-hidden text-xs text-ink-3 @lg:flex">
        {crumbs.map((c) => (
          <span key={c} className="flex items-center gap-1">
            <a href="#" onClick={prevent} className="truncate text-ink-2 no-underline hover:text-ink hover:underline">
              {c}
            </a>
            <I name="chevronRight" size={12} />
          </span>
        ))}
      </nav>
      <h2 data-part="Title" className="max-w-full shrink-0 truncate text-sm font-semibold text-ink @max-md:shrink">
        {title}
      </h2>
      {meta && (
        <span data-part="Metadata" className="hidden shrink-0 text-xs text-ink-2 @md:inline">
          {meta}
        </span>
      )}
      <Toggle
        aria-label="Favorite"
        pressed={starred}
        onPressedChange={setStarred}
        className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent text-ink-3 hover:bg-(--cu-fill) data-pressed:text-(--cu-status-yellow)"
      >
        <I name="star" size={14} />
      </Toggle>
      <IconBtn size="sm" label="Location settings" icon="more" />
      <span className="flex-1" />
      {children ?? (
        <>
          <div data-part="Secondary actions" className="hidden items-center gap-1 @xl:flex">
            <Btn size="sm" variant="ghost" icon="zap">
              Automations
            </Btn>
            <Btn size="sm" variant="ghost" icon="sparkle">
              Ask
            </Btn>
          </div>
          <Btn size="sm" variant="primary" icon="users" data-part="Primary action">
            Share
          </Btn>
        </>
      )}
    </div>
  )
}

export type CuView = { value: string; label: string; icon: IconName }
export const CU_VIEWS: CuView[] = [
  { value: 'overview', label: 'Overview', icon: 'dashboard' },
  { value: 'list', label: 'List', icon: 'list' },
  { value: 'board', label: 'Board', icon: 'board' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
  { value: 'gantt', label: 'Gantt', icon: 'timeline' },
  { value: 'table', label: 'Table', icon: 'table' },
]

const VIEWS_PARTS = { bar: 'View tabs', underline: 'Active view underline', add: 'Add view button', more: 'More views', menu: 'View actions menu', pinned: undefined as string | undefined }

/** Tabs for the views; `shown` tabs stay visible, the rest fold into "N more". Put TabsPanels next to it in a Tabs root. */
/** Tabs kept on a phone; the rest of `shown` fold into the "more" menu there. */
const PHONE_TABS = 2

export function CuViewsBar({
  views = CU_VIEWS,
  shown = 4,
  parts,
  onAdd,
  addOpen,
  className,
}: {
  views?: CuView[]
  shown?: number
  parts?: Partial<typeof VIEWS_PARTS>
  /** "+ View" pressed; pair with `addOpen` when it opens a picker, so the button says it is expanded */
  onAdd?: () => void
  addOpen?: boolean
  className?: string
}) {
  const p = { ...VIEWS_PARTS, ...parts }
  const visible = views.slice(0, shown)
  const extra = views.slice(shown)
  // on a phone only PHONE_TABS stay; the menu also lists the visible ones that fold
  const folded = views.slice(Math.min(shown, PHONE_TABS))
  return (
    <div className={cx('flex h-9 shrink-0 items-stretch gap-1 border-b border-line px-2', className)}>
      <TabsList data-part={p.bar} className="flex min-w-0 items-stretch gap-0.5 overflow-hidden border-0">
        {visible.map((v, i) => (
          <TabsTab
            key={v.value}
            value={v.value}
            data-part={p.pinned}
            className={cx(
              'group relative h-full min-h-0 shrink-0 items-center gap-1.5 border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:text-ink data-selected:text-ink',
              i < PHONE_TABS ? 'flex' : 'hidden @md:flex',
            )}
          >
            <I name={v.icon} size={14} />
            {v.label}
            <span data-part={p.underline} aria-hidden="true" className="absolute inset-x-1.5 bottom-0 h-0.5 rounded-full bg-accent opacity-0 group-data-selected:opacity-100" />
          </TabsTab>
        ))}
      </TabsList>
      {folded.length > 0 && (
        <span className={cx('contents', extra.length === 0 && '@md:hidden')}>
          <Menu>
            <MenuTrigger data-part={p.more} className="my-1 flex shrink-0 items-center gap-1 rounded-(--radius-sm) px-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-open:bg-(--cu-fill)">
              <span className="@md:hidden">{folded.length}</span>
              <span className="hidden @md:inline">{extra.length}</span> more
              <I name="chevronDown" size={12} />
            </MenuTrigger>
            <MenuContent align="start" className="min-w-44">
              {folded.map((v, i) => (
                <MenuItem key={v.value} className={cx('gap-2 text-sm', i < shown - PHONE_TABS && '@md:hidden')}>
                  <I name={v.icon} size={16} /> {v.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        </span>
      )}
      <Btn size="sm" variant="ghost" icon="plus" data-part={p.add} onClick={onAdd} aria-haspopup={addOpen === undefined ? undefined : 'dialog'} aria-expanded={addOpen} className="my-1 shrink-0">
        View
      </Btn>
    </div>
  )
}

/* ── list view grouped by status ───────────────────────────────────────── */

export type CuTask = { id: string; name: string; status: CuStatus; assignee?: string; due?: string; priority?: 'Urgent' | 'High' | 'Normal' | 'Low'; subtasks?: number }

export const CU_TASKS: CuTask[] = [
  { id: 't1', name: 'Draft Q1 launch brief', status: 'IN PROGRESS', assignee: 'Maya Chen', due: 'Dec 19', priority: 'High', subtasks: 3 },
  { id: 't2', name: 'Pricing page copy review', status: 'IN PROGRESS', assignee: 'Tomás Ortega', due: 'Dec 18', priority: 'Urgent' },
  { id: 't3', name: 'Partner webinar run sheet', status: 'IN REVIEW', assignee: 'Dev Patel', due: 'Dec 22', priority: 'Normal' },
  { id: 't4', name: 'Retarget lapsed trial users', status: 'TO DO', assignee: 'Aiko Tanaka', due: 'Jan 6', priority: 'Normal' },
  { id: 't5', name: 'Holiday email sequence', status: 'TO DO', due: 'Jan 8', priority: 'Low' },
  { id: 't6', name: 'Case study: Kestrel Metals', status: 'TO DO', assignee: 'Sam Okafor', priority: 'High' },
  { id: 't7', name: 'Update brand asset library', status: 'DONE', assignee: 'Priya Raman', due: 'Dec 12', priority: 'Low' },
]

export const PRIORITY_TONE: Record<NonNullable<CuTask['priority']>, string> = {
  Urgent: 'var(--cu-status-red)',
  High: 'var(--cu-status-yellow)',
  Normal: 'var(--cu-status-blue)',
  Low: 'var(--ink-3)',
}

export function CuPriority({ level }: { level?: CuTask['priority'] }) {
  if (!level) return <span className="text-ink-3">—</span>
  return (
    <span className="flex items-center gap-1.5 text-xs text-ink-2">
      <span style={{ color: PRIORITY_TONE[level] } as CSSProperties}>
        <I name="flag" size={14} />
      </span>
      {level}
    </span>
  )
}

// design-lint-ignore list columns: name flexes, the rest are fixed like the product's
const COLS = 'grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_2rem] items-center gap-2 @lg:grid-cols-[minmax(0,1fr)_6rem_5.5rem_5.5rem_2rem]'
const TC = cuColumns<CuTask>()
const TASK_COLUMNS = TC.columns([
  TC.accessor('name', { header: 'Name', sortFn: 'alphanumeric' }),
  TC.accessor('status', { header: 'Status' }),
  TC.accessor((t) => t.assignee, { id: 'assignee', header: 'Assignee', sortFn: 'text', sortUndefined: 'last' }),
  TC.accessor((t) => dueKey(t.due), { id: 'due', header: 'Due date', sortFn: 'basic', sortDescFirst: false, sortUndefined: 'last' }),
  TC.accessor((t) => (t.priority ? PRIORITY_ORDER.indexOf(t.priority) : undefined), { id: 'priority', header: 'Priority', sortFn: 'basic', sortDescFirst: false, sortUndefined: 'last' }),
])

/** List view grouped by status. TanStack Table owns grouping, collapse (expanded state), sorting and selection. */
export function CuTaskList({
  tasks: initial = CU_TASKS,
  groups = ['IN PROGRESS', 'IN REVIEW', 'TO DO', 'DONE'],
  collapsed = ['DONE'],
  onOpen,
  openId,
  className,
}: {
  tasks?: CuTask[]
  groups?: CuStatus[]
  collapsed?: CuStatus[]
  onOpen?: (t: CuTask) => void
  openId?: string | null
  className?: string
}) {
  const [tasks, setTasks] = useState(initial)
  const [sorting, setSorting] = useState<SortingState>([])
  const [expanded, setExpanded] = useState<ExpandedState>(() => openGroups('status', groups, collapsed))
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const table = useTable({
    features: cuFeatures,
    columns: TASK_COLUMNS,
    data: tasks,
    getRowId: (t) => t.id,
    initialState: { grouping: ['status'] },
    state: { sorting, expanded, rowSelection },
    onSortingChange: setSorting,
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
    autoResetExpanded: false,
  })
  const [adding, setAdding] = useState<CuStatus | null>(null)
  const [draft, setDraft] = useState('')
  const add = (status: CuStatus) => {
    if (draft.trim()) setTasks((t) => [...t, { id: `n${t.length}`, name: draft.trim(), status }])
    setDraft('')
    setAdding(null)
  }
  const byStatus = new Map(table.getSortedRowModel().rows.map((r) => [r.groupingValue as CuStatus, r.subRows]))
  const selected = tasks.filter((t) => rowSelection[t.id])
  const any = selected.length > 0
  const setMany = (ids: string[], on: boolean) => table.setRowSelection((s) => setIds(s, ids, on))
  const isOpen = (g: CuStatus) => expanded === true || !!expanded[`status:${g}`]
  const col = (id: string) => table.getColumn(id)!
  const bulk = (f: (t: CuTask) => CuTask | null) => {
    setTasks((ts) => ts.flatMap((t) => (rowSelection[t.id] ? (f(t) ?? []) : [t])))
    table.resetRowSelection()
  }
  return (
    <div className={cx('relative flex min-h-0 flex-col', className)}>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 py-2">
        {groups.map((g) => {
          const rows = byStatus.get(g) ?? []
          const ids = rows.map((r) => r.id)
          const n = ids.filter((id) => rowSelection[id]).length
          const open = isOpen(g)
          return (
            <section key={g} aria-label={`${g} tasks`} className="group/g flex flex-col">
              <div data-part="Section header" className="flex h-8 items-center gap-2">
                <Button
                  aria-label={`${g} group`}
                  aria-expanded={open}
                  onClick={() => table.setExpanded((e) => ({ ...(e === true ? openGroups('status', groups) : e), [`status:${g}`]: !open }))}
                  className="grid size-6 min-h-0 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-(--cu-fill)"
                >
                  <I name="chevronRight" size={14} className={cx('transition-transform', open && 'rotate-90')} />
                </Button>
                <CuStatusPill status={g} data-part="Status pill" />
                <span data-part="Task count" className="text-xs text-ink-3 tabular-nums">
                  {rows.length}
                </span>
              </div>
              {open && (
                <div role="table" aria-label={`${g} tasks`} className="flex flex-col">
                  <div role="row" className="group/h flex h-8 items-center border-b border-line text-xs text-ink-2">
                    <span className="grid w-8 shrink-0 place-items-center">
                      {rows.length > 0 && (
                        <CuCheck
                          label={`Select all ${g.toLowerCase()} tasks`}
                          checked={n === 0 ? false : n === ids.length ? true : 'indeterminate'}
                          onChange={(on) => setMany(ids, on)}
                          className={cx(!any && 'opacity-0 group-hover/h:opacity-100 focus-visible:opacity-100')}
                        />
                      )}
                    </span>
                    <span className={COLS}>
                      <span role="columnheader" aria-sort={ariaSort(col('name'))} className="min-w-0">
                        <CuSortButton column={col('name')}>Name</CuSortButton>
                      </span>
                      {(['assignee', 'due', 'priority'] as const).map((id) => (
                        <span key={id} role="columnheader" aria-sort={ariaSort(col(id))} className="hidden min-w-0 @lg:block">
                          <CuSortButton column={col(id)}>{String(col(id).columnDef.header)}</CuSortButton>
                        </span>
                      ))}
                      <span role="columnheader" className="grid place-items-center">
                        <IconBtn size="xs" label="Add column" icon="plus" />
                      </span>
                    </span>
                  </div>
                  {rows.map((r) => {
                    const t = r.original
                    const on = r.getIsSelected()
                    return (
                      <div
                        key={r.id}
                        role="row"
                        aria-selected={openId === t.id || on || undefined}
                        className="group/r flex h-9 items-center border-b border-line text-sm hover:bg-(--cu-hover) aria-selected:bg-accent-soft"
                      >
                        <span className="grid w-8 shrink-0 place-items-center">
                          <CuCheck
                            label={`Select ${t.name}`}
                            checked={on}
                            onChange={(v) => r.toggleSelected(v)}
                            data-part="Row checkbox"
                            className={cx(!any && 'opacity-0 group-hover/r:opacity-100 focus-visible:opacity-100')}
                          />
                        </span>
                        <span className={COLS}>
                          <span role="cell" className="flex min-w-0 items-center gap-2">
                            <span className="shrink-0" style={{ color: CU_STATUS[t.status].on === 'open' ? 'var(--ink-3)' : CU_STATUS[t.status].color } as CSSProperties}>
                              <I name={CU_STATUS[t.status].icon} size={14} aria-label={t.status.toLowerCase()} />
                            </span>
                            <a
                              href="#"
                              onClick={(e) => {
                                prevent(e)
                                onOpen?.(t)
                              }}
                              className="truncate text-ink no-underline hover:underline"
                            >
                              {t.name}
                            </a>
                            {t.subtasks ? (
                              <span className="flex shrink-0 items-center gap-0.5 text-xs text-ink-2">
                                <I name="layers" size={12} />
                                {t.subtasks}
                              </span>
                            ) : null}
                          </span>
                          <span role="cell" className="hidden items-center @lg:flex">
                            {t.assignee ? <Ava name={t.assignee} size="xs" /> : <AvaEmpty size="xs" />}
                          </span>
                          <span role="cell" className="hidden text-xs text-ink-2 @lg:block">
                            {t.due ?? <span className="text-ink-3">—</span>}
                          </span>
                          <span role="cell" className="hidden @lg:block">
                            <CuPriority level={t.priority} />
                          </span>
                          <span role="cell" />
                        </span>
                      </div>
                    )
                  })}
                  <div data-part="Add task row" className="flex h-9 items-center ps-8">
                    {adding === g ? (
                      <Input
                        autoFocus
                        aria-label={`New task in ${g}`}
                        placeholder="Task name, Enter to save"
                        value={draft}
                        onValueChange={setDraft}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') add(g)
                          if (e.key === 'Escape') setAdding(null)
                        }}
                        onBlur={() => add(g)}
                        className="h-7 w-full max-w-sm text-sm"
                      />
                    ) : (
                      <Btn size="sm" variant="ghost" icon="plus" onClick={() => setAdding(g)} className="-ms-2 border-0 px-2 text-ink-2">
                        Add Task
                      </Btn>
                    )}
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>
      <CuBulkBar count={selected.length} onClear={() => table.resetRowSelection()}>
        <Btn size="sm" variant="ghost" icon="checkCircle" onClick={() => bulk((t) => ({ ...t, status: 'DONE' }))}>
          Mark done
        </Btn>
        <Btn size="sm" variant="ghost" icon="trash" onClick={() => bulk(() => null)}>
          Delete
        </Btn>
      </CuBulkBar>
    </div>
  )
}

/* ── a space page: location header, views bar, List / Board / Overview ─── */

export function CuBoard({ tasks = CU_TASKS, groups = ['TO DO', 'IN PROGRESS', 'IN REVIEW', 'DONE'] as CuStatus[] }: { tasks?: CuTask[]; groups?: CuStatus[] }) {
  return (
    <div className="flex h-full min-h-0 gap-2 overflow-x-auto p-3">
      {groups.map((g, k) => {
        const rows = tasks.filter((t) => t.status === g)
        return (
          <section key={g} aria-label={g} className={cx('flex w-56 shrink-0 flex-col gap-1.5 rounded-(--radius) bg-(--cu-fill) p-1.5', k > 2 && 'hidden @xl:flex')}>
            <header className="flex h-7 items-center gap-2 px-1">
              <CuStatusPill status={g} />
              <span className="text-xs text-ink-2 tabular-nums">{rows.length}</span>
            </header>
            {rows.map((t) => (
              <article key={t.id} className="flex flex-col gap-2 rounded-(--radius-sm) border border-line bg-surface p-2 text-sm shadow-(--cu-e1)">
                <p className="line-clamp-2">{t.name}</p>
                <div className="flex items-center gap-2">
                  {t.assignee && <Ava name={t.assignee} size="xs" />}
                  {t.due && <span className="text-xs text-ink-2">{t.due}</span>}
                  <span className="ms-auto">
                    <CuPriority level={t.priority} />
                  </span>
                </div>
              </article>
            ))}
            <Btn size="sm" variant="ghost" icon="plus" className="justify-start text-ink-2">
              Add Task
            </Btn>
          </section>
        )
      })}
    </div>
  )
}

/** Location header + views bar + panels inside the white card. `parts` renames the views-bar anatomy. */
/** The row under the views bar that changes how the current view shows its tasks. */
export function CuViewToolbar({
  onFilter,
  filterOpen,
  filterTrigger,
}: {
  /** Filter pressed; pair with `filterOpen` so the button says it is expanded */
  onFilter?: () => void
  filterOpen?: boolean
  /** your own trigger in the Filter slot, e.g. a Popover with a PopoverTrigger styled `btn('ghost', 'sm')` */
  filterTrigger?: ReactNode
} = {}) {
  return (
    <div data-part="View toolbar" role="toolbar" aria-label="View options" className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-3">
      <Btn size="sm" variant="ghost" icon="layers">
        Group: Status
      </Btn>
      <span className="hidden @md:contents">
        <Btn size="sm" variant="ghost" icon="list">
          Subtasks
        </Btn>
      </span>
      <span className="flex-1" />
      {filterTrigger ?? (
        <Btn size="sm" variant="ghost" icon="filter" onClick={onFilter} aria-haspopup={filterOpen === undefined ? undefined : 'dialog'} aria-expanded={filterOpen}>
          Filter
        </Btn>
      )}
      <span className="hidden @md:contents">
        <Btn size="sm" variant="ghost" icon="user">
          Assignee
        </Btn>
      </span>
      <IconBtn size="sm" label="Search tasks" icon="search" />
      <IconBtn size="sm" label="Customize view" icon="sliders" />
    </div>
  )
}

export function CuSpacePage({
  title = 'Q1 launch',
  crumbs = ['Northwind', 'Marketing'],
  defaultView = 'list',
  views,
  shown,
  parts,
  header = true,
  meta,
  toolbar,
  headerPart,
  className,
}: {
  title?: string
  crumbs?: string[]
  defaultView?: string
  views?: CuView[]
  shown?: number
  parts?: Partial<typeof VIEWS_PARTS>
  header?: boolean
  /** short facts beside the title, e.g. "7 tasks · edited 2h ago" */
  meta?: ReactNode
  /** show the per-view toolbar (search, group, filter, assignee) under the views bar */
  toolbar?: boolean
  /** the anatomy name for the location header, e.g. "Page header" */
  headerPart?: string
  className?: string
}) {
  return (
    <CuCard className={className}>
      {header && <CuLocationHeader crumbs={crumbs} title={title} meta={meta} part={headerPart} />}
      <Tabs defaultValue={defaultView} className="flex min-h-0 flex-1 flex-col">
        <CuViewsBar views={views} shown={shown} parts={parts} />
        {toolbar && <CuViewToolbar />}
        <TabsPanel value="overview" data-part="View content" className="min-h-0 flex-1 overflow-auto p-3">
          <div className="grid gap-2 @lg:grid-cols-3">
            {[
              ['Open tasks', '5', 'checklist'],
              ['Due this week', '3', 'calendar'],
              ['Docs', '4', 'doc'],
            ].map(([l, v, icon]) => (
              <div key={l} className="flex items-center gap-3 rounded-(--radius) border border-line p-3">
                <I name={icon as IconName} size={18} className="text-ink-3" />
                <div>
                  <p className="text-xs text-ink-2">{l}</p>
                  <p className="text-lg font-semibold tabular-nums">{v}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsPanel>
        <TabsPanel value="list" data-part="View content" className="min-h-0 flex-1 p-0">
          <CuTaskList className="h-full" />
        </TabsPanel>
        <TabsPanel value="board" data-part="View content" className="min-h-0 flex-1 p-0">
          <CuBoard />
        </TabsPanel>
        {['calendar', 'gantt', 'table'].map((v) => (
          <TabsPanel key={v} value={v} data-part="View content" className="min-h-0 flex-1 p-4 text-sm text-ink-2">
            5 open tasks across 3 assignees. Due dates run from Dec 18 to Jan 8.
          </TabsPanel>
        ))}
      </Tabs>
    </CuCard>
  )
}

/* ── spaces tree + home sidebar ────────────────────────────────────────── */

export type CuNode = { value: string; label: string; icon?: IconName; space?: CuColor; count?: number; children?: CuNode[] }
export const CU_SPACES: CuNode[] = [
  { value: 'everything', label: 'Everything', icon: 'grid' },
  {
    value: 'marketing',
    label: 'Marketing',
    space: 'purple',
    children: [
      {
        value: 'campaigns',
        label: 'Campaigns',
        icon: 'folder',
        children: [
          { value: 'q1-launch', label: 'Q1 launch', icon: 'list', count: 7 },
          { value: 'webinars', label: 'Webinars', icon: 'list', count: 4 },
        ],
      },
      { value: 'content', label: 'Content calendar', icon: 'list', count: 12 },
    ],
  },
  {
    value: 'product',
    label: 'Product',
    space: 'teal',
    children: [
      { value: 'roadmap', label: 'Roadmap', icon: 'list', count: 31 },
      {
        value: 'sprints',
        label: 'Sprints',
        icon: 'folder',
        children: [
          { value: 'sprint-14', label: 'Sprint 14', icon: 'list', count: 23 },
          { value: 'sprint-15', label: 'Sprint 15', icon: 'list', count: 8 },
        ],
      },
    ],
  },
  { value: 'support', label: 'Support', space: 'orange', children: [{ value: 'tickets', label: 'Tickets', icon: 'list', count: 18 }] },
]
const flatNodes = (n: CuNode[]): CuNode[] => n.flatMap((x) => [x, ...flatNodes(x.children ?? [])])
/** Finds a node of CU_SPACES by value, with the trail of labels above it. */
export const cuNode = (value: string) => {
  const walk = (n: CuNode[], trail: string[]): { node: CuNode; trail: string[] } | undefined => {
    for (const x of n) {
      if (x.value === value) return { node: x, trail }
      const hit = x.children && walk(x.children, [...trail, x.label])
      if (hit) return hit
    }
  }
  return walk(CU_SPACES, ['Northwind'])
}

function SpaceItems({ items, current }: { items: CuNode[]; current: string }) {
  return items.map((n) => (
    <TreeItem key={n.value} value={n.value}>
      <TreeItemLabel
        render={n.children ? undefined : <a href="#" />}
        data-part={n.value === current ? 'Active indicator' : undefined}
        className="group/row h-8 gap-2 pe-2 text-sm text-ink-2 no-underline hover:bg-(--cu-fill) hover:text-ink data-current:bg-accent-soft data-current:font-medium data-current:text-ink"
      >
        {n.children && (
          <TreeItemIndicator className="grid size-4 shrink-0 place-items-center text-ink-3">
            <I name="chevronRight" size={12} className="transition-transform group-data-expanded/row:rotate-90" />
          </TreeItemIndicator>
        )}
        {n.space ? (
          <span
            aria-hidden="true"
            className="grid size-5 shrink-0 place-items-center rounded-(--radius-sm) bg-(--sp) text-xs font-semibold text-(--sp-ink)"
            style={{ '--sp': CU_COLOR[n.space].fill, '--sp-ink': CU_COLOR[n.space].ink } as CSSProperties}
          >
            {n.label[0]}
          </span>
        ) : (
          n.icon && (
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center text-ink-3">
              <I name={n.icon} size={16} />
            </span>
          )
        )}
        <span className="min-w-0 flex-1 truncate">{n.label}</span>
        {n.count != null && <span className="text-xs text-ink-2 tabular-nums">{n.count}</span>}
      </TreeItemLabel>
      {n.children && (
        <TreeGroup className="mt-0">
          <SpaceItems items={n.children} current={current} />
        </TreeGroup>
      )}
    </TreeItem>
  ))
}

/** Spaces → Folders → Lists. A navigation tree: Lists are links, Spaces and Folders expand. */
export function CuSpacesTree({ current, onCurrent, className }: { current: string; onCurrent: (value: string) => void; className?: string }) {
  return (
    <Tree
      aria-label="Spaces"
      data-part="Nested tree"
      items={CU_SPACES}
      mode="none"
      current={current}
      defaultExpanded={['marketing', 'campaigns']}
      onAction={(value, { event }) => {
        if (flatNodes(CU_SPACES).find((n) => n.value === value)?.children) return
        event?.preventDefault()
        onCurrent(value)
      }}
      className={cx('max-w-none', className)}
    >
      <SpaceItems items={CU_SPACES} current={current} />
    </Tree>
  )
}

/** The Home sidebar beside the rail: Inbox and friends, Favorites, then the Spaces tree. */
export function CuHomeSidebar({
  current,
  onCurrent,
  onCollapse,
  className,
  ...rest
}: Omit<ComponentProps<'nav'>, 'children'> & { current: string; onCurrent: (value: string) => void; onCollapse?: () => void }) {
  return (
    <nav aria-label="Home sidebar" className={cx('flex w-60 shrink-0 flex-col gap-3 overflow-y-auto p-2', className)} {...rest}>
      <div data-part="Sidebar header" className="flex h-8 shrink-0 items-center gap-1 ps-1">
        <h2 className="flex-1 truncate text-sm font-semibold">Home</h2>
        <IconBtn size="sm" label="Create" icon="plus" />
        {onCollapse && <IconBtn size="sm" label="Collapse sidebar" icon="sidebar" data-part="Collapse toggle" onClick={onCollapse} />}
      </div>
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavLink icon="inbox" label="Inbox" count={3} />
        <NavLink icon="reply" label="Replies" />
        <NavLink icon="at" label="Assigned comments" count={2} />
        <NavLink icon="checkCircle" label="My tasks" />
      </div>
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavHeading>Favorites</NavHeading>
        <NavLink icon="list" label="Q1 launch" active={current === 'q1-launch'} onSelect={() => onCurrent('q1-launch')} />
        <NavLink icon="list" label="Sprint 14" active={current === 'sprint-14'} onSelect={() => onCurrent('sprint-14')} />
      </div>
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavHeading action={<IconBtn size="xs" label="Create Space" icon="plus" />}>Spaces</NavHeading>
        <CuSpacesTree current={current} onCurrent={onCurrent} />
      </div>
    </nav>
  )
}

/* ── status workflow, for pickers ──────────────────────────────────────── */

export type CuGroup = 'Not started' | 'Active' | 'Done' | 'Closed'
export type CuWorkflowStatus = { name: string; color: CuColor; icon: IconName; group: CuGroup }
/** A list's statuses in ClickUp's four groups; Complete is the one Closed status. */
export const CU_WORKFLOW: CuWorkflowStatus[] = [
  { name: 'TO DO', color: 'open', icon: 'circleDashed', group: 'Not started' },
  { name: 'IN PROGRESS', color: 'azure', icon: 'circleHalf', group: 'Active' },
  { name: 'IN REVIEW', color: 'violet', icon: 'eye', group: 'Active' },
  { name: 'BLOCKED', color: 'red', icon: 'xCircle', group: 'Active' },
  { name: 'READY', color: 'yellow', icon: 'circleDot', group: 'Done' },
  { name: 'COMPLETE', color: 'green', icon: 'checkCircle', group: 'Closed' },
]
export const CU_GROUPS: CuGroup[] = ['Not started', 'Active', 'Done', 'Closed']
