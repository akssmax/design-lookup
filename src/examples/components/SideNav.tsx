/**
 * Side navigation built with ui-sdk: one export per layout (SideNavSidebar, SideNavRail, SideNavEnterprise, SideNavMobile);
 * a `data-skin` scope (src/examples/skins/*.css) supplies that system's tokens, sizes and active marker.
 *
 * Variants: sidebar · rail · icons (collapsible to icons) · inset · floating · enterprise (header + panel + switcher)
 * · drawer (phone, modal) · tab-bar (phone). It adapts to its own width like a real shell:
 * 900px and up as designed, 520–900px an icon rail, under 520px a top bar with a drawer and/or a tab bar.
 */
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import { Button } from '@ui-sdk/react/button'
import { I, INLINE, IconBtn, Tip, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/_base.css'

/* ── Content model ────────────────────────────────────────────────────── */

export type NavItem = {
  id: string
  label: string
  icon?: IconName
  /** a character shown in place of an icon, e.g. "#" for a channel */
  glyph?: string
  /** initials for a tile or avatar (servers, people, teams) */
  avatar?: string
  /** quiet trailing number */
  count?: number
  /** attention badge: a number or a dot */
  badge?: number | 'dot'
  /** unread: label drawn bold */
  unread?: boolean
  /** trailing status letter, e.g. "M" */
  status?: string
  muted?: boolean
  /** presence dot on an avatar */
  online?: boolean
  children?: NavItem[]
  /** start expanded (trees) */
  open?: boolean
}

export type NavSection = {
  id: string
  title?: string
  items: NavItem[]
  /** title row opens and closes the group */
  collapsible?: boolean
  defaultOpen?: boolean
  /** shows a + button beside the title */
  add?: string
  /** render the items as a ui-sdk tree */
  tree?: boolean
  /** row actions revealed on hover (trees) */
  hoverActions?: boolean
  /** tree chevron at the end of the row instead of the start (shadcn) */
  chevronEnd?: boolean
  /** a vertical guide line beside nested rows */
  guides?: boolean
}

export type NavRail = {
  /** pill: icon in a pill, label below (Material) · bar: icon with edge marker (VS Code) · tile: round tiles with an edge pill (Discord) · tab: labelled square tiles (Slack) */
  kind: 'pill' | 'bar' | 'tile' | 'tab'
  label: string
  items: NavItem[]
  bottom?: NavItem[]
  current: string
  /** a tile above the items: workspace or home */
  top?: NavItem
  fab?: { label: string; icon: IconName }
  /** shows a menu button that expands the rail */
  menu?: boolean
}

export type NavHeader = {
  title: string
  subtitle?: string
  mark?: string
  /** other workspaces or teams for the switcher menu */
  options?: { title: string; subtitle?: string; mark?: string }[]
  actions?: { label: string; icon: IconName }[]
}

export type NavFooter = { kind: 'user'; name: string; detail?: string } | { kind: 'items'; items: NavItem[] } | { kind: 'voice'; name: string; detail: string }

export type AppBar = {
  prefix?: string
  product: string
  actions?: { label: string; icon: IconName }[]
  switcher?: { title: string; groups: { title?: string; items: NavItem[] }[] }
}

export type SideNavContent = {
  /** accessible name of the nav landmark */
  label: string
  current: string
  header?: NavHeader
  search?: string
  sections: NavSection[]
  footer?: NavFooter
  rail?: NavRail
  appBar?: AppBar
  /** phone tab bar items; defaults to the rail items */
  tabs?: NavItem[]
}

export type SideNavVariant = 'sidebar' | 'rail' | 'icons' | 'inset' | 'floating' | 'enterprise' | 'drawer' | 'tab-bar'

/** What the page beside the nav needs: the selection, its ancestors' labels (for breadcrumbs), and the layout mode. */
export type MainApi = {
  current: string
  label: string
  trail: string[]
  mode: Mode
  collapsed: boolean
}

type Mode = 'wide' | 'medium' | 'compact'

/* ── Context: lets the page header hold the collapse toggle ─────────── */

type Ctx = {
  collapsed: boolean
  toggle: () => void
  mode: Mode
  openDrawer: () => void
  drawer: boolean
}
const NavCtx = createContext<Ctx>({
  collapsed: false,
  toggle: () => {},
  mode: 'wide',
  openDrawer: () => {},
  drawer: false,
})
export const useSideNav = () => useContext(NavCtx)

/** Optional parts a layout was given; the panels render a header or footer only when its part is passed. */
export type SideNavTreeProps = {
  items: NavItem[]
  current: string
  onSelect: (id: string) => void
  label: string
  hoverActions?: boolean
  chevronEnd?: boolean
  guides?: boolean
}
type Parts = {
  Tree?: (p: SideNavTreeProps) => ReactNode
  Header?: (p: { header: NavHeader; iconOnly?: boolean }) => ReactNode
  Footer?: (p: SideNavFooterProps) => ReactNode
}
const PartsCtx = createContext<Parts>({})

/** The page-side toggle (shadcn SidebarTrigger, Fluent hamburger). Tablet: opens the drawer. Phone: hidden; the top bar's menu button does it. */
export function SideNavTrigger({ icon = 'sidebar', label = 'Toggle sidebar' }: { icon?: IconName; label?: string }) {
  const { toggle, mode, collapsed, openDrawer, drawer } = useSideNav()
  // On phones the top bar's 44px menu button opens the drawer; a second, smaller toggle would duplicate it.
  if (mode === 'compact') return null
  // At tablet widths the sidebar is an icon rail, so the toggle opens the full list as a drawer.
  if (mode === 'medium') return <IconBtn size="sm" label="Open navigation" icon={icon} aria-haspopup="dialog" aria-expanded={drawer} data-part="Collapse toggle" onClick={openDrawer} />
  return <IconBtn size="sm" label={label} icon={icon} shortcut="⌘B" aria-expanded={!collapsed} data-part="Collapse toggle" onClick={toggle} />
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

const pathTo = (items: NavItem[], id: string, trail: string[] = []): string[] | null => {
  for (const it of items) {
    if (it.id === id) return trail
    if (it.children) {
      const p = pathTo(it.children, id, [...trail, it.id])
      if (p) return p
    }
  }
  return null
}
const openIds = (items: NavItem[]): string[] => items.flatMap((i) => (i.children ? [...(i.open ? [i.id] : []), ...openIds(i.children)] : []))
const flat = (items: NavItem[]): NavItem[] => items.flatMap((i) => [i, ...(i.children ? flat(i.children) : [])])
const findItem = (c: SideNavContent, id: string) =>
  [...c.sections.flatMap((s) => flat(s.items)), ...(c.rail ? [...c.rail.items, ...(c.rail.bottom ?? [])] : []), ...(c.tabs ?? [])].find((i) => i.id === id)

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1100)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(el.offsetWidth)
    const raf = requestAnimationFrame(() => setW(el.offsetWidth))
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])
  return [ref, w] as const
}

