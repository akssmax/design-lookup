import { defineExamples } from './types'

export default defineExamples({
  slug: 'side-navigation',
  load: () => import('./side-navigation/clickup-spaces-tree'),
  examples: [
    {
      id: 'clickup-spaces-tree',
      component: 'ClickupSpacesTree',
      title: 'Spaces tree',
      caption: 'Pattern as seen in ClickUp: Inbox and Favorites, then Spaces that expand to Folders and Lists with task counts. Picking a List opens it and marks the row.',
      uiSdk: ['tree', 'collapsible'],
      frame: 'desktop',
      focus: { x: 0, w: 0.34 },
      states: ['Expanded', 'Collapsed'],
    },
  ],
})
