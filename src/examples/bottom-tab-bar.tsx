import { useEffect, useRef, useState } from 'react'
import { Ava, I, IconBtn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, useActive } from './_shell'

type Tab = { icon: IconName; label: string; badge?: number | 'dot' }

function TabBar({ tabs, active, onActive, pill, compact }: { tabs: Tab[]; active: string; onActive: (l: string) => void; pill?: boolean; compact?: boolean }) {
  return (
    // design-lint-ignore the bar shrinks its bottom padding on scroll; only padding animates
    <nav aria-label="Main" data-part="Tab bar" className={cx('grid shrink-0 border-t border-line bg-surface transition-[padding] duration-200 ease-out motion-reduce:transition-none', tabs.length === 5 ? 'grid-cols-5' : tabs.length === 3 ? 'grid-cols-3' : 'grid-cols-4', compact ? 'pb-1' : 'pb-3')}>
      {tabs.map(({ icon, label, badge }) => {
        const on = active === label
        return (
          <a
            key={label}
            href="#"
            aria-current={on ? 'page' : undefined}
            data-active={on ? '' : undefined}
            onClick={(e) => {
              prevent(e)
              onActive(label)
            }}
            className={cx('group flex flex-col items-center justify-center gap-1 text-xs text-ink-3 no-underline data-active:font-semibold data-active:text-ink', compact ? 'h-11' : 'h-16')}
          >
            <span data-part={on ? 'Active indicator' : undefined} className={cx('relative grid place-items-center', pill ? 'h-8 w-16 rounded-full group-data-active:bg-accent-soft' : 'h-7 w-10')}>
              <span data-part="Tab icon" className="inline-flex">
                <I name={icon} size={22} strokeWidth={on ? 2.2 : 1.7} />
              </span>
              {badge !== undefined && (
                <span data-part="Badge" className={cx('absolute top-0 grid place-items-center rounded-full bg-accent leading-none text-(--accent-ink)', badge === 'dot' ? 'end-3 size-2' : 'end-2 h-4 min-w-4 px-1 text-xs')}>
                  <span aria-hidden="true">{badge === 'dot' ? '' : badge}</span>
                  <span className="sr-only">{badge === 'dot' ? ', new' : `, ${badge} new`}</span>
                </span>
              )}
            </span>
            {!compact && <span data-part="Tab label">{label}</span>}
            {compact && <span className="sr-only">{label}</span>}
          </a>
        )
      })}
    </nav>
  )
}

function Screen({ title, children, bar }: { title: string; children: React.ReactNode; bar: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-line px-4">
        <span className="text-base font-semibold">{title}</span>
        <IconBtn label="Search" icon="search" className="size-10" />
      </header>
      {children}
      {bar}
    </div>
  )
}

/** Variation: Bottom navigation bar. Three to five equal tabs along the bottom edge. */
export function BottomNavigationBar({ pill = false }: { pill?: boolean }) {
  const [active, setActive] = useActive('Home')
  const tabs: Tab[] = [
    { icon: 'home', label: 'Home' },
    { icon: 'search', label: 'Search' },
    { icon: 'bell', label: 'Activity', badge: 4 },
    { icon: 'user', label: 'Profile' },
  ]
  return (
    <Screen title={active} bar={<TabBar tabs={tabs} active={active} onActive={setActive} pill={pill} />}>
      <div className="min-h-0 flex-1 overflow-auto">
        <IssueRows count={9} dense={false} />
      </div>
    </Screen>
  )
}

/** Variation: Tab bar with accessory. A mini player docks above the bar; the bar shrinks as you scroll. */
export function TabBarWithAccessory() {
  const [active, setActive] = useActive('Listen now')
  const [playing, setPlaying] = useState(true)
  const [compact, setCompact] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onScroll = () => setCompact(el.scrollTop > 24)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])
  const tabs: Tab[] = [
    { icon: 'play', label: 'Listen now' },
    { icon: 'grid', label: 'Browse' },
    { icon: 'bookmark', label: 'Library', badge: 'dot' },
    { icon: 'search', label: 'Search' },
  ]
  const shows = ['The Design Review', 'Shipping Weekly', 'Product Notes', 'Systems Thinking', 'Late Deploys', 'The Retro', 'Office Hours', 'Small Teams']
  return (
    <div className="flex h-full flex-col">
      <header className="flex h-12 shrink-0 items-center border-b border-line px-4 text-base font-semibold">{active}</header>
      <div ref={scroller} className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-auto p-4">
        {shows.map((s, i) => (
          <a key={s} href="#" onClick={prevent} className="text-sm text-ink no-underline">
            <span className={cx('mb-1.5 grid aspect-square place-items-center rounded-(--radius) text-ink-2', i % 3 === 0 ? 'bg-accent-soft' : i % 3 === 1 ? 'bg-muted' : 'bg-line-strong')}>
              <I name="mic" size={24} />
            </span>
            <span className="block truncate font-medium">{s}</span>
            <span className="block text-xs text-ink-3">{12 + i * 7} episodes</span>
          </a>
        ))}
      </div>
      <div data-part="Accessory" className="mx-2 mb-1 flex h-12 shrink-0 items-center gap-3 rounded-(--radius) border border-line bg-paper px-2 shadow-(--shadow-pop)">
        <span className="grid size-8 place-items-center rounded-(--radius-sm) bg-accent-soft">
          <I name="mic" size={16} />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm">Ep. 48 · Naming things</span>
        <IconBtn label={playing ? 'Pause' : 'Play'} icon={playing ? 'pause' : 'play'} onClick={() => setPlaying(!playing)} className="size-10" />
      </div>
      <TabBar tabs={tabs} active={active} onActive={setActive} compact={compact} />
    </div>
  )
}

