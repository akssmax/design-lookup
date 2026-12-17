import { defineExamples } from './types'

export default defineExamples({
  slug: 'page-header',
  load: () => import('./page-header/clickup-location-header'),
  examples: [
    {
      id: 'clickup-location-header',
      component: 'ClickupLocationHeader',
      title: 'Location header',
      caption: 'Pattern as seen in ClickUp: clickable crumbs, the location name and a star, then Automations and Ask, with Share as the one filled button above the views.',
      uiSdk: ['toggle', 'button', 'tabs'],
      frame: 'desktop',
      subject: 'Location header',
    },
  ],
})
