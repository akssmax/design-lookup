import { defineExamples } from './types'

export default defineExamples({
  slug: 'share-dialog',
  load: () => import('./share-dialog/clickup-share'),
  examples: [
    {
      id: 'clickup-share-list',
      component: 'ClickupShare',
      title: 'Share dialog with permissions',
      caption:
        'Pattern as seen in ClickUp: invite by name or email, a private link, a default permission, and who it is shared with, each with their own permission; sharing one view sits in a second card.',
      uiSdk: ['dialog', 'input', 'select', 'switch', 'collapsible', 'avatar', 'button'],
      frame: 'desktop',
      subject: 'Share-with tree',
      states: ['Open', 'Closed'],
    },
  ],
})
