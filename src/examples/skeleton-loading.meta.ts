import { defineExamples } from './types'

export default defineExamples({
  slug: 'skeleton-loading',
  load: () => import('./skeleton-loading'),
  examples: [
    { id: 'content-shaped-skeleton', component: 'ContentShapedSkeleton', title: 'Content-shaped skeleton', caption: 'Posts load as avatar, name, text and media placeholders, then swap to the real posts. Replay to watch again.', uiSdk: ['button'], frame: 'desktop' },
    { id: 'table-skeleton', component: 'TableSkeleton', title: 'Table skeleton', caption: 'The toolbar and column headers are real; only the cells shimmer until rows arrive.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'progressive-load', component: 'ProgressiveLoad', title: 'Progressive load', caption: 'Each dashboard panel appears when its own request returns; a small bar counts what is in.', uiSdk: ['progress', 'button'], frame: 'desktop' },
    { id: 'ant-list-skeleton', component: 'AntListSkeleton', title: 'List skeleton', caption: 'Pattern as seen in Ant Design: avatar, title bar and paragraph rows with a shorter last row; a switch turns the animation off.', uiSdk: ['switch', 'button'], frame: 'component' },
    { id: 'fluent-persona-skeleton', component: 'FluentPersonaSkeleton', title: 'Persona skeleton', caption: 'Pattern as seen in Fluent 2: only circle, title and subtitle shapes, with one wave synced across every card.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
  ],
})