/** Variation: Top tab bar (tablet). On wide screens the tabs move to the top and can become a sidebar. */
export function TopTabBarTablet() {
  const [active, setActive] = useActive('Library')
  const [sidebar, setSidebar] = useState(false)
  const tabs: [IconName, string][] = [
    ['home', 'Home'],
    ['image', 'Library'],
    ['users', 'Shared'],
    ['search', 'Search'],
  ]
  const albums = ['Recents', 'Favourites', 'Kyoto 2026', 'Team offsite', 'Product shots', 'Screenshots', 'Whiteboards', 'Receipts']
  return (
    <div className="flex h-full min-h-0">
      {sidebar && (
        <nav aria-label="Main" data-part="Tab bar" className="flex w-48 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2">
          {tabs.map(([icon, l]) => (
            <a
              key={l}
              href="#"
              aria-current={active === l ? 'page' : undefined}
              data-active={active === l ? '' : undefined}
              data-part={active === l ? 'Active indicator' : undefined}
              onClick={(e) => {
                prevent(e)
                setActive(l)
              }}
              className="flex h-9 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
            >
              <I name={icon} size={18} />
              {l}
            </a>
          ))}
        </nav>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 px-3">
          <IconBtn label={sidebar ? 'Show tab bar' : 'Show sidebar'} icon="sidebar" aria-pressed={sidebar} onClick={() => setSidebar(!sidebar)} />
          <div className="flex flex-1 justify-center">
            {!sidebar && (
              <nav aria-label="Main" data-part="Tab bar" className="flex gap-1 rounded-full border border-line bg-paper p-1 shadow-(--shadow-pop)">
                {tabs.map(([icon, l]) => (
                  <a
                    key={l}
                    href="#"
                    aria-current={active === l ? 'page' : undefined}
                    data-active={active === l ? '' : undefined}
                    data-part={active === l ? 'Active indicator' : undefined}
                    onClick={(e) => {
                      prevent(e)
                      setActive(l)
                    }}
                    className="flex h-8 items-center gap-1.5 rounded-full px-3 text-sm text-ink-2 no-underline hover:text-ink data-active:bg-surface data-active:font-semibold data-active:text-ink"
                  >
                    <span data-part="Tab icon" className="hidden @md:inline-flex">
                      <I name={icon} size={15} />
                    </span>
                    <span data-part="Tab label">{l}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
          <Ava name="Maya Chen" size="md" className="@max-sm:hidden" />
        </header>
        <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-auto p-4 @md:grid-cols-4">
          {albums.map((a, i) => (
            <a key={a} href="#" onClick={prevent} className="text-sm text-ink no-underline">
              <span className={cx('mb-1.5 block aspect-4/3 rounded-(--radius)', i % 2 ? 'bg-muted' : 'bg-line-strong')} />
              <span className="block truncate font-medium">{a}</span>
              <span className="block text-xs text-ink-3">{(i + 2) * 23} items</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Pattern as seen in Material 3: equal destinations with an active pill behind the icon. */
export function MaterialNavigationBar() {
  return <BottomNavigationBar pill />
}

/** Pattern as seen in Airbnb: five tabs for a guest app, outline icons, the open tab in bold. */
export function AirbnbGuestTabBar() {
  const [active, setActive] = useActive('Explore')
  const tabs: Tab[] = [
    { icon: 'search', label: 'Explore' },
    { icon: 'star', label: 'Wishlists' },
    { icon: 'globe', label: 'Trips' },
    { icon: 'message', label: 'Messages', badge: 2 },
    { icon: 'user', label: 'Profile' },
  ]
  const stays = [
    ['Cabin in Hallstatt, Austria', '€184 night', '4.92'],
    ['Loft in Lisbon, Portugal', '€121 night', '4.85'],
    ['Farmhouse in Tuscany, Italy', '€240 night', '4.97'],
  ]
  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 p-3">
        <div className="flex h-12 items-center gap-2 rounded-full border border-line-strong px-4 text-sm shadow-(--shadow-pop)">
          <I name="search" size={16} />
          <span className="font-semibold">Where to?</span>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-4 pb-4">
        {stays.map(([t, p, r], i) => (
          <a key={t} href="#" onClick={prevent} className="text-sm text-ink no-underline">
            <span className={cx('mb-2 block aspect-16/10 rounded-(--radius)', i === 1 ? 'bg-muted' : 'bg-line-strong')} />
            <span className="flex justify-between font-semibold"><span className="truncate">{t}</span><span className="flex items-center gap-1"><I name="star" size={12} />{r}</span></span>
            <span className="text-ink-2">{p}</span>
          </a>
        ))}
      </div>
      <TabBar tabs={tabs} active={active} onActive={setActive} />
    </div>
  )
}
