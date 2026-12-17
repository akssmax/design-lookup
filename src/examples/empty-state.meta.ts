import { defineExamples } from './types'

export default defineExamples({
  slug: 'empty-state',
  load: () => import('./empty-state'),
  examples: [
    { id: 'first-run', component: 'FirstRun', title: 'First run', caption: 'A new Projects page with one primary way to start, an import option and templates.', uiSdk: ['button'], frame: 'desktop', subject: 'Empty message' },
    { id: 'no-results', component: 'NoResults', title: 'No results', caption: 'Filters and columns stay put; the empty body names what to change and clears it in one press.', uiSdk: ['input', 'button', 'tooltip'], frame: 'desktop', subject: 'Empty message' },
    { id: 'all-done', component: 'AllDone', title: 'All done', caption: 'A cleared support queue says so calmly and points at the Unassigned tab.', uiSdk: ['tabs', 'button'], frame: 'desktop', subject: 'Empty message' },
    { id: 'no-access', component: 'NoAccess', title: 'No access', caption: 'The report exists but is hidden: the page names its owner and sends one access request.', uiSdk: ['button'], frame: 'desktop', subject: 'Empty message' },
    { id: 'polaris-empty-state', component: 'ShopifyAdminEmptyState', title: 'Empty state in a card', caption: 'Pattern as seen in the Shopify admin: a centred illustration, first-step heading and two buttons inside the page card.', uiSdk: ['button'], frame: 'desktop', subject: 'Empty message' },
    { id: 'carbon-first-use', component: 'CarbonFirstUse', title: 'First use pointing at the UI', caption: 'Pattern as seen in Carbon: a left-aligned first step that names and highlights the real toolbar button.', uiSdk: ['input', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'fiori-illustrated-no-results', component: 'FioriIllustratedNoResults', title: 'Illustrated no results', caption: 'Pattern as seen in SAP Fiori: a filter bar above a table whose body becomes an illustrated message.', uiSdk: ['input', 'button'], frame: 'desktop' },
    { id: 'primer-blankslate-notifications', component: 'PrimerBlankslateNotifications', title: 'Blankslate, empty for now', caption: 'Pattern as seen in Primer: a bordered blankslate tells you the inbox is empty by nature; Done still lists items.', uiSdk: ['button'], frame: 'desktop' },
    { id: 'atlassian-no-access', component: 'AtlassianNoAccess', title: 'No access to a work item', caption: 'Pattern as seen in Atlassian: a lock, the project admin to ask, and one Request access button.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Empty message' },
  ],
})
