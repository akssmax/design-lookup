import { defineExamples } from './types'

export default defineExamples({
  slug: 'inline-validation',
  load: () => import('./inline-validation'),
  examples: [
    { id: 'validate-on-blur', component: 'ValidateOnBlur', title: 'Validate on blur', caption: 'Each field checks when you leave it, and the message clears the moment the answer is fixed.', uiSdk: ['field', 'input', 'button'], frame: 'component', subject: 'Input field' },
    { id: 'validate-on-submit-with-summary', component: 'ValidateOnSubmitWithSummary', title: 'Validate on submit with summary', caption: 'Nothing nags while you type; Send lists every problem at the top, with links that jump to each field.', uiSdk: ['field', 'input', 'select', 'textarea', 'button'], frame: 'component', subject: 'Input field' },
    { id: 'live-requirement-checklist', component: 'LiveRequirementChecklist', title: 'Live requirement checklist', caption: 'Password rules are shown before typing and tick off, with icon and text, as each is met.', uiSdk: ['field', 'password-input', 'button'], frame: 'component', subject: 'Input field' },
    { id: 'server-side-async-check', component: 'ServerSideAsyncCheck', title: 'Server-side async check', caption: 'The workspace address is checked after a pause: format first, then pending, then available or taken.', uiSdk: ['field', 'input', 'button'], frame: 'component', subject: 'Input field' },
    { id: 'govuk-error-summary', component: 'GovukErrorSummary', title: 'Error summary and messages', caption: 'Pattern as seen in GOV.UK: a bordered summary of links after Continue, and each message above its input beside a thick border.', uiSdk: ['field', 'input', 'button'], frame: 'mobile', subject: 'Input field' },
    { id: 'github-repo-name-async', component: 'GithubRepoNameAsync', title: 'Repository name availability', caption: 'Pattern as seen in GitHub: the name is checked against the chosen owner after you stop typing, and cleaned up for you.', uiSdk: ['field', 'input', 'select', 'radio', 'button'], frame: 'desktop', subject: 'Input field' },
    { id: 'carbon-invalid-on-blur', component: 'CarbonInvalidOnBlur', title: 'Invalid and warning states', caption: 'Pattern as seen in Carbon: an icon inside the field, helper text swapped for the message, and a separate warning for risky values.', uiSdk: ['field', 'input', 'button'], frame: 'component', subject: 'Input field' },
  ],
})
