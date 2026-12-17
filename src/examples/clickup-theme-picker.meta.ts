import { defineExamples } from './types'

export default defineExamples({
  slug: 'theme-picker',
  load: () => import('./theme-picker/clickup-customize-themes'),
  examples: [
    {
      id: 'clickup-customize-themes',
      component: 'ClickupCustomizeThemes',
      title: 'Customize › Themes',
      caption: 'Pattern as seen in ClickUp: Light, Dark and Auto as small screen previews, then a grid of named theme colours; both are radio groups and apply at once.',
      uiSdk: ['dialog', 'tabs', 'radio'],
      frame: 'desktop',
      subject: 'Dialog',
      states: ['Open', 'Closed'],
    },
  ],
})
