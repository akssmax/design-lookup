import { defineExamples } from './types'

export default defineExamples({
  slug: 'tabs',
  load: () => import('./tabs'),
  examples: [
    { id: 'underline-tabs', component: 'UnderlineTabs', title: 'Underline tabs', caption: 'A customer record split into sections; a sliding line marks the open tab and counts sit beside labels.', uiSdk: ['tabs', 'button'], frame: 'desktop', subject: 'Tab list' },
    { id: 'overflow-tabs', component: 'OverflowTabs', title: 'Overflow tabs', caption: 'Tabs that do not fit the width move into a More menu; picking one brings it into the row.', uiSdk: ['tabs', 'menu'], frame: 'desktop', subject: 'Tab list' },
    { id: 'workspace-tabs', component: 'WorkspaceTabs', title: 'Workspace tabs', caption: 'Closable record tabs, like a browser: + opens a new case, × or Delete closes the focused one.', uiSdk: ['tabs', 'tooltip'], frame: 'desktop', subject: 'Tab list' },
    { id: 'material-primary-tabs', component: 'MaterialPrimaryTabs', title: 'Primary tabs', caption: 'Pattern as seen in Material 3: equal-width icon tabs under the app bar; a badge clears once its tab is viewed.', uiSdk: ['tabs'], frame: 'mobile', subject: 'Tab list' },
    { id: 'primer-underline-nav', component: 'PrimerUnderlineNav', title: 'Underline nav', caption: 'Pattern as seen in Primer: repository areas with icons and counters; icons drop and extras move to More as it narrows.', uiSdk: ['tabs', 'menu'], frame: 'desktop', subject: 'Tab list' },
    { id: 'fluent-tablist-overflow', component: 'FluentTablistOverflow', title: 'Tab list with overflow', caption: 'Pattern as seen in Fluent 2: icon-and-text tabs never wrap; the rest sit behind a +N overflow button.', uiSdk: ['tabs', 'menu'], frame: 'desktop', subject: 'Tab list' },
    { id: 'atlassian-tabs', component: 'AtlassianTabs', title: 'Activity tabs', caption: 'Pattern as seen in Atlassian: an issue’s activity groups comments, history and work log under one set of tabs.', uiSdk: ['tabs'], frame: 'desktop', subject: 'Tab list' },
    { id: 'salesforce-workspace-tabs', component: 'SalesforceWorkspaceTabs', title: 'Console workspace tabs', caption: 'Pattern as seen in Salesforce: record tabs with a menu to refresh, pin or close, and related records as subtabs.', uiSdk: ['tabs', 'menu', 'tooltip'], frame: 'desktop', subject: 'Tab list' },
  ],
})
