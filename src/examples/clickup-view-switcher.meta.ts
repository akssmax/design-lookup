import { defineExamples } from './types'

export default defineExamples({
  slug: 'view-switcher',
  load: () => import('./view-switcher/clickup-views-bar'),
  examples: [
    {
      id: 'clickup-views-bar',
      component: 'ClickupViewsBar',
      title: 'Views Bar',
      caption: 'Pattern as seen in ClickUp: icon-and-label view tabs with an underline under the location header; extra views fold into a counted menu and + View ends the row.',
      uiSdk: ['tabs', 'menu', 'button'],
      frame: 'desktop',
      subject: 'View tabs',
    },
  ],
})
