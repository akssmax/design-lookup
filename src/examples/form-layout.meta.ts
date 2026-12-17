import { defineExamples } from './types'

export default defineExamples({
  slug: 'form-layout',
  load: () => import('./form-layout'),
  examples: [
    { id: 'single-column', component: 'SingleColumn', title: 'Single column', caption: 'A checkout address form stacked in one column, with real validation on Continue.', uiSdk: ['field', 'input', 'select', 'checkbox', 'button'], frame: 'component' },
    { id: 'one-question-per-page', component: 'OneQuestionPerPage', title: 'One question per page', caption: 'Plan setup asks one thing per screen, shows progress, and ends with answers you can change.', uiSdk: ['field', 'radio', 'input', 'progress', 'button'], frame: 'component' },
    { id: 'dense-multi-column-record', component: 'DenseMultiColumnRecord', title: 'Dense multi-column record', caption: 'An account record in three columns of compact fields, grouped in collapsible sections. Save to see the errors.', uiSdk: ['accordion', 'field', 'input', 'select', 'button'], frame: 'desktop' },
    { id: 'sectioned-settings', component: 'SectionedSettings', title: 'Sectioned settings', caption: 'Each settings card has its explanation on the left and its own Save, enabled only after a change.', uiSdk: ['field', 'input', 'switch', 'select', 'button'], frame: 'desktop' },
    { id: 'govuk-question-pages', component: 'GovukQuestionPages', title: 'Question pages', caption: 'Pattern as seen in GOV.UK: the question is the heading, inputs are sized to the answer, and a summary has Change links.', uiSdk: ['field', 'input', 'button'], frame: 'mobile' },
    { id: 'fiori-object-page-edit', component: 'FioriObjectPageEdit', title: 'Object page in edit mode', caption: 'Pattern as seen in SAP Fiori: key facts, anchored sections and a pinned footer whose message list jumps to each error.', uiSdk: ['field', 'input', 'select', 'popover', 'button'], frame: 'desktop' },
    { id: 'salesforce-record-edit', component: 'SalesforceRecordEdit', title: 'Record edit modal', caption: 'Pattern as seen in Salesforce: a modal of collapsible two-column sections, searchable lookups and Save & New.', uiSdk: ['dialog', 'collapsible', 'field', 'input', 'combobox', 'select', 'textarea'], frame: 'desktop' },
    { id: 'polaris-settings-sections', component: 'ShopifyAdminSettingsSections', title: 'Annotated layout sections', caption: 'Pattern as seen in the Shopify admin: explained sections on the left, and one save bar that slides in only after a change.', uiSdk: ['field', 'input', 'select', 'button'], frame: 'desktop' },
    { id: 'stripe-checkout-single-column', component: 'StripeCheckoutSingleColumn', title: 'Single-column payment form', caption: 'Pattern as seen in Stripe: card number, expiry and CVC merged into one grouped control, amount in the button.', uiSdk: ['field', 'input', 'select', 'button'], frame: 'component' },
  ],
})
