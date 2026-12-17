import type { WireNode } from '#/lib/types'

/**
 * Small builders for blueprint wireframes, so every screen shares the same app shell
 * (sidebar + header + content) and only the content area differs.
 */

export const txt = (w: number, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'sm', label?: string): WireNode => ({
  t: 'text',
  w,
  size,
  ...(label ? { label } : {}),
})

export const btn = (label: string, variant: 'primary' | 'secondary' | 'ghost' | 'icon' | 'link' = 'secondary'): WireNode => ({
  t: 'button',
  label,
  variant,
})

export const chip = (label: string, active = false): WireNode => ({
  t: 'chip',
  label,
  active,
})
export const badge = (label: string, tone: 'default' | 'muted' | 'accent' | 'inverse' = 'default'): WireNode => ({
  t: 'badge',
  label,
  tone,
})

type Box = Extract<WireNode, { t: 'stack' | 'row' }>
type BoxOpts = Partial<Omit<Box, 't' | 'children'>>

export const row = (children: WireNode[], extra: BoxOpts = {}): WireNode => ({
  t: 'row',
  gap: 2,
  align: 'center',
  children,
  ...extra,
})

export const stack = (children: WireNode[], extra: BoxOpts = {}): WireNode => ({
  t: 'stack',
  gap: 2,
  children,
  ...extra,
})

/** One labelled nav item in a sidebar. */
const navItem = (label: string, active = false): WireNode =>
  row(
    [
      { t: 'icon', size: 'sm' },
      {
        t: 'text',
        w: 60,
        size: 'sm',
        label,
        tone: active ? 'accent' : 'default',
      },
    ],
    {
      gap: 2,
    },
  )

export interface SidebarSpec {
  /** workspace / org switcher label at the top */
  switcher: string
  /** top-level items (Home, Inbox, …) */
  primary: string[]
  /** index into primary that is active; -1 for none */
  active?: number
  /** labelled groups below, e.g. Favourites, Spaces */
  groups?: { label: string; items: string[] }[]
  /** footer items, e.g. Settings, Invite */
  footer?: string[]
}

export function sidebar(s: SidebarSpec): WireNode {
  return {
    t: 'stack',
    w: '220px',
    gap: 3,
    pad: 2,
    frame: 'panel',
    tone: 'muted',
    note: 'Collapsible sidebar ([ to toggle)',
    children: [
      row(
        [
          { t: 'avatar', size: 'sm' },
          { t: 'text', w: 70, size: 'sm', label: s.switcher },
          { t: 'icon', size: 'sm' },
        ],
        {
          note: 'Workspace switcher',
        },
      ),
      { t: 'input', placeholder: 'Search  ⌘K', icon: 'search' },
      stack(
        s.primary.map((p, i) => navItem(p, i === (s.active ?? -1))),
        { gap: 1 },
      ),
      ...(s.groups ?? []).map((g) =>
        stack([{ t: 'text', w: 40, size: 'xs', label: g.label, tone: 'muted' }, ...g.items.map((it) => navItem(it))], {
          gap: 1,
        }),
      ),
      { t: 'spacer', grow: true },
      stack(
        (s.footer ?? ['Settings']).map((f) => navItem(f)),
        { gap: 1 },
      ),
    ],
  }
}

export interface HeaderSpec {
  crumbs?: string[]
  title: string
  actions?: WireNode[]
  /** optional tab/view row under the title */
  tabs?: string[]
  activeTab?: number
  /** toolbar nodes rendered under tabs: filters, sort, search… */
  toolbar?: WireNode[]
}

export function header(h: HeaderSpec): WireNode {
  const top: WireNode = row(
    [
      stack(
        [
          ...(h.crumbs?.length
            ? [
                {
                  t: 'text',
                  w: 30,
                  size: 'xs',
                  label: h.crumbs.join(' / '),
                  tone: 'muted',
                } as WireNode,
              ]
            : []),
          { t: 'text', w: 40, size: 'lg', label: h.title },
        ],
        { gap: 1, grow: true },
      ),
      ...(h.actions ?? []),
    ],
    { justify: 'between' },
  )
  const parts: WireNode[] = [top]
  if (h.tabs)
    parts.push({
      t: 'tabs',
      items: h.tabs,
      active: h.activeTab ?? 0,
      style: 'underline',
    })
  if (h.toolbar) parts.push(row(h.toolbar, { wrap: true, note: 'Toolbar' }))
  return {
    t: 'stack',
    gap: 2,
    pad: 3,
    frame: 'bar',
    children: parts,
    note: 'Page header',
  }
}

export interface ShellSpec {
  sidebar: SidebarSpec
  header: HeaderSpec
  content: WireNode
  /** optional right-hand panel (detail, AI, activity) */
  aside?: WireNode
  /** optional overlays drawn above the shell: modal, non-modal sheet, toast, popover */
  overlay?: WireNode | WireNode[]
}

