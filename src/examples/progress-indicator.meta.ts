import { defineExamples } from './types'

export default defineExamples({
  slug: 'progress-indicator',
  load: () => import('./progress-indicator'),
  examples: [
    { id: 'determinate-bar', component: 'DeterminateBar', title: 'Determinate bar', caption: 'A contact import fills toward a known total, with Cancel and a plan meter that grows with it.', uiSdk: ['progress', 'meter', 'button'], frame: 'component', subject: 'Track' },
    { id: 'indeterminate', component: 'Indeterminate', title: 'Indeterminate', caption: 'A looping bar while the total is unknown, switching to a filling bar once it is; a spinner for short waits.', uiSdk: ['progress', 'button'], frame: 'component', subject: 'Track' },
    { id: 'step-progress', component: 'StepProgress', title: 'Step progress', caption: 'A deploy pipeline: each stage shows queued, running, done or canceled, and the running stage opens its logs.', uiSdk: ['progress', 'collapsible', 'button'], frame: 'desktop', subject: 'Step list' },
    { id: 'material-linear-progress', component: 'MaterialLinearProgress', title: 'Linear indicator on an edge', caption: 'Pattern as seen in Material 3: an indeterminate bar on the app bar edge while refreshing, a determinate one on a download card.', uiSdk: ['progress', 'button'], frame: 'mobile' },
    { id: 'carbon-progress-bar', component: 'CarbonProgressBar', title: 'Progress bar with helper text', caption: 'Pattern as seen in Carbon: label above, helper text below, ending in a success or an error state.', uiSdk: ['progress', 'button'], frame: 'component', subject: 'Track' },
    { id: 'github-actions-run-logs', component: 'GithubActionsRunLogs', title: 'Run logs', caption: 'Pattern as seen in GitHub Actions: jobs on the left, steps from set-up to complete, the failed step open with searchable logs.', uiSdk: ['collapsible', 'input', 'button'], frame: 'desktop', subject: 'Step list' },
    { id: 'vercel-build-logs', component: 'VercelBuildLogs', title: 'Build logs', caption: 'Pattern as seen in Vercel: deployment details over collapsible stages; Build Logs streams lines and flags warnings.', uiSdk: ['collapsible', 'button'], frame: 'desktop', subject: 'Step list' },
  ],
})
