import { defineExamples } from './types'

export default defineExamples({
  slug: 'loading-button',
  load: () => import('./loading-button'),
  examples: [
    { id: 'spinner-replaces-label', component: 'SpinnerReplacesLabel', title: 'Spinner replaces label', caption: 'The submit label fades out and a spinner takes its place at the same width until the workspace is created.', uiSdk: ['button', 'field', 'input'], frame: 'component', subject: 'Button' },
    { id: 'spinner-in-icon-slot', component: 'SpinnerInIconSlot', title: 'Spinner in icon slot', caption: 'Only the merge icon turns into a spinner, so the consequential label stays readable while it runs.', uiSdk: ['button'], frame: 'component', subject: 'Button' },
    { id: 'spinner-before-label', component: 'SpinnerBeforeLabel', title: 'Spinner before label', caption: 'A spinner joins the unchanged Save label; the first try fails to show the error path, the second succeeds.', uiSdk: ['button', 'field', 'input'], frame: 'component', subject: 'Button' },
    { id: 'spectrum-pending-button', component: 'SpectrumPendingButton', title: 'Delayed pending state', caption: 'Pattern as seen in Spectrum: the spinner only appears after a second, so the quick action never flashes.', uiSdk: ['button'], frame: 'component', subject: 'Button' },
  ],
})