/* ── Small parts ──────────────────────────────────────────────────────── */

/** Accessible name for icon-only items: the label plus any badge, said once. */
function spoken(item: NavItem) {
  if (item.badge === 'dot') return `${item.label}, new`
  if (typeof item.badge === 'number') return `${item.label}, ${item.badge} new`
  return item.label
}

function Tile({ text, className }: { text: string; className?: string }) {
  return <span className={cx('grid shrink-0 place-items-center rounded-(--radius-sm) bg-(--accent) font-semibold text-(--accent-ink)', className)}>{text}</span>
}

function Lead({ item, size = 16 }: { item: NavItem; size?: number }) {
  if (item.icon) return <I name={item.icon} size={size} className="text-current opacity-90" />
  if (item.avatar)
    return (
      <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center rounded-(--radius-sm) bg-(--nav-hover) text-xs font-semibold text-(--nav-ink-strong)">
        {item.avatar}
        {item.online !== undefined && (
          <span className={cx('absolute -end-0.5 -bottom-0.5 size-2 rounded-full ring-2 ring-(--nav-bg)', item.online ? 'bg-(--nav-ink-strong)' : 'border border-(--nav-ink-muted) bg-(--nav-bg)')} />
        )}
      </span>
    )
  if (item.glyph)
    return (
      <span aria-hidden="true" className="w-4 shrink-0 text-center opacity-70">
        {item.glyph}
      </span>
    )
  return null
}

/** Source-control letters (VS Code Explorer) spelled out for screen readers. */
const GIT_STATUS: Record<string, string> = {
  M: 'modified',
  U: 'untracked',
  A: 'added',
  D: 'deleted',
  R: 'renamed',
  C: 'conflict',
}

function Trail({ item, className }: { item: NavItem; className?: string }) {
  if (item.badge !== undefined)
    return item.badge === 'dot' ? (
      <span className={cx('ms-auto size-2 shrink-0 rounded-full bg-(--nav-badge)', className)}>
        <span className="sr-only">new</span>
      </span>
    ) : (
      <span
        className={cx('ms-auto inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-(--nav-badge) px-1.5 text-xs font-semibold tabular-nums text-(--nav-badge-ink)', className)}
      >
        <span aria-hidden="true">{item.badge}</span>
        <span className="sr-only">, {item.badge} new</span>
      </span>
    )
  if (item.count !== undefined)
    return (
      <span className={cx('ms-auto shrink-0 text-xs tabular-nums text-(--nav-ink-muted)', className)}>
        <span className="sr-only">, </span>
        {item.count}
      </span>
    )
  if (item.status)
    return (
      <span className={cx('ms-auto shrink-0 text-xs font-semibold text-(--nav-ink-muted)', className)}>
        <span aria-hidden="true">{item.status}</span>
        <span className="sr-only">, {GIT_STATUS[item.status] ?? item.status}</span>
      </span>
    )
  return null
}

/** Floating sidebar: its own card with a gap all round (shadcn variant="floating": p-2, rounded-lg border shadow-sm). */
const FLOAT_CARD = 'm-2 me-0 rounded-lg border border-(--nav-line) shadow-sm [--nav-bg:var(--surface)]'

const ROW = 'flex w-full min-w-0 items-center gap-2 px-2 text-start outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-inset'

function Row({ item, active, onSelect, sub, iconOnly }: { item: NavItem; active: boolean; onSelect: (id: string) => void; sub?: boolean; iconOnly?: boolean }) {
  const link = (
    <a
      href="#"
      data-nav-row=""
      data-nav-plain=""
      data-active={active || undefined}
      data-part={active ? 'Active indicator' : undefined}
      aria-current={active ? 'page' : undefined}
      aria-label={iconOnly ? spoken(item) : undefined}
      onClick={(e) => {
        prevent(e)
        onSelect(item.id)
      }}
      className={cx(ROW, iconOnly && 'size-(--nav-row) justify-center px-0', sub && 'ps-8')}
    >
      <Lead item={item} />
      {!iconOnly && <span className={cx('min-w-0 flex-1 truncate', item.unread && 'font-semibold text-(--nav-ink-strong)', item.muted && 'text-(--nav-ink-muted)')}>{item.label}</span>}
      {!iconOnly && <Trail item={item} />}
      {iconOnly && item.badge !== undefined && <span className="absolute end-1 top-1 size-1.5 rounded-full bg-(--nav-badge)" />}
    </a>
  )
  return iconOnly ? <Tip label={item.label}>{link}</Tip> : link
}

