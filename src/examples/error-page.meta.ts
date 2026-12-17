import { defineExamples } from './types'

export default defineExamples({
  slug: 'error-page',
  load: () => import('./error-page'),
  examples: [
    { id: 'not-found', component: 'NotFound', title: 'Not found', caption: 'The app bar stays; the page shows the bad address, a search, likely matches and a way home.', uiSdk: ['input', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'service-problem', component: 'ServiceProblem', title: 'Service problem', caption: 'Says it is our fault, that work is saved, and offers Try again plus a copyable error ID.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'no-permission', component: 'NoPermission', title: 'No permission', caption: 'Names the signed-in account and role, sends an access request and lists the admins.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'partial-failure', component: 'PartialFailure', title: 'Partial failure', caption: 'One dashboard panel failed and retries on its own; the rest of the page stays live.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'govuk-page-not-found', component: 'GovukPageNotFound', title: 'Page not found', caption: 'Pattern as seen in GOV.UK: a plain heading, address checks and a contact link; no code or buttons.', uiSdk: [], frame: 'desktop' },
    { id: 'govuk-problem-with-service', component: 'GovukProblemWithService', title: 'Problem with the service', caption: 'Pattern as seen in GOV.UK: one fixed page for unexpected errors, saying answers are saved and how to call.', uiSdk: [], frame: 'desktop' },
    { id: 'notion-request-access', component: 'NotionRequestAccess', title: 'Request access', caption: 'Pattern as seen in Notion: shows which account is signed in, requests access, or switches account.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'primer-degraded-experience', component: 'PrimerDegradedExperience', title: 'Degraded experience', caption: 'Pattern as seen in Primer: a warning banner above the nav, and only the failed panel replaced.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
  ],
})
