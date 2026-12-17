import { defineExamples } from './types'

export default defineExamples({
  slug: 'billing-plan',
  load: () => import('./billing-plan'),
  examples: [
    { id: 'plan-summary-card', component: 'PlanSummaryCard', title: 'Plan summary card', caption: 'Plan, payment method, billing details and paged invoices on one page; cancel says when access ends before you confirm.', uiSdk: ['dialog', 'pagination', 'button'], frame: 'desktop', subject: 'Current plan summary' },
    { id: 'usage-dashboard', component: 'UsageDashboard', title: 'Usage dashboard', caption: 'Each metered resource against its included amount, with a warning before it runs out and a budget with a hard cap.', uiSdk: ['meter', 'number-input', 'switch'], frame: 'desktop', subject: 'Usage meter' },
    { id: 'change-plan-flow', component: 'ChangePlanFlow', title: 'Change plan flow', caption: 'Pick a plan, period and seats; the review shows today’s prorated charge and repeats it on the button.', uiSdk: ['radio', 'segmented-control', 'number-input', 'toast', 'button'], frame: 'desktop', subject: 'Change plan' },
    { id: 'github-billing-overview', component: 'GithubBillingOverview', title: 'Billing overview in settings', caption: 'Pattern as seen in GitHub: seats used against seats paid, metered products with their own budgets, inside the settings sidebar.', uiSdk: ['meter', 'pagination', 'button'], frame: 'desktop', subject: 'Current plan summary' },
    { id: 'atlassian-cancel-flow', component: 'AtlassianCancelFlow', title: 'Cancel dialog', caption: 'Pattern as seen in Atlassian: the end-of-access date, what data is kept, one optional reason, and two buttons named by outcome.', uiSdk: ['dialog', 'select', 'button'], frame: 'desktop', subject: 'Current plan summary' },
  ],
})
