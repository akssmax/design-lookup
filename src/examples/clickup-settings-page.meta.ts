import { defineExamples } from './types'

export default defineExamples({
  slug: 'settings-page',
  load: () => import('./settings-page/clickup-settings'),
  examples: [
    {
      id: 'clickup-admin-settings',
      component: 'ClickupSettings',
      title: 'Grouped nav with card sections',
      caption: 'Pattern as seen in ClickUp: a searchable settings nav grouped into My settings, Admin, AI and Features; each section is a card of label, value and action rows.',
      uiSdk: ['input', 'switch', 'radio', 'button'],
      frame: 'desktop',
      subject: 'Settings card',
    },
  ],
})
