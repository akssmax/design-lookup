import { defineExamples } from './types'

const EXPAND = ['Expanded', 'Collapsed']
const OPEN = ['Open', 'Closed']

export default defineExamples({
  slug: 'side-navigation',
  load: () => import('./side-navigation'),
  examples: [
    // Variations: neutral skin
    { id: 'icon-rail', component: 'IconRail', title: 'Icon rail', caption: 'Five labelled icons; the menu button widens the rail to full labels.', uiSdk: ['button', 'tooltip'], frame: 'desktop', focus: { x: 0, w: 0.22 }, states: ['Collapsed', 'Expanded'] },
    { id: 'rail-second-panel', component: 'RailSecondPanel', title: 'Rail + second panel', caption: 'A rail picks the app; the panel beside it lists that app’s views with counts.', uiSdk: ['collapsible', 'menu', 'button'], frame: 'desktop', focus: { x: 0, w: 0.3 } },
    { id: 'nested-tree', component: 'NestedTree', title: 'Nested tree', caption: 'Spaces, folders and pages open with arrows; arrow keys walk the tree.', uiSdk: ['tree', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.24 } },
    { id: 'sectioned-list', component: 'SectionedList', title: 'Sectioned list', caption: 'Personal items, then favourites, then projects, each under a heading that folds.', uiSdk: ['collapsible', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.24 } },
    { id: 'collapsible-to-icons', component: 'CollapsibleToIcons', title: 'Collapsible to icons', caption: '⌘B or the header toggle swaps labels for an icon strip with tooltips.', uiSdk: ['button', 'tooltip', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.24 }, states: EXPAND },
    { id: 'floating-inset', component: 'FloatingInset', title: 'Floating / inset', caption: 'The sidebar floats as a card with a gap around it.', uiSdk: ['button', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.42 }, states: EXPAND },
    { id: 'enterprise-panel-product-switcher', component: 'EnterprisePanelProductSwitcher', title: 'Enterprise panel + product switcher', caption: 'A global header, a docked two-tier panel, and a product switcher on the right.', uiSdk: ['tree', 'collapsible', 'button'], frame: 'desktop', focus: { x: 0, w: 0.24 }, states: EXPAND },
    { id: 'mobile-drawer-tab-bar', component: 'MobileDrawerTabBar', title: 'Mobile drawer / tab bar', caption: 'Four tabs at the bottom; the menu button opens the full list in a drawer.', uiSdk: ['dialog', 'menu'], frame: 'mobile', subject: 'Tab bar', states: OPEN },
    // Variants: system skins
    { id: 'material-navigation-rail', component: 'MaterialNavigationRail', title: 'Navigation rail', caption: 'Pattern as seen in Material 3: pill indicator, menu button and FAB; the rail expands to labels.', uiSdk: ['button', 'tooltip'], frame: 'desktop', focus: { x: 0, w: 0.22 }, states: ['Collapsed', 'Expanded'] },
    { id: 'vscode-activity-bar', component: 'VscodeActivityBar', title: 'Activity Bar', caption: 'Pattern as seen in VS Code: the bar switches the side bar view; Explorer shows the file tree.', uiSdk: ['tree', 'collapsible', 'tooltip'], frame: 'desktop', focus: { x: 0, w: 0.29 } },
    { id: 'slack-tab-rail', component: 'SlackTabRail', title: 'Tab rail + channel list', caption: 'Pattern as seen in Slack: Home, DMs and Activity tabs beside channels in custom sections.', uiSdk: ['collapsible', 'menu', 'button'], frame: 'desktop', focus: { x: 0, w: 0.3 } },
    { id: 'discord-server-rail', component: 'DiscordServerRail', title: 'Server rail + channels', caption: 'Pattern as seen in Discord: round server tiles, collapsible channel categories and a user panel.', uiSdk: ['collapsible', 'tooltip', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.29 } },
    { id: 'notion-page-tree', component: 'NotionPageTree', title: 'Page tree', caption: 'Pattern as seen in Notion: Favorites, Teamspaces, Shared and Private pages nest without limit.', uiSdk: ['tree', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.22 } },
    { id: 'linear-sectioned-sidebar', component: 'LinearSectionedSidebar', title: 'Sectioned sidebar', caption: 'Pattern as seen in Linear: Inbox, Workspace, Favorites, and teams that open to Triage, Issues and Cycles.', uiSdk: ['tree', 'collapsible', 'menu'], frame: 'desktop', focus: { x: 0, w: 0.23 } },
    { id: 'shopify-admin-nav', component: 'ShopifyAdminNav', title: 'Admin nav', caption: 'Pattern as seen in Shopify admin: core areas, Sales channels and Apps, with Settings at the bottom.', uiSdk: ['button'], frame: 'desktop', focus: { x: 0, w: 0.22 } },
    { id: 'shadcn-sidebar-icon', component: 'ShadcnSidebarIcon', title: 'Sidebar, collapsible="icon"', caption: 'Pattern as seen in shadcn/ui: team switcher, Platform and Projects groups; ⌘B collapses to icons.', uiSdk: ['tree', 'menu', 'tooltip'], frame: 'desktop', focus: { x: 0, w: 0.24 }, states: EXPAND },
    { id: 'fluent-nav-drawer', component: 'FluentNavDrawer', title: 'Nav drawer', caption: 'Pattern as seen in Fluent 2: 260px nav with one level of categories; the hamburger hides it.', uiSdk: ['tree', 'button'], frame: 'desktop', focus: { x: 0, w: 0.24 }, states: OPEN },
    { id: 'shadcn-sidebar-inset', component: 'ShadcnSidebarInset', title: 'Sidebar, variant="inset"', caption: 'Pattern as seen in shadcn/ui: the page sits in a rounded inset card on the sidebar colour.', uiSdk: ['tree', 'menu', 'tooltip'], frame: 'desktop', focus: { x: 0, w: 0.42 }, states: EXPAND },
    { id: 'carbon-left-panel-switcher', component: 'CarbonLeftPanelSwitcher', title: 'UI shell left panel + switcher', caption: 'Pattern as seen in Carbon: 48px header, 256px left panel with a 3px marker, products in the switcher.', uiSdk: ['tree', 'collapsible', 'button'], frame: 'desktop', focus: { x: 0, w: 0.24 }, states: EXPAND },
    { id: 'material-modal-drawer', component: 'MaterialModalDrawer', title: 'Modal navigation drawer', caption: 'Pattern as seen in Material 3: the drawer slides over a scrim; rows carry a full pill indicator.', uiSdk: ['dialog'], frame: 'mobile', states: OPEN },
    { id: 'apple-tab-bar', component: 'AppleTabBar', title: 'Tab bar', caption: 'Pattern as seen in Apple’s HIG: five labelled tabs in a floating bar at the bottom.', uiSdk: ['button'], frame: 'mobile', subject: 'Tab bar' },
  ],
})
