/**
 * Side navigation: every example renders one of the shared ui-sdk layouts (SideNavSidebar, SideNavRail, SideNavEnterprise, SideNavMobile) with a system's skin and its own content.
 * Key measurements per source are noted above each example; token sources are in skins/*.css.
 */
import {
  RailBarItem,
  RailPillItem,
  RailTabItem,
  RailTileItem,
  SideNavEnterprise,
  SideNavFooterItems,
  SideNavFooterUser,
  SideNavFooterVoice,
  SideNavHeader,
  SideNavMobile,
  SideNavRail,
  SideNavSidebar,
  SideNavTree,
  SideNavTrigger,
} from './components/SideNav'
import type { NavItem, SideNavContent } from './components/SideNav'
import { BlocksPane, ChatPane, CodePane, DashboardPane, DocPane, Ico, Initials, IssuesPane, MailPane, OrdersPane, PhoneListPane, ProjectsPane, ResourcesPane } from './side-navigation/panes'
import './skins/shadcn.css'
import './skins/carbon.css'
import './skins/fluent.css'
import './skins/material.css'
import './skins/apple.css'
import './skins/vscode.css'
import './skins/slack.css'
import './skins/discord.css'
import './skins/linear.css'
import './skins/notion.css'
import './skins/clickup.css'
import './skins/shopify.css'

type P = { state?: string }

