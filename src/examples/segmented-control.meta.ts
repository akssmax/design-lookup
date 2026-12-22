import { defineExamples } from './types'

export default defineExamples({
  slug: 'segmented-control',
  load: () => import('./segmented-control'),
  examples: [
    { id: 'single-select', component: 'SingleSelect', title: 'Single-select', caption: 'One date range is always on; the indicator slides to it and the revenue chart follows.', uiSdk: ['segmented-control'], frame: 'component', subject: 'Container' },
    { id: 'multi-select', component: 'MultiSelect', title: 'Multi-select', caption: 'Weekdays for a recurring meeting: several can be on together, each with a check, and the summary updates.', uiSdk: ['toggle', 'field'], frame: 'component', subject: 'Container' },
    { id: 'responsive-collapse', component: 'ResponsiveCollapse', title: 'Responsive collapse', caption: 'Wide: icons, labels and counts. Medium: icons and counts with tooltips. Narrow: the control becomes a dropdown.', uiSdk: ['segmented-control', 'tooltip', 'select'], frame: 'desktop', subject: 'Container' },
    { id: 'apple-segmented-control', component: 'AppleSegmentedControl', title: 'Equal-width segments', caption: 'Pattern as seen in Apple HIG: four equal segments across the top of a phone screen switch the period shown.', uiSdk: ['segmented-control'], frame: 'mobile', subject: 'Container' },
    { id: 'ant-segmented', component: 'AntSegmented', title: 'Block, vertical and icon-only', caption: 'Pattern as seen in Ant Design: a control that fills its panel, a vertical one, and icon-only segments with tooltips.', uiSdk: ['segmented-control', 'tooltip', 'field'], frame: 'desktop', subject: 'Container' },
    { id: 'material-segmented-buttons', component: 'MaterialSegmentedButtons', title: 'Segmented buttons', caption: 'Pattern as seen in Material 3: outlined, connected buttons in a filter sheet; several sizes can be on, each with a check.', uiSdk: ['toggle', 'field'], frame: 'mobile', subject: 'Container' },
    { id: 'primer-segmented-control', component: 'PrimerSegmentedControl', title: 'File view switch', caption: 'Pattern as seen in Primer: Preview, Code and Blame in a file header; labels drop as it narrows, then it becomes a menu.', uiSdk: ['segmented-control', 'tooltip', 'select'], frame: 'desktop', subject: 'Container' },
  ],
})
