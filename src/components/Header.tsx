import { Link, useRouterState } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'
import { CollectTray } from './collect/CollectTray'
import { CommandPalette } from './ui/Command'
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerHeader, DrawerTrigger } from './ui/Drawer'
import { Icon } from './ui/Icon'

const NAV = [
  { to: '/patterns', label: 'Patterns' },
  { to: '/rules', label: 'Rules' },
  { to: '/blueprints', label: 'Blueprints' },
  { to: '/sources', label: 'Sources' },
] as const

function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Design Lookup, home">
      {/* design-lint-ignore wordmark logo, not an icon */}
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="1" y="1" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="5" y="5" width="5" height="12" rx="1" fill="currentColor" opacity="0.28" />
        <rect x="12" y="5" width="5" height="5" rx="1" fill="var(--accent)" />
        <rect x="12" y="12" width="5" height="5" rx="1" fill="currentColor" opacity="0.28" />
      </svg>
      <span>Design Lookup</span>
    </Link>
  )
}

function NavLinks({ inDrawer }: { inDrawer?: boolean }) {
  const links = NAV.map((item) => {
    const link = (
      <Link to={item.to} className="nav-link" activeOptions={{ includeSearch: false }}>
        {item.label}
      </Link>
    )
    return inDrawer ? <DrawerClose key={item.to} render={link} /> : <li key={item.to}>{link}</li>
  })
  if (inDrawer)
    return (
      <nav className="drawer-nav flex flex-col" aria-label="Main">
        {links}
      </nav>
    )
  return (
    <nav aria-label="Main" className="max-lg:hidden">
      <ul className="m-0 flex list-none items-center gap-0.5 p-0">
        {links}
      </ul>
    </nav>
  )
}

export default function Header() {
  const onHome = useRouterState({ select: (s) => s.location.pathname === '/' })
  return (
    <header className="site-header">
      <div className="page flex h-[var(--header-h)] items-center gap-2">
        <Drawer side="left">
          <DrawerTrigger className="btn lg:hidden" data-variant="ghost" data-icon="" aria-label="Menu" style={{ marginInlineStart: -10 }}>
            <Icon name="menu" />
          </DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent>
            <DrawerHeader title="Design Lookup" />
            <div className="drawer-body">
              <NavLinks inDrawer />
            </div>
          </DrawerContent>
        </Drawer>
        <Wordmark />
        <div className="ml-2 max-lg:hidden">
          <NavLinks />
        </div>
        <div className="ml-auto flex items-center gap-1">
          {onHome ? null : <CommandPalette triggerClassName="btn search-trigger" />}
          <CollectTray />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
