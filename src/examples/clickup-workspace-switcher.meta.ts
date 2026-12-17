import { defineExamples } from './types'

export default defineExamples({
  slug: 'workspace-switcher',
  load: () => import('./workspace-switcher/clickup-workspace-menu'),
  examples: [
    {
      id: 'clickup-workspace-menu',
      component: 'ClickupWorkspaceMenu',
      title: 'Workspace avatar menu',
      caption: 'Pattern as seen in ClickUp: the workspace avatar opens settings and apps, a Switch workspaces list with the current one checked, and Create Workspace last.',
      uiSdk: ['menu'],
      frame: 'desktop',
      focus: { x: 0, w: 0.4 },
      states: ['Open', 'Closed'],
    },
  ],
})
