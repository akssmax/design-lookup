import { defineExamples } from './types'

export default defineExamples({
  slug: 'drawer',
  load: () => import('./drawer/clickup-task-drawer'),
  examples: [
    {
      id: 'clickup-task-drawer',
      component: 'ClickupTaskDrawer',
      title: 'Task in sidebar mode',
      caption: 'Pattern as seen in ClickUp: a task docks on the right with no scrim so the list stays usable; Switch layout moves it to a modal or full screen, and the choice sticks.',
      uiSdk: ['menu', 'dialog'],
      frame: 'desktop',
      subject: 'Panel',
      states: ['Open', 'Closed'],
    },
  ],
})