function PeopleList({ title, rows }: { title: string; rows: [string, string, string][] }) {
  return (
    <>
      <header className="flex h-14 shrink-0 items-center border-b border-(--line) px-4 text-base font-semibold">{title}</header>
      <ul className="flex flex-col px-4 py-2">
        {rows.map(([who, what, when]) => (
          <li key={who} className="flex h-14 items-center gap-3 border-b border-(--line) text-sm last:border-b-0">
            <Initials name={who} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-semibold text-(--ink)">{who}</span>
              <span className="truncate text-(--ink-3)">{what}</span>
            </span>
            <span className="text-xs tabular-nums text-(--ink-3)">{when}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

/* ══ Variations (neutral skin) ══════════════════════════════════════════ */

const projectRail: SideNavContent = {
  label: 'Workspace',
  current: '',
  sections: [],
  rail: {
    kind: 'pill',
    label: 'Workspace',
    menu: true,
    current: 'projects',
    items: [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'projects', label: 'Projects', icon: 'folder', badge: 3 },
      { id: 'calendar', label: 'Calendar', icon: 'calendar' },
      { id: 'reports', label: 'Reports', icon: 'chart' },
      { id: 'team', label: 'Team', icon: 'users' },
    ],
    bottom: [{ id: 'settings', label: 'Settings', icon: 'settings' }],
  },
}

/** Variation: Icon rail. Five labelled icons; the menu button widens it to show full labels. */
export function IconRail({ state }: P) {
  return <SideNavRail skin="default" Item={RailPillItem} content={projectRail} state={state} main={(a) => <ProjectsPane {...a} label="Projects" />} />
}

const helpdesk: SideNavContent = {
  label: 'Inbox views',
  current: 'yours',
  header: { title: 'Support', subtitle: 'Northwind', mark: 'N' },
  sections: [
    {
      id: 'views',
      items: [
        { id: 'yours', label: 'Your inbox', icon: 'inbox', count: 7 },
        { id: 'mentions', label: 'Mentions', icon: 'at', count: 2 },
        { id: 'unassigned', label: 'Unassigned', icon: 'user', count: 14 },
        { id: 'all', label: 'All conversations', icon: 'messages' },
      ],
    },
    {
      id: 'teams',
      title: 'Team inboxes',
      collapsible: true,
      items: [
        { id: 'billing', label: 'Billing', glyph: '#', count: 4 },
        { id: 'shipping', label: 'Shipping', glyph: '#', count: 9 },
        { id: 'vip', label: 'VIP customers', glyph: '#', count: 1 },
      ],
    },
  ],
  rail: {
    kind: 'tab',
    label: 'Apps',
    current: 'inbox',
    items: [
      { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 7 },
      { id: 'contacts', label: 'Contacts', icon: 'users' },
      { id: 'reports', label: 'Reports', icon: 'chart' },
      { id: 'kb', label: 'Articles', icon: 'book' },
    ],
    bottom: [{ id: 'settings', label: 'Settings', icon: 'settings' }],
  },
}

/** Variation: Rail + second panel. The rail picks the app; the panel lists that app's views. */
export function RailSecondPanel() {
  return (
    <SideNavRail
      skin="default"
      Item={RailTabItem}
      Header={SideNavHeader}

      content={helpdesk}
      main={(a) => (
        <PeopleList
          title={a.label}
          rows={[
            ['Hannah Lee', 'Where is my order 1048?', '2m'],
            ['Marco Silva', 'Refund for a damaged lamp', '18m'],
            ['Yuki Tanaka', 'Change the delivery address', '1h'],
            ['Omar Haddad', 'Invoice needs our VAT number', '3h'],
          ]}
        />
      )}
    />
  )
}

const wiki: NavItem[] = [
  {
    id: 'eng',
    label: 'Engineering',
    icon: 'code',
    open: true,
    children: [
      {
        id: 'handbook',
        label: 'Handbook',
        icon: 'book',
        open: true,
        children: [
          { id: 'oncall', label: 'On-call guide', icon: 'doc' },
          { id: 'reviews', label: 'Code review norms', icon: 'doc' },
          { id: 'releases', label: 'Release checklist', icon: 'doc' },
        ],
      },
      {
        id: 'rfcs',
        label: 'RFCs',
        icon: 'folder',
        count: 14,
        children: [{ id: 'rfc-42', label: 'RFC 42: Queue retries', icon: 'doc' }],
      },
      {
        id: 'postmortems',
        label: 'Postmortems',
        icon: 'folder',
        count: 6,
        children: [{ id: 'pm-0311', label: '11 Mar: Checkout outage', icon: 'doc' }],
      },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    icon: 'gallery',
    children: [{ id: 'crit', label: 'Crit notes', icon: 'doc' }],
  },
  {
    id: 'ops',
    label: 'Operations',
    icon: 'server',
    children: [{ id: 'vendors', label: 'Vendors', icon: 'doc' }],
  },
]

/** Variation: Nested tree. Spaces, folders and pages open with arrows; arrow keys move through the tree. */
export function NestedTree() {
  return (
    <SideNavSidebar
      skin="default"
      Tree={SideNavTree}
      Header={SideNavHeader}

      content={{
        label: 'Wiki',
        current: 'oncall',
        header: { title: 'Northwind wiki', mark: 'N' },
        search: 'Search pages',
        sections: [
          {
            id: 'spaces',
            title: 'Spaces',
            tree: true,
            hoverActions: true,
            guides: true,
            items: wiki,
          },
        ],
      }}
      main={(a) => <DocPane {...a} />}
    />
  )
}

/** Variation: Sectioned list. Personal items first, then favourites, then shared projects. */
export function SectionedList() {
  return (
    <SideNavSidebar
      skin="default"
      Header={SideNavHeader}
      Footer={SideNavFooterUser}

      content={{
        label: 'Workspace',
        current: 'catalogue',
        header: {
          title: 'Northwind',
          subtitle: 'Business plan',
          mark: 'N',
          options: [{ title: 'Acme Labs', subtitle: 'Free' }],
        },
        sections: [
          {
            id: 'me',
            items: [
              { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 4 },
              { id: 'mine', label: 'My work', icon: 'checklist' },
            ],
          },
          {
            id: 'fav',
            title: 'Favourites',
            collapsible: true,
            items: [
              {
                id: 'catalogue',
                label: 'Spring catalogue launch',
                icon: 'star',
              },
              { id: 'q2', label: 'Q2 roadmap', icon: 'star' },
            ],
          },
          {
            id: 'projects',
            title: 'Projects',
            collapsible: true,
            add: 'New project',
            items: [
              { id: 'scanner', label: 'Warehouse scanners', icon: 'box' },
              { id: 'portal', label: 'Supplier portal', icon: 'globe' },
              { id: 'returns', label: 'Returns policy', icon: 'doc' },
            ],
          },
        ],
        footer: {
          kind: 'user',
          name: 'Maya Chen',
          detail: 'maya@northwind.io',
        },
      }}
      main={(a) => <ProjectsPane {...a} />}
    />
  )
}

const analytics: SideNavContent = {
  label: 'Workspace',
  current: 'overview',
  header: { title: 'Northwind', subtitle: 'Analytics', mark: 'N' },
  sections: [
    {
      id: 'main',
      items: [
        { id: 'overview', label: 'Overview', icon: 'dashboard' },
        { id: 'sales', label: 'Sales', icon: 'chartBar' },
        { id: 'customers', label: 'Customers', icon: 'users' },
        { id: 'products', label: 'Products', icon: 'tag' },
      ],
    },
    {
      id: 'reports',
      title: 'Reports',
      items: [
        { id: 'saved', label: 'Saved reports', icon: 'bookmark' },
        { id: 'exports', label: 'Exports', icon: 'download' },
      ],
    },
  ],
  footer: { kind: 'user', name: 'Maya Chen', detail: 'maya@northwind.io' },
}

/** Variation: Collapsible to icons. ⌘B or the page-header toggle swaps labels for an icon strip with tooltips. */
export function CollapsibleToIcons({ state }: P) {
  return <SideNavSidebar skin="default" Header={SideNavHeader} Footer={SideNavFooterUser} variant="icons" state={state} content={analytics} main={(a) => <DashboardPane {...a} />} />
}

/** Variation: Floating / inset. The sidebar floats as a card with a gap around it. */
export function FloatingInset({ state }: P) {
  return <SideNavSidebar skin="default" Header={SideNavHeader} Footer={SideNavFooterUser} variant="floating" state={state} content={analytics} main={(a) => <DashboardPane {...a} full />} />
}

const cloud: SideNavContent = {
  label: 'Platform',
  current: 'compute',
  appBar: {
    prefix: 'Northwind',
    product: 'Cloud',
    actions: [
      { label: 'Search', icon: 'search' },
      { label: 'Notifications', icon: 'bell' },
    ],
    switcher: {
      title: 'Products',
      groups: [
        {
          items: [
            { id: 'console', label: 'Cloud console' },
            { id: 'monitor', label: 'Monitoring' },
            { id: 'billing', label: 'Billing' },
          ],
        },
        {
          items: [
            { id: 'docs', label: 'Documentation' },
            { id: 'support', label: 'Support' },
          ],
        },
      ],
    },
  },
  sections: [
    {
      id: 'nav',
      tree: true,
      items: [
        { id: 'dash', label: 'Dashboard', icon: 'dashboard' },
        {
          id: 'resources',
          label: 'Resources',
          icon: 'server',
          open: true,
          children: [
            { id: 'compute', label: 'Compute' },
            { id: 'storage', label: 'Storage' },
            { id: 'network', label: 'Networking' },
          ],
        },
        {
          id: 'monitoring',
          label: 'Monitoring',
          icon: 'analytics',
          children: [
            { id: 'logs', label: 'Logs' },
            { id: 'metrics', label: 'Metrics' },
            { id: 'alerts', label: 'Alerts' },
          ],
        },
        {
          id: 'access',
          label: 'Access',
          icon: 'key',
          children: [
            { id: 'users', label: 'Users' },
            { id: 'keys', label: 'API keys' },
          ],
        },
      ],
    },
  ],
}

/** Variation: Enterprise panel + product switcher. A global header, a docked panel under it, a switcher on the right. */
export function EnterprisePanelProductSwitcher({ state }: P) {
  return <SideNavEnterprise skin="default" Tree={SideNavTree} state={state} content={cloud} main={(a) => <ResourcesPane {...a} />} />
}

/** Variation: Mobile drawer / tab bar. Four tabs at the bottom; the menu button opens the full list in a drawer. */
export function MobileDrawerTabBar({ state }: P) {
  return (
    <SideNavMobile
      skin="default"
      Header={SideNavHeader}
      Footer={SideNavFooterUser}

      state={state}
      content={{
        label: 'Workspace',
        current: 'today',
        header: { title: 'Northwind', mark: 'N' },
        tabs: [
          { id: 'today', label: 'Today', icon: 'calendar' },
          { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 4 },
          { id: 'projects', label: 'Projects', icon: 'folder' },
          { id: 'search', label: 'Search', icon: 'search' },
        ],
        sections: [
          {
            id: 'me',
            items: [
              { id: 'today', label: 'Today', icon: 'calendar' },
              { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 4 },
              { id: 'upcoming', label: 'Upcoming', icon: 'clock' },
            ],
          },
          {
            id: 'projects',
            title: 'Projects',
            items: [
              { id: 'catalogue', label: 'Spring catalogue', icon: 'folder' },
              { id: 'scanner', label: 'Warehouse scanners', icon: 'folder' },
            ],
          },
        ],
        footer: {
          kind: 'user',
          name: 'Maya Chen',
          detail: 'maya@northwind.io',
        },
      }}
      main={(a) => (
        <PhoneListPane
          {...a}
          rows={[
            {
              lead: <Ico name="circle" />,
              title: 'Confirm venue for the offsite',
              trail: '10:00',
            },
            {
              lead: <Ico name="circle" />,
              title: 'Review supplier quotes',
              trail: '13:30',
            },
            {
              lead: <Ico name="circle" />,
              title: 'Send March invoices',
              trail: '16:00',
            },
          ]}
        />
      )}
    />
  )
}

/* ══ Variants (system skins) ════════════════════════════════════════════ */

/*
 * Material 3 navigation rail. Collapsed 96dp (80dp narrow); expanded 220–360dp. Items: 56×32dp pill behind a 24dp icon,
 * 12sp label below, 4dp gap; menu button and FAB at the top; badges 6dp dot or 16dp count.
 * https://m3.material.io/components/navigation-rail/specs
 */
export function MaterialNavigationRail({ state }: P) {
  return (
    <SideNavRail
      skin="material"
      Item={RailPillItem}

      state={state}
      content={{
        label: 'Mail',
        current: '',
        sections: [],
        rail: {
          kind: 'pill',
          label: 'Mail',
          menu: true,
          fab: { label: 'Compose', icon: 'edit' },
          current: 'inbox',
          items: [
            { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 24 },
            { id: 'chat', label: 'Chat', icon: 'messages', badge: 'dot' },
            { id: 'rooms', label: 'Rooms', icon: 'users', badge: 3 },
            { id: 'meet', label: 'Meet', icon: 'video' },
          ],
        },
      }}
      main={(a) => <MailPane {...a} label="Inbox" />}
    />
  )
}

const repo: NavItem[] = [
  {
    id: 'src',
    label: 'src',
    open: true,
    children: [
      {
        id: 'handlers',
        label: 'handlers',
        children: [{ id: 'refund.ts', label: 'refund.ts' }],
      },
      { id: 'payment.ts', label: 'payment.ts', status: 'M' },
      { id: 'gateway.ts', label: 'gateway.ts' },
      { id: 'routes.ts', label: 'routes.ts', status: 'U' },
    ],
  },
  {
    id: 'test',
    label: 'test',
    children: [{ id: 'payment.test.ts', label: 'payment.test.ts' }],
  },
  { id: 'package.json', label: 'package.json' },
  { id: 'tsconfig.json', label: 'tsconfig.json' },
]

/*
 * VS Code Activity Bar. 48px wide, 48px rows, 24px icons, 2px left marker on the active view, 16px count badge.
 * Side bar rows 22px at 13px; section headers 22px, 11px bold uppercase. github.com/microsoft/vscode (activitybarPart, explorer)
 */
export function VscodeActivityBar() {
  return (
    <SideNavRail
      skin="vscode"
      Tree={SideNavTree}
      Item={RailBarItem}

      content={{
        label: 'Explorer',
        current: 'payment.ts',
        sections: [
          {
            id: 'open',
            title: 'Open editors',
            collapsible: true,
            defaultOpen: false,
            items: [{ id: 'oe-payment', label: 'payment.ts' }],
          },
          {
            id: 'files',
            title: 'checkout-service',
            collapsible: true,
            tree: true,
            items: repo,
          },
          {
            id: 'outline',
            title: 'Outline',
            collapsible: true,
            defaultOpen: false,
            items: [{ id: 'pay', label: 'payInvoice' }],
          },
          {
            id: 'timeline',
            title: 'Timeline',
            collapsible: true,
            defaultOpen: false,
            items: [{ id: 'saved', label: 'File saved' }],
          },
        ],
        rail: {
          kind: 'bar',
          label: 'Views',
          current: 'explorer',
          items: [
            { id: 'explorer', label: 'Explorer (⇧⌘E)', icon: 'files' },
            { id: 'search', label: 'Search (⇧⌘F)', icon: 'search' },
            { id: 'scm', label: 'Source Control (⌃⇧G)', icon: 'git', badge: 3 },
            { id: 'debug', label: 'Run and Debug (⇧⌘D)', icon: 'bug' },
            { id: 'ext', label: 'Extensions (⇧⌘X)', icon: 'puzzle' },
          ],
          bottom: [
            { id: 'accounts', label: 'Accounts', icon: 'person' },
            { id: 'manage', label: 'Manage', icon: 'settings' },
          ],
        },
      }}
      main={(a) => <CodePane mode={a.mode} />}
    />
  )
}

/*
 * Slack tab rail (2023 redesign). Rail tabs Home, DMs, Activity, Files, More under the workspace tile. Home lists
 * Starred, Channels and Direct messages in custom sections; unread channels are bold. https://slack.com/help/articles/12164985458579
 */
export function SlackTabRail() {
  return (
    <SideNavRail
      skin="slack"
      Item={RailTabItem}
      Header={SideNavHeader}

      content={{
        label: 'Channels',
        current: 'launch-q3',
        header: {
          title: 'Northwind',
          mark: 'N',
          actions: [{ label: 'New message', icon: 'newDoc' }],
        },
        sections: [
          {
            id: 'threads',
            items: [
              { id: 'threads', label: 'Threads', icon: 'message' },
              { id: 'drafts', label: 'Drafts & sent', icon: 'send' },
            ],
          },
          {
            id: 'starred',
            title: 'Starred',
            collapsible: true,
            items: [
              { id: 'launch-q3', label: 'launch-q3', glyph: '#' },
              {
                id: 'design-crit',
                label: 'design-crit',
                glyph: '#',
                unread: true,
              },
            ],
          },
          {
            id: 'channels',
            title: 'Channels',
            collapsible: true,
            add: 'Add channel',
            items: [
              { id: 'general', label: 'general', glyph: '#' },
              {
                id: 'eng-web',
                label: 'eng-web',
                glyph: '#',
                unread: true,
                badge: 2,
              },
              {
                id: 'support-escalations',
                label: 'support-escalations',
                glyph: '#',
                unread: true,
              },
              { id: 'random', label: 'random', glyph: '#', muted: true },
            ],
          },
          {
            id: 'dms',
            title: 'Direct messages',
            collapsible: true,
            items: [
              {
                id: 'priya',
                label: 'Priya Shah',
                avatar: 'P',
                online: true,
                unread: true,
                badge: 1,
              },
              { id: 'tom', label: 'Tom Becker', avatar: 'T', online: false },
              { id: 'lena', label: 'Lena Moreau', avatar: 'L', online: true },
            ],
          },
        ],
        rail: {
          kind: 'tab',
          label: 'Workspace',
          current: 'home',
          top: { id: 'ws', label: 'Northwind', avatar: 'N' },
          items: [
            { id: 'home', label: 'Home', icon: 'home' },
            { id: 'dms', label: 'DMs', icon: 'messages', badge: 3 },
            { id: 'activity', label: 'Activity', icon: 'bell', badge: 'dot' },
            { id: 'files', label: 'Files', icon: 'files' },
            { id: 'more', label: 'More', icon: 'more' },
          ],
        },
      }}
      main={(a) => (
        <ChatPane
          channel={`# ${a.label}`}
          messages={[
            {
              who: 'Priya Shah',
              at: '9:41 AM',
              text: 'Pricing deck v3 is up. Can someone check the APAC numbers?',
            },
            {
              who: 'Tom Becker',
              at: '9:52 AM',
              text: 'On it. Also moving the launch review to Thursday 3pm.',
            },
            {
              who: 'Lena Moreau',
              at: '10:05 AM',
              text: 'Thursday works. I will bring the new hero shots.',
            },
          ]}
        />
      )}
    />
  )
}

/*
 * Discord server rail. 72px rail of 48px round server tiles; a pill on the left edge marks unread (8px) and the
 * selected server (40px); categories collapse; a user panel with mute, deafen and settings sits at the bottom.
 * https://support.discord.com/hc/en-us/articles/115001580171 (sizes measured from the client, unconfirmed)
 */
export function DiscordServerRail() {
  return (
    <SideNavRail
      skin="discord"
      Item={RailTileItem}
      Header={SideNavHeader}
      Footer={SideNavFooterVoice}

      content={{
        label: 'Pixel Forge channels',
        current: 'general',
        header: { title: 'Pixel Forge', mark: 'PF' },
        sections: [
          {
            id: 'info',
            title: 'Information',
            collapsible: true,
            items: [
              { id: 'welcome', label: 'welcome', glyph: '#' },
              {
                id: 'announcements',
                label: 'announcements',
                icon: 'megaphone',
                unread: true,
              },
            ],
          },
          {
            id: 'text',
            title: 'Text channels',
            collapsible: true,
            add: 'Create channel',
            items: [
              { id: 'general', label: 'general', glyph: '#' },
              { id: 'art-share', label: 'art-share', glyph: '#', unread: true },
              { id: 'feedback', label: 'feedback', glyph: '#', badge: 2 },
              { id: 'off-topic', label: 'off-topic', glyph: '#', muted: true },
            ],
          },
          {
            id: 'voice',
            title: 'Voice channels',
            collapsible: true,
            items: [
              { id: 'lounge', label: 'Lounge', icon: 'volume' },
              { id: 'studio', label: 'Studio', icon: 'volume' },
            ],
          },
        ],
        footer: { kind: 'voice', name: 'mayachen', detail: 'Online' },
        rail: {
          kind: 'tile',
          label: 'Servers',
          current: 'pf',
          top: {
            id: 'dm',
            label: 'Direct messages',
            icon: 'messages',
            badge: 2,
          },
          items: [
            { id: 'pf', label: 'Pixel Forge', avatar: 'PF' },
            { id: 'ib', label: 'Indie Builders', avatar: 'IB', unread: true },
            { id: 'ld', label: 'Late-night Devs', avatar: 'LD', badge: 5 },
            { id: 'bc', label: 'Book Club', avatar: 'BC' },
          ],
          bottom: [
            { id: 'add', label: 'Add a server', icon: 'plus' },
            { id: 'discover', label: 'Discover', icon: 'compass' },
          ],
        },
      }}
      main={(a) => (
        <ChatPane
          channel={`# ${a.label}`}
          messages={[
            {
              who: 'Juno Park',
              at: 'Today at 18:02',
              text: 'Finished the tileset! 16×16, four seasons.',
            },
            {
              who: 'Ravi Menon',
              at: 'Today at 18:10',
              text: 'The autumn one is so good. Posting it in art-share?',
            },
            {
              who: 'Juno Park',
              at: 'Today at 18:11',
              text: 'Yes, once I fix the water edges.',
            },
          ]}
        />
      )}
    />
  )
}


/*
 * Notion sidebar. 240px; Search, Home and Inbox on top; sections Favorites, Teamspaces, Shared, Private; pages nest
 * without limit and show + and … on hover. https://www.notion.com/help/navigate-with-the-sidebar (row heights unconfirmed)
 */
export function NotionPageTree() {
  return (
    <SideNavSidebar
      skin="notion"
      Tree={SideNavTree}
      Header={SideNavHeader}
      Footer={SideNavFooterItems}

      content={{
        label: 'Pages',
        current: 'oncall',
        header: {
          title: "Maya's Notion",
          mark: 'M',
          actions: [{ label: 'New page', icon: 'newDoc' }],
        },
        sections: [
          {
            id: 'top',
            items: [
              { id: 'search', label: 'Search', icon: 'search' },
              { id: 'home', label: 'Home', icon: 'home' },
              { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 2 },
            ],
          },
          {
            id: 'fav',
            title: 'Favorites',
            tree: true,
            hoverActions: true,
            items: [
              { id: 'weekly', label: 'Weekly plan', glyph: '🗓️' },
              { id: 'reading', label: 'Reading list', glyph: '📚' },
            ],
          },
          {
            id: 'team',
            title: 'Teamspaces',
            tree: true,
            hoverActions: true,
            items: [
              {
                id: 'eng',
                label: 'Engineering',
                glyph: '🛠️',
                open: true,
                children: [
                  {
                    id: 'handbook',
                    label: 'Handbook',
                    glyph: '📘',
                    open: true,
                    children: [
                      { id: 'oncall', label: 'On-call guide', glyph: '📟' },
                      {
                        id: 'reviews',
                        label: 'Code review norms',
                        glyph: '📄',
                      },
                    ],
                  },
                  { id: 'rfcs', label: 'RFCs', glyph: '🗂️' },
                ],
              },
              {
                id: 'design',
                label: 'Design',
                glyph: '🎨',
                children: [{ id: 'crit', label: 'Crit notes', glyph: '📄' }],
              },
            ],
          },
          {
            id: 'shared',
            title: 'Shared',
            tree: true,
            hoverActions: true,
            items: [{ id: 'offsite', label: 'Offsite planning', glyph: '🏕️' }],
          },
          {
            id: 'private',
            title: 'Private',
            tree: true,
            hoverActions: true,
            items: [{ id: 'journal', label: 'Journal', glyph: '✏️' }],
          },
        ],
        footer: {
          kind: 'items',
          items: [
            { id: 'settings', label: 'Settings', icon: 'settings' },
            { id: 'templates', label: 'Templates', icon: 'layers' },
            { id: 'trash', label: 'Trash', icon: 'trash' },
          ],
        },
      }}
      main={(a) => <DocPane {...a} />}
    />
  )
}

/*
 * Linear sidebar. Inbox and My issues; Workspace (Projects, Views, More); Favorites; Your teams, each expanding to
 * Triage, Issues, Cycles, Projects, Views. Rows about 28px at 13px. https://linear.app/docs/conceptual-model (sizes unconfirmed)
 */
export function LinearSectionedSidebar() {
  const team = (id: string, name: string, open?: boolean): NavItem => ({
    id,
    label: name,
    avatar: name[0],
    open,
    children: [
      {
        id: `${id}-triage`,
        label: 'Triage',
        icon: 'triage',
        count: open ? 4 : undefined,
      },
      { id: `${id}-issues`, label: 'Issues', icon: 'circleHalf' },
      { id: `${id}-cycles`, label: 'Cycles', icon: 'cycle' },
      { id: `${id}-projects`, label: 'Projects', icon: 'layers' },
      { id: `${id}-views`, label: 'Views', icon: 'view' },
    ],
  })
  return (
    <SideNavSidebar
      skin="linear"
      Tree={SideNavTree}
      Header={SideNavHeader}
      Footer={SideNavFooterItems}

      content={{
        label: 'Workspace',
        current: 'web-issues',
        header: {
          title: 'Northwind',
          mark: 'N',
          actions: [
            { label: 'Search', icon: 'search' },
            { label: 'New issue', icon: 'newDoc' },
          ],
        },
        sections: [
          {
            id: 'me',
            items: [
              { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: 3 },
              { id: 'my', label: 'My issues', icon: 'target' },
            ],
          },
          {
            id: 'ws',
            title: 'Workspace',
            collapsible: true,
            items: [
              { id: 'projects', label: 'Projects', icon: 'layers' },
              { id: 'views', label: 'Views', icon: 'view' },
              { id: 'more', label: 'More', icon: 'more' },
            ],
          },
          {
            id: 'fav',
            title: 'Favorites',
            collapsible: true,
            items: [
              { id: 'checkout-v2', label: 'Checkout v2', icon: 'box' },
              { id: 'bugs-week', label: 'Bugs this week', icon: 'view' },
            ],
          },
          {
            id: 'teams',
            title: 'Your teams',
            collapsible: true,
            tree: true,
            chevronEnd: true,
            items: [team('web', 'Web', true), team('mobile', 'Mobile'), team('platform', 'Platform')],
          },
        ],
        footer: {
          kind: 'items',
          items: [
            { id: 'invite', label: 'Invite people', icon: 'plus' },
            { id: 'help', label: 'Help & support', icon: 'help' },
          ],
        },
      }}
      main={(a) => <IssuesPane {...a} label="Issues" />}
    />
  )
}

/*
 * Shopify admin nav. Home, Orders (Drafts, Abandoned checkouts), Products, Customers, Content, Finances, Analytics,
 * Marketing, Discounts; then Sales channels and Apps; Settings pinned at the bottom. Rows 28px, 20px icons.
 * https://help.shopify.com/en/manual/shopify-admin/shopify-admin-overview
 */
export function ShopifyAdminNav() {
  return (
    <SideNavSidebar
      skin="shopify"
      Footer={SideNavFooterItems}

      content={{
        label: 'Store',
        current: 'orders',
        sections: [
          {
            id: 'core',
            items: [
              { id: 'home', label: 'Home', icon: 'home' },
              {
                id: 'orders',
                label: 'Orders',
                icon: 'inbox',
                badge: 12,
                children: [
                  { id: 'drafts', label: 'Drafts' },
                  { id: 'abandoned', label: 'Abandoned checkouts' },
                ],
              },
              { id: 'products', label: 'Products', icon: 'tag' },
              { id: 'customers', label: 'Customers', icon: 'person' },
              { id: 'content', label: 'Content', icon: 'image' },
              { id: 'finances', label: 'Finances', icon: 'wallet' },
              { id: 'analytics', label: 'Analytics', icon: 'chartBar' },
              { id: 'marketing', label: 'Marketing', icon: 'megaphone' },
              { id: 'discounts', label: 'Discounts', icon: 'discount' },
            ],
          },
          {
            id: 'channels',
            title: 'Sales channels',
            add: 'Add sales channel',
            items: [
              { id: 'online', label: 'Online Store', icon: 'store' },
              { id: 'pos', label: 'Point of Sale', icon: 'pos' },
            ],
          },
          {
            id: 'apps',
            title: 'Apps',
            add: 'Add apps',
            items: [
              { id: 'email', label: 'Email campaigns', icon: 'mail' },
              { id: 'reviews', label: 'Product reviews', icon: 'star' },
            ],
          },
        ],
        footer: {
          kind: 'items',
          items: [{ id: 'settings', label: 'Settings', icon: 'settings' }],
        },
      }}
      main={(a) => <OrdersPane {...a} />}
    />
  )
}

const shadcnMain: NavItem[] = [
  {
    id: 'playground',
    label: 'Playground',
    icon: 'terminal',
    open: true,
    children: [
      { id: 'history', label: 'History' },
      { id: 'starred', label: 'Starred' },
      { id: 'pg-settings', label: 'Settings' },
    ],
  },
  {
    id: 'models',
    label: 'Models',
    icon: 'bot',
    children: [
      { id: 'genesis', label: 'Genesis' },
      { id: 'explorer', label: 'Explorer' },
      { id: 'quantum', label: 'Quantum' },
    ],
  },
  {
    id: 'docs',
    label: 'Documentation',
    icon: 'book',
    children: [
      { id: 'intro', label: 'Introduction' },
      { id: 'start', label: 'Get Started' },
      { id: 'tutorials', label: 'Tutorials' },
      { id: 'changelog', label: 'Changelog' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    children: [
      { id: 'general', label: 'General' },
      { id: 'team', label: 'Team' },
      { id: 'billing', label: 'Billing' },
      { id: 'limits', label: 'Limits' },
    ],
  },
]
const shadcnProjects: NavItem[] = [
  { id: 'design-eng', label: 'Design Engineering', icon: 'crop' },
  { id: 'sales', label: 'Sales & Marketing', icon: 'pieChart' },
  { id: 'travel', label: 'Travel', icon: 'map' },
]

/*
 * shadcn/ui Sidebar, collapsible="icon" (block sidebar-07). 16rem wide, 3rem when collapsed; menu buttons h-8 text-sm;
 * group labels h-8 text-xs; SidebarTrigger or ⌘B toggles. https://ui.shadcn.com/r/styles/new-york-v4/sidebar-07.json
 */
export function ShadcnSidebarIcon({ state }: P) {
  return (
    <SideNavSidebar
      skin="shadcn"
      Tree={SideNavTree}
      Header={SideNavHeader}
      Footer={SideNavFooterUser}
      variant="icons"
      state={state}
      content={{
        label: 'Workspace',
        current: 'history',
        header: {
          title: 'Acme Inc',
          subtitle: 'Enterprise',
          mark: 'A',
          options: [
            { title: 'Acme Corp.', subtitle: 'Startup' },
            { title: 'Evil Corp.', subtitle: 'Free' },
          ],
        },
        sections: [
          {
            id: 'platform',
            title: 'Platform',
            tree: true,
            chevronEnd: true,
            guides: true,
            items: shadcnMain,
          },
          {
            id: 'projects',
            title: 'Projects',
            items: [...shadcnProjects, { id: 'more', label: 'More', icon: 'more' }],
          },
        ],
        footer: { kind: 'user', name: 'shadcn', detail: 'm@example.com' },
      }}
      main={(a) => <BlocksPane crumbs={['Building Your Application', 'Data Fetching']} mode={a.mode} />}
    />
  )
}

/*
 * shadcn/ui Sidebar, variant="inset" (block sidebar-08). Content sits in SidebarInset: m-2 ml-0, rounded-xl, shadow-sm,
 * on the sidebar background; Support and Feedback sit above the user. https://ui.shadcn.com/r/styles/new-york-v4/sidebar-08.json
 */
export function ShadcnSidebarInset({ state }: P) {
  return (
    <SideNavSidebar
      skin="shadcn"
      Tree={SideNavTree}
      Header={SideNavHeader}
      Footer={SideNavFooterUser}
      variant="inset"
      state={state}
      content={{
        label: 'Workspace',
        current: 'history',
        header: { title: 'Acme Inc', subtitle: 'Enterprise', mark: 'A' },
        sections: [
          {
            id: 'platform',
            title: 'Platform',
            tree: true,
            chevronEnd: true,
            guides: true,
            items: shadcnMain,
          },
          { id: 'projects', title: 'Projects', items: shadcnProjects },
          {
            id: 'secondary',
            items: [
              { id: 'support', label: 'Support', icon: 'help' },
              { id: 'feedback', label: 'Feedback', icon: 'send' },
            ],
          },
        ],
        footer: { kind: 'user', name: 'shadcn', detail: 'm@example.com' },
      }}
      main={(a) => <BlocksPane crumbs={['Build Your Application', 'Data Fetching']} filled mode={a.mode} />}
    />
  )
}

/*
 * Fluent 2 Nav in an inline drawer. 260px; one level of categories that open like an accordion; the selected item has a
 * 4×20px bar; a hamburger hides the drawer; below 640px it becomes an overlay. https://react.fluentui.dev (Nav)
 */
export function FluentNavDrawer({ state }: P) {
  return (
    <SideNavSidebar
      skin="fluent"
      Tree={SideNavTree}

      state={state}
      content={{
        label: 'People portal',
        current: 'candidates',
        sections: [
          {
            id: 'nav',
            tree: true,
            items: [
              { id: 'dash', label: 'Dashboard', icon: 'dashboard' },
              { id: 'news', label: 'Announcements', icon: 'megaphone' },
              { id: 'people', label: 'People search', icon: 'users' },
              {
                id: 'hiring',
                label: 'Hiring',
                icon: 'person',
                open: true,
                children: [
                  { id: 'roles', label: 'Open roles' },
                  { id: 'candidates', label: 'Candidates' },
                  { id: 'interviews', label: 'Interviews' },
                ],
              },
              {
                id: 'learning',
                label: 'Learning',
                icon: 'book',
                children: [
                  { id: 'courses', label: 'Courses' },
                  { id: 'certs', label: 'Certifications' },
                ],
              },
              { id: 'benefits', label: 'Benefits', icon: 'heart' },
            ],
          },
        ],
      }}
      main={(a) => (
        <>
          <header className="flex h-12 shrink-0 items-center gap-2 px-3">
            <SideNavTrigger icon="menu" label="Navigation" />
            <h2 className="text-base font-semibold">{a.label}</h2>
          </header>
          <PeopleList
            title="12 in review"
            rows={[
              ['Aisha Bello', 'Product designer · Panel on Tuesday', 'New'],
              ['Daniel Ortiz', 'Data engineer · Take-home sent', '2d'],
              ['Mei Lin', 'Support lead · Offer drafted', '4d'],
              ['Kofi Mensah', 'Backend engineer · Onsite on Thursday', '5d'],
              ['Grace Kim', 'Product manager · References requested', '1w'],
              ['Omar Haddad', 'QA engineer · Phone screen booked', '1w'],
              ['Chloé Martin', 'Recruiter · Offer accepted', '2w'],
            ]}
          />
        </>
      )}
    />
  )
}

/*
 * Carbon UI shell. Header 48px (g100), side nav 256px under it with 32px items and a 3px left marker in
 * $border-interactive; categories push items down; the switcher opens a right panel of products grouped by dividers.
 * https://carbondesignsystem.com/components/UI-shell-left-panel/usage
 */
export function CarbonLeftPanelSwitcher({ state }: P) {
  return <SideNavEnterprise skin="carbon" Tree={SideNavTree} state={state} content={cloud} main={(a) => <ResourcesPane {...a} />} />
}

/*
 * Material 3 modal navigation drawer. 360dp wide over a scrim; 56dp rows with a fully rounded 336×56dp indicator;
 * 14sp section headlines; closes on select, scrim tap or swipe. https://m3.material.io/components/navigation-drawer/specs
 */
export function MaterialModalDrawer({ state }: P) {
  return (
    <SideNavMobile
      skin="material"

      state={state}
      content={{
        label: 'Mail',
        current: 'inbox',
        sections: [
          {
            id: 'mail',
            title: 'Mail',
            items: [
              { id: 'inbox', label: 'Inbox', icon: 'inbox', count: 24 },
              { id: 'outbox', label: 'Outbox', icon: 'send' },
              { id: 'favorites', label: 'Favorites', icon: 'heart' },
              { id: 'trash', label: 'Trash', icon: 'trash' },
            ],
          },
          {
            id: 'labels',
            title: 'Labels',
            items: [
              { id: 'family', label: 'Family', icon: 'bookmark' },
              { id: 'school', label: 'School', icon: 'bookmark' },
              { id: 'work', label: 'Work', icon: 'bookmark' },
            ],
          },
        ],
      }}
      main={(a) => <MailPane {...a} />}
    />
  )
}

/*
 * Apple tab bar (iOS 26). A floating capsule with five or fewer labelled tabs; it stays visible and can shrink on
 * scroll; badges only for critical items. https://developer.apple.com/design/human-interface-guidelines/tab-bars
 */
export function AppleTabBar() {
  return (
    <SideNavMobile
      skin="apple"
      variant="tab-bar"
      floatingTabs
      content={{
        label: 'Tabs',
        current: 'library',
        sections: [],
        tabs: [
          { id: 'home', label: 'Home', icon: 'home' },
          { id: 'new', label: 'New', icon: 'sparkle' },
          { id: 'radio', label: 'Radio', icon: 'waveform' },
          { id: 'library', label: 'Library', icon: 'library', badge: 2 },
          { id: 'search', label: 'Search', icon: 'search' },
        ],
      }}
      main={(a) => (
        <PhoneListPane
          {...a}
          large
          rows={[
            { lead: <Ico name="list" />, title: 'Playlists', trail: '12' },
            { lead: <Ico name="person" />, title: 'Artists', trail: '86' },
            { lead: <Ico name="library" />, title: 'Albums', trail: '240' },
            { lead: <Ico name="music" />, title: 'Songs', trail: '3,412' },
            {
              lead: <Ico name="download" />,
              title: 'Downloaded',
              trail: '418',
            },
          ]}
        >
          <section className="px-4 pt-4">
            <h3 className="pb-2 text-lg font-semibold text-(--ink)">Recently added</h3>
            <ul className="grid grid-cols-2 gap-3">
              {[
                ['Night Drive', 'Lena Moreau'],
                ['Harbor Lights', 'The Tidewater Band'],
              ].map(([t, by]) => (
                <li key={t} className="flex flex-col gap-1 text-sm">
                  <span className="grid aspect-square place-items-center rounded-(--radius) bg-(--muted) text-(--ink-3)">
                    <Ico name="music" />
                  </span>
                  <span className="truncate text-(--ink)">{t}</span>
                  <span className="truncate text-xs text-(--ink-3)">{by}</span>
                </li>
              ))}
            </ul>
          </section>
        </PhoneListPane>
      )}
    />
  )
}
