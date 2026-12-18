import { defineExamples } from './types'

export default defineExamples({
  slug: 'master-detail',
  load: () => import('./master-detail/salesforce-console-split-view'),
  examples: [
    {
      id: 'salesforce-console-split-view',
      component: 'SalesforceConsoleSplitView',
      title: 'Console split view',
      caption: 'Pattern as seen in Salesforce: a list view beside the open case; switch list views, sort, search, and each case you open gets its own closable workspace tab.',
      uiSdk: ['menu', 'listbox', 'tabs', 'input'],
      frame: 'desktop',
      subject: 'Record list',
    },
  ],
})
