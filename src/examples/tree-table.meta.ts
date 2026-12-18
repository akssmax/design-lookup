import { defineExamples } from './types'

export default defineExamples({
  slug: 'tree-table',
  load: () => import('./tree-table'),
  examples: [
    { id: 'hierarchy-in-rows', component: 'HierarchyInRows', title: 'Hierarchy in rows', caption: 'Cost-centre budgets nest under their parents with the same columns; Right and Left arrows open and close branches, and each row has its own tick box.', uiSdk: ['button', 'checkbox', 'input'], frame: 'desktop' },
    { id: 'expandable-detail-panel', component: 'ExpandableDetailPanel', title: 'Expandable detail panel', caption: 'A chevron opens each invoice to show its line items and approval path beneath the row.', uiSdk: ['button', 'input'], frame: 'desktop' },
    { id: 'nested-work-items', component: 'NestedWorkItems', title: 'Nested work items', caption: 'Sourcing tasks sit under their project, which shows how many are done.', uiSdk: ['button'], frame: 'desktop' },
    { id: 'ant-tree-data-table', component: 'AntTreeDataTable', title: 'Table with tree data', caption: 'Pattern as seen in Ant Design: an account hierarchy with row checkboxes and a switch for whether parent ticks cascade.', uiSdk: ['checkbox', 'switch'], frame: 'component' },
    { id: 'carbon-expandable-rows', component: 'CarbonExpandableRows', title: 'Data table with expansion', caption: 'Pattern as seen in Carbon: the chevron sits before the checkbox, and selecting rows swaps the toolbar for a batch bar.', uiSdk: ['button', 'checkbox'], frame: 'desktop' },
    { id: 'linear-nested-sub-issues', component: 'LinearNestedSubIssues', title: 'Nested sub-issues', caption: 'Pattern as seen in Linear: nesting is a display option; parents show done/total and children stay under them.', uiSdk: ['button', 'menu'], frame: 'desktop' },
  ],
})
