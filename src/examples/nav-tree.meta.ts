import { defineExamples } from './types'

export default defineExamples({
  slug: 'nav-tree',
  load: () => import('./nav-tree'),
  examples: [
    { id: 'file-tree', component: 'FileTree', title: 'File tree', caption: 'Folders and files with change letters; picking a file opens it in the editor.', uiSdk: ['tree'], frame: 'desktop', subject: 'Nested tree' },
    { id: 'page-tree', component: 'PageTree', title: 'Page tree', caption: 'Nested pages in sidebar sections; hover a row to add a sub-page or open its menu.', uiSdk: ['tree'], frame: 'desktop', subject: 'Nested tree' },
    { id: 'tree-component', component: 'TreeComponent', title: 'Tree component', caption: 'One tree in two row sizes, with indent guides and full arrow-key control.', uiSdk: ['tree', 'segmented-control'], frame: 'component', subject: 'Nested tree' },
    { id: 'vscode-explorer-tree', component: 'VscodeExplorerTree', title: 'Explorer tree', caption: 'Pattern as seen in VS Code: the file tree sits between Open editors, Outline and Timeline panes.', uiSdk: ['tree', 'collapsible'], frame: 'desktop', subject: 'Nested tree' },
    { id: 'primer-tree-view', component: 'PrimerTreeView', title: 'Tree view with lazy folders', caption: 'Pattern as seen in Primer: Added and Modified markers, and folders that load when first opened.', uiSdk: ['tree'], frame: 'component', subject: 'Nested tree' },
    { id: 'fluent-tree', component: 'FluentTree', title: 'Tree with counts', caption: 'Pattern as seen in Fluent 2: rows carry counts, swapped for actions on hover.', uiSdk: ['tree', 'segmented-control'], frame: 'component', subject: 'Nested tree' },
  ],
})
