/**
 * The tab bar every tabs example shares, built on ui-sdk Tabs. Sizes, inks and the active marker come from the
 * skin's --tab-* tokens (skins/_base.css), so a system's look is a data-skin scope, not restyled markup.
 *
 * <TabBar>          underline tabs: icons, counts, a sliding (or under-label) indicator, and an optional
 *                   measured overflow into a More menu (or a "+N" button). Panels come from `panel(item)`.
 * <WorkspaceTabBar> closable record tabs like a browser: + opens one, × or Delete closes the focused one,
 *                   an optional per-tab menu pins or closes, and pinned tabs shrink to their icon.
 *
 * Anatomy (data-part): Tab list, Active indicator, Count badge, Overflow menu, Tab panel, Close button.
 */
import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Btn, I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/_base.css'

export type TabItem = {
  value: string
  label: string
  icon?: IconName
  count?: number | string
  /** the count is news (a badge that clears once the tab is opened) rather than a total */
  fresh?: boolean
}

/* ── Pieces ─────────────────────────────────────────────────────────────── */

const TAB =
  'group relative shrink-0 gap-1.5 border-b-0 mb-0 h-(--tab-h) px-(--tab-pad) text-(length:--tab-font) font-(--tab-weight) text-(--tab-ink) hover:text-(--tab-ink-sel) data-selected:font-(--tab-weight-sel) data-selected:text-(--tab-ink-sel)'
/** the label's own box: Primer shows its hover background here, inside the taller bar */
const FACE = 'inline-flex items-center gap-1.5 rounded-(--tab-radius) px-1 py-1.5 group-hover:bg-(--tab-hover)'

// design-lint-ignore the indicator slides by left and width, which ui-sdk sets as variables
const SLIDE = 'pointer-events-none absolute bottom-(--tab-bar-inset) left-[calc(var(--active-tab-left)+var(--tab-bar-trim,0px))] h-(--tab-bar) w-[calc(var(--active-tab-width)-2*var(--tab-bar-trim,0px))] rounded-(--tab-bar-radius) bg-(--tab-bar-color) transition-[left,width] duration-200 ease-out not-data-visible:hidden motion-reduce:transition-none'

export function Count({ n, fresh, narrowHide }: { n: number | string; fresh?: boolean; narrowHide?: boolean }) {
  return (
    <span
      data-part="Count badge"
      className={cx(
        narrowHide ? 'hidden @sm:inline-flex' : 'inline-flex',
        'h-5 min-w-5 items-center justify-center whitespace-nowrap rounded-full bg-(--tab-count-bg) px-1.5 text-xs font-medium tabular-nums text-(--tab-count-ink)',
      )}
    >
      {n}
      {fresh && <span className="sr-only"> new</span>}
    </span>
  )
}

function Inner({ t, iconsFrom, stacked, seen, under }: { t: TabItem; iconsFrom?: 'lg'; stacked?: boolean; seen?: boolean; under?: boolean }) {
  const count = t.count !== undefined && !(t.fresh && seen) ? <Count n={t.count} fresh={t.fresh} /> : null
  const body = stacked ? (
    <span className="flex flex-col items-center gap-1">
      <span className="relative">
        {t.icon && <I name={t.icon} size={22} />}
        {count && <span className="absolute -top-1.5 start-3 w-max">{count}</span>}
      </span>
      {t.label}
    </span>
  ) : (
    <span className={FACE}>
      {t.icon && <I name={t.icon} size={16} className={cx('opacity-80', iconsFrom === 'lg' && 'hidden @lg:block')} />}
      <span className="whitespace-nowrap">{t.label}</span>
      {count}
    </span>
  )
  if (!under) return body
  // Material: the indicator spans the content only, on the tab's bottom edge, with rounded top corners
  return (
    <span className="relative inline-flex items-center self-stretch">
      {body}
      <span data-part="Active indicator" className="absolute inset-x-0 bottom-0 h-(--tab-bar) rounded-(--tab-bar-radius) bg-(--tab-bar-color) opacity-0 in-data-selected:opacity-100" />
    </span>
  )
}

/** How many tabs fit, measured from a hidden copy of the labels; `reserve` keeps room for the More button. */
function useFit(count: number, reserve: number, on: boolean) {
  const box = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(count)
  useLayoutEffect(() => {
    const el = box.current
    const m = measure.current
    if (!on || !el || !m) return
    const run = () => {
      const widths = [...m.children].map((c) => (c as HTMLElement).offsetWidth + 2)
      const avail = el.clientWidth - 16
      if (widths.reduce((a, b) => a + b, 0) <= avail) return setFit(count)
      let used = reserve
      let n = 0
      while (n < widths.length && used + widths[n] <= avail) used += widths[n++]
      setFit(Math.max(1, n))
    }
    run()
    const ro = new ResizeObserver(run)
    ro.observe(el)
    return () => ro.disconnect()
  }, [count, reserve, on])
  return { box, measure, fit: on ? fit : count }
}

