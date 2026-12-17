import { useState } from 'react'
import type { ReactNode } from 'react'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger } from '@ui-sdk/react/menu'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@ui-sdk/react/navigation-menu'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input } from '@ui-sdk/react/input'
import { Ava, Btn, I, IconBtn, Kbd, PEOPLE, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, NavLink, OrgMark, useActive } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

function AccountMenu({ className }: { className?: string }) {
  const me = PEOPLE[0]
  return (
    <Menu>
      <MenuTrigger data-part="Account menu" aria-label="Your account" className={cx('grid size-8 shrink-0 place-items-center rounded-full border-0 bg-transparent p-0 hover:bg-muted', className)}>
        <Ava name={me.name} size="sm" />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-52">
        <MenuGroup>
          <MenuGroupLabel className="px-2 py-1">
            <span className="block text-sm font-medium text-ink">{me.name}</span>
            <span className="block text-xs text-ink-3">{me.email}</span>
          </MenuGroupLabel>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>Sign out</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function TopLink({ label, active, onSelect, className }: { label: string; active?: boolean; onSelect?: (l: string) => void; className?: string }) {
  return (
    <a
      href="#"
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      onClick={(e) => {
        prevent(e)
        onSelect?.(label)
      }}
      className={cx('flex h-8 items-center rounded-(--radius-sm) px-2.5 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink data-active:bg-muted data-active:font-semibold data-active:text-ink', className)}
    >
      {label}
    </a>
  )
}

/** Below the lg container width, primary links fold into this menu. */
function LinksMenu({ links, active, onSelect, className }: { links: string[]; active?: string; onSelect?: (l: string) => void; className?: string }) {
  return (
    <Menu>
      <MenuTrigger data-part="Menu toggle" aria-label="Open menu" className={cx('grid size-8 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted data-open:bg-muted', className)}>
        <I name="menu" size={18} />
      </MenuTrigger>
      <MenuContent align="start" className="min-w-48">
        {links.map((l) => (
          <MenuItem key={l} onSelect={() => onSelect?.(l)} aria-current={active === l ? 'page' : undefined} className={active === l ? 'font-semibold' : undefined}>
            {l}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

function SearchInput({ placeholder = 'Search', className }: { placeholder?: string; className?: string }) {
  return (
    <label data-part="Search" className={cx('relative flex min-w-0 items-center', className)}>
      <I name="search" size={14} className="pointer-events-none absolute start-2.5 text-ink-3" />
      <Input type="search" aria-label="Search" placeholder={placeholder} className="h-8 w-full rounded-(--radius-sm) border border-line bg-paper ps-8 pe-10 text-sm" />
      <Kbd className="pointer-events-none absolute end-2">/</Kbd>
    </label>
  )
}

function PageBelow({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
        <Btn size="sm" icon="filter">
          Filter
        </Btn>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">{children ?? <IssueRows />}</div>
    </main>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Product header. Product name and links on the left; search, create and utilities on the right. */
export function ProductHeader() {
  const links = ['Overview', 'Projects', 'Reports', 'Team']
  const [active, setActive] = useActive('Projects')
  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex h-12 shrink-0 items-center gap-1 border-b border-line bg-paper px-2 @md:px-3">
        <LinksMenu links={links} active={active} onSelect={setActive} className="@lg:hidden" />
        <a href="#" onClick={prevent} data-part="Logo / home" className="flex items-center gap-2 rounded-(--radius-sm) px-1.5 text-sm font-semibold text-ink no-underline">
          <OrgMark name="Northwind" />
          <span className="hidden @sm:inline">Northwind</span>
        </a>
        <nav aria-label="Main" data-part="Primary links" className="ms-2 hidden items-center gap-0.5 @lg:flex">
          {links.map((l) => (
            <TopLink key={l} label={l} active={active === l} onSelect={setActive} />
          ))}
        </nav>
        <div className="flex-1" />
        <SearchInput className="hidden w-56 @md:flex" placeholder="Search projects" />
        <div data-part="Global actions" className="flex items-center gap-0.5">
          <IconBtn label="Search" icon="search" className="@md:hidden" />
          <Btn size="sm" variant="primary" icon="plus" aria-label="New project" className="mx-1">
            <span className="hidden @sm:inline">New</span>
          </Btn>
          <IconBtn label="Help" icon="info" className="@max-sm:hidden" />
          <IconBtn label="Notifications, 2 unread" icon="bell" />
        </div>
        <AccountMenu />
      </header>
      <PageBelow title={active} />
    </div>
  )
}

const MEGA: Record<string, { cols: [string, [IconName, string, string][]][] }> = {
  Products: {
    cols: [
      ['Plan', [['board', 'Boards', 'Track work in columns'], ['timeline', 'Roadmaps', 'Share plans by quarter'], ['flag', 'Goals', 'Tie work to outcomes']]],
      ['Build', [['code', 'Code review', 'Comment on every change'], ['git', 'Deployments', 'Ship with one click'], ['zap', 'Automations', 'Skip repetitive steps']]],
    ],
  },
  Solutions: {
    cols: [
      ['By team', [['code', 'Engineering', 'From backlog to release'], ['image', 'Design', 'Specs next to the work'], ['message', 'Support', 'Turn tickets into fixes']]],
      ['By size', [['users', 'Startups', 'Free for small teams'], ['shield', 'Enterprise', 'SSO, audit and controls']]],
    ],
  },
  Resources: {
    cols: [
      ['Learn', [['doc', 'Guides', 'Step-by-step help'], ['play', 'Webinars', 'Live every Thursday'], ['bookmark', 'Blog', 'Product news']]],
      ['Connect', [['users', 'Community', 'Ask other customers'], ['info', 'Help centre', 'Answers and contact']]],
    ],
  },
}

function MegaNav({ itemClass, panelClass, linkClass }: { itemClass?: string; panelClass?: string; linkClass?: string }) {
  return (
    <NavigationMenu aria-label="Main" openOnHover={false} data-part="Primary links">
      <NavigationMenuList className="gap-0.5">
        {Object.entries(MEGA).map(([k, v]) => (
          <NavigationMenuItem key={k} value={k}>
            <NavigationMenuTrigger className={cx('h-8 px-2.5 text-sm', itemClass)}>{k}</NavigationMenuTrigger>
            <NavigationMenuContent side="bottom" align="start" sideOffset={8} className={cx('p-2', panelClass)}>
              <div className="grid grid-cols-2 gap-2">
                {v.cols.map(([h, links]) => (
                  <div key={h} className="w-56">
                    <p className="px-2 py-1 text-xs font-medium text-ink-3">{h}</p>
                    {links.map(([icon, t, d]) => (
                      <NavigationMenuLink key={t} href="#" onClick={prevent} className={cx('flex-row! items-start gap-2.5', linkClass)}>
                        <I name={icon} size={16} className="mt-0.5 text-ink-2" />
                        <span className="flex flex-col">
                          <span className="text-sm font-medium text-ink">{t}</span>
                          <span className="text-xs text-ink-3">{d}</span>
                        </span>
                      </NavigationMenuLink>
                    ))}
                  </div>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink href="#" onClick={prevent} className={cx('h-8 px-2.5 text-sm', itemClass)}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function MegaMobileMenu() {
  return (
    <Menu>
      <MenuTrigger data-part="Menu toggle" aria-label="Open menu" className="grid size-8 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted @lg:hidden">
        <I name="menu" size={18} />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-52">
        {Object.entries(MEGA).map(([k, v]) => (
          <MenuSub key={k}>
            <MenuSubTrigger>{k}</MenuSubTrigger>
            <MenuSubContent className="min-w-48">
              {v.cols.flatMap(([, links]) => links).map(([, t]) => (
                <MenuItem key={t}>{t}</MenuItem>
              ))}
            </MenuSubContent>
          </MenuSub>
        ))}
        <MenuItem>Pricing</MenuItem>
        <MenuSeparator />
        <MenuItem>Sign in</MenuItem>
      </MenuContent>
    </Menu>
  )
}

/** Variation: Mega menu. Top-level triggers open large panels of grouped, described links. */
export function MegaMenu() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4">
        <a href="#" onClick={prevent} data-part="Logo / home" className="flex items-center gap-2 text-sm font-semibold text-ink no-underline">
          <OrgMark name="Northwind" />
          Northwind
        </a>
        <div className="ms-4 hidden @lg:block">
          <MegaNav />
        </div>
        <div className="flex-1" />
        <div data-part="Global actions" className="flex items-center gap-2">
          <a href="#" onClick={prevent} className="hidden text-sm text-ink-2 hover:text-ink @sm:inline">
            Sign in
          </a>
          <Btn size="sm" variant="primary">
            Start free
          </Btn>
        </div>
        <MegaMobileMenu />
      </header>
      <Hero />
    </div>
  )
}

function Hero() {
  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-auto bg-paper">
      <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
      <p className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-2">New: roadmaps that update themselves</p>
      <h2 className="max-w-lg text-3xl font-semibold leading-tight">Plan, build and ship in one place</h2>
      <p className="max-w-md text-sm text-ink-2">Boards, code review and deployments that share one source of truth, for teams of five or five thousand.</p>
      <div className="flex gap-2">
        <Btn variant="primary">Start free</Btn>
        <Btn>Book a demo</Btn>
      </div>
      </section>
      <ul className="grid shrink-0 grid-cols-1 border-t border-line bg-surface @md:grid-cols-3">
        {(
          [
            ['board', 'Boards', 'Plan work and see who has what.'],
            ['code', 'Code review', 'Comment on changes next to the task.'],
            ['layers', 'Deployments', 'Ship to staging and production in one click.'],
          ] as [IconName, string, string][]
        ).map(([icon, t, d]) => (
          <li key={t} className="flex items-start gap-3 border-line px-6 py-4 @max-md:not-last:border-b @md:not-last:border-e">
            <I name={icon} size={16} className="mt-0.5 shrink-0 text-ink-2" />
            <div className="min-w-0 text-start">
              <p className="text-sm font-semibold">{t}</p>
              <p className="text-xs text-ink-3">{d}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

/** Variation: Service header. A plain bar with the service name and a short row of links. */
export function ServiceHeader() {
  const links = ['Apply', 'Check status', 'Pay a fine', 'Help']
  const [active, setActive] = useActive('Apply')
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line px-4 @md:px-6">
        <a href="#" onClick={prevent} data-part="Logo / home" className="flex min-w-0 items-center gap-2 text-ink no-underline">
          <OrgMark name="City" />
          <span className="truncate text-base font-semibold">Parking permits</span>
        </a>
        <nav aria-label="Service" data-part="Primary links" className="ms-auto hidden items-center gap-1 @lg:flex">
          {links.map((l) => (
            <TopLink key={l} label={l} active={active === l} onSelect={setActive} />
          ))}
        </nav>
        <LinksMenu links={links} active={active} onSelect={setActive} className="ms-auto @lg:hidden" />
      </header>
      <main className="min-h-0 flex-1 overflow-auto px-4 py-6 @md:px-6">
        <h2 className="mb-2 text-2xl font-semibold">{active === 'Apply' ? 'Apply for a resident parking permit' : active}</h2>
        <p className="mb-4 max-w-xl text-sm text-ink-2">A permit lets you park in your zone without paying at the meter. Most applications are approved within 5 working days.</p>
        <ol className="mb-5 flex max-w-xl flex-col gap-2 text-sm">
          {['Check you live in a permit zone', 'Have your vehicle registration ready', 'Pay €60 for 12 months'].map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className="grid size-6 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <Btn variant="primary">Start application</Btn>
        <p className="mt-6 max-w-xl border-t border-line pt-4 text-sm text-ink-2">
          Already applied?{' '}
          <a href="#" onClick={prevent} className="text-ink underline underline-offset-4">
            Check the status of your application
          </a>
        </p>
      </main>
      <ServiceFooter />
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Carbon: a dark header ordered from product on the left to global on the right, switcher last. */
export function CarbonShellHeader() {
  const [search, setSearch] = useState(false)
  const [active, setActive] = useActive('Dashboard')
  const sq = 'size-12! rounded-none! text-paper! hover:bg-ink-2!'
  const links = ['Dashboard', 'Catalog', 'Docs']
  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex h-12 shrink-0 items-stretch bg-ink text-paper">
        <Menu>
          <MenuTrigger data-part="Menu toggle" aria-label="Open menu" className="grid size-12 place-items-center rounded-none border-0 bg-transparent p-0 text-paper hover:bg-ink-2 @lg:hidden">
            <I name="menu" size={18} />
          </MenuTrigger>
          <MenuContent align="start" className="min-w-48">
            {links.map((l) => (
              <MenuItem key={l} onSelect={() => setActive(l)}>
                {l}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
        <a href="#" onClick={prevent} data-part="Logo / home" className="flex items-center px-4 text-sm text-paper no-underline">
          Northwind&nbsp;<span className="font-semibold">Platform</span>
        </a>
        <nav aria-label="Platform" data-part="Primary links" className="hidden items-stretch border-s border-ink-2 @lg:flex">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              aria-current={active === l ? 'page' : undefined}
              data-active={active === l ? '' : undefined}
              onClick={(e) => {
                prevent(e)
                setActive(l)
              }}
              className="flex items-center border-b-2 border-transparent px-4 text-sm text-paper no-underline hover:bg-ink-2 data-active:border-accent data-active:font-semibold"
            >
              {l}
            </a>
          ))}
          <Menu>
            <MenuTrigger className="flex h-auto items-center gap-1 rounded-none border-0 bg-transparent px-4 text-sm text-paper hover:bg-ink-2 data-open:bg-ink-2">
              Manage <I name="chevronDown" size={14} />
            </MenuTrigger>
            <MenuContent align="start" sideOffset={0} className="min-w-48">
              <MenuItem>Access (IAM)</MenuItem>
              <MenuItem>Billing and usage</MenuItem>
              <MenuItem>Support cases</MenuItem>
            </MenuContent>
          </Menu>
        </nav>
        <div className="flex min-w-0 flex-1 justify-end">
          {search && (
            <label data-part="Search" className="flex min-w-0 flex-1 items-center bg-ink-2 @lg:max-w-sm">
              <Input autoFocus type="search" aria-label="Search the platform" placeholder="Search resources" onKeyDown={(e) => e.key === 'Escape' && setSearch(false)} className="h-12 w-full rounded-none border-0 bg-transparent px-4 text-sm text-paper shadow-none placeholder:text-paper/70" />
            </label>
          )}
        </div>
        <div data-part="Global actions" className="flex">
          <IconBtn label={search ? 'Close search' : 'Search'} icon={search ? 'x' : 'search'} onClick={() => setSearch(!search)} className={sq} />
          <IconBtn label="Help" icon="info" className={cx(sq, 'hidden! @md:inline-flex!')} />
          <IconBtn label="Notifications" icon="bell" className={sq} />
        </div>
        <Menu>
          <MenuTrigger data-part="Account menu" aria-label="Your account" className="grid size-12 place-items-center rounded-none border-0 bg-transparent p-0 text-paper hover:bg-ink-2">
            <I name="user" size={18} />
          </MenuTrigger>
          <MenuContent align="end" sideOffset={0} className="min-w-52">
            <MenuGroup>
              <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">{PEOPLE[1].email}</MenuGroupLabel>
              <MenuItem>Profile</MenuItem>
              <MenuItem>Log out</MenuItem>
            </MenuGroup>
          </MenuContent>
        </Menu>
        <IconBtn label="Switch product" icon="grid" className={sq} />
      </header>
      <PageBelow title={active}>
        <IssueRows count={9} />
      </PageBelow>
    </div>
  )
}

/** Pattern as seen in Atlassian: sidebar toggle and app switcher by the logo, centred search with Create, utilities right. */
export function AtlassianTopNav() {
  const [side, setSide] = useState(true)
  const [active, setActive] = useActive('Board')
  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex h-12 shrink-0 items-center gap-1 border-b border-line bg-surface px-2">
        <IconBtn data-part="Menu toggle" label={side ? 'Collapse sidebar' : 'Expand sidebar'} icon="sidebar" aria-expanded={side} onClick={() => setSide(!side)} className="@max-md:hidden" />
        <IconBtn label="Switch app" icon="grid" />
        <a href="#" onClick={prevent} data-part="Logo / home" className="flex items-center gap-2 px-1 text-sm font-semibold text-ink no-underline">
          <OrgMark name="Tracker" />
          <span className="hidden @lg:inline">Tracker</span>
        </a>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 px-2">
          <SearchInput className="hidden w-full max-w-sm @md:flex" />
          <Btn size="sm" variant="primary" icon="plus">
            Create
          </Btn>
        </div>
        <div data-part="Global actions" className="flex items-center">
          <IconBtn label="Search" icon="search" className="@md:hidden" />
          <IconBtn label="Chat" icon="message" className="@max-xl:hidden" />
          <IconBtn label="Notifications" icon="bell" />
          <IconBtn label="Help" icon="info" className="@max-lg:hidden" />
          <IconBtn label="Settings" icon="settings" className="@max-lg:hidden" />
        </div>
        <AccountMenu className="ms-1" />
      </header>
      <div className="flex min-h-0 flex-1">
        {side && (
          <nav aria-label="Space" className="hidden w-52 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @md:flex">
            <p className="px-2 py-1 text-xs font-medium text-ink-3">Payments platform</p>
            {(
              [
                ['chart', 'Summary'],
                ['timeline', 'Timeline'],
                ['board', 'Board'],
                ['list', 'List'],
                ['calendar', 'Calendar'],
                ['doc', 'Pages'],
              ] as [IconName, string][]
            ).map(([icon, l]) => (
              <NavLink key={l} icon={icon} label={l} active={active === l} onSelect={setActive} />
            ))}
          </nav>
        )}
        <PageBelow title={active} />
      </div>
    </div>
  )
}

function ServiceFooter() {
  return (
    <footer className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-line bg-paper px-4 py-3 text-xs text-ink-2 @md:px-6">
      {['Accessibility', 'Cookies', 'Privacy', 'Contact'].map((l) => (
        <a key={l} href="#" onClick={prevent} className="text-ink-2 underline underline-offset-4 hover:text-ink">
          {l}
        </a>
      ))}
      <span className="ms-auto text-ink-3">© 2026 Northwind</span>
    </footer>
  )
}

/** Pattern as seen in GOV.UK: an organisation header above a service navigation bar; small screens fold links behind Menu. */
export function GovukServiceNavigation() {
  const links = ['Apply', 'Renew', 'Check status', 'Help']
  const [active, setActive] = useActive('Renew')
  const linkEls = (cls: string) =>
    links.map((l) => (
      <li key={l}>
        <a
          href="#"
          aria-current={active === l ? 'page' : undefined}
          data-active={active === l ? '' : undefined}
          onClick={(e) => {
            prevent(e)
            setActive(l)
          }}
          className={cx('text-sm text-ink underline-offset-4 hover:underline data-active:font-bold', cls)}
        >
          {l}
        </a>
      </li>
    ))
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center bg-ink px-4 text-paper @md:px-8">
        <a href="#" onClick={prevent} data-part="Logo / home" className="text-base font-bold text-paper no-underline">
          Northwind Gov
        </a>
      </header>
      <Collapsible className="shrink-0 border-b border-line bg-paper px-4 @md:px-8">
        <div className="flex min-h-12 flex-wrap items-center gap-x-8">
          <span className="text-base font-bold">Passport renewals</span>
          <nav aria-label="Service" data-part="Primary links" className="hidden h-12 @lg:block">
            <ul className="flex h-full items-stretch gap-6">{linkEls('flex h-full items-center border-b-4 border-transparent data-active:border-accent')}</ul>
          </nav>
          <CollapsibleTrigger className="ms-auto flex h-9 items-center gap-1 text-sm font-medium underline underline-offset-4 @lg:hidden">Menu</CollapsibleTrigger>
        </div>
        <CollapsiblePanel className="@lg:hidden">
          <nav aria-label="Service">
            <ul className="flex flex-col gap-3 pb-4">{linkEls('border-s-4 border-transparent ps-3 data-active:border-accent')}</ul>
          </nav>
        </CollapsiblePanel>
      </Collapsible>
      <main className="min-h-0 flex-1 overflow-auto px-4 py-6 @md:px-8">
        <h2 className="mb-3 text-3xl font-bold leading-tight">{active === 'Renew' ? 'Renew your passport' : active}</h2>
        <p className="mb-3 max-w-xl text-base text-ink-2">It costs €82 online. You will need a digital photo and your current passport number.</p>
        <p className="mb-5 max-w-xl text-base text-ink-2">Allow 3 weeks before you travel.</p>
        <Btn variant="solid" className="h-10! rounded-none! px-4 text-base!">
          Start now <I name="arrowRight" size={16} />
        </Btn>
        <h3 className="mt-8 mb-2 text-lg font-bold">Other ways to apply</h3>
        <p className="max-w-xl text-base text-ink-2">
          You can use a paper form if you cannot apply online.{' '}
          <a href="#" onClick={prevent} className="text-ink underline underline-offset-4">
            Order a form by phone
          </a>
        </p>
      </main>
      <ServiceFooter />
    </div>
  )
}
