import { defineExamples } from './types'

export default defineExamples({
  slug: 'app-shell',
  load: () => import('./app-shell/clickup-dual-rail'),
  examples: [
    {
      id: 'clickup-dual-rail',
      component: 'ClickupDualRail',
      title: 'Global rail + Home sidebar',
      caption:
        'Pattern as seen in ClickUp: a top bar with the workspace menu and centred search, a labelled global rail, and a Home sidebar with Inbox, Favorites and the Spaces tree. Picking a List swaps only the page.',
      uiSdk: ['tree', 'tabs', 'menu', 'toggle'],
      frame: 'desktop',
    },
  ],
})
