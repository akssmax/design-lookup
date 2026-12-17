import { defineExamples } from './types'

export default defineExamples({
  slug: 'split-button',
  load: () => import('./split-button'),
  examples: [
    { id: 'action-menu', component: 'ActionMenu', title: 'Action + menu', caption: 'Save runs the usual action; the arrow opens related saves that run as soon as you pick one.', uiSdk: ['button', 'menu'], frame: 'component' },
    { id: 'choose-then-confirm', component: 'ChooseThenConfirm', title: 'Choose then confirm', caption: 'Picking a refund method relabels the button; pressing it shows a confirm step before money moves.', uiSdk: ['button', 'menu'], frame: 'component' },
    { id: 'material-split-button', component: 'MaterialSplitButton', title: 'Split button', caption: 'Pattern as seen in Material 3: two rounded halves with a small gap, in two sizes; the menu half turns round and its arrow flips while open.', uiSdk: ['button', 'menu'], frame: 'component' },
    { id: 'atlassian-split-button', component: 'AtlassianSplitButton', title: 'Split button in an issue header', caption: 'Pattern as seen in Atlassian: a compact Link button joined to a labelled icon dropdown in a dense issue header.', uiSdk: ['button', 'menu', 'tooltip'], frame: 'desktop' },
    { id: 'google-workspace-schedule-send', component: 'GoogleWorkspaceScheduleSend', title: 'Send with schedule option', caption: 'Pattern as seen in Gmail: Send stays on the big half; the arrow holds schedule-send times.', uiSdk: ['button', 'menu', 'tooltip'], frame: 'desktop' },
    { id: 'github-merge-button', component: 'GithubMergeButton', title: 'Merge pull request', caption: 'Pattern as seen in GitHub: choose a merge method, the button relabels, then a confirm step runs it.', uiSdk: ['button', 'menu', 'field', 'input'], frame: 'desktop' },
  ],
})
