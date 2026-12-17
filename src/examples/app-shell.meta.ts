import { defineExamples } from './types'

export default defineExamples({
  slug: 'app-shell',
  load: () => import('./app-shell'),
  examples: [
    { id: 'sidebar-shell', component: 'SidebarShell', title: 'Sidebar shell', caption: 'The sidebar holds the workspace menu, search and every destination; below tablet width it folds into a drawer.', uiSdk: ['menu', 'popover', 'command', 'dialog', 'tooltip'], frame: 'desktop' },
    { id: 'header-shell', component: 'HeaderShell', title: 'Header shell', caption: 'A full-width header with search and Create; product tabs dock beneath, and a detail panel follows the selected deal.', uiSdk: ['menu', 'popover', 'command', 'tooltip'], frame: 'desktop' },
    { id: 'dual-rail-shell', component: 'DualRailShell', title: 'Dual-rail shell', caption: 'A stable icon rail picks the feature; the sidebar beside it swaps to that feature’s pages.', uiSdk: ['menu', 'popover', 'command', 'tooltip'], frame: 'desktop' },
    { id: 'shell-bar-launchpad', component: 'ShellBarLaunchpad', title: 'Shell bar + launchpad', caption: 'A slim bar over app tiles with live counts; a tile opens its app full width, with Back in the bar.', uiSdk: ['menu', 'popover', 'command', 'tooltip'], frame: 'desktop' },
    { id: 'linear-sidebar-shell', component: 'LinearSidebarShell', title: 'Sidebar-first shell', caption: 'Pattern as seen in Linear: personal, workspace, favourites, then team sections in one sidebar; the page is an inset card with view tabs.', uiSdk: ['menu', 'popover', 'command', 'collapsible', 'tabs', 'dialog'], frame: 'desktop' },
    { id: 'jira-new-navigation', component: 'JiraNewNavigation', title: 'Top bar + sidebar', caption: 'Pattern as seen in Jira: search and Create in the top bar; Recent and Starred open as flyouts; space tabs head the page.', uiSdk: ['menu', 'tabs', 'popover', 'command', 'tooltip'], frame: 'desktop' },
    { id: 'salesforce-console-shell', component: 'SalesforceConsoleShell', title: 'Console shell', caption: 'Pattern as seen in Salesforce: records open as closable workspace tabs from a split list, with subtabs and a utility bar.', uiSdk: ['tabs', 'menu', 'popover', 'command'], frame: 'desktop' },
    { id: 'fiori-shell-bar', component: 'FioriShellBar', title: 'Shell bar + launchpad', caption: 'Pattern as seen in SAP Fiori: a title menu and page bar switch role-based tile pages; the product switch sits far right.', uiSdk: ['menu', 'popover', 'command'], frame: 'desktop' },
    { id: 'carbon-ui-shell', component: 'CarbonUiShell', title: 'UI shell', caption: 'Pattern as seen in Carbon: a dark header from product to global, a two-tier left panel, and a right panel over content.', uiSdk: ['dialog', 'collapsible', 'popover', 'command', 'tooltip'], frame: 'desktop' },
  ],
})