/** Whole desktop app shell: sidebar | (header / content) | optional aside. */
export function shell(s: ShellSpec): WireNode {
  const main: WireNode = {
    t: 'stack',
    grow: true,
    gap: 0,
    children: [header(s.header), { t: 'stack', grow: true, pad: 3, gap: 3, children: [s.content] }],
  }
  const body: WireNode = {
    t: 'row',
    gap: 0,
    align: 'stretch',
    h: '640px',
    note: 'App shell',
    children: [sidebar(s.sidebar), main, ...(s.aside ? [s.aside] : [])],
  }
  if (!s.overlay) return body
  return {
    t: 'stack',
    gap: 0,
    children: [body, ...(Array.isArray(s.overlay) ? s.overlay : [s.overlay])],
  }
}

/** A right-hand detail/side panel. */
export function aside(children: WireNode[], note = 'Side panel', w = '340px'): WireNode {
  return { t: 'stack', w, gap: 3, pad: 3, frame: 'panel', note, children }
}

/** A KPI tile used on dashboards. */
export const kpi = (label: string): WireNode => ({
  t: 'stack',
  gap: 1,
  pad: 3,
  frame: 'card',
  children: [
    { t: 'text', w: 50, size: 'xs', label, tone: 'muted' },
    { t: 'text', w: 40, size: 'xl' },
    { t: 'text', w: 30, size: 'xs', tone: 'muted' },
  ],
})

/** A chart card placeholder. */
export const chartCard = (label: string, h = '180px'): WireNode => ({
  t: 'stack',
  gap: 2,
  pad: 3,
  frame: 'card',
  children: [
    row([
      { t: 'text', w: 40, size: 'sm', label },
      { t: 'spacer', grow: true },
      { t: 'icon', size: 'sm' },
    ]),
    { t: 'image', h },
  ],
})

/** A form field: label + input. */
export const field = (label: string, placeholder?: string, icon?: 'search' | 'calendar' | 'chevron'): WireNode => ({
  t: 'input',
  label,
  ...(placeholder ? { placeholder } : {}),
  ...(icon ? { icon } : {}),
})

/** One kanban card: realistic title, a tag, and a short meta line (amount, due, days in stage…). */
export interface CardSpec {
  title: string
  tag?: string
  meta?: string
}

/** A kanban column with real card content. */
export function column(title: string, cards: CardSpec[]): WireNode {
  const card = (c: CardSpec): WireNode => ({
    t: 'stack',
    gap: 2,
    pad: 2,
    frame: 'card',
    children: [
      { t: 'text', w: 90, size: 'sm', label: c.title },
      ...(c.meta ? [{ t: 'text', size: 'xs', tone: 'muted', label: c.meta } as WireNode] : []),
      row([
        ...(c.tag ? [{ t: 'badge', label: c.tag } as WireNode] : []),
        { t: 'spacer', grow: true },
        { t: 'avatar', size: 'sm' },
      ]),
    ],
  })
  return {
    t: 'stack',
    gap: 2,
    pad: 2,
    frame: 'panel',
    tone: 'muted',
    w: '220px',
    children: [
      row([
        { t: 'text', w: 50, size: 'sm', label: title },
        { t: 'badge', label: String(cards.length) },
        { t: 'spacer', grow: true },
        { t: 'icon', size: 'sm' },
      ]),
      ...cards.map(card),
      btn('+ Add', 'ghost'),
    ],
  }
}

/** A bulk-action bar shown when rows are selected. */
export const bulkBar = (count: string, actions: string[]): WireNode => ({
  t: 'row',
  gap: 2,
  pad: 2,
  align: 'center',
  frame: 'bar',
  tone: 'inverse',
  note: 'Bulk action bar (appears on selection)',
  children: [
    { t: 'text', w: 20, size: 'sm', label: count },
    ...actions.map((a) => btn(a, 'ghost')),
    { t: 'spacer', grow: true },
    btn('Clear', 'ghost'),
  ],
})

type Corner = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'bottom-center'

/** Non-modal toast in a corner: no scrim, sized to content. */
export const toast = (message: string, action?: string, place: Corner = 'bottom-left'): WireNode => ({
  t: 'overlay',
  place,
  scrim: false,
  size: 'floating',
  note: 'Toast (non-modal, auto-dismisses)',
  children: [
    row([{ t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'sm', label: message }, ...(action ? [btn(action, 'link')] : [])], {
      w: '320px',
      pad: 2,
      frame: 'card',
    }),
  ],
})

/** Non-modal popover menu anchored near a corner: no scrim, sized to content. */
export const popover = (title: string, items: string[], place: Corner = 'top-right', note = 'Popover'): WireNode => ({
  t: 'overlay',
  place,
  scrim: false,
  size: 'floating',
  note,
  children: [
    stack(
      [
        { t: 'text', w: 60, size: 'xs', label: title, tone: 'muted' },
        ...items.map((it) =>
          row([
            { t: 'icon', size: 'sm' },
            { t: 'text', w: 70, size: 'sm', label: it },
          ]),
        ),
      ],
      {
        w: '240px',
        pad: 2,
        frame: 'card',
      },
    ),
  ],
})

/** Non-modal sheet docked to the right edge: no scrim, full height, the view behind stays usable. */
export const sideSheet = (children: WireNode[], note = 'Non-modal side sheet', w = '420px'): WireNode => ({
  t: 'overlay',
  place: 'right',
  scrim: false,
  size: 'sheet',
  note,
  children: [{ t: 'stack', w, gap: 3, pad: 3, frame: 'panel', children }],
})