/** Optional part: pass it as a layout's `Tree` prop when a section has `tree: true` (pages that nest and expand). */
export function SideNavTree({ items, current, onSelect, label, hoverActions, chevronEnd, guides }: SideNavTreeProps) {
  const expanded = [...new Set([...openIds(items), ...(pathTo(items, current) ?? [])])]
  const render = (nodes: NavItem[]): ReactNode =>
    nodes.map((n) => (
      <TreeItem
        key={n.id}
        value={n.id}
        label={n.label}
        branch={n.children ? true : undefined}
        aria-keyshortcuts={hoverActions ? 'Shift+F10' : undefined}
        className={hoverActions ? 'relative' : undefined}
      >
        <TreeItemLabel
          data-nav-row=""
          data-nav-indent=""
          data-active={n.id === current || undefined}
          data-part={n.id === current ? 'Active indicator' : undefined}
          className={cx(ROW, 'group/row peer/row cursor-default gap-1.5 pe-1')}
        >
          {!chevronEnd &&
            (n.children ? (
              <TreeItemIndicator className="grid size-4 shrink-0 place-items-center text-(--nav-ink-muted)">
                <I name="chevronDown" size={12} />
              </TreeItemIndicator>
            ) : (
              <span className="size-4 shrink-0" />
            ))}
          <Lead item={n} />
          <span className={cx('min-w-0 flex-1 truncate', n.unread && 'font-semibold')}>{n.label}</span>
          <Trail item={n} className={hoverActions ? 'group-hover/row:hidden' : undefined} />
          {chevronEnd && n.children && (
            <TreeItemIndicator className="ms-auto grid size-4 shrink-0 place-items-center text-(--nav-ink-muted)">
              <I name="chevronDown" size={14} />
            </TreeItemIndicator>
          )}
        </TreeItemLabel>
        {hoverActions && (
          // Outside the label so the item's name stays just its label. Mouse: shown on row hover. Keyboard: Shift+F10 or the Menu key focuses them; Escape returns.
          <span
            data-nav-actions=""
            onKeyDown={(e) => {
              const btns = [...e.currentTarget.querySelectorAll<HTMLElement>('button')]
              const at = btns.indexOf(e.target as HTMLElement)
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                btns[(at + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length]?.focus()
              } else if (e.key === 'Escape') {
                ;(e.currentTarget.closest('[role="treeitem"]') as HTMLElement | null)?.focus()
              } else if (e.key !== 'Enter' && e.key !== ' ') {
                return
              } else {
                e.stopPropagation() // let the button act, not the tree
                return
              }
              e.preventDefault()
              e.stopPropagation()
            }}
            className="absolute end-1 top-0 flex h-(--nav-row) items-center rounded-(--nav-item-radius) bg-(--nav-hover) opacity-0 transition-opacity duration-150 peer-hover/row:opacity-100 hover:opacity-100 focus-within:opacity-100"
          >
            <IconBtn size="sm" label={`More for ${n.label}`} icon="more" tabIndex={-1} />
            <IconBtn size="sm" label={`Add inside ${n.label}`} icon="plus" tabIndex={-1} />
          </span>
        )}
        {n.children && <TreeGroup data-nav-guides={guides ? '' : undefined}>{render(n.children)}</TreeGroup>}
      </TreeItem>
    ))
  return (
    // Shift+F10 / Menu key on an item focuses its row actions (captured: the tree handles its own keys).
    <div
      className="contents"
      onKeyDownCapture={
        hoverActions
          ? (e: KeyboardEvent<HTMLElement>) => {
              if (!(e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10'))) return
              const item = (e.target as HTMLElement).closest('[role="treeitem"]')
              const first = item?.querySelector<HTMLElement>(':scope > [data-nav-actions] button')
              if (!first) return
              e.preventDefault()
              e.stopPropagation()
              first.focus()
            }
          : undefined
      }
    >
      <Tree
        aria-label={label}
        current={current}
        defaultExpanded={expanded}
        onAction={(v) => onSelect(String(v))}
        expandOnPress={false}
        data-part="Nested tree"
        className="flex flex-col gap-(--nav-gap)"
      >
        {render(items)}
      </Tree>
    </div>
  )
}

function SectionBody({ section, current, onSelect }: { section: NavSection; current: string; onSelect: (id: string) => void }) {
  const { Tree } = useContext(PartsCtx)
  if (section.tree && Tree)
    return (
      <Tree items={section.items} current={current} onSelect={onSelect} label={section.title ?? 'Pages'} hoverActions={section.hoverActions} chevronEnd={section.chevronEnd} guides={section.guides} />
    )
  return (
    <ul className="flex flex-col gap-(--nav-gap)">
      {section.items.map((it) => {
        const showKids = it.children && (it.id === current || it.children.some((c) => c.id === current))
        return (
          <li key={it.id} className="flex flex-col gap-(--nav-gap)">
            <Row item={it} active={it.id === current} onSelect={onSelect} />
            {showKids && (
              <ul className="flex flex-col gap-(--nav-gap)">
                {it.children!.map((c) => (
                  <li key={c.id}>
                    <Row item={c} active={c.id === current} onSelect={onSelect} sub />
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Section({ section, current, onSelect }: { section: NavSection; current: string; onSelect: (id: string) => void }) {
  const body = <SectionBody section={section} current={current} onSelect={onSelect} />
  if (!section.title) return <div className="flex flex-col">{body}</div>
  const add = section.add && (
    <span className="absolute end-0 top-0 flex h-(--nav-row) items-center">
      <IconBtn size="sm" label={section.add} icon="plus" />
    </span>
  )
  if (section.collapsible)
    return (
      <Collapsible defaultOpen={section.defaultOpen ?? true} data-part="Section group" className="relative flex flex-col">
        <CollapsibleTrigger
          data-nav-plain=""
          data-nav-label=""
          className="group/sec flex w-full items-center gap-1 rounded-(--nav-item-radius) px-2 text-start font-medium outline-none hover:text-(--nav-ink-strong) focus-visible:ring-2 focus-visible:ring-(--accent)"
        >
          {section.title}
        </CollapsibleTrigger>
        {add}
        <CollapsiblePanel>{body}</CollapsiblePanel>
      </Collapsible>
    )
  return (
    <div data-part="Section group" className="relative flex flex-col">
      <h3 data-nav-label="" className="flex items-center px-2 font-medium">
        {section.title}
      </h3>
      {add}
      {body}
    </div>
  )
}

/** Optional part: pass it as a layout's `Header` prop when the content has a header (so examples without one don't carry it). */
export function SideNavHeader({ header, iconOnly }: { header: NavHeader; iconOnly?: boolean }) {
  const mark = header.mark ?? header.title.slice(0, 1)
  return (
    <div className="flex items-center gap-1">
      <Menu>
        <MenuTrigger
          data-nav-plain=""
          data-part="Sidebar header"
          className={cx(
            'flex min-w-0 flex-1 items-center gap-2 rounded-(--nav-item-radius) p-1.5 text-start outline-none hover:bg-(--nav-hover) focus-visible:ring-2 focus-visible:ring-(--accent)',
            iconOnly && 'flex-none justify-center p-1',
          )}
          aria-label={iconOnly ? `${header.title}, switch` : undefined}
        >
          <Tile text={mark} className="size-8 text-sm" />
          {!iconOnly && (
            <>
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="truncate font-semibold text-(--nav-ink-strong)">{header.title}</span>
                {header.subtitle && <span className="truncate text-xs text-(--nav-ink-muted)">{header.subtitle}</span>}
              </span>
              <I name="chevronsUpDown" size={16} className="text-(--nav-ink-muted)" />
            </>
          )}
        </MenuTrigger>
        <MenuContent className="min-w-60">
          <MenuGroup>
            <MenuGroupLabel>Switch to</MenuGroupLabel>
            {[{ title: header.title, subtitle: header.subtitle, mark }, ...(header.options ?? [])].map((o) => (
              <MenuItem key={o.title} className="gap-2">
                <Tile text={o.mark ?? o.title.slice(0, 1)} className="size-6 text-xs" />
                {o.title}
              </MenuItem>
            ))}
          </MenuGroup>
          <MenuSeparator />
          <MenuItem className="gap-2">
            <I name="plus" /> Add workspace
          </MenuItem>
        </MenuContent>
      </Menu>
      {!iconOnly && header.actions?.map((a) => <IconBtn key={a.label} size="sm" label={a.label} icon={a.icon} />)}
    </div>
  )
}

export type SideNavFooterProps = { footer: NavFooter; current: string; onSelect: (id: string) => void; iconOnly?: boolean }

/** Footer part for `kind: 'items'`: plain rows (settings, help). Pass the one matching the content's footer kind as a layout's `Footer`. */
export function SideNavFooterItems({ footer, current, onSelect, iconOnly }: SideNavFooterProps) {
  if (footer.kind !== 'items') return null
  return (
    <div data-part="Sidebar footer" className="flex flex-col gap-(--nav-gap)">
      {footer.items.map((it) => (
        <Row key={it.id} item={it} active={it.id === current} onSelect={onSelect} iconOnly={iconOnly} />
      ))}
    </div>
  )
}

/** Footer part for `kind: 'voice'`: a user panel with voice controls. */
export function SideNavFooterVoice({ footer }: SideNavFooterProps) {
  if (footer.kind !== 'voice') return null
  return (
    <div data-part="User panel" className="flex h-14 items-center gap-1 rounded-(--radius-sm) bg-(--nav-rail-bg) px-2">
      <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-(--nav-hover) text-xs font-semibold text-(--nav-ink-strong)">
        {footer.name.slice(0, 1).toUpperCase()}
        <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full bg-(--nav-ink-strong) ring-2 ring-(--nav-rail-bg)" />
      </span>
      <span className="ms-1 flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-sm font-semibold text-(--nav-ink-strong)">{footer.name}</span>
        <span className="truncate text-xs text-(--nav-ink-muted)">{footer.detail}</span>
      </span>
      <IconBtn size="sm" label="Mute" icon="mic" />
      <IconBtn size="sm" label="Deafen" icon="headphones" />
      <IconBtn size="sm" label="User settings" icon="settings" />
    </div>
  )
}

/** Footer part for `kind: 'user'`: the account button with its menu. */
export function SideNavFooterUser({ footer, iconOnly }: SideNavFooterProps) {
  if (footer.kind !== 'user') return null
  const initials = footer.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
  return (
    <Menu>
      <MenuTrigger
        data-nav-plain=""
        data-part="Sidebar footer"
        aria-label={iconOnly ? `${footer.name}, account menu` : undefined}
        className={cx(
          'flex w-full min-w-0 items-center gap-2 rounded-(--nav-item-radius) p-1.5 text-start outline-none hover:bg-(--nav-hover) focus-visible:ring-2 focus-visible:ring-(--accent)',
          iconOnly && 'w-auto justify-center p-1',
        )}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-(--nav-hover) text-xs font-semibold text-(--nav-ink-strong)">{initials}</span>
        {!iconOnly && (
          <>
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="truncate font-semibold text-(--nav-ink-strong)">{footer.name}</span>
              {footer.detail && <span className="truncate text-xs text-(--nav-ink-muted)">{footer.detail}</span>}
            </span>
            <I name="chevronsUpDown" size={16} className="text-(--nav-ink-muted)" />
          </>
        )}
      </MenuTrigger>
      <MenuContent className="min-w-56">
        <MenuGroup>
          <MenuGroupLabel>{footer.name}</MenuGroupLabel>
          <MenuItem className="gap-2">
            <I name="person" /> Account
          </MenuItem>
          <MenuItem className="gap-2">
            <I name="card" /> Billing
          </MenuItem>
          <MenuItem className="gap-2">
            <I name="bell" /> Notifications
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem className="gap-2">
          <I name="logout" /> Log out
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function SearchRow({ placeholder }: { placeholder: string }) {
  return (
    <Button data-nav-plain="" className={cx(ROW, 'h-(--nav-row) rounded-(--nav-item-radius) text-(--nav-ink-muted) hover:bg-(--nav-hover)')}>
      <I name="search" />
      <span className="flex-1 truncate">{placeholder}</span>
      <kbd className="font-sans text-xs text-(--nav-ink-muted)">⌘K</kbd>
    </Button>
  )
}

/** The labelled panel: header, search, sections, footer. */
function Panel({ content, current, onSelect, part, className }: { content: SideNavContent; current: string; onSelect: (id: string) => void; part?: string; className?: string }) {
  const { Header, Footer } = useContext(PartsCtx)
  return (
    <nav aria-label={content.label} data-part={part} className={cx('flex min-h-0 w-(--nav-w) shrink-0 flex-col bg-(--nav-bg) text-(--nav-ink)', className)}>
      {content.header && Header && (
        <div className="shrink-0 p-(--nav-pad) pb-1">
          <Header header={content.header} />
        </div>
      )}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-(--nav-pad) pt-1">
        {content.search && <SearchRow placeholder={content.search} />}
        {content.sections.map((s) => (
          <Section key={s.id} section={s} current={current} onSelect={onSelect} />
        ))}
      </div>
      {content.footer && Footer && (
        <div className="shrink-0 p-(--nav-pad) pt-1">
          <Footer footer={content.footer} current={current} onSelect={onSelect} />
        </div>
      )}
    </nav>
  )
}

/** The collapsed form of a panel: icons with tooltips. */
function IconsPanel({
  content,
  current,
  onSelect,
  className,
  onExpand,
  expanded,
}: {
  content: SideNavContent
  current: string
  onSelect: (id: string) => void
  className?: string
  onExpand?: () => void
  expanded?: boolean
}) {
  const { Header, Footer } = useContext(PartsCtx)
  const items = content.sections.flatMap((s) => s.items)
  // A rail of identical icons says nothing: repeated or missing icons fall back to the item's emoji, avatar or first letter.
  const seen = new Map<string, number>()
  items.forEach((it) => it.icon && seen.set(it.icon, (seen.get(it.icon) ?? 0) + 1))
  const distinct = (it: NavItem): NavItem => (it.icon && seen.get(it.icon) === 1 ? it : it.glyph || it.avatar ? { ...it, icon: undefined } : { ...it, icon: undefined, avatar: it.label.slice(0, 1) })
  return (
    <nav aria-label={content.label} data-part="Icon rail" className={cx('flex min-h-0 w-(--nav-rail-w) shrink-0 flex-col items-center gap-2 bg-(--nav-bg) py-2 text-(--nav-ink)', className)}>
      {content.header && Header && <Header header={content.header} iconOnly />}
      {onExpand && (
        // At tablet widths the rail only shows icons; this opens the full list (labels, trees) as a drawer.
        <IconBtn label="Expand sidebar" icon="sidebar" onClick={onExpand} data-part="Collapse toggle" data-nav-opener="" aria-haspopup="dialog" aria-expanded={!!expanded} />
      )}
      <ul className="flex min-h-0 flex-1 flex-col items-center gap-1 overflow-y-auto">
        {items.map((it) => (
          <li key={it.id}>
            <Row item={distinct(it)} active={it.id === current || !!pathTo(it.children ?? [], current)} onSelect={onSelect} iconOnly />
          </li>
        ))}
      </ul>
      {content.footer && Footer && <Footer footer={content.footer} current={current} onSelect={onSelect} iconOnly />}
    </nav>
  )
}

/* ── Rails ────────────────────────────────────────────────────────────── */

function RailBadge({ badge, className }: { badge: number | 'dot'; className?: string }) {
  return badge === 'dot' ? (
    <span className={cx('absolute size-2 rounded-full bg-(--nav-badge)', className)}>
      <span className="sr-only">new</span>
    </span>
  ) : (
    <span
      className={cx(
        'absolute inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-(--nav-badge) px-1 text-xs font-semibold leading-none tabular-nums text-(--nav-badge-ink)',
        className,
      )}
    >
      <span aria-hidden="true">{badge}</span>
      <span className="sr-only">, {badge} new</span>
    </span>
  )
}

export type RailItemProps = {
  item: NavItem
  active: boolean
  onSelect: (id: string) => void
  expanded?: boolean
}
/** One rail item; each rail kind has its own, and an example passes the one it uses as SideNavRail's `Item`. */
export type RailItemPart = (p: RailItemProps) => ReactNode

function railLink(item: NavItem, active: boolean, onSelect: (id: string) => void) {
  const common = {
    href: '#',
    'data-nav-plain': '',
    'data-active': active || undefined,
    'data-part': active ? 'Active indicator' : undefined,
    'aria-current': active ? ('page' as const) : undefined,
    onClick: (e: React.MouseEvent) => {
      prevent(e)
      onSelect(item.id)
    },
  }
  return common
}
const RAIL_FOCUS = 'outline-none focus-visible:ring-2 focus-visible:ring-(--accent)'

/** Material rail: icon in a pill with the label below; expanded, a full-width row. */
export function RailPillItem({ item, active, onSelect, expanded }: RailItemProps) {
  const common = railLink(item, active, onSelect)
  if (expanded)
    return (
      <a
        {...common}
        className={cx(
          'group flex h-14 w-full items-center gap-3 rounded-full px-4 text-sm font-medium text-(--nav-rail-ink) hover:bg-(--nav-hover) data-active:bg-(--nav-rail-sel) data-active:text-(--nav-rail-sel-ink)',
          RAIL_FOCUS,
        )}
      >
        {item.icon && <I name={item.icon} size={24} />}
        <span className="flex-1 truncate">{item.label}</span>
        {item.badge !== undefined && item.badge !== 'dot' && <span className="text-sm tabular-nums">{item.badge}</span>}
      </a>
    )
  return (
    <a {...common} className={cx('group flex w-full flex-col items-center gap-1 rounded-(--radius-sm) text-xs font-medium text-(--nav-rail-ink) data-active:text-(--nav-ink-strong)', RAIL_FOCUS)}>
      <span className="relative grid h-(--nav-pill-h) w-(--nav-pill-w) place-items-center rounded-full transition-colors duration-150 group-hover:bg-(--nav-hover) group-data-active:bg-(--nav-rail-sel) group-data-active:text-(--nav-rail-sel-ink)">
        {item.icon && <I name={item.icon} size={24} />}
        {item.badge !== undefined && <RailBadge badge={item.badge} className={item.badge === 'dot' ? 'end-4 top-1' : 'start-8 top-0.5'} />}
      </span>
      {item.label}
    </a>
  )
}

/** Activity bar: a 48px icon with a tooltip and a side marker. */
export function RailBarItem({ item, active, onSelect }: RailItemProps) {
  const common = railLink(item, active, onSelect)
  return (
    <Tip label={item.label}>
      <a
        {...common}
        aria-label={spoken(item)}
        data-nav-row=""
        className={cx('group grid size-12 place-items-center rounded-none bg-transparent! text-(--nav-rail-ink)! hover:text-(--nav-rail-sel-ink)! data-active:text-(--nav-rail-sel-ink)!', RAIL_FOCUS)}
      >
        <span className="relative">
          {item.icon && <I name={item.icon} size={24} />}
          {item.badge !== undefined && <RailBadge badge={item.badge} className="-end-2 -bottom-1.5" />}
        </span>
      </a>
    </Tip>
  )
}

/** Server rail: round tiles that square off on hover, with a side pill. */
export function RailTileItem({ item, active, onSelect }: RailItemProps) {
  const common = railLink(item, active, onSelect)
  return (
    <Tip label={item.label}>
      <a {...common} aria-label={spoken(item)} className={cx('group relative flex w-full justify-center', RAIL_FOCUS)}>
        <span
          aria-hidden="true"
          className={cx(
            'absolute start-0 top-1/2 -mt-5 h-10 w-1 origin-center rounded-e-full bg-(--nav-ink-strong) transition-transform duration-200 ease-out',
            active ? 'scale-y-100' : item.unread ? 'scale-y-20 group-hover:scale-y-50' : 'scale-y-0 group-hover:scale-y-50',
          )}
        />
        {/* design-lint-ignore the tile's corner morph on hover is the signature of this rail */}
        <span className="relative grid size-12 place-items-center rounded-3xl bg-(--nav-rail-sel) text-sm font-semibold text-(--nav-rail-ink) transition-[border-radius,background-color] duration-200 group-hover:rounded-2xl group-hover:bg-(--accent) group-hover:text-(--accent-ink) group-data-active:rounded-2xl group-data-active:bg-(--accent) group-data-active:text-(--accent-ink)">
          {item.icon ? <I name={item.icon} size={24} /> : item.avatar}
          {item.badge !== undefined && <RailBadge badge={item.badge} className="-end-1 -bottom-1 ring-4 ring-(--nav-rail-bg)" />}
        </span>
      </a>
    </Tip>
  )
}

/** Tab rail: icon tile with the label below. */
export function RailTabItem({ item, active, onSelect }: RailItemProps) {
  const common = railLink(item, active, onSelect)
  return (
    <a {...common} className={cx('group flex w-full flex-col items-center gap-1 text-xs font-semibold text-(--nav-rail-ink)', RAIL_FOCUS)}>
      <span
        className={cx(
          'relative grid size-(--nav-pill-h) place-items-center rounded-(--radius) transition-colors duration-150 group-hover:bg-(--nav-hover) group-data-active:bg-(--nav-rail-sel) group-data-active:text-(--nav-rail-sel-ink)',
          !item.icon && 'bg-(--nav-rail-sel) text-sm font-semibold text-(--nav-ink-strong)',
        )}
      >
        {item.icon ? <I name={item.icon} size={20} /> : item.avatar}
        {item.badge !== undefined && <RailBadge badge={item.badge} className={item.badge === 'dot' ? 'end-1 top-1' : '-end-1.5 -top-1.5'} />}
      </span>
      {item.label}
    </a>
  )
}

function Rail({
  rail,
  Item,
  current,
  onSelect,
  expanded,
  onToggle,
}: {
  rail: NavRail
  Item: RailItemPart
  current: string
  onSelect: (id: string) => void
  expanded?: boolean
  onToggle?: () => void
}) {
  const wide = rail.kind === 'pill' && expanded
  return (
    <nav
      aria-label={rail.label}
      data-part="Icon rail"
      className={cx(
        'flex min-h-0 shrink-0 flex-col bg-(--nav-rail-bg) text-(--nav-rail-ink)',
        wide ? 'w-60 items-stretch px-3' : 'w-(--nav-rail-w) items-center',
        rail.kind === 'bar' ? 'py-0' : 'py-3',
        rail.kind === 'tile' ? 'gap-2' : rail.kind === 'tab' ? 'gap-4' : 'gap-3',
      )}
    >
      {rail.menu && (
        <span className={cx('flex', wide ? 'px-1' : 'justify-center')}>
          <IconBtn
            label={expanded ? 'Collapse navigation' : 'Expand navigation'}
            icon={expanded ? 'menu' : 'menu'}
            aria-expanded={!!expanded}
            data-part="Collapse toggle"
            onClick={onToggle}
            className="size-12! rounded-full!"
          />
        </span>
      )}
      {rail.fab && (
        <span className={cx('flex', wide ? 'px-1' : 'justify-center')}>
          <Button
            data-nav-plain=""
            data-part="FAB"
            className={cx(
              'flex h-14 items-center gap-3 rounded-2xl bg-(--accent-soft) font-medium text-(--nav-sel-ink) shadow-sm outline-none transition-colors hover:brightness-95 focus-visible:ring-2 focus-visible:ring-(--accent)',
              wide ? 'px-4' : 'w-14 justify-center',
            )}
          >
            <I name={rail.fab.icon} size={24} />
            {wide && rail.fab.label}
            {!wide && <span className="sr-only">{rail.fab.label}</span>}
          </Button>
        </span>
      )}
      {rail.top && (
        <>
          <Item item={rail.top} active={rail.top.id === current} onSelect={onSelect} />
          {rail.kind === 'tile' && <span aria-hidden="true" className="mx-auto h-0.5 w-8 rounded-full bg-(--nav-line)" />}
        </>
      )}
      <ul
        className={cx(
          'flex min-h-0 w-full flex-1 flex-col overflow-y-auto',
          wide ? 'gap-0 pt-2' : rail.kind === 'bar' ? 'gap-0' : rail.kind === 'tile' ? 'gap-2' : rail.kind === 'tab' ? 'gap-4' : 'gap-3 pt-2',
        )}
      >
        {rail.items.map((it) => (
          <li key={it.id}>
            <Item item={it} active={it.id === current} onSelect={onSelect} expanded={wide} />
          </li>
        ))}
      </ul>
      {rail.bottom && (
        <ul data-part="Bottom actions" className={cx('flex w-full flex-col', rail.kind === 'bar' ? 'gap-0' : 'gap-3')}>
          {rail.bottom.map((it) => (
            <li key={it.id}>
              <Item item={it} active={it.id === current} onSelect={onSelect} expanded={wide} />
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

/* ── Phone pieces ─────────────────────────────────────────────────────── */

function TabBar({ items, current, onSelect, floating }: { items: NavItem[]; current: string; onSelect: (id: string) => void; floating?: boolean }) {
  return (
    <nav
      aria-label="Tabs"
      data-part="Tab bar"
      className={cx(
        'z-10 flex shrink-0 items-stretch',
        floating
          ? 'absolute inset-x-4 bottom-4 h-16 rounded-full border border-(--line) bg-(--surface)/80 p-1 shadow-(--shadow-pop) backdrop-blur-xl'
          : 'h-20 border-t border-(--line) bg-(--nav-bar-bg) px-2 pb-2 pt-3',
      )}
    >
      {items.map((it) => {
        const active = it.id === current
        return (
          <a
            key={it.id}
            href="#"
            aria-label={spoken(it)}
            data-active={active || undefined}
            data-part={active ? 'Active indicator' : undefined}
            aria-current={active ? 'page' : undefined}
            onClick={(e) => {
              prevent(e)
              onSelect(it.id)
            }}
            className={cx(
              'group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-xs font-medium text-(--ink-3) outline-none focus-visible:ring-2 focus-visible:ring-(--accent)',
              floating ? 'rounded-full data-active:bg-(--muted) data-active:text-(--accent)' : 'data-active:text-(--ink)',
            )}
          >
            <span className={cx('relative grid place-items-center', !floating && 'h-8 w-16 rounded-full transition-colors group-data-active:bg-(--nav-sel) group-data-active:text-(--nav-sel-ink)')}>
              {it.icon && <I name={it.icon} size={floating ? 22 : 24} />}
              {it.badge !== undefined && <RailBadge badge={it.badge} className={floating ? '-end-2.5 -top-1.5' : 'start-9 top-0'} />}
            </span>
            <span className="max-w-full truncate">{it.label}</span>
          </a>
        )
      })}
    </nav>
  )
}

function TopBar({ title, onMenu, showMenu, open }: { title: string; onMenu: () => void; showMenu: boolean; open: boolean }) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-1 border-b border-(--line) bg-(--nav-main) px-2">
      {showMenu && <IconBtn label="Open navigation" icon="menu" onClick={onMenu} data-part="Collapse toggle" data-nav-opener="" aria-haspopup="dialog" aria-expanded={open} className="size-11!" />}
      <span className="min-w-0 flex-1 truncate px-1 text-base font-semibold">{title}</span>
      <IconBtn label="Search" icon="search" className="size-11!" />
    </div>
  )
}

/* ── Enterprise header (Carbon-style UI shell) ────────────────────────── */

function ShellHeader({ bar, collapsed, onToggle }: { bar: AppBar; collapsed: boolean; onToggle: () => void }) {
  const [switcher, setSwitcher] = useState(false)
  const headerBtn =
    'grid size-12 place-items-center text-(--nav-header-ink) outline-none hover:bg-(--nav-header-hover) focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--nav-header-ink) data-open:bg-(--nav-header-hover)'
  return (
    <Collapsible open={switcher} onOpenChange={setSwitcher} className="relative z-20 shrink-0">
      <header className="flex h-(--nav-header-h) items-center border-b border-(--nav-header-line) bg-(--nav-bar-bg) text-(--nav-header-ink)">
        <Tip label={collapsed ? 'Open menu' : 'Close menu'}>
          <Button data-nav-plain="" aria-label={collapsed ? 'Open menu' : 'Close menu'} aria-expanded={!collapsed} data-part="Collapse toggle" onClick={onToggle} className={headerBtn}>
            <I name={collapsed ? 'menu' : 'x'} size={20} />
          </Button>
        </Tip>
        <a href="#" onClick={prevent} className="flex h-full items-center gap-1 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--nav-header-ink)">
          {bar.prefix && <span>{bar.prefix}</span>}
          <span className="font-semibold">{bar.product}</span>
        </a>
        <span className="flex-1" />
        {bar.actions?.map((a) => (
          <Tip key={a.label} label={a.label}>
            <Button data-nav-plain="" aria-label={a.label} className={headerBtn}>
              <I name={a.icon} size={20} />
            </Button>
          </Tip>
        ))}
        {bar.switcher && (
          <Tip label="Switcher">
            <CollapsibleTrigger data-nav-plain="" aria-label="Switcher" data-part="Product switcher" className={headerBtn}>
              <I name="grid" size={20} />
            </CollapsibleTrigger>
          </Tip>
        )}
      </header>
      {bar.switcher && (
        <CollapsiblePanel className="absolute end-0 top-full w-64 border-s border-(--nav-header-line) bg-(--nav-bar-bg) py-2 text-(--nav-header-ink) shadow-(--shadow-pop)">
          <p className="px-4 pb-1 pt-2 text-xs text-(--nav-header-muted)">{bar.switcher.title}</p>
          {bar.switcher.groups.map((g, gi) => (
            <ul key={gi} className={cx('flex flex-col', gi > 0 && 'mt-2 border-t border-(--nav-header-line) pt-2')}>
              {g.items.map((it) => (
                <li key={it.id}>
                  <a
                    href="#"
                    onClick={prevent}
                    className="flex h-8 items-center px-4 text-sm text-(--nav-header-muted) outline-none hover:bg-(--nav-header-hover) hover:text-(--nav-header-ink) focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--nav-header-ink)"
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </CollapsiblePanel>
      )}
    </Collapsible>
  )
}

/* ── SideNav ──────────────────────────────────────────────────────────── */

/* ── Layouts ──────────────────────────────────────────────────────────
   One export per layout, so an example (and the code agents copy) reaches only its own layout's parts.
   All share useNav (state, width mode, drawer) and fall back to the compact phone shell under 640px. */

export type SideNavProps = {
  skin: string
  content: SideNavContent
  /** 'Expanded' | 'Collapsed' | 'Open' | 'Closed' */
  state?: string
  main: (api: MainApi) => ReactNode
} & Parts

function useNav(variant: SideNavVariant, content: SideNavContent, state?: string) {
  const [ref, width] = useWidth()
  const mode: Mode = width >= 900 ? 'wide' : width >= 640 ? 'medium' : 'compact'
  /** An explicit Expanded (or Open, outside the phone drawer) state wins over the medium breakpoint for the nav; the page keeps the real mode. */
  const forced = state === 'Expanded' || (state === 'Open' && variant !== 'drawer')
  const navMode: Mode = forced && mode === 'medium' ? 'wide' : mode
  const closedState = state === 'Collapsed' || state === 'Closed'
  const [current, setCurrent] = useState(content.current)
  const [railCurrent, setRailCurrent] = useState(content.rail?.current ?? '')
  const [collapsed, setCollapsed] = useState(variant === 'rail' ? state !== 'Expanded' : closedState)
  const [drawer, setDrawer] = useState(variant === 'drawer' ? state !== 'Closed' : false)
  useEffect(() => {
    setCollapsed(variant === 'rail' ? state !== 'Expanded' : state === 'Collapsed' || state === 'Closed')
    if (variant === 'drawer') setDrawer(state !== 'Closed')
  }, [state, variant])
  const toggle = () => setCollapsed((c) => !c)
  // Whatever opened the drawer gets focus back when it closes.
  const opener = useRef<HTMLElement | null>(null)
  const openDrawer = () => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setDrawer(true)
  }
  const select = (id: string) => {
    setCurrent(id)
    setDrawer(false)
  }
  const label = findItem(content, current)?.label ?? ''
  const trail = (
    pathTo(
      content.sections.flatMap((s) => s.items),
      current,
    ) ?? []
  ).map((id) => findItem(content, id)?.label ?? '')
  const api: MainApi = { current, label, trail, mode, collapsed }
  return {
    ref,
    mode,
    navMode,
    current,
    select,
    railCurrent,
    selectRail: setRailCurrent,
    collapsed,
    toggle,
    drawer,
    setDrawer,
    openDrawer,
    opener,
    label,
    api,
  }
}
type Nav = ReturnType<typeof useNav>

/** The scoped root: skin, width mode, the collapse shortcut (Cmd/Ctrl+B) and the context the page header reads. */
function NavFrame({ nav, skin, parts, children }: { nav: Nav; skin: string; parts: Parts; children: ReactNode }) {
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
      e.preventDefault()
      nav.toggle()
    }
  }
  return (
    <NavCtx.Provider
      value={{
        collapsed: nav.collapsed,
        toggle: nav.toggle,
        mode: nav.navMode,
        openDrawer: nav.openDrawer,
        drawer: nav.drawer,
      }}
    >
      <div ref={nav.ref} data-skin={skin} data-mode={nav.mode} onKeyDown={onKeyDown} className="relative isolate h-full w-full overflow-hidden text-(--ink)">
        <PartsCtx.Provider value={parts}>{children}</PartsCtx.Provider>
      </div>
    </NavCtx.Provider>
  )
}

/** The full panel as a modal drawer from the start edge (phones, and the medium icon rail's expand). */
function NavDrawer({ nav, content }: { nav: Nav; content: SideNavContent }) {
  if (!content.sections.length) return null
  return (
    <Dialog open={nav.drawer} onOpenChange={nav.setDrawer} modal="trap-focus">
      <DialogBackdrop className={INLINE.backdrop} />
      <DialogContent
        inline
        finalFocus={() => (nav.opener.current?.isConnected ? nav.opener.current : nav.ref.current?.querySelector<HTMLElement>('[data-nav-opener]'))}
        className={cx(INLINE.left, 'flex flex-col overflow-hidden rounded-e-(--radius) bg-(--nav-bg) p-0')}
      >
        <DialogTitle className="sr-only">{content.label}</DialogTitle>
        <Panel content={content} current={nav.current} onSelect={nav.select} className="h-full w-full!" />
      </DialogContent>
    </Dialog>
  )
}

/** Phone shell: a top bar that opens the drawer, the page, and an optional tab bar. */
function CompactShell({
  nav,
  content,
  main,
  tabBar,
  drawerOnly,
  floatingTabs,
}: {
  nav: Nav
  content: SideNavContent
  main: SideNavProps['main']
  tabBar?: boolean
  /** phone drawer: tabs only when the content names them */ drawerOnly?: boolean
  floatingTabs?: boolean
}) {
  const tabs = content.tabs ?? content.rail?.items.slice(0, 5)
  const hasPanel = content.sections.length > 0
  const showTabs = tabs && (tabBar || !drawerOnly || !!content.tabs)
  return (
    <div className="relative flex h-full min-h-0 flex-col">
      {!tabBar && <TopBar title={nav.label || content.label} onMenu={nav.openDrawer} showMenu={hasPanel} open={nav.drawer} />}
      <div data-nav-main="" className="flex min-h-0 flex-1 flex-col overflow-hidden bg-(--nav-main)">
        {main(nav.api)}
      </div>
      {showTabs && <TabBar items={tabs} current={content.tabs ? nav.current : nav.railCurrent} onSelect={content.tabs ? nav.select : nav.selectRail} floating={floatingTabs} />}
      {!tabBar && <NavDrawer nav={nav} content={content} />}
    </div>
  )
}

/** Sidebar, collapsible to icons, inset or floating. Between 640 and 900px it shows icons with a drawer to expand. */
export function SideNavSidebar({ skin, content, state, main, Header, Footer, Tree, variant = 'sidebar' }: SideNavProps & { variant?: 'sidebar' | 'icons' | 'inset' | 'floating' }) {
  const nav = useNav(variant, content, state)
  const { navMode, collapsed } = nav
  const iconsOnly = navMode === 'medium' || (variant === 'icons' && collapsed)
  const hidden = !iconsOnly && collapsed
  const inset = variant === 'inset'
  const floating = variant === 'floating'
  const look = cx(!inset && !floating && 'border-e border-(--nav-line)', floating && FLOAT_CARD, inset && 'bg-transparent')
  const panel = hidden ? null : iconsOnly ? (
    <IconsPanel content={content} current={nav.current} onSelect={nav.select} onExpand={navMode === 'medium' ? nav.openDrawer : undefined} expanded={nav.drawer} className={look} />
  ) : (
    <Panel content={content} current={nav.current} onSelect={nav.select} className={look} />
  )
  return (
    <NavFrame nav={nav} skin={skin} parts={{ Header, Footer, Tree }}>
      {nav.mode === 'compact' ? (
        <CompactShell nav={nav} content={content} main={main} />
      ) : (
        <div className={cx('flex h-full min-h-0', inset && 'bg-(--nav-bg)', floating && 'bg-(--muted)')}>
          {panel}
          <div
            data-nav-main=""
            className={cx(
              'flex min-w-0 flex-1 flex-col overflow-hidden bg-(--nav-main)',
              // Inset: the page is a raised card on the sidebar colour (shadcn SidebarInset: m-2 ml-0 rounded-xl shadow-sm).
              inset && cx('m-2 rounded-xl border border-(--nav-line) shadow-sm', !hidden && 'ms-0'),
              // Floating: the sidebar is the card; the page sits on the muted canvas beside it.
              floating && 'bg-transparent',
            )}
          >
            {main(nav.api)}
          </div>
          {navMode === 'medium' && <NavDrawer nav={nav} content={content} />}
        </div>
      )}
    </NavFrame>
  )
}

/** A rail of top-level destinations with an optional second panel; pill rails expand to show labels. */
export function SideNavRail({
  skin,
  content,
  state,
  main,
  Header,
  Footer,
  Tree,
  Item,
}: SideNavProps & {
  /** the item for this rail's kind: RailPillItem, RailBarItem, RailTileItem or RailTabItem */ Item: RailItemPart
}) {
  const nav = useNav('rail', content, state)
  const rail = content.rail!
  return (
    <NavFrame nav={nav} skin={skin} parts={{ Header, Footer, Tree }}>
      {nav.mode === 'compact' ? (
        <CompactShell nav={nav} content={content} main={main} />
      ) : (
        <div className="flex h-full min-h-0">
          <Rail rail={rail} Item={Item} current={nav.railCurrent} onSelect={nav.selectRail} expanded={rail.kind === 'pill' && !nav.collapsed} onToggle={nav.toggle} />
          {content.sections.length > 0 && (
            <Panel
              content={content}
              current={nav.current}
              onSelect={nav.select}
              part="Second panel"
              className={cx(rail.kind === 'tile' || rail.kind === 'tab' ? 'rounded-ss-(--radius)' : 'border-e border-(--nav-line)', nav.navMode === 'medium' && 'w-56!')}
            />
          )}
          <div data-nav-main="" className="flex min-w-0 flex-1 flex-col overflow-hidden bg-(--nav-main)">
            {main(nav.api)}
          </div>
        </div>
      )}
    </NavFrame>
  )
}

/** Enterprise shell: a header with product switcher, then the panel; icons between 640 and 900px. */
export function SideNavEnterprise({ skin, content, state, main, Header, Footer, Tree }: SideNavProps) {
  const nav = useNav('enterprise', content, state)
  const { navMode, collapsed: hidden } = nav
  return (
    <NavFrame nav={nav} skin={skin} parts={{ Header, Footer, Tree }}>
      {nav.mode === 'compact' ? (
        <CompactShell nav={nav} content={content} main={main} />
      ) : (
        <div className="flex h-full min-h-0 flex-col">
          {content.appBar && <ShellHeader bar={content.appBar} collapsed={hidden} onToggle={nav.toggle} />}
          <div className="flex min-h-0 flex-1">
            {navMode === 'wide' && !hidden && <Panel content={content} current={nav.current} onSelect={nav.select} className="border-e border-(--line)" />}
            {navMode === 'medium' && !hidden && (
              <IconsPanel content={content} current={nav.current} onSelect={nav.select} onExpand={nav.openDrawer} expanded={nav.drawer} className="border-e border-(--line)" />
            )}
            <div data-nav-main="" className="flex min-w-0 flex-1 flex-col overflow-hidden bg-(--nav-main)">
              {main(nav.api)}
            </div>
          </div>
          {navMode === 'medium' && <NavDrawer nav={nav} content={content} />}
        </div>
      )}
    </NavFrame>
  )
}

/** Phone navigation at every width: a modal drawer from a top bar, or a bottom tab bar. */
export function SideNavMobile({
  skin,
  content,
  state,
  main,
  Header,
  Footer,
  Tree,
  variant = 'drawer',
  floatingTabs,
}: SideNavProps & {
  variant?: 'drawer' | 'tab-bar'
  /** the tab bar floats as a capsule (iOS) */ floatingTabs?: boolean
}) {
  const nav = useNav(variant, content, state)
  return (
    <NavFrame nav={nav} skin={skin} parts={{ Header, Footer, Tree }}>
      <CompactShell nav={nav} content={content} main={main} tabBar={variant === 'tab-bar'} drawerOnly={variant === 'drawer'} floatingTabs={floatingTabs} />
    </NavFrame>
  )
}
