import { defineExamples } from './types'

export default defineExamples({
  slug: 'dashboard',
  load: () => import('./dashboard/clickup-dashboard-cards'),
  examples: [
    {
      id: 'clickup-dashboard-cards',
      component: 'ClickupDashboardCards',
      title: 'Dashboard with cards',
      caption: 'Pattern as seen in ClickUp: cards over one source, a header with last refresh and Auto refresh, + Card to add more, a menu on every card, and each figure drills down to its tasks.',
      uiSdk: ['switch', 'menu', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Chart widgets',
    },
  ],
})
