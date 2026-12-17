import { defineExamples } from './types'

export default defineExamples({
  slug: 'notifications-inbox',
  load: () => import('./notifications-inbox/clickup-inbox'),
  examples: [
    {
      id: 'clickup-inbox-tabs',
      component: 'ClickupInbox',
      title: 'Inbox with triage tabs',
      caption: 'Pattern as seen in ClickUp: Primary, Other, Later and Cleared tabs with a count under each label; rows clear or snooze in place, and an empty Primary tab reads Inbox Zero.',
      uiSdk: ['tabs', 'tooltip', 'button'],
      frame: 'desktop',
      subject: 'Inbox tabs',
      states: ['Primary', 'Inbox Zero'],
    },
  ],
})
