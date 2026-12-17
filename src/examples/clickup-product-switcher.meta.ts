import { defineExamples } from './types'

export default defineExamples({
  slug: 'product-switcher',
  load: () => import('./product-switcher/clickup-more-menu'),
  examples: [
    {
      id: 'clickup-more-menu',
      component: 'ClickupMoreMenu',
      title: 'More menu in the rail',
      caption: 'Pattern as seen in ClickUp: More in the icon rail opens a 3-column grid of apps you can pin, with Customize navigation below.',
      uiSdk: ['popover', 'button'],
      frame: 'component',
      subject: 'App tile grid',
    },
  ],
})
