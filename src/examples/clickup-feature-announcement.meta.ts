import { defineExamples } from './types'

export default defineExamples({
  slug: 'feature-announcement',
  load: () => import('./feature-announcement/clickup-whats-new'),
  examples: [
    {
      id: 'clickup-whats-new',
      component: 'ClickupWhatsNew',
      title: 'Announcement popover on a changed area',
      caption: 'Pattern as seen in ClickUp: a popover anchored to the redesigned comments header, with a small preview, three benefits, Got it and Learn more.',
      uiSdk: ['popover', 'input', 'button'],
      frame: 'desktop',
      subject: 'Announcement title',
      states: ['Open', 'Closed'],
    },
  ],
})