/* ── TabBar ─────────────────────────────────────────────────────────────── */

export function TabBar({
  items,
  label,
  value: controlled,
  defaultValue,
  onValueChange,
  panel,
  overflow,
  indicator = 'slide',
  stacked,
  fill,
  iconsFrom,
  inset = 'px-2',
  className,
  panelClassName = 'min-h-0 flex-1 overflow-auto',
  after,
}: {
  items: TabItem[]
  /** accessible name of the tab list */
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  panel: (t: TabItem) => ReactNode
  /** tabs that don't fit move into a menu: "more" shows More ▾, "count" shows ⋯ +N */
  overflow?: 'more' | 'count'
  /** slide: one bar that moves between tabs; label: a bar under the selected label only */
  indicator?: 'slide' | 'label'
  /** icon above the label (phone primary tabs) */
  stacked?: boolean
  /** tabs share the width equally */
  fill?: boolean
  /** icons only from this container width up */
  iconsFrom?: 'lg'
  inset?: string
  className?: string
  panelClassName?: string
  /** controls at the end of the bar */
  after?: ReactNode
}) {
  const [own, setOwn] = useState(defaultValue ?? items[0].value)
  const value = controlled ?? own
  const [seen, setSeen] = useState<string[]>([value])
  const change = (v: string) => {
    setOwn(v)
    setSeen((s) => (s.includes(v) ? s : [...s, v]))
    onValueChange?.(v)
  }
  const { box, measure, fit } = useFit(items.length, overflow === 'count' ? 64 : 88, !!overflow)
  const idx = items.findIndex((t) => t.value === value)
  const shown = idx >= fit ? [...items.slice(0, fit - 1), items[idx]] : items.slice(0, fit)
  const extra = items.filter((t) => !shown.includes(t))
  const tabClass = cx(TAB, fill && 'flex-1 basis-0 justify-center', stacked && 'h-16')
  return (
    <Tabs value={value} onValueChange={(v) => v && change(v)} className={cx('min-h-0 flex-1', className)}>
      <div ref={box} className="relative flex shrink-0 items-center border-b border-(--tab-line)">
        {overflow && (
          <div aria-hidden="true" className="invisible absolute inset-0 overflow-hidden">
            <div ref={measure} className="flex w-max">
              {items.map((t) => (
                <span key={t.value} className={cx(TAB, 'inline-flex items-center font-(--tab-weight-sel)')}>
                  <Inner t={t} iconsFrom={iconsFrom} />
                </span>
              ))}
            </div>
          </div>
        )}
        <TabsList aria-label={label} data-part="Tab list" className={cx('relative min-w-0 border-b-0 gap-(--tab-gap)', fill ? 'flex-1' : 'overflow-hidden', inset)}>
          {shown.map((t) => (
            <TabsTab key={t.value} value={t.value} className={tabClass}>
              <Inner t={t} iconsFrom={iconsFrom} stacked={stacked} seen={seen.includes(t.value)} under={indicator === 'label'} />
            </TabsTab>
          ))}
          {indicator === 'slide' && <TabsIndicator data-part="Active indicator" className={SLIDE} />}
        </TabsList>
        {extra.length > 0 && (
          <Menu onAction={change}>
            <MenuTrigger
              data-part="Overflow menu"
              aria-label={overflow === 'count' ? `${extra.length} more tabs` : undefined}
              className="ms-1 inline-flex h-8 shrink-0 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-2 text-(length:--tab-font) font-medium text-(--tab-ink) hover:bg-muted hover:text-(--tab-ink-sel)"
            >
              {overflow === 'count' ? (
                <>
                  <I name="more" size={16} />+{extra.length}
                </>
              ) : (
                <>
                  More <I name="chevronDown" size={14} />
                </>
              )}
            </MenuTrigger>
            <MenuContent className="min-w-44">
              {extra.map((t) => (
                <MenuItem key={t.value} value={t.value} className="gap-2">
                  {t.icon && <I name={t.icon} size={15} className="text-ink-3" />}
                  <span className="flex-1">{t.label}</span>
                  {t.count !== undefined && <span className="text-xs tabular-nums text-ink-3">{t.count}</span>}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
        {after && <div className="ms-auto flex shrink-0 items-center gap-1 pe-2">{after}</div>}
      </div>
      {items.map((t) => (
        <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className={cx('pt-0', panelClassName)}>
          {panel(t)}
        </TabsPanel>
      ))}
    </Tabs>
  )
}

/* ── WorkspaceTabBar ────────────────────────────────────────────────────── */

export type WorkTab = { value: string; label: string; icon: IconName; sub?: string[] }

export function useWorkspace(start: WorkTab[], next: (n: number) => WorkTab) {
  const [tabs, setTabs] = useState(start)
  const [value, setValue] = useState(start[0]?.value ?? '')
  const [n, setN] = useState(1)
  const close = (v: string) => {
    const i = tabs.findIndex((t) => t.value === v)
    const rest = tabs.filter((t) => t.value !== v)
    setTabs(rest)
    if (v === value && rest.length) setValue(rest[Math.min(i, rest.length - 1)].value)
  }
  const add = () => {
    const t = next(n)
    setTabs([...tabs, t])
    setValue(t.value)
    setN(n + 1)
  }
  return { tabs, value, setValue, close, add }
}
export type Workspace = ReturnType<typeof useWorkspace>

const WTAB =
  'h-(--tab-ws-h) max-w-44 min-w-0 gap-2 border-b-0 mb-0 border-e border-line bg-transparent ps-3 text-(length:--tab-font) text-(--tab-ink) hover:bg-(--tab-ws-sel) hover:text-(--tab-ink-sel) data-selected:bg-(--tab-ws-sel) data-selected:font-medium data-selected:text-(--tab-ink-sel)'
// design-lint-ignore the indicator slides by left and width, which ui-sdk sets as variables
const TOP = 'pointer-events-none absolute top-0 left-(--active-tab-left) h-(--tab-ws-bar) w-(--active-tab-width) bg-(--tab-ws-bar-color) transition-[left,width] duration-200 ease-out not-data-visible:hidden motion-reduce:transition-none'

export function WorkspaceTabBar({
  ws,
  label,
  panel,
  menu,
  empty = 'No records open.',
  emptyAction = 'Open a new case',
}: {
  ws: Workspace
  label: string
  panel: (t: WorkTab) => ReactNode
  /** a per-tab menu: refresh, pin or close; pinned tabs move first and shrink to their icon */
  menu?: boolean
  empty?: string
  emptyAction?: string
}) {
  const [pinned, setPinned] = useState<string[]>([])
  const ordered = [...ws.tabs.filter((t) => pinned.includes(t.value)), ...ws.tabs.filter((t) => !pinned.includes(t.value))]
  const act = (v: string, a: string) => {
    if (a === 'close') ws.close(v)
    if (a === 'pin') setPinned((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]))
  }
  return (
    <Tabs value={ws.value} onValueChange={(v) => v && ws.setValue(v)} className="min-h-0 flex-1">
      <div className="flex shrink-0 items-center border-b border-line bg-(--tab-ws-bg)">
        <TabsList
          aria-label={label}
          data-part="Tab list"
          className="relative min-w-0 overflow-hidden border-b-0"
          onKeyDown={(e) => {
            if (e.key === 'Delete') ws.close(ws.value)
          }}
        >
          {ordered.map((t) => {
            const pin = pinned.includes(t.value)
            return (
              <div key={t.value} className="relative flex min-w-0 shrink items-center">
                <TabsTab value={t.value} aria-label={pin ? t.label : undefined} className={cx(WTAB, pin ? 'w-16 pe-8' : menu ? 'pe-16' : 'pe-10')}>
                  <I name={pin ? 'pin' : t.icon} size={14} className="opacity-70" />
                  {!pin && <span className="truncate">{t.label}</span>}
                </TabsTab>
                <div className="absolute end-1 flex items-center">
                  {menu && (
                    <Menu onAction={(a) => act(t.value, a)}>
                      <MenuTrigger
                        data-part="Overflow menu"
                        aria-label={`Actions for ${t.label}`}
                        tabIndex={-1}
                        className="grid size-6 min-h-0 min-w-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink"
                      >
                        <I name="chevronDown" size={12} />
                      </MenuTrigger>
                      <MenuContent className="min-w-40">
                        <MenuItem value="refresh" className="gap-2">
                          <I name="refresh" size={14} />
                          Refresh tab
                        </MenuItem>
                        <MenuItem value="pin" className="gap-2">
                          <I name="pin" size={14} />
                          {pin ? 'Unpin tab' : 'Pin tab'}
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem value="close" className="gap-2">
                          <I name="x" size={14} />
                          Close tab
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  )}
                  {!pin && <IconBtn data-part="Close button" size="xs" label={`Close ${t.label}`} icon="x" tabIndex={-1} className="text-ink-3" onClick={() => ws.close(t.value)} />}
                </div>
              </div>
            )
          })}
          <TabsIndicator data-part="Active indicator" className={TOP} />
        </TabsList>
        <IconBtn label="New tab" icon="plus" size="sm" className="mx-1" onClick={ws.add} />
      </div>
      {ws.tabs.map((t) => (
        <TabsPanel key={t.value} value={t.value} data-part="Tab panel" className="flex min-h-0 flex-1 flex-col overflow-auto pt-0">
          {panel(t)}
        </TabsPanel>
      ))}
      {ws.tabs.length === 0 && (
        <div className="grid flex-1 place-items-center text-sm text-ink-3">
          <div className="text-center">
            <p>{empty}</p>
            <Btn size="sm" className="mt-2" onClick={ws.add}>
              {emptyAction}
            </Btn>
          </div>
        </div>
      )}
    </Tabs>
  )
}
