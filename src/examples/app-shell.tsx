import { useState } from 'react'
import type { ReactNode } from 'react'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandItemIcon, CommandList } from '@ui-sdk/react/command'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, I, INLINE, ISSUES, IconBtn, Kbd, PEOPLE, PriorityIcon, STATUS, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { IssueRows, NavHeading, NavLink, OrgMark, useActive } from './_shell'
import './skins/carbon.css'

/* ── shared bits ──────────────────────────────────────────────────────── */

const JUMP: [IconName, string, string][] = [
  ['inbox', 'Go to Inbox', 'G I'],
  ['user', 'Go to My issues', 'G M'],
  ['box', 'Go to Projects', 'G P'],
  ['plus', 'Create issue', 'C'],
  ['settings', 'Open settings', 'G S'],
]

/** Search / command bar: a Popover holding a filterable Command list. */
function CommandSearch({ variant = 'bar', placeholder = 'Search or jump to…', className }: { variant?: 'bar' | 'icon'; placeholder?: string; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        data-part="Search / command bar"
        aria-label={variant === 'icon' ? 'Search' : undefined}
        className={cx(
          variant === 'icon'
            ? 'grid size-7 shrink-0 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink'
            : 'flex h-8 min-w-0 items-center gap-2 rounded-(--radius-sm) border border-line bg-paper px-2.5 text-sm text-ink-3 hover:border-line-strong',
          className,
        )}
      >
        <I name="search" size={14} />
        {variant === 'bar' && (
          <>
            <span className="min-w-0 flex-1 truncate text-start">{placeholder}</span>
            <Kbd className="@max-lg:hidden">⌘K</Kbd>
          </>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={6} className="w-80 p-0">
        <PopoverTitle className="sr-only">Search</PopoverTitle>
        <Command onAction={() => setOpen(false)}>
          <div className="flex items-center gap-2 border-b border-line px-3">
            <I name="search" size={14} className="text-ink-3" />
            <CommandInput aria-label="Search issues and commands" placeholder="Type a command or search…" className="h-10 min-w-0 flex-1 border-0 bg-transparent px-0 text-sm shadow-none outline-none" />
          </div>
          <CommandEmpty className="px-3 py-6 text-center text-sm text-ink-3">No matches</CommandEmpty>
          <CommandList className="max-h-64 overflow-auto p-1">
            <CommandGroup>
              <CommandGroupLabel className="px-2 py-1 text-xs font-medium text-ink-3">Jump to</CommandGroupLabel>
              {JUMP.map(([icon, label, keys]) => (
                <CommandItem key={label} value={label} className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted">
                  <CommandItemIcon>
                    <I name={icon} size={14} className="text-ink-3" />
                  </CommandItemIcon>
                  <span className="flex-1">{label}</span>
                  <span className="text-xs text-ink-3">{keys}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup>
              <CommandGroupLabel className="px-2 py-1 text-xs font-medium text-ink-3">Recent issues</CommandGroupLabel>
              {ISSUES.slice(0, 4).map((i) => (
                <CommandItem key={i.key} value={i.key} keywords={[i.title]} className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted">
                  <I name={STATUS[i.status].icon} size={14} className="text-ink-2" />
                  <span className="w-14 shrink-0 font-mono text-xs text-ink-3">{i.key}</span>
                  <span className="min-w-0 flex-1 truncate">{i.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

const WORKSPACES = [
  { name: 'Northwind', plan: 'Business' },
  { name: 'Acme Labs', plan: 'Free' },
  { name: 'Globex Retail', plan: 'Enterprise' },
]

/** Workspace switcher: the workspace name opens a menu of workspaces and account actions. */
function WorkspaceMenu({ showName = true, className, chevron = true }: { showName?: boolean; className?: string; chevron?: boolean }) {
  const [ws, setWs] = useState('Northwind')
  return (
    <Menu>
      <MenuTrigger
        data-part="Workspace switcher"
        aria-label={showName ? undefined : `Workspace: ${ws}`}
        className={cx('flex h-8 min-w-0 items-center gap-2 rounded-(--radius-sm) px-1.5 text-start hover:bg-muted', className)}
      >
        <OrgMark name={ws} />
        {showName && <span className="min-w-0 flex-1 truncate text-sm font-semibold">{ws}</span>}
        {chevron && <I name="chevronDown" size={14} className="text-ink-3" />}
      </MenuTrigger>
      <MenuContent align="start" className="min-w-56">
        <MenuGroup>
          <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">maya@northwind.io</MenuGroupLabel>
          <MenuRadioGroup value={ws} onValueChange={setWs}>
            {WORKSPACES.map((w) => (
              <MenuRadioItem key={w.name} value={w.name} className="flex items-center gap-2">
                <OrgMark name={w.name} size="sm" />
                <span className="flex-1">{w.name}</span>
                <MenuItemIndicator>
                  <I name="check" size={14} />
                </MenuItemIndicator>
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>Workspace settings</MenuItem>
        <MenuItem>Invite members</MenuItem>
        <MenuSeparator />
        <MenuItem>Log out</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function UserMenu({ name = PEOPLE[0].name }: { name?: string }) {
  return (
    <Menu>
      <MenuTrigger aria-label="Your account" className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-muted">
        <Ava name={name} size="sm" />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-48">
        <MenuGroup>
          <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">{name}</MenuGroupLabel>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Preferences</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>Sign out</MenuItem>
      </MenuContent>
    </Menu>
  )
}

/** Below the md container width the sidebar folds into a drawer opened from the page header. */
function NavDrawer({ children, className }: { children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
      <DialogTrigger aria-label="Open navigation" className={cx('-ms-1 grid size-7 shrink-0 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted @md:hidden', className)}>
        <I name="menu" size={16} />
      </DialogTrigger>
      <DialogBackdrop className={INLINE.backdrop} />
      <DialogContent
        inline
        className={cx(INLINE.left, 'flex flex-col gap-0.5 overflow-y-auto bg-paper p-2')}
        onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
      >
        <DialogTitle className="sr-only">Navigation</DialogTitle>
        {children}
        <DialogClose aria-label="Close navigation" className="absolute end-2 top-2 grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
          <I name="x" size={14} />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

/** Content area with a page header (title, actions) and an optional strip under it. */
function Page({ title, lead, actions, sub, children, className }: { title: ReactNode; lead?: ReactNode; actions?: ReactNode; sub?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <main data-part="Content area" className={cx('flex min-w-0 flex-1 flex-col overflow-hidden bg-surface', className)}>
      <div data-part="Page header" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        {lead}
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h2>
        {actions}
      </div>
      {sub}
      <div className="min-h-0 flex-1 overflow-auto">{children ?? <IssueRows />}</div>
    </main>
  )
}

const tabCls = 'h-9 px-2 text-sm'

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Sidebar shell. The sidebar carries everything; no top bar. */
export function SidebarShell() {
  const [active, setActive] = useActive('My tasks')
  const projects = ['Website relaunch', 'Mobile app 3.0', 'Billing migration', 'Q1 hiring']
  const nav = (
    <>
      <WorkspaceMenu className="w-full" />
      <CommandSearch className="my-1 w-full" placeholder="Search" />
      <NavLink icon="home" label="Home" active={active === 'Home'} onSelect={setActive} />
      <NavLink icon="inbox" label="Inbox" count={3} active={active === 'Inbox'} onSelect={setActive} />
      <NavLink icon="checkCircle" label="My tasks" count={12} active={active === 'My tasks'} onSelect={setActive} />
      <NavLink icon="chart" label="Reporting" active={active === 'Reporting'} onSelect={setActive} />
      <NavHeading action={<IconBtn size="sm" label="New project" icon="plus" />}>Projects</NavHeading>
      {projects.map((p) => (
        <NavLink key={p} icon="folder" label={p} active={active === p} onSelect={setActive} />
      ))}
      <div className="flex-1" />
      <div className="border-t border-line pt-1">
        <NavLink icon="users" label="Invite teammates" />
        <NavLink icon="settings" label="Settings" active={active === 'Settings'} onSelect={setActive} />
      </div>
    </>
  )
  return (
    <div className="relative flex h-full min-h-0 bg-surface">
      <nav aria-label="Main" data-part="Sidebar" className="hidden w-56 shrink-0 flex-col gap-px overflow-y-auto border-e border-line bg-paper p-2 @md:flex">
        {nav}
      </nav>
      <Page
        lead={<NavDrawer>{nav}</NavDrawer>}
        title={active}
        actions={
          <>
            <Btn size="sm" icon="filter" className="@max-sm:hidden">Filter</Btn>
            <Btn size="sm" variant="primary" icon="plus">New task</Btn>
          </>
        }
      />
    </div>
  )
}

const DEALS = [
  { id: 'd1', name: 'Annual renewal 2027', account: 'Acme Corp', stage: 'Negotiation', amount: '$48,000', close: 'Dec 22', owner: 'Dev Patel' },
  { id: 'd2', name: 'Warehouse expansion seats', account: 'Globex Retail', stage: 'Proposal', amount: '$126,500', close: 'Jan 15', owner: 'Tomás Ortega' },
  { id: 'd3', name: 'Support add-on', account: 'Initech', stage: 'Qualified', amount: '$9,600', close: 'Jan 9', owner: 'Sam Okafor' },
  { id: 'd4', name: 'EU data residency', account: 'Umbrella Health', stage: 'Negotiation', amount: '$72,000', close: 'Dec 30', owner: 'Dev Patel' },
  { id: 'd5', name: 'Pilot to production', account: 'Stark Logistics', stage: 'Closed won', amount: '$31,200', close: 'Dec 12', owner: 'Aiko Tanaka' },
  { id: 'd6', name: 'Analytics module', account: 'Wayne Foods', stage: 'Discovery', amount: '$18,000', close: 'Feb 3', owner: 'Tomás Ortega' },
  { id: 'd7', name: 'Multi-region failover', account: 'Hooli Cloud', stage: 'Proposal', amount: '$94,000', close: 'Jan 28', owner: 'Dev Patel' },
  { id: 'd8', name: 'Second business unit', account: 'Vandelay Imports', stage: 'Qualified', amount: '$22,400', close: 'Feb 11', owner: 'Sam Okafor' },
  { id: 'd9', name: 'SSO and audit log', account: 'Soylent Labs', stage: 'Negotiation', amount: '$15,000', close: 'Dec 27', owner: 'Aiko Tanaka' },
]
const STAGE_ICON: Record<string, IconName> = { Discovery: 'circleDashed', Qualified: 'circle', Proposal: 'circleHalf', Negotiation: 'circleDot', 'Closed won': 'checkCircle' }

/** Variation: Header shell. A full-width header with product nav docked under it, list plus detail panel. */
export function HeaderShell() {
  const [tab, setTab] = useActive('Deals')
  const [sel, setSel] = useState('d1')
  const deal = DEALS.find((d) => d.id === sel)!
  const links = ['Home', 'Leads', 'Accounts', 'Deals', 'Reports', 'Forecasts']
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part="Global header" className="flex h-12 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
        <WorkspaceMenu showName={false} />
        <span className="hidden text-sm font-semibold @sm:inline">Sales</span>
        <div className="flex min-w-0 flex-1 justify-center px-2">
          <CommandSearch className="hidden w-full max-w-sm @md:flex" placeholder="Search deals, accounts, people" />
        </div>
        <CommandSearch variant="icon" className="@md:hidden" />
        <Btn size="sm" variant="primary" icon="plus" aria-label="New deal">
          <span className="hidden @sm:inline">New deal</span>
        </Btn>
        <IconBtn label="Notifications" icon="bell" />
        <UserMenu />
      </header>
      <nav aria-label="Sales" className="flex h-10 shrink-0 items-stretch gap-1 border-b border-line px-3">
        {links.map((l, i) => (
          <a
            key={l}
            href="#"
            onClick={(e) => {
              prevent(e)
              setTab(l)
            }}
            aria-current={tab === l ? 'page' : undefined}
            data-active={tab === l ? '' : undefined}
            className={cx('flex items-center border-b-2 border-transparent px-2 text-sm text-ink-2 no-underline hover:text-ink data-active:border-ink data-active:font-semibold data-active:text-ink', i > 3 && 'hidden @lg:flex')}
          >
            {l}
          </a>
        ))}
        <Menu>
          <MenuTrigger className="flex items-center gap-1 px-2 text-sm text-ink-2 hover:text-ink @lg:hidden">
            More <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent align="start">
            {links.slice(4).map((l) => (
              <MenuItem key={l} onSelect={() => setTab(l)}>
                {l}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      </nav>
      <div className="flex min-h-0 flex-1">
        <Page
          title={
            <>
              {tab} <span className="font-normal text-ink-3">· {DEALS.length} open</span>
            </>
          }
          actions={<Btn size="sm" icon="filter">Filter</Btn>}
        >
          <ul className="divide-y divide-line">
            {DEALS.map((d) => (
              <li key={d.id}>
                <a
                  href="#"
                  onClick={(e) => {
                    prevent(e)
                    setSel(d.id)
                  }}
                  aria-current={sel === d.id ? 'true' : undefined}
                  data-active={sel === d.id ? '' : undefined}
                  className="flex h-9 min-w-0 items-center gap-2.5 px-4 text-sm text-ink no-underline hover:bg-muted data-active:bg-accent-soft"
                >
                  <I name={STAGE_ICON[d.stage]} size={14} className="text-ink-2" />
                  <span className="min-w-0 flex-1 truncate">{d.name}</span>
                  <span className="hidden w-28 truncate text-xs text-ink-3 @sm:inline">{d.account}</span>
                  <span className="w-20 text-right text-xs tabular-nums">{d.amount}</span>
                </a>
              </li>
            ))}
          </ul>
        </Page>
        <aside data-part="Detail panel" aria-label="Deal details" className="hidden w-64 shrink-0 flex-col gap-3 overflow-y-auto border-s border-line bg-paper p-4 @2xl:flex">
          <div>
            <p className="text-xs text-ink-3">{deal.account}</p>
            <h3 className="text-base font-semibold">{deal.name}</h3>
          </div>
          <Badge tone="soft" icon={STAGE_ICON[deal.stage]} className="self-start">
            {deal.stage}
          </Badge>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
            <dt className="text-ink-3">Amount</dt>
            <dd className="tabular-nums">{deal.amount}</dd>
            <dt className="text-ink-3">Close date</dt>
            <dd>{deal.close}</dd>
            <dt className="text-ink-3">Owner</dt>
            <dd className="flex items-center gap-1.5">
              <Ava name={deal.owner} size="xs" />
              <span className="truncate">{deal.owner.split(' ')[0]}</span>
            </dd>
          </dl>
          <div className="mt-auto flex gap-2">
            <Btn size="sm" className="flex-1">Log call</Btn>
            <Btn size="sm" className="flex-1">Email</Btn>
          </div>
        </aside>
      </div>
    </div>
  )
}

const FEATURES: { icon: IconName; label: string; items: [IconName, string, number?][] }[] = [
  { icon: 'home', label: 'Home', items: [['inbox', 'Inbox', 4], ['checkCircle', 'My work', 9], ['clock', 'Recent'], ['star', 'Starred']] },
  { icon: 'board', label: 'Projects', items: [['folder', 'Website relaunch', 18], ['folder', 'Mobile app 3.0', 31], ['folder', 'Billing migration', 7], ['folder', 'Brand refresh', 4], ['archive', 'Archived']] },
  { icon: 'doc', label: 'Docs', items: [['doc', 'Team handbook'], ['doc', 'Meeting notes'], ['doc', 'RFCs'], ['doc', 'Onboarding'], ['star', 'Templates']] },
  { icon: 'chart', label: 'Dashboards', items: [['chart', 'Delivery health'], ['chart', 'Support load'], ['chart', 'Revenue'], ['plus', 'New dashboard']] },
  { icon: 'calendar', label: 'Calendar', items: [['calendar', 'My calendar'], ['users', 'Team time off'], ['flag', 'Milestones']] },
]

/** Variation: Dual-rail shell. A stable icon rail picks the feature; the sidebar beside it swaps. */
export function DualRailShell() {
  const [feature, setFeature] = useActive('Projects')
  const f = FEATURES.find((x) => x.label === feature)!
  const [page, setPage] = useState(f.items[0][1])
  const pick = (label: string) => {
    setFeature(label)
    setPage(FEATURES.find((x) => x.label === label)!.items[0][1])
  }
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <nav aria-label="Features" className="flex w-12 shrink-0 flex-col items-center gap-1 border-e border-line bg-paper py-2">
        <WorkspaceMenu showName={false} chevron={false} className="mb-1 px-1" />
        {FEATURES.map((x) => (
          <NavLink key={x.label} icon={x.icon} label={x.label} collapsed active={feature === x.label} onSelect={pick} />
        ))}
        <div className="flex-1" />
        <NavLink icon="settings" label="Settings" collapsed />
        <UserMenu />
      </nav>
      <nav aria-label={feature} data-part="Sidebar" className="hidden w-52 shrink-0 flex-col gap-px overflow-y-auto border-e border-line bg-paper p-2 @md:flex">
        <div className="flex h-8 items-center justify-between px-2">
          <span className="text-sm font-semibold">{feature}</span>
          <IconBtn size="sm" label={`New in ${feature}`} icon="plus" />
        </div>
        <CommandSearch className="mb-1" placeholder={`Search ${feature.toLowerCase()}`} />
        {f.items.map(([icon, l, c]) => (
          <NavLink key={l} icon={icon} label={l} count={c} active={page === l} onSelect={setPage} />
        ))}
      </nav>
      <Page
        title={
          <>
            <span className="font-normal text-ink-3 @md:hidden">{feature} / </span>
            {page}
          </>
        }
        actions={<AvaStack />}
      >
        <IssueRows />
      </Page>
    </div>
  )
}

function AvaStack() {
  return (
    <div className="hidden items-center -space-x-1.5 @sm:flex">
      {PEOPLE.slice(0, 3).map((p) => (
        <Ava key={p.name} name={p.name} size="xs" ring />
      ))}
    </div>
  )
}

const APPS: { group: string; tiles: { name: string; sub: string; icon: IconName; kpi?: string; unit?: string }[] }[] = [
  {
    group: 'My work',
    tiles: [
      { name: 'Approve purchase orders', sub: 'Waiting for you', icon: 'checkCircle', kpi: '12' },
      { name: 'Post supplier invoices', sub: 'Accounts payable', icon: 'doc', kpi: '5' },
      { name: 'Cash position', sub: 'Today, all banks', icon: 'chart', kpi: '4.2', unit: 'M EUR' },
      { name: 'Overdue receivables', sub: 'Older than 30 days', icon: 'alert', kpi: '37' },
    ],
  },
  {
    group: 'Procurement',
    tiles: [
      { name: 'Manage suppliers', sub: 'Master data', icon: 'users' },
      { name: 'Create purchase order', sub: 'Guided', icon: 'plus' },
      { name: 'Goods receipt', sub: 'Warehouse', icon: 'box' },
      { name: 'Contracts', sub: 'Expiring soon', icon: 'file', kpi: '3' },
    ],
  },
  {
    group: 'Finance',
    tiles: [
      { name: 'Close the period', sub: 'December 2026', icon: 'calendar', kpi: '6' },
      { name: 'Journal entries', sub: 'Manual', icon: 'edit' },
      { name: 'Bank statements', sub: 'To reconcile', icon: 'card', kpi: '14' },
      { name: 'Cost centre report', sub: 'Month to date', icon: 'chart' },
    ],
  },
]

function Tile({ t, onOpen }: { t: (typeof APPS)[number]['tiles'][number]; onOpen: (n: string) => void }) {
  return (
    <a
      href="#"
      onClick={(e) => {
        prevent(e)
        onOpen(t.name)
      }}
      className="flex h-28 flex-col rounded-(--radius) border border-line bg-surface p-3 text-ink no-underline hover:border-line-strong hover:bg-muted"
    >
      <span className="line-clamp-2 text-sm font-semibold leading-snug">{t.name}</span>
      <span className="truncate text-xs text-ink-3">{t.sub}</span>
      <span className="mt-auto flex items-end justify-between gap-2">
        <I name={t.icon} size={18} className="text-ink-2" />
        {t.kpi && (
          <span className="text-2xl font-light tabular-nums leading-none">
            {t.kpi}
            {t.unit && <span className="ms-1 text-xs font-normal text-ink-3">{t.unit}</span>}
          </span>
        )}
      </span>
    </a>
  )
}

function ShellBar({ title, back, onBack, children }: { title: string; back?: boolean; onBack?: () => void; children?: ReactNode }) {
  return (
    <header data-part="Global header" className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
      {back ? <IconBtn size="sm" label="Back to home" icon="arrowLeft" onClick={onBack} /> : <OrgMark name="Northwind" />}
      {children ?? <span className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</span>}
      <CommandSearch variant="icon" />
      <IconBtn size="sm" label="Notifications, 4 new" icon="bell" />
      <UserMenu />
      <Menu>
        <MenuTrigger data-part="Workspace switcher" aria-label="Switch product" className="grid size-7 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
          <I name="grid" size={16} />
        </MenuTrigger>
        <MenuContent align="end" className="min-w-48">
          <MenuItem>Finance</MenuItem>
          <MenuItem>Procurement</MenuItem>
          <MenuItem>Analytics cloud</MenuItem>
          <MenuItem>Travel and expense</MenuItem>
        </MenuContent>
      </Menu>
    </header>
  )
}

/** Variation: Shell bar + launchpad. A slim bar over role-based app tiles; an app opens full width. */
export function ShellBarLaunchpad() {
  const [app, setApp] = useState<string | null>(null)
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <ShellBar title={app ?? 'Home'} back={!!app} onBack={() => setApp(null)} />
      {app ? (
        <Page title={app} actions={<Btn size="sm" variant="primary">Approve</Btn>}>
          <ul className="divide-y divide-line">
            {['PO 4500018231 · Office furniture', 'PO 4500018229 · Laptops, 24 units', 'PO 4500018226 · Cleaning services', 'PO 4500018220 · Packaging film', 'PO 4500018214 · Forklift rental', 'PO 4500018209 · Trade fair booth', 'PO 4500018201 · Printer toner', 'PO 4500018198 · Server racks'].map((r, i) => (
              <li key={r} className="flex h-9 items-center gap-3 px-4 text-sm">
                <I name="doc" size={14} className="text-ink-3" />
                <span className="min-w-0 flex-1 truncate">{r}</span>
                <span className="hidden text-xs text-ink-3 @sm:inline">{PEOPLE[i % 8].name}</span>
                <span className="w-20 text-right text-xs tabular-nums">€{(1240 + i * 937).toLocaleString('en')}</span>
              </li>
            ))}
          </ul>
        </Page>
      ) : (
        <div data-part="Content area" className="min-h-0 flex-1 overflow-auto p-4">
          {APPS.map((g) => (
            <section key={g.group} className="mb-4">
              <h2 className="mb-2 text-sm font-semibold">{g.group}</h2>
              <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3 @2xl:grid-cols-4">
                {g.tiles.map((t) => (
                  <Tile key={t.name} t={t} onOpen={setApp} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const GROUP_ORDER = ['In progress', 'In review', 'Todo', 'Backlog', 'Done'] as const

function GroupedIssues({ statuses }: { statuses: readonly string[] }) {
  return (
    <div>
      {statuses.map((s) => {
        const rows = ISSUES.filter((i) => i.status === s)
        if (!rows.length) return null
        return (
          <section key={s}>
            <h3 className="flex h-8 items-center gap-2 border-b border-line bg-paper px-4 text-xs font-medium">
              <I name={STATUS[s].icon} size={14} className="text-ink-2" />
              {s}
              <span className="text-ink-3">{rows.length}</span>
            </h3>
            <ul className="divide-y divide-line">
              {rows.map((i) => (
                <li key={i.key} className="flex h-9 min-w-0 items-center gap-2.5 px-4 text-sm">
                  <PriorityIcon level={i.priority} />
                  <span className="hidden w-14 shrink-0 font-mono text-xs text-ink-3 @sm:inline">{i.key}</span>
                  <span className="min-w-0 flex-1 truncate">{i.title}</span>
                  <span className="hidden gap-1 @xl:flex">
                    {i.labels.slice(0, 1).map((l) => (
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
          </section>
        )
      })}
    </div>
  )
}

/** Pattern as seen in Linear: one sidebar from personal to shared to team items; ⌘K reaches everything. */
export function LinearSidebarShell() {
  const [active, setActive] = useActive('Engineering/Issues')
  const [team, page] = active.includes('/') ? active.split('/') : ['', active]
  const nav = (
    <>
      <div className="flex items-center gap-0.5">
        <WorkspaceMenu className="min-w-0 flex-1" />
        <CommandSearch variant="icon" />
        <IconBtn size="sm" label="New issue" icon="edit" shortcut="c" />
      </div>
      <div className="flex flex-col gap-px py-1">
        <NavLink icon="inbox" label="Inbox" count={5} active={active === 'Inbox'} onSelect={setActive} />
        <NavLink icon="user" label="My issues" active={active === 'My issues'} onSelect={setActive} />
      </div>
      <NavHeading>Workspace</NavHeading>
      <NavLink icon="box" label="Projects" active={active === 'Projects'} onSelect={setActive} />
      <NavLink icon="layers" label="Views" active={active === 'Views'} onSelect={setActive} />
      <NavHeading>Favorites</NavHeading>
      <NavLink icon="box" label="Checkout revamp" active={active === 'Checkout revamp'} onSelect={setActive} />
      <NavLink icon="layers" label="Urgent bugs" active={active === 'Urgent bugs'} onSelect={setActive} />
      <NavHeading>Your teams</NavHeading>
      {['Engineering', 'Design'].map((t) => (
        <Collapsible key={t} defaultOpen={t === 'Engineering'}>
          <CollapsibleTrigger className="flex h-7 w-full items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink hover:bg-muted">
            <OrgMark name={t} size="sm" />
            <span className="flex-1 text-start">{t}</span>
          </CollapsibleTrigger>
          <CollapsiblePanel className="flex flex-col gap-px">
            {(['Issues', 'Cycles', 'Projects'] as const).map((l) => (
              <NavLink key={l} label={l} depth={1} icon={l === 'Issues' ? 'circleDot' : l === 'Cycles' ? 'refresh' : 'box'} active={active === `${t}/${l}`} onSelect={() => setActive(`${t}/${l}`)} />
            ))}
          </CollapsiblePanel>
        </Collapsible>
      ))}
    </>
  )
  return (
    <div className="relative flex h-full min-h-0 bg-paper">
      <nav aria-label="Main" data-part="Sidebar" className="hidden w-56 shrink-0 flex-col gap-px overflow-y-auto p-2 @md:flex">
        {nav}
      </nav>
      <Tabs defaultValue="all" className="flex min-w-0 flex-1 flex-col overflow-hidden bg-surface @md:my-1.5 @md:me-1.5 @md:rounded-(--radius) @md:border @md:border-line">
        <main data-part="Content area" className="flex min-h-0 flex-1 flex-col">
          <div data-part="Page header" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
            <NavDrawer>{nav}</NavDrawer>
            {team && <OrgMark name={team} size="sm" />}
            <h2 className="truncate text-sm font-semibold">{team ? `${team} › ${page}` : page}</h2>
            <TabsList className="ms-2 hidden border-0 @lg:flex">
              {[['all', 'All issues'], ['active', 'Active'], ['backlog', 'Backlog']].map(([v, l]) => (
                <TabsTab key={v} value={v} className="h-7 rounded-(--radius-sm) border-0 px-2 text-xs data-selected:bg-muted">
                  {l}
                </TabsTab>
              ))}
            </TabsList>
            <div className="flex-1" />
            <Btn size="sm" icon="sliders" aria-label="Display options">
              <span className="hidden @sm:inline">Display</span>
            </Btn>
          </div>
          <TabsPanel value="all" className="min-h-0 flex-1 overflow-auto pt-0">
            <GroupedIssues statuses={GROUP_ORDER} />
          </TabsPanel>
          <TabsPanel value="active" className="min-h-0 flex-1 overflow-auto pt-0">
            <GroupedIssues statuses={['In progress', 'In review', 'Todo']} />
          </TabsPanel>
          <TabsPanel value="backlog" className="min-h-0 flex-1 overflow-auto pt-0">
            <GroupedIssues statuses={['Backlog']} />
          </TabsPanel>
        </main>
      </Tabs>
    </div>
  )
}

function MiniBoard() {
  return (
    <div className="grid grid-cols-2 gap-2 @xl:grid-cols-3">
      {(['Todo', 'In progress', 'In review'] as const).map((s, k) => (
        <div key={s} className={cx('flex flex-col gap-1.5 rounded-(--radius) bg-paper p-2', k === 2 && 'hidden @xl:flex')}>
          <p className="flex items-center gap-1.5 text-xs font-medium">
            <I name={STATUS[s].icon} size={12} /> {s}
          </p>
          {ISSUES.filter((i) => i.status === s).map((i) => (
            <div key={i.key} className="rounded-(--radius-sm) border border-line bg-surface p-2 text-xs">
              <p className="line-clamp-2">{i.title}</p>
              <p className="mt-1 flex items-center justify-between text-ink-3">
                {i.key} <Ava name={i.assignee} size="xs" />
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function Flyout({ icon, label, items }: { icon: IconName; label: string; items: string[] }) {
  return (
    <Menu>
      <MenuTrigger className="group flex h-7 w-full items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted">
        <I name={icon} size={16} className="text-ink-3" />
        <span className="flex-1 text-start">{label}</span>
        <I name="chevronRight" size={14} className="text-ink-3" />
      </MenuTrigger>
      <MenuContent side="right" align="start" className="min-w-60">
        <MenuGroup>
          <MenuGroupLabel className="px-2 py-1 text-xs text-ink-3">{label}</MenuGroupLabel>
          {items.map((i) => (
            <MenuItem key={i}>{i}</MenuItem>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}

/** Pattern as seen in Jira: a top bar with search and Create, a sidebar of personal flyouts, spaces, filters and dashboards. */
export function JiraNewNavigation() {
  const [open, setOpen] = useState(true)
  const [space, setSpace] = useActive('Payments platform')
  const spaces = ['Payments platform', 'Mobile app', 'Growth experiments']
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part="Global header" className="flex h-12 shrink-0 items-center gap-1 border-b border-line bg-paper px-2">
        <IconBtn label={open ? 'Collapse sidebar' : 'Expand sidebar'} icon="sidebar" aria-expanded={open} onClick={() => setOpen(!open)} className="@max-md:hidden" />
        <IconBtn label="Switch app" icon="grid" />
        <WorkspaceMenu className="hidden @sm:flex" />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 px-2">
          <CommandSearch className="hidden w-full max-w-xs @md:flex" placeholder="Search" />
          <CommandSearch variant="icon" className="@md:hidden" />
          <Btn size="sm" variant="primary" icon="plus">
            Create
          </Btn>
        </div>
        <IconBtn label="Notifications" icon="bell" className="@max-sm:hidden" />
        <IconBtn label="Help" icon="info" className="@max-lg:hidden" />
        <IconBtn label="Settings" icon="settings" className="@max-lg:hidden" />
        <UserMenu />
      </header>
      <div className="flex min-h-0 flex-1">
        {open && (
          <nav aria-label="Main" data-part="Sidebar" className="hidden w-56 shrink-0 flex-col gap-px overflow-y-auto border-e border-line bg-paper p-2 @md:flex">
            <NavLink icon="user" label="For you" />
            <Flyout icon="clock" label="Recent" items={['NW-482 Checkout fails with coupon', 'Sprint 24 board', 'Q1 roadmap', 'Incident review Dec 12']} />
            <Flyout icon="star" label="Starred" items={['Payments platform', 'My open bugs filter', 'Release dashboard']} />
            <NavLink icon="grid" label="Apps" />
            <NavHeading action={<IconBtn size="sm" label="Create space" icon="plus" />}>Spaces</NavHeading>
            {spaces.map((s) => (
              <NavLink key={s} icon="box" label={s} active={space === s} onSelect={setSpace} />
            ))}
            <NavLink icon="filter" label="Filters" />
            <NavLink icon="chart" label="Dashboards" />
          </nav>
        )}
        <Tabs defaultValue="list" className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <main data-part="Content area" className="flex min-h-0 flex-1 flex-col">
            <div data-part="Page header" className="shrink-0 border-b border-line px-4 pt-2">
              <p className="text-xs text-ink-3">Spaces</p>
              <h2 className="truncate text-sm font-semibold">{space}</h2>
              <TabsList className="border-0">
                {['Summary', 'Timeline', 'Board', 'List'].map((t) => (
                  <TabsTab key={t} value={t.toLowerCase()} className={tabCls}>
                    {t}
                  </TabsTab>
                ))}
              </TabsList>
            </div>
            <TabsPanel value="summary" className="min-h-0 flex-1 overflow-auto p-4 pt-4">
              <div className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
                {[['Done this week', '14'], ['Updated', '38'], ['Created', '9'], ['Due soon', '6']].map(([k, v]) => (
                  <div key={k} className="rounded-(--radius) border border-line p-3">
                    <p className="text-xs text-ink-3">{k}</p>
                    <p className="text-2xl font-semibold tabular-nums">{v}</p>
                  </div>
                ))}
              </div>
            </TabsPanel>
            <TabsPanel value="timeline" className="min-h-0 flex-1 overflow-auto p-4 text-sm text-ink-2">
              Three epics run through January: Checkout revamp, Webhooks v2 and SSO hardening.
            </TabsPanel>
            <TabsPanel value="board" className="min-h-0 flex-1 overflow-auto p-3">
              <MiniBoard />
            </TabsPanel>
            <TabsPanel value="list" className="min-h-0 flex-1 overflow-auto pt-0">
              <IssueRows />
            </TabsPanel>
          </main>
        </Tabs>
      </div>
    </div>
  )
}

const CASES = [
  { id: '00012893', subject: 'Refund not received after return', account: 'Acme Corp', status: 'Escalated', priority: 'High', owner: 'Sam Okafor', opened: 'Dec 14' },
  { id: '00012887', subject: 'Cannot add a second shipping address', account: 'Globex Retail', status: 'New', priority: 'Medium', owner: 'Dev Patel', opened: 'Dec 15' },
  { id: '00012871', subject: 'Invoice shows the wrong VAT number', account: 'Initech', status: 'Working', priority: 'Medium', owner: 'Sam Okafor', opened: 'Dec 13' },
  { id: '00012866', subject: 'API key rotated, webhooks failing', account: 'Hooli Cloud', status: 'Working', priority: 'High', owner: 'Lena Novak', opened: 'Dec 12' },
  { id: '00012852', subject: 'Request to merge two accounts', account: 'Wayne Foods', status: 'On hold', priority: 'Low', owner: 'Dev Patel', opened: 'Dec 11' },
  { id: '00012840', subject: 'Password reset email never arrives', account: 'Soylent Labs', status: 'New', priority: 'High', owner: 'Sam Okafor', opened: 'Dec 10' },
  { id: '00012833', subject: 'Export to CSV times out', account: 'Stark Logistics', status: 'Working', priority: 'Medium', owner: 'Lena Novak', opened: 'Dec 9' },
]

/** Pattern as seen in Salesforce: a console with workspace tabs, a split-view list, record subtabs and a utility bar. */
export function SalesforceConsoleShell() {
  const [tabs, setTabs] = useState(['00012893', '00012871'])
  const [active, setActive] = useState<string | null>('00012893')
  const rec = CASES.find((c) => c.id === active)
  const openCase = (id: string) => {
    setTabs((t) => (t.includes(id) ? t : [...t, id]))
    setActive(id)
  }
  const close = (id: string) => {
    const rest = tabs.filter((t) => t !== id)
    setTabs(rest)
    if (active === id) setActive(rest[rest.length - 1] ?? null)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <header data-part="Global header" className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-2">
        <IconBtn label="App launcher" icon="grid" />
        <span className="hidden text-sm font-semibold @sm:inline">Service Console</span>
        <Menu>
          <MenuTrigger className="flex h-7 items-center gap-1 rounded-(--radius-sm) px-2 text-sm text-ink-2 hover:bg-muted">
            Cases <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent align="start">
            {['Cases', 'Accounts', 'Contacts', 'Knowledge', 'Reports'].map((o) => (
              <MenuItem key={o}>{o}</MenuItem>
            ))}
          </MenuContent>
        </Menu>
        <div className="flex min-w-0 flex-1 justify-center">
          <CommandSearch className="hidden w-full max-w-xs @md:flex" placeholder="Search cases and more" />
        </div>
        <IconBtn label="Notifications" icon="bell" />
        <UserMenu name={PEOPLE[5].name} />
      </header>
      <nav data-part="Workspace switcher" aria-label="Open records" className="flex h-9 shrink-0 items-end gap-0.5 overflow-hidden border-b border-line bg-paper px-2">
        {tabs.map((id) => {
          const c = CASES.find((x) => x.id === id)!
          return (
            <div key={id} data-active={active === id ? '' : undefined} className="flex h-8 max-w-48 min-w-0 items-center gap-1 rounded-t-(--radius-sm) border border-b-0 border-transparent ps-2 pe-0.5 text-xs text-ink-2 data-active:border-line data-active:bg-surface data-active:text-ink">
              <a
                href="#"
                aria-current={active === id ? 'page' : undefined}
                onClick={(e) => {
                  prevent(e)
                  setActive(id)
                }}
                className="flex min-w-0 items-center gap-1.5 text-inherit no-underline"
              >
                <I name="file" size={12} />
                <span className="truncate">{c.id}</span>
              </a>
              <IconBtn size="sm" label={`Close ${c.id}`} icon="x" className="size-6" onClick={() => close(id)} />
            </div>
          )
        })}
      </nav>
      <div className="flex min-h-0 flex-1">
        <ul aria-label="Cases" className="hidden w-56 shrink-0 divide-y divide-line overflow-y-auto border-e border-line bg-surface @lg:block">
          {CASES.map((c) => (
            <li key={c.id}>
              <a
                href="#"
                onClick={(e) => {
                  prevent(e)
                  openCase(c.id)
                }}
                data-active={active === c.id ? '' : undefined}
                className="block px-3 py-1.5 text-ink no-underline hover:bg-muted data-active:bg-accent-soft"
              >
                <span className="block truncate text-sm">{c.subject}</span>
                <span className="block text-xs text-ink-3">
                  {c.id} · {c.status}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {rec ? (
          <Tabs defaultValue="details" className="flex min-w-0 flex-1 flex-col overflow-hidden bg-surface">
            <main data-part="Content area" className="flex min-h-0 flex-1 flex-col">
              <div data-part="Page header" className="shrink-0 border-b border-line px-4 pt-3">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-ink-3">Case {rec.id}</p>
                    <h2 className="truncate text-sm font-semibold">{rec.subject}</h2>
                  </div>
                  <Btn size="sm" className="@max-sm:hidden">Follow</Btn>
                  <Btn size="sm" variant="primary">Close case</Btn>
                </div>
                <dl className="mt-2 flex gap-4 text-xs">
                  {[['Priority', rec.priority], ['Status', rec.status], ['Account', rec.account]].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-ink-3">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <TabsList className="mt-1 border-0">
                  {['Details', 'Related', 'Feed'].map((t) => (
                    <TabsTab key={t} value={t.toLowerCase()} className={tabCls}>
                      {t}
                    </TabsTab>
                  ))}
                </TabsList>
              </div>
              <div className="flex min-h-0 flex-1">
                <div className="min-w-0 flex-1 overflow-auto">
                  <TabsPanel value="details" className="grid grid-cols-2 gap-x-4 gap-y-2 p-4 text-sm">
                    {[['Case owner', rec.owner], ['Opened', `${rec.opened}, 2026`], ['Origin', 'Email'], ['Type', 'Billing'], ['Contact', 'Rita Gomez'], ['SLA', '6 h left']].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-xs text-ink-3">{k}</p>
                        <p>{v}</p>
                      </div>
                    ))}
                  </TabsPanel>
                  <TabsPanel value="related" className="p-4 text-sm text-ink-2">
                    2 emails, 1 open task and 3 knowledge articles are linked to this case.
                  </TabsPanel>
                  <TabsPanel value="feed" className="p-4 text-sm text-ink-2">
                    {rec.owner} escalated the case to Tier 2 on {rec.opened}.
                  </TabsPanel>
                </div>
                <aside data-part="Detail panel" aria-label="Activity" className="hidden w-52 shrink-0 overflow-y-auto border-s border-line p-3 @2xl:block">
                  <p className="mb-2 text-xs font-medium text-ink-3">Activity</p>
                  <ol className="flex flex-col gap-2 text-xs">
                    {['Email from customer · 2h', 'Call logged · Yesterday', 'Escalated to Tier 2 · Dec 15', 'Case created · Dec 14'].map((a) => (
                      <li key={a} className="flex gap-2">
                        <I name="circle" size={10} className="mt-0.5 text-ink-3" />
                        {a}
                      </li>
                    ))}
                  </ol>
                </aside>
              </div>
            </main>
          </Tabs>
        ) : (
          <main data-part="Content area" className="grid min-w-0 flex-1 place-items-center bg-surface p-6 text-center text-sm text-ink-3">
            No open records. Pick a case from the list to open it in a tab.
          </main>
        )}
      </div>
      <footer aria-label="Utility bar" className="flex h-8 shrink-0 items-center gap-1 border-t border-line bg-surface px-2">
        <UtilityPop icon="clock" label="History">
          {CASES.slice(0, 4).map((c) => (
            <a
              key={c.id}
              href="#"
              onClick={(e) => {
                prevent(e)
                openCase(c.id)
              }}
              className="block truncate rounded-(--radius-sm) px-2 py-1 text-sm text-ink no-underline hover:bg-muted"
            >
              {c.id} · {c.subject}
            </a>
          ))}
        </UtilityPop>
        <UtilityPop icon="edit" label="Notes">
          <p className="px-2 py-1 text-sm text-ink-2">Customer prefers email. Refund approved by finance on Dec 16.</p>
        </UtilityPop>
        <UtilityPop icon="phone" label="Phone">
          <p className="px-2 py-1 text-sm text-ink-2">You are available for calls.</p>
        </UtilityPop>
      </footer>
    </div>
  )
}

function UtilityPop({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger className="flex h-6 items-center gap-1.5 rounded-(--radius-sm) px-2 text-xs text-ink-2 hover:bg-muted data-open:bg-muted">
        <I name={icon} size={12} />
        {label}
      </PopoverTrigger>
      <PopoverContent side="top" align="start" sideOffset={6} className="w-72">
        <PopoverTitle className="px-2 pb-1 text-xs font-medium text-ink-3">{label}</PopoverTitle>
        {children}
      </PopoverContent>
    </Popover>
  )
}

const FIORI: Record<string, { name: string; sub: string; icon: IconName; kpi?: string; unit?: string; trend?: 'up' | 'down' }[]> = {
  'My Home': [
    { name: 'Approve purchase requisitions', sub: 'Waiting for me', icon: 'checkCircle', kpi: '12' },
    { name: 'Spend this quarter', sub: 'All cost centres', icon: 'chart', kpi: '1.8', unit: 'M EUR', trend: 'up' },
    { name: 'My inbox', sub: 'Workflow tasks', icon: 'inbox', kpi: '7' },
    { name: 'Supplier on-time rate', sub: 'Last 90 days', icon: 'clock', kpi: '94', unit: '%', trend: 'down' },
    { name: 'Create purchase order', sub: 'Guided', icon: 'plus' },
    { name: 'Track deliveries', sub: 'Inbound', icon: 'box' },
    { name: 'Manage budgets', sub: 'FY 2027', icon: 'card' },
    { name: 'Travel requests', sub: 'Team', icon: 'globe', kpi: '2' },
    { name: 'Approve timesheets', sub: 'My team', icon: 'calendar', kpi: '4' },
    { name: 'Expense reports', sub: 'Draft', icon: 'file' },
    { name: 'Open purchase orders', sub: 'Not yet received', icon: 'doc', kpi: '46' },
    { name: 'Overdue invoices', sub: 'Older than 30 days', icon: 'alert', kpi: '9' },
  ],
  Procurement: [
    { name: 'Manage suppliers', sub: 'Master data', icon: 'users' },
    { name: 'Open purchase orders', sub: 'Not yet received', icon: 'doc', kpi: '46' },
    { name: 'Contracts expiring', sub: 'Next 60 days', icon: 'file', kpi: '5' },
    { name: 'Goods receipt', sub: 'Warehouse 02', icon: 'box' },
    { name: 'Source of supply', sub: 'Rules', icon: 'link' },
    { name: 'Price variance', sub: 'This month', icon: 'chart', kpi: '3.4', unit: '%', trend: 'up' },
  ],
  Finance: [
    { name: 'Cash position', sub: 'Today, all banks', icon: 'chart', kpi: '4.2', unit: 'M EUR', trend: 'up' },
    { name: 'Overdue receivables', sub: 'Older than 30 days', icon: 'alert', kpi: '37' },
    { name: 'Post invoices', sub: 'Accounts payable', icon: 'doc', kpi: '5' },
    { name: 'Close the books', sub: 'December', icon: 'calendar' },
    { name: 'Journal entries', sub: 'Manual', icon: 'edit' },
    { name: 'Days sales outstanding', sub: 'Rolling 12 months', icon: 'clock', kpi: '41', unit: 'days', trend: 'down' },
  ],
}

/** Pattern as seen in SAP Fiori: a shell bar with a title menu and product switch over role-based tile pages. */
export function FioriShellBar() {
  const [page, setPage] = useActive('My Home')
  const pages = Object.keys(FIORI)
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <ShellBar title={page}>
        <Menu>
          <MenuTrigger className="flex h-7 min-w-0 items-center gap-1 rounded-(--radius-sm) px-2 text-sm font-semibold hover:bg-muted">
            <span className="truncate">{page}</span>
            <I name="chevronDown" size={12} className="text-ink-3" />
          </MenuTrigger>
          <MenuContent align="start" className="min-w-48">
            <MenuRadioGroup value={page} onValueChange={setPage}>
              {pages.map((p) => (
                <MenuRadioItem key={p} value={p} className="flex items-center gap-2">
                  <span className="flex-1">{p}</span>
                  <MenuItemIndicator>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuItem>App finder</MenuItem>
            <MenuItem>Edit home page</MenuItem>
          </MenuContent>
        </Menu>
        <div className="flex-1" />
      </ShellBar>
      <nav aria-label="Pages" className="flex h-9 shrink-0 items-stretch gap-3 border-b border-line bg-surface px-4">
        {pages.map((p) => (
          <a
            key={p}
            href="#"
            onClick={(e) => {
              prevent(e)
              setPage(p)
            }}
            aria-current={page === p ? 'page' : undefined}
            data-active={page === p ? '' : undefined}
            className="flex items-center border-b-2 border-transparent text-sm text-ink-2 no-underline hover:text-ink data-active:border-accent data-active:font-semibold data-active:text-ink"
          >
            {p}
          </a>
        ))}
      </nav>
      <div data-part="Content area" className="min-h-0 flex-1 overflow-auto p-4">
        <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3 @2xl:grid-cols-4">
          {FIORI[page].map((t) => (
            <a key={t.name} href="#" onClick={prevent} className="flex h-28 flex-col rounded-(--radius) border border-line bg-surface p-3 text-ink no-underline hover:border-line-strong">
              <span className="line-clamp-2 text-sm font-semibold leading-snug">{t.name}</span>
              <span className="truncate text-xs text-ink-3">{t.sub}</span>
              <span className="mt-auto flex items-end justify-between gap-2">
                <I name={t.icon} size={18} className="text-ink-2" />
                {t.kpi && (
                  <span className="flex items-end gap-1 text-2xl font-light tabular-nums leading-none">
                    {t.trend && (
                      <>
                        <I name={t.trend === 'up' ? 'arrowUp' : 'arrowDown'} size={14} className="mb-0.5 text-ink-2" />
                        <span className="sr-only">{t.trend === 'up' ? 'rising' : 'falling'}</span>
                      </>
                    )}
                    {t.kpi}
                    {t.unit && <span className="text-xs font-normal text-ink-3">{t.unit}</span>}
                  </span>
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

const CARBON_NAV: [string, string[]][] = [
  ['Compute', ['Virtual servers', 'Bare metal', 'Kubernetes clusters']],
  ['Storage', ['Block volumes', 'Object buckets', 'File shares']],
  ['Networking', ['VPCs', 'Load balancers', 'DNS zones']],
]
const SERVERS = [
  ['web-prod-01', 'Running', 'eu-de-1', '4 vCPU · 16 GB'],
  ['web-prod-02', 'Running', 'eu-de-2', '4 vCPU · 16 GB'],
  ['api-prod-01', 'Running', 'eu-de-1', '8 vCPU · 32 GB'],
  ['worker-batch-03', 'Stopped', 'eu-de-3', '16 vCPU · 64 GB'],
  ['db-replica-02', 'Running', 'eu-de-2', '8 vCPU · 64 GB'],
  ['staging-01', 'Pending', 'eu-de-1', '2 vCPU · 8 GB'],
  ['ci-runner-07', 'Running', 'eu-de-3', '4 vCPU · 8 GB'],
  ['bastion-01', 'Running', 'eu-de-1', '1 vCPU · 2 GB'],
]
const VM_ICON: Record<string, IconName> = { Running: 'checkCircle', Stopped: 'stop', Pending: 'circleDashed' }

/** Pattern as seen in Carbon: a dark 48px header from product to global, a docked left panel and right panels over content. */
export function CarbonUiShell() {
  const [nav, setNav] = useState(false)
  const [active, setActive] = useActive('Virtual servers')
  const darkBtn = 'size-12! shrink-0 rounded-none! border-0! bg-transparent! text-(--nav-header-ink)! hover:bg-(--nav-header-hover)!'
  return (
    <Dialog modal="trap-focus">
      <div className="flex h-full min-h-0 flex-col bg-surface">
        <a href="#main" onClick={prevent} className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:bg-surface focus:p-2 focus:text-sm">
          Skip to main content
        </a>
        <header data-skin="carbon" data-part="Global header" className="flex h-12 shrink-0 items-center bg-(--nav-bar-bg) text-(--nav-header-ink)">
          <IconBtn label={nav ? 'Close menu' : 'Open menu'} icon={nav ? 'x' : 'menu'} aria-expanded={nav} onClick={() => setNav(!nav)} className={cx(darkBtn, '@lg:hidden')} />
          <a href="#" onClick={prevent} className="flex h-12 min-w-0 items-center truncate px-4 text-sm text-(--nav-header-ink) no-underline">
            Northwind&nbsp;<span className="font-semibold">Cloud</span>
          </a>
          <nav aria-label="Cloud" className="hidden h-12 items-stretch border-s border-(--nav-header-hover) @xl:flex">
            {['Catalog', 'Docs', 'Support'].map((l) => (
              <a key={l} href="#" onClick={prevent} className="flex items-center px-4 text-sm text-(--nav-header-ink) no-underline hover:bg-(--nav-header-hover)">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex-1" />
          <CommandSearch variant="icon" className={darkBtn} />
          <DialogTrigger aria-label="Notifications" className={cx('grid place-items-center', darkBtn)}>
            <I name="bell" size={18} />
          </DialogTrigger>
          <IconBtn label="Account" icon="user" className={darkBtn} />
          <IconBtn label="Switch product" icon="grid" className={cx(darkBtn, '@max-sm:hidden')} />
        </header>
        <div className="relative flex min-h-0 flex-1">
          <nav
            aria-label="Services"
            data-part="Sidebar"
            className={cx('w-56 shrink-0 flex-col overflow-y-auto border-e border-line bg-paper py-2', nav ? 'absolute inset-y-0 start-0 z-30 flex shadow-(--shadow-pop)' : 'hidden', '@lg:static @lg:flex @lg:shadow-none')}
          >
            {CARBON_NAV.map(([cat, items]) => (
              <Collapsible key={cat} defaultOpen={cat === 'Compute'}>
                <CollapsibleTrigger className="flex h-8 w-full items-center gap-2 px-4 text-sm font-semibold text-ink hover:bg-muted">
                  <span className="flex-1 text-start">{cat}</span>
                </CollapsibleTrigger>
                <CollapsiblePanel className="flex flex-col">
                  {items.map((l) => (
                    <a
                      key={l}
                      href="#"
                      onClick={(e) => {
                        prevent(e)
                        setActive(l)
                        setNav(false)
                      }}
                      aria-current={active === l ? 'page' : undefined}
                      data-active={active === l ? '' : undefined}
                      className="flex h-8 items-center border-s-4 border-transparent ps-8 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink data-active:border-accent data-active:bg-muted data-active:font-semibold data-active:text-ink"
                    >
                      {l}
                    </a>
                  ))}
                </CollapsiblePanel>
              </Collapsible>
            ))}
          </nav>
          <main id="main" data-part="Content area" className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <div data-part="Page header" className="shrink-0 border-b border-line px-4 pb-3 pt-2">
              <p className="text-xs text-ink-3">Compute / {active}</p>
              <div className="flex items-center gap-2">
                <h2 className="min-w-0 flex-1 truncate text-lg font-normal">{active}</h2>
                <Btn variant="primary" size="sm" icon="plus">
                  Create
                </Btn>
              </div>
            </div>
            <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
              {SERVERS.map(([n, s, z, size]) => (
                <li key={n} className="flex h-9 items-center gap-3 px-4 text-sm">
                  <span className="min-w-0 flex-1 truncate font-mono text-xs">{n}</span>
                  <span className="flex w-24 items-center gap-1.5 text-xs">
                    <I name={VM_ICON[s]} size={12} className="text-ink-2" />
                    {s}
                  </span>
                  <span className="hidden w-16 text-xs text-ink-3 @sm:inline">{z}</span>
                  <span className="hidden w-28 text-right text-xs text-ink-3 @md:inline">{size}</span>
                </li>
              ))}
            </ul>
          </main>
          <DialogBackdrop className={INLINE.backdrop} />
          <DialogContent inline data-part="Detail panel" className={cx(INLINE.right, 'flex flex-col bg-paper')}>
            <div className="flex h-11 items-center border-b border-line ps-4">
              <DialogTitle className="flex-1 text-sm font-semibold">Notifications</DialogTitle>
              <DialogClose aria-label="Close notifications" className="grid size-11 place-items-center text-ink-2 hover:bg-muted">
                <I name="x" size={16} />
              </DialogClose>
            </div>
            <ul className="divide-y divide-line overflow-auto text-sm">
              {[
                ['alert', 'worker-batch-03 stopped unexpectedly', '4 min ago'],
                ['checkCircle', 'Snapshot of db-replica-02 finished', '1 h ago'],
                ['info', 'Maintenance in eu-de-2 on Dec 20, 02:00 UTC', 'Yesterday'],
                ['users', 'Lena Novak joined the project', 'Dec 15'],
              ].map(([icon, t, when]) => (
                <li key={t} className="flex gap-2 px-4 py-2.5">
                  <I name={icon as IconName} size={14} className="mt-0.5 text-ink-2" />
                  <span className="min-w-0 flex-1">
                    <span className="block">{t}</span>
                    <span className="block text-xs text-ink-3">{when}</span>
                  </span>
                </li>
              ))}
            </ul>
          </DialogContent>
        </div>
      </div>
    </Dialog>
  )
}
