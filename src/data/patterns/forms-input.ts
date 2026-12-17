import type { Pattern } from '#/lib/types'

export const formsInputPatterns: Pattern[] = [
  // ---------------------------------------------------------------------------
  // FORM LAYOUT
  // ---------------------------------------------------------------------------
  {
    slug: 'form-layout',
    name: 'Form layout',
    category: 'forms-input',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'erp', 'crm', 'public-services', 'commerce'],
    composedOf: ['inline-validation', 'page-header'],
    aliases: ['form design', 'form structure', 'record form', 'edit form', 'field layout', 'multi-column form'],
    names: [
      { source: 'govuk', name: 'Question pages', url: 'https://design-system.service.gov.uk/patterns/question-pages/' },
      { source: 'carbon', name: 'Forms', url: 'https://carbondesignsystem.com/patterns/forms-pattern/' },
      { source: 'primer', name: 'Forms', url: 'https://primer.style/product/ui-patterns/forms' },
      { source: 'atlassian', name: 'Form', url: 'https://atlassian.design/components/form/usage' },
      { source: 'ant', name: 'Form', url: 'https://ant.design/components/form/' },
    ],
    description: 'How labels, fields, groups and actions are arranged so forms are quick to fill.',
    beginner: {
      what: 'The way questions and answer boxes sit on a screen, so people read top to bottom and finish without guessing.',
      analogy: 'Like a paper form with clear sections and one place to sign.',
      parts: [
        { name: 'Section heading', what: 'A short title that groups related questions.' },
        { name: 'Field label', what: 'Words saying what goes in the box, always visible.' },
        { name: 'Input field', what: 'The box, dropdown or toggle where the answer goes.' },
        { name: 'Hint text', what: 'A small line explaining the format or why we ask.' },
        { name: 'Action bar', what: 'The buttons that save, submit or cancel.' },
      ],
    },
    variations: [
      { name: 'Single column', what: 'Every field stacked in one column, labels above inputs.', bestFor: 'Sign-up, checkout, short settings' },
      { name: 'One question per page', what: 'One question per screen, then Continue to the next.', bestFor: 'Public services, rare high-stakes forms' },
      { name: 'Dense multi-column record', what: 'Fields in two or more columns, grouped into sections, for all-day editing.', bestFor: 'ERP and CRM record editing' },
      { name: 'Sectioned settings', what: 'Each group gets a title and description with its own card of fields.', bestFor: 'Settings and configuration pages' },
    ],
    useWhen: [
      'Collect or edit more than a few values at once',
      'Edit the same record often and check it before saving',
      'Show people how much is left and what is required',
    ],
    avoidWhen: [
      'Changing one value that can be edited in place',
      'Running a branching, multi-stage process (use a wizard)',
      'Laying out short consumer forms in several columns',
    ],
    a11y: [
      'Give every input a programmatic label; never rely on placeholders',
      'Group radios and checkboxes in a fieldset with a legend',
      'Mark required or optional in text, not colour alone',
      'Keep tab order matching the visual reading order',
    ],
    uiSdk: ['field', 'label', 'input', 'textarea', 'select', 'combobox', 'checkbox', 'radio', 'switch', 'date-picker', 'button', 'accordion'],
    related: ['inline-validation', 'inline-edit', 'stepper-wizard', 'settings-page', 'custom-fields', 'record-page'],
    rules: ['alignment-grid', 'proximity', 'one-primary-action', 'microcopy-clarity', 'input-font-size', 'progressive-disclosure', 'chunking', 'cognitive-load'],
    variants: [
      {
        id: 'govuk-question-pages',
        source: 'govuk',
        variation: 'One question per page',
        name: 'Question pages',
        summary: 'GOV.UK: each page has a back link, an optional caption, the question as heading-label, a short hint and a left-aligned Continue button.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, children: [
            { t: 'row', frame: 'bar', tone: 'inverse', pad: 2, note: 'Service header', children: [ { t: 'text', size: 'sm', w: 70, label: 'Apply for a resident parking permit' } ] },
            { t: 'stack', gap: 3, pad: 3, subject: true, children: [
              { t: 'row', note: 'Back link', children: [ { t: 'button', label: 'Back', variant: 'link' } ] },
              { t: 'stack', gap: 1, children: [
                { t: 'stack', note: 'Section caption', children: [ { t: 'text', size: 'sm', tone: 'muted', w: 50, label: 'About your vehicle' } ] },
                { t: 'stack', note: 'Field label', children: [ { t: 'text', size: 'xl', w: 95, label: 'What is your vehicle registration number?' } ] },
              ] },
              { t: 'stack', note: 'Hint text', children: [ { t: 'text', size: 'sm', tone: 'muted', w: 90, label: 'You can find it on your vehicle log book (V5C)' } ] },
              { t: 'stack', note: 'Input field', children: [ { t: 'input', placeholder: 'CU57 ABC', w: '55%' } ] },
              { t: 'row', note: 'Action bar', children: [ { t: 'button', label: 'Continue', variant: 'primary' } ] },
            ] },
          ],
        },
        anatomy: ['Back link', 'Section caption', 'Field label', 'Hint text', 'Input field', 'Action bar'],
        do: [
          'Ask one question per page and make it the heading',
          'Label the button Continue and align it left',
          'Mark optional fields with "(optional)" instead of asterisks',
        ],
        dont: [
          'Use "Next" as the button label',
          'Put links inside hint text',
          'Break the browser back button between pages',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/question-pages/',
      },
      {
        id: 'fiori-object-page-edit',
        source: 'fiori',
        variation: 'Dense multi-column record',
        name: 'Object page in edit mode',
        summary: 'SAP Fiori: edit mode keeps the header, anchor-bar sections and up to six form columns, adding a footer with Save and Discard Draft.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 3, align: 'center', note: 'Object header', children: [
              { t: 'stack', gap: 0, children: [ { t: 'text', size: 'lg', w: 80, label: 'Purchase Order 4500018732' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Supplier: Nordwind Metals GmbH' } ] },
              { t: 'row', gap: 1, align: 'center', note: 'Draft indicator', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Draft · edited by you 2 min ago' } ] },
              { t: 'spacer', grow: true },
              { t: 'badge', label: 'In Process' },
              { t: 'text', size: 'sm', w: 20, label: 'Net value 48,210.00 EUR' },
            ] },
            { t: 'stack', note: 'Anchor bar', children: [ { t: 'tabs', items: ['General Information', 'Delivery', 'Items (14)', 'Approvals', 'Notes'], active: 0 } ] },
            { t: 'stack', gap: 2, pad: 3, children: [
              { t: 'stack', note: 'Section heading', children: [ { t: 'text', size: 'md', w: 30, label: 'General Information' } ] },
              { t: 'grid', cols: 3, gap: 2, note: 'Input field', children: [
                { t: 'input', label: 'Company Code *', placeholder: '1010' },
                { t: 'input', label: 'Purchasing Org. *', placeholder: '1010 (Central)' },
                { t: 'input', label: 'Purchasing Group', placeholder: '001 (IT hardware)' },
                { t: 'input', label: 'Payment Terms', placeholder: 'NT30', icon: 'chevron' },
                { t: 'input', label: 'Incoterms', placeholder: 'DAP Hamburg', icon: 'chevron' },
                { t: 'input', label: 'Document Date', placeholder: '17.12.2026', icon: 'calendar' },
              ] },
              { t: 'divider' },
              { t: 'text', size: 'md', w: 30, label: 'Delivery' },
              { t: 'grid', cols: 3, gap: 2, note: 'Up to six columns on very wide screens; one on phones', children: [
                { t: 'input', label: 'Plant *', placeholder: '1010 (Hamburg)' },
                { t: 'input', label: 'Storage Location', placeholder: '0001' },
                { t: 'input', label: 'Requested Delivery', placeholder: '15.01.2027', icon: 'calendar' },
              ] },
            ] },
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', note: 'Action bar', children: [
              { t: 'row', note: 'Message popover', children: [ { t: 'button', label: '2 errors', variant: 'ghost' } ] },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Save', variant: 'primary' },
              { t: 'button', label: 'Discard Draft', variant: 'ghost' },
            ] },
          ],
        },
        anatomy: ['Object header', 'Draft indicator', 'Anchor bar', 'Section heading', 'Input field', 'Message popover', 'Action bar'],
        do: [
          'Use one subsection per form so anchors stay meaningful',
          'Show a draft icon by the title that reveals who edited',
          'Collect validation issues in the footer message popover',
        ],
        dont: [
          'Nest sections in sections; sections hold only subsections',
          'Show several field columns on phone widths',
          'Move Save or Discard Draft out of the footer bar',
        ],
        sourceUrl: 'https://sap.com/design-system/fiori-design-web/v1-154/page-types/floorplans/object-page/usage',
      },
      {
        id: 'salesforce-record-edit',
        source: 'salesforce',
        variation: 'Dense multi-column record',
        name: 'Record edit window',
        summary: 'Salesforce: the edit window shows field sections fully expanded in one or two columns, even when Dynamic Forms sections collapse on the record page.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', note: 'Record page behind the window', children: [ { t: 'text', size: 'sm', w: 20, label: 'Sales' }, { t: 'tabs', items: ['Home', 'Opportunities', 'Accounts', 'Contacts', 'Reports'], active: 1 } ] },
            { t: 'overlay', place: 'center', note: 'Edit window', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '78%', subject: true, children: [
                { t: 'row', pad: 2, justify: 'center', frame: 'bar', note: 'Modal header', children: [ { t: 'text', size: 'lg', w: 60, label: 'Edit Acme Logistics Renewal 2027' } ] },
                { t: 'stack', gap: 2, pad: 3, children: [
                  { t: 'row', justify: 'end', note: 'Required legend', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: '* = Required Information' } ] },
                  { t: 'row', frame: 'panel', pad: 1, note: 'Section heading', children: [ { t: 'text', size: 'sm', w: 40, label: 'Opportunity Information' } ] },
                  { t: 'grid', cols: 2, gap: 2, note: 'Input field', children: [
                    { t: 'input', label: '* Opportunity Name', placeholder: 'Acme Logistics Renewal 2027' },
                    { t: 'input', label: 'Opportunity Owner', placeholder: 'Priya Raman', icon: 'search' },
                    { t: 'input', label: '* Account Name', placeholder: 'Acme Logistics', icon: 'search' },
                    { t: 'input', label: '* Close Date', placeholder: '3/31/2027', icon: 'calendar' },
                    { t: 'input', label: 'Amount', placeholder: '$184,000' },
                    { t: 'input', label: '* Stage', placeholder: 'Negotiation/Review', icon: 'chevron' },
                  ] },
                  { t: 'row', frame: 'panel', pad: 1, children: [ { t: 'text', size: 'sm', w: 40, label: 'Additional Information' } ] },
                  { t: 'grid', cols: 2, gap: 2, children: [
                    { t: 'input', label: 'Lead Source', placeholder: 'Partner Referral', icon: 'chevron' },
                    { t: 'input', label: 'Next Step', placeholder: 'Legal review of MSA' },
                  ] },
                ] },
                { t: 'row', pad: 2, gap: 2, justify: 'end', frame: 'bar', note: 'Action bar', children: [
                  { t: 'button', label: 'Cancel', variant: 'secondary' },
                  { t: 'button', label: 'Save & New', variant: 'secondary' },
                  { t: 'button', label: 'Save', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Modal header', 'Required legend', 'Section heading', 'Input field', 'Action bar'],
        do: [
          'Group fields into sections that mirror the record page',
          'Explain the required marker once at the top',
          'Use visibility rules so people see only relevant fields',
        ],
        dont: [
          'Count on collapsible sections inside full edit windows',
          'Put more than 100 fields in one column',
          'Expect collapsed section states to survive a page refresh',
        ],
        sourceUrl: 'https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamic_forms_limitations.html',
      },
      {
        id: 'polaris-settings-sections',
        source: 'shopify',
        variation: 'Sectioned settings',
        name: 'Settings layout',
        summary: 'Shopify admin: the settings template stacks section cards in one narrow column, each named by heading and subheading; a save bar appears on unsaved changes.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', tone: 'inverse', pad: 2, gap: 2, align: 'center', note: 'Contextual save bar', children: [
              { t: 'text', size: 'sm', w: 30, label: 'Unsaved changes' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Discard', variant: 'secondary' },
              { t: 'button', label: 'Save', variant: 'primary' },
            ] },
            { t: 'stack', gap: 3, pad: 3, w: '70%', note: 'Narrow page width', subject: true, children: [
              { t: 'text', size: 'lg', w: 30, label: 'Settings' },
              { t: 'stack', gap: 1, children: [
                { t: 'stack', note: 'Section heading', children: [ { t: 'text', size: 'md', w: 40, label: 'Store details' } ] },
                { t: 'stack', note: 'Hint text', children: [ { t: 'text', size: 'sm', tone: 'muted', w: 80, label: 'Shown to buyers on order emails and invoices' } ] },
                { t: 'stack', gap: 2, frame: 'card', pad: 3, note: 'Input field', children: [
                  { t: 'input', label: 'Store name', placeholder: 'Harbor Coffee Roasters' },
                  { t: 'input', label: 'Contact email', placeholder: 'hello@harborcoffee.com' },
                  { t: 'input', label: 'Store phone', placeholder: '+1 503 555 0148' },
                ] },
              ] },
              { t: 'stack', gap: 1, children: [
                { t: 'text', size: 'md', w: 40, label: 'Order alerts' },
                { t: 'text', size: 'sm', tone: 'muted', w: 80, label: 'Pick which order events email your staff' },
                { t: 'stack', gap: 2, frame: 'card', pad: 3, children: [
                  { t: 'input', label: 'Send alerts', placeholder: 'As they happen', icon: 'chevron' },
                  { t: 'checkbox', on: true, label: 'New order placed' },
                  { t: 'checkbox', on: false, label: 'Order refunded' },
                  { t: 'checkbox', on: true, label: 'Stock below 5 units' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Contextual save bar', 'Section heading', 'Hint text', 'Input field'],
        do: [
          'Name each group with the section heading and subheading',
          'Use the save bar to guard unsaved changes',
          'Keep each card to one related group of settings',
        ],
        dont: [
          'Put a loose heading above a section instead of its heading',
          'Explain a group in body paragraphs inside the card',
          'Add a second Save button inside the page body',
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/latest/patterns/templates/settings',
      },
      {
        id: 'stripe-checkout-single-column',
        source: 'stripe',
        variation: 'Single column',
        name: 'Checkout payment page',
        summary: 'Stripe Checkout: a hosted payment page with wallets and Link built in, plus automatic card validation and error messages in one column.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 4, pad: 3, children: [
            { t: 'stack', gap: 2, w: '45%', note: 'Order summary', children: [
              { t: 'text', size: 'sm', tone: 'muted', w: 40, label: 'Harbor Coffee Roasters' },
              { t: 'text', size: 'sm', w: 50, label: 'Subscribe to Roaster Pro' },
              { t: 'text', size: 'xl', w: 50, label: '$49.00 per month' },
              { t: 'divider' },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'sm', w: 40, label: 'Roaster Pro × 1' }, { t: 'text', size: 'sm', w: 20, label: '$49.00' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'sm', w: 40, label: 'Tax' }, { t: 'text', size: 'sm', w: 20, label: '$4.41' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'md', w: 40, label: 'Total due today' }, { t: 'text', size: 'md', w: 20, label: '$53.41' } ] },
            ] },
            { t: 'stack', gap: 2, grow: true, note: 'Payment form', subject: true, children: [
              { t: 'row', note: 'Wallet buttons', children: [ { t: 'button', label: 'Pay with Link', variant: 'primary', w: '100%' } ] },
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Or pay with card' },
              { t: 'stack', note: 'Input field', children: [ { t: 'input', label: 'Email', placeholder: 'dana@northwind.io' } ] },
              { t: 'stack', note: 'Field label', children: [ { t: 'text', size: 'sm', w: 40, label: 'Card information' } ] },
              { t: 'stack', gap: 0, frame: 'card', note: 'Card number, expiry and CVC share one border', children: [
                { t: 'input', placeholder: '1234 1234 1234 1234' },
                { t: 'row', gap: 0, children: [ { t: 'input', placeholder: 'MM / YY', grow: true }, { t: 'input', placeholder: 'CVC', grow: true } ] },
              ] },
              { t: 'input', label: 'Cardholder name', placeholder: 'Dana Whitfield' },
              { t: 'stack', gap: 0, frame: 'card', note: 'Country and ZIP share one border', children: [
                { t: 'input', label: 'Country or region', placeholder: 'United States', icon: 'chevron' },
                { t: 'input', placeholder: 'ZIP' },
              ] },
              { t: 'row', note: 'Action bar', children: [ { t: 'button', label: 'Subscribe', variant: 'primary', w: '100%' } ] },
            ] },
          ],
        },
        anatomy: ['Order summary', 'Wallet buttons', 'Input field', 'Field label', 'Action bar'],
        do: [
          'Group card number, expiry and CVC as one control',
          'Offer saved wallets above the card fields',
          'Keep the amount due visible beside the form',
        ],
        dont: [
          'Ask for fields this payment does not need',
          'Split payment inputs into several columns',
          'Hold card errors back until final submit',
        ],
        sourceUrl: 'https://docs.stripe.com/payments/checkout/how-checkout-works?payment-ui=stripe-hosted',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // INLINE VALIDATION
  // ---------------------------------------------------------------------------
  {
    slug: 'inline-validation',
    name: 'Inline validation',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'enterprise', 'erp', 'crm', 'commerce', 'consumer', 'public-services'],
    composedOf: ['inline-alert'],
    aliases: ['form errors', 'field validation', 'error message', 'error summary', 'live validation'],
    names: [
      { source: 'govuk', name: 'Error message', url: 'https://design-system.service.gov.uk/components/error-message/' },
      { source: 'govuk', name: 'Error summary', url: 'https://design-system.service.gov.uk/components/error-summary/' },
    ],
    description: 'Tell people what is wrong with an answer, next to the field, when it helps.',
    beginner: {
      what: 'Messages beside a box when an answer will not work, like "Enter a date in the past", so people can fix it.',
      analogy: 'Like a cashier spotting an expired coupon before you leave.',
      parts: [
        { name: 'Input field', what: 'The box itself; it gets an error style when invalid.' },
        { name: 'Error message', what: 'Specific text by the box saying what to change.' },
        { name: 'Error summary', what: 'A box at the top listing every problem as links.' },
        { name: 'Success message', what: 'A note confirming an answer works, like "Name available".' },
        { name: 'Pending indicator', what: 'Text or a spinner shown while the server checks.' },
      ],
    },
    variations: [
      { name: 'Validate on blur', what: 'Check a field when people leave it; clear the error once fixed.', bestFor: 'Most forms with format rules' },
      { name: 'Validate on submit with summary', what: 'Check on submit, then list problems at the top and at each field.', bestFor: 'Long, public or high-stakes forms' },
      { name: 'Validate while typing', what: 'Check each keystroke for inputs with strict, knowable formats.', bestFor: 'Card numbers, codes, character limits' },
      { name: 'Server-side async check', what: 'Ask the server after a pause; show checking, then the result.', bestFor: 'Unique names and availability checks' },
    ],
    useWhen: [
      'Check answers with formats or rules people get wrong',
      'Catch costly mistakes before a long form is sent',
      'Confirm a value is unique against existing records',
    ],
    avoidWhen: [
      'Flagging errors on every keystroke before people finish',
      'Marking empty required fields as soon as the form loads',
      'Showing only a red border without any message',
    ],
    a11y: [
      'Link each message with aria-describedby and set aria-invalid',
      'Move focus to the error summary after a failed submit',
      'Pair colour with an icon and text at 4.5:1',
      'Announce slow async results politely, not every keystroke',
    ],
    uiSdk: ['field', 'input', 'password-input', 'label', 'button', 'toast'],
    related: ['form-layout', 'inline-edit', 'csv-import', 'file-upload', 'inline-alert'],
    rules: ['error-prevention', 'microcopy-clarity', 'color-not-only', 'feedback-and-system-status', 'doherty-threshold', 'postels-law', 'error-recovery', 'selective-attention'],
    variants: [
      {
        id: 'govuk-error-summary',
        source: 'govuk',
        variation: 'Validate on submit with summary',
        name: 'Error summary and error message',
        summary: 'GOV.UK: on submit, a "There is a problem" box above the heading links to each error and receives focus; field messages repeat the wording.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, w: '66%', subject: true, children: [
            { t: 'button', label: 'Back', variant: 'link' },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Error summary', children: [
              { t: 'text', size: 'md', w: 40, label: 'There is a problem' },
              { t: 'button', label: 'Date of birth must be in the past', variant: 'link' },
              { t: 'button', label: 'Select your nationality', variant: 'link' },
            ] },
            { t: 'text', size: 'xl', w: 70, label: 'Your details' },
            { t: 'stack', gap: 1, note: 'Field group with error border', children: [
              { t: 'text', size: 'md', w: 30, label: 'Date of birth' },
              { t: 'text', size: 'sm', tone: 'muted', w: 50, label: 'For example, 27 3 1985' },
              { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'sm', tone: 'accent', w: 60, label: 'Error: Date of birth must be in the past' } ] },
              { t: 'row', gap: 2, note: 'Input field', children: [ { t: 'input', label: 'Day', placeholder: '27', w: '12%' }, { t: 'input', label: 'Month', placeholder: '3', w: '12%' }, { t: 'input', label: 'Year', placeholder: '2031', w: '18%' } ] },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'text', size: 'md', w: 30, label: 'Nationality' },
              { t: 'text', size: 'sm', tone: 'accent', w: 50, label: 'Error: Select your nationality' },
              { t: 'radio', label: 'British' },
              { t: 'radio', label: 'Irish' },
              { t: 'radio', label: 'Citizen of another country' },
            ] },
            { t: 'row', note: 'Action bar', children: [ { t: 'button', label: 'Continue', variant: 'primary' } ] },
          ],
        },
        anatomy: ['Error summary', 'Error message', 'Input field', 'Action bar'],
        do: [
          'Place the summary above the h1, below the back link',
          'Prefix the page title with "Error: "',
          'Match each field message to its summary link',
        ],
        dont: [
          'Point date errors anywhere but the first wrong part',
          'Show the summary without moving focus to it',
          'Word the field and summary messages differently',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/components/error-summary/',
      },
      {
        id: 'carbon-invalid-on-blur',
        source: 'carbon',
        variation: 'Validate on blur',
        name: 'Side panel form with blur validation',
        summary: 'Carbon: fields validate when focus leaves; server errors add an inline notification, and each message disappears once its rule is met.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', tone: 'inverse', pad: 1, gap: 2, align: 'center', note: 'UI shell header', children: [ { t: 'text', size: 'sm', w: 20, label: 'Cloud Console' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' } ] },
            { t: 'stack', gap: 2, pad: 3, children: [
              { t: 'text', size: 'lg', w: 25, label: 'API keys' },
              { t: 'table', cols: 4, rows: 6, header: ['Name', 'Created', 'Last used', 'Status'] },
            ] },
            { t: 'overlay', place: 'right', note: 'Side panel (more than five inputs)', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'panel', w: '420px', subject: true, children: [
                { t: 'text', size: 'lg', w: 50, label: 'Create API key' },
                { t: 'stack', frame: 'card', pad: 2, note: 'Inline notification', children: [ { t: 'text', size: 'sm', w: 90, label: 'Could not create key: the server rejected 1 field.' } ] },
                { t: 'stack', gap: 1, note: 'Input field', children: [
                  { t: 'input', label: 'Key name', placeholder: 'billing service prod' },
                  { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'xs', tone: 'accent', w: 90, label: 'Use 3 to 40 letters, numbers or dashes' } ] },
                ] },
                { t: 'input', label: 'Description (optional)', placeholder: 'Used by the nightly invoice job', multiline: true },
                { t: 'input', label: 'Expires', placeholder: '90 days', icon: 'chevron' },
                { t: 'input', label: 'Resource group', placeholder: 'finance-prod', icon: 'chevron' },
                { t: 'input', label: 'Allowed IPs', placeholder: '10.0.0.0/16' },
                { t: 'input', label: 'Owner email', placeholder: 'ops@northwind.io' },
                { t: 'row', gap: 0, note: 'Action bar', children: [ { t: 'button', label: 'Cancel', variant: 'secondary', w: '50%' }, { t: 'button', label: 'Create', variant: 'primary', w: '50%' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Inline notification', 'Input field', 'Error message', 'Action bar'],
        do: [
          'Validate on blur so errors show while context is fresh',
          'State the exact rule, such as the allowed length',
          'Disable the primary button after submit to stop repeats',
        ],
        dont: [
          'Disable submit on long forms where errors are off screen',
          'Keep a message showing after the value becomes valid',
          'Place form buttons above the fields',
        ],
        sourceUrl: 'https://carbondesignsystem.com/patterns/forms-pattern/',
      },
      {
        id: 'primer-validate-on-submit',
        source: 'primer',
        variation: 'Validate on submit with summary',
        name: 'Validation on submit',
        summary: 'Primer: validates on submit; three or more errors may get a focused Banner of links, otherwise focus jumps to the first invalid input.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, w: '70%', subject: true, children: [
            { t: 'text', size: 'lg', w: 40, label: 'Add webhook' },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Error summary', children: [
              { t: 'text', size: 'sm', w: 50, label: '3 fields need attention' },
              { t: 'button', label: 'Payload URL', variant: 'link' },
              { t: 'button', label: 'Secret', variant: 'link' },
              { t: 'button', label: 'Events', variant: 'link' },
            ] },
            { t: 'stack', gap: 1, note: 'Input field', children: [
              { t: 'input', label: 'Payload URL', placeholder: 'http://ci.northwind.internal/hook' },
              { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'xs', tone: 'accent', w: 70, label: 'Use an https:// URL that GitHub can reach' } ] },
            ] },
            { t: 'input', label: 'Content type', placeholder: 'application/json', icon: 'chevron' },
            { t: 'input', label: 'Secret', placeholder: '' },
            { t: 'text', size: 'xs', tone: 'accent', w: 50, label: 'Secret must be at least 12 characters' },
            { t: 'text', size: 'sm', w: 50, label: 'Which events should trigger this webhook?' },
            { t: 'radio', label: 'Just the push event' },
            { t: 'radio', label: 'Send me everything' },
            { t: 'radio', label: 'Let me select individual events' },
            { t: 'text', size: 'xs', tone: 'accent', w: 40, label: 'Choose at least one event' },
            { t: 'row', note: 'Action bar', children: [ { t: 'button', label: 'Add webhook', variant: 'primary' } ] },
          ],
        },
        anatomy: ['Error summary', 'Input field', 'Error message', 'Action bar'],
        do: [
          'Validate on submit by default so people move freely',
          'Switch a field to live checks only after it fails',
          'Show a loader when a check may exceed one second',
        ],
        dont: [
          'Disable the submit button to signal missing input',
          'Rely on browser-native validation bubbles',
          'Announce errors through live regions instead of moving focus',
        ],
        sourceUrl: 'https://primer.style/product/ui-patterns/forms',
      },
      {
        id: 'stripe-elements-live',
        source: 'stripe',
        variation: 'Validate while typing',
        name: 'Card Element input validation',
        summary: 'Stripe Elements: card fields validate as customers type; the page listens to change events and shows any error under the field.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', subject: true, children: [
            { t: 'input', label: 'Email', placeholder: 'dana@northwind.io' },
            { t: 'text', size: 'sm', w: 40, label: 'Card' },
            { t: 'row', gap: 0, frame: 'card', note: 'Input field', children: [
              { t: 'input', placeholder: '4242 4242 4242 4242', grow: true },
              { t: 'input', placeholder: '04 / 21', w: '20%' },
              { t: 'input', placeholder: 'CVC', w: '14%' },
              { t: 'input', placeholder: 'ZIP', w: '16%' },
            ] },
            { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'xs', tone: 'accent', w: 80, label: "Your card's expiration year is in the past." } ] },
            { t: 'input', label: 'Name on card', placeholder: 'Dana Whitfield' },
            { t: 'row', note: 'Action bar', children: [ { t: 'button', label: 'Pay $49.00', variant: 'primary', w: '100%' } ] },
          ],
        },
        anatomy: ['Input field', 'Error message', 'Action bar'],
        do: [
          'Listen for change events and show errors beside the field',
          'Clear the message as soon as the input becomes valid',
          'Recheck incomplete fields again on submit',
        ],
        dont: [
          'Show card errors in a toast far from the field',
          'Rebuild card number rules yourself',
          'Wipe typed card details when one part fails',
        ],
        sourceUrl: 'https://docs.stripe.com/js/element/input_validation',
      },
      {
        id: 'atlassian-async-check',
        source: 'atlassian',
        variation: 'Server-side async check',
        name: 'Form with field-level and async validation',
        summary: 'Atlassian Form: validate runs as values change; one example rejects a team name already in use, another shows "Checking..." during an async check.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', w: '480px', subject: true, children: [
            { t: 'text', size: 'lg', w: 40, label: 'Create a team' },
            { t: 'stack', gap: 1, note: 'Input field', children: [
              { t: 'input', label: 'Team name *', placeholder: 'Platform' },
              { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'xs', tone: 'accent', w: 60, label: 'This team name is already in use' } ] },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'input', label: 'Description', placeholder: 'Owns build pipelines and release tooling', multiline: true },
              { t: 'stack', note: 'Pending indicator', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Checking...' } ] },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'input', label: 'Slack channel', placeholder: '#team-platform-builds' },
              { t: 'stack', note: 'Success message', children: [ { t: 'text', size: 'xs', w: 40, label: 'Channel found' } ] },
            ] },
            { t: 'row', gap: 2, justify: 'end', note: 'Action bar', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Create', variant: 'primary' } ] },
          ],
        },
        anatomy: ['Input field', 'Error message', 'Pending indicator', 'Success message', 'Action bar'],
        do: [
          'Show a helper message while the async check runs',
          'Return submit errors keyed by field name',
          'Use a valid message only when it reassures',
        ],
        dont: [
          'Block typing while the server responds',
          'Leave the pending text after a result arrives',
          'Show only a generic error for a taken name',
        ],
        sourceUrl: 'https://atlassian.design/components/form/examples',
      },
      {
        id: 'github-repo-name-async',
        source: 'github',
        variation: 'Server-side async check',
        name: 'Repository name availability',
        summary: 'GitHub: the new repository name is checked against the chosen owner after typing pauses, and disallowed characters become hyphens.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'New repository' }] },
            { t: 'stack', gap: 2, pad: 3, children: [
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'lg', label: 'Create a new repository' },
                { t: 'text', size: 'sm', tone: 'muted', label: 'A repository holds all your project’s files and their history.' },
              ] },
              { t: 'row', gap: 1, align: 'start', subject: true, children: [
                { t: 'input', label: 'Owner', placeholder: 'northwind', icon: 'chevron', w: '30%' },
                { t: 'text', w: 5, size: 'lg', label: '/', tone: 'muted' },
                { t: 'stack', gap: 1, grow: true, children: [
                  { t: 'row', gap: 1, align: 'center', note: 'Input field', children: [{ t: 'input', label: 'Repository name *', placeholder: 'design-system', grow: true }, { t: 'stack', note: 'Pending indicator', children: [{ t: 'icon', size: 'sm' }] }] },
                  { t: 'stack', note: 'Error message', children: [{ t: 'text', size: 'xs', tone: 'accent', label: 'The repository design-system already exists on this account.' }] },
                  { t: 'stack', note: 'Requirement hints', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Only letters, numbers, ., - and _ are kept.' }] },
                ] },
              ] },
              { t: 'input', label: 'Description (optional)', placeholder: 'Tokens, components and docs for every Northwind app' },
              { t: 'stack', gap: 1, children: [
                { t: 'text', size: 'sm', label: 'Visibility' },
                { t: 'row', gap: 3, children: [{ t: 'radio', label: 'Public' }, { t: 'radio', on: true, label: 'Private' }] },
              ] },
              { t: 'divider' },
              { t: 'row', note: 'Action bar', children: [{ t: 'button', label: 'Create repository', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Input field', 'Pending indicator', 'Error message', 'Requirement hints', 'Action bar'],
        do: ['Check the name against the selected owner', 'Wait for typing to pause before asking the server', 'Show the cleaned-up name before creating'],
        dont: ['Enable Create while the check is pending', 'Reject spaces when they can become hyphens', 'Keep an old result after the owner changes'],
        sourceUrl: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // INLINE EDIT
  // ---------------------------------------------------------------------------
  {
    slug: 'inline-edit',
    name: 'Inline edit',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'crm', 'erp', 'dev-tools'],
    composedOf: ['inline-validation'],
    aliases: ['click to edit', 'edit in place', 'editable cell', 'in-place editing', 'editable field'],
    names: [
      { source: 'atlassian', name: 'Inline edit', url: 'https://atlassian.design/components/inline-edit/' },
    ],
    description: 'Change a single value where it is shown, without opening a separate form.',
    beginner: {
      what: 'A value, like a title or due date, that becomes a box when clicked; save it and it is text again.',
      analogy: 'Like fixing a word on a sticky note where it sits.',
      parts: [
        { name: 'Read view', what: 'The value shown as normal text when nobody edits it.' },
        { name: 'Edit control', what: 'The box or picker that replaces the text.' },
        { name: 'Confirm and cancel', what: 'Tick and cross buttons, or Enter and Escape.' },
        { name: 'Error message', what: 'Text explaining why a change could not be saved.' },
      ],
    },
    variations: [
      { name: 'Explicit confirm', what: 'Edit view shows tick and cross; nothing saves until confirmed.', bestFor: 'Shared records, costly mistakes' },
      { name: 'Auto-save on blur', what: 'Changes save automatically as you type or leave the field.', bestFor: 'Issue trackers and docs' },
      { name: 'Spreadsheet cell', what: 'Grid cells edit on Enter, with arrow keys moving between them.', bestFor: 'Bulk editing structured rows' },
      { name: 'Property panel', what: 'A side column of label-value pairs, each editable on click.', bestFor: 'Task and ticket detail views' },
    ],
    useWhen: [
      'Change one or two values often without a full form',
      'Keep surrounding context visible while choosing the new value',
      'Edit many table rows without opening each record',
    ],
    avoidWhen: [
      'Changing several values that must be valid together',
      'Showing edit hints to people without edit permission',
      'Triggering approvals or irreversible effects from a quick edit',
    ],
    a11y: [
      'Make the read view a button named with field and value',
      'Save on Enter, cancel on Escape, then return focus',
      'Announce save success or failure in a polite live region',
      'Use role="grid" with arrow-key navigation for cell editing',
    ],
    uiSdk: ['input', 'select', 'combobox', 'date-picker', 'popover', 'button', 'tooltip', 'toast'],
    related: ['form-layout', 'inline-validation', 'data-table', 'assignee-picker', 'property-panel', 'audit-log'],
    rules: ['optimistic-ui', 'undo-over-confirm', 'keyboard-first', 'focus-visible', 'feedback-and-system-status', 'doherty-threshold', 'flow'],
    variants: [
      {
        id: 'atlassian-inline-edit',
        source: 'atlassian',
        variation: 'Explicit confirm',
        name: 'Inline edit',
        summary: 'Atlassian: a read view swaps to an edit view with tick and cross buttons at its end; Return saves and Esc cancels.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 3, w: '460px', subject: true, children: [
            { t: 'stack', gap: 1, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Team' },
              { t: 'row', frame: 'panel', pad: 1, note: 'Read view', children: [ { t: 'text', size: 'sm', w: 60, label: 'Platform Reliability' } ] },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Sprint goal' },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'stack', grow: true, note: 'Edit control', children: [ { t: 'input', placeholder: 'Cut p95 checkout latency under 400 ms and close the Q4 hotfix backlog' } ] },
                { t: 'row', gap: 1, note: 'Confirm and cancel', children: [ { t: 'button', label: '✓', variant: 'icon' }, { t: 'button', label: '✕', variant: 'icon' } ] },
              ] },
              { t: 'stack', note: 'Error message', children: [ { t: 'text', size: 'xs', tone: 'accent', w: 60, label: 'Keep the goal under 80 characters' } ] },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Notes' },
              { t: 'input', placeholder: 'Rollback plan agreed with SRE; feature flag stays off until Friday', multiline: true },
              { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'Long text stays open on blur so work is not lost' },
            ] },
          ],
        },
        anatomy: ['Read view', 'Edit control', 'Confirm and cancel', 'Error message'],
        do: [
          'Keep read and edit views the same size and font',
          'Keep confirm and cancel visible unless they hide content',
          'Keep long text editors open when focus leaves',
        ],
        dont: [
          'Place inline edit inside a larger form',
          'Change text weight when switching to edit',
          'Rely on saving silently when focus moves away',
        ],
        sourceUrl: 'https://atlassian.design/components/inline-edit/usage',
      },
      {
        id: 'linear-issue-title-autosave',
        source: 'linear',
        variation: 'Auto-save on blur',
        name: 'Issue title and description',
        summary: 'Linear: click an issue title or description to edit inline; changes save automatically and description history can restore earlier versions.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Payments › PAY-2184' }, { t: 'spacer', grow: true }, { t: 'button', label: '•••', variant: 'icon' } ] },
              { t: 'stack', gap: 1, note: 'Edit control', children: [
                { t: 'text', size: 'xl', w: 80, label: 'Retry failed webhook deliveries with backoff' },
                { t: 'text', size: 'sm', lines: 3, label: 'Deliveries that return 5xx are dropped today. Retry up to 8 times over 24 hours and surface the attempt log on the endpoint page.' },
              ] },
              { t: 'list', rows: 3, leading: 'checkbox', lines: 1 },
              { t: 'divider' },
              { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Activity' },
              { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
              { t: 'input', placeholder: 'Leave a comment...', multiline: true },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '260px', frame: 'panel', note: 'Properties sidebar', children: [
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Status' }, { t: 'chip', label: 'In Progress' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Priority' }, { t: 'chip', label: 'High' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Assignee' }, { t: 'avatar', size: 'sm' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Labels' }, { t: 'chip', label: 'Bug' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Cycle' }, { t: 'text', size: 'xs', w: 30, label: 'Cycle 42' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Project' }, { t: 'text', size: 'xs', w: 40, label: 'Webhooks v2' } ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Issue menu anchored to the ••• button', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 1, w: '240px', note: 'Description history', children: [ { t: 'button', label: 'Show description history', variant: 'ghost' }, { t: 'button', label: 'Share issue', variant: 'ghost' } ] },
            ] },
          ],
        },
        anatomy: ['Edit control', 'Description history', 'Properties sidebar'],
        do: [
          'Let any workspace member fix a title or description',
          'Save edits continuously without an edit mode',
          'Offer description history so overwrites can be restored',
        ],
        dont: [
          "Let people edit other members' comments",
          'Hide editable text behind an Edit button',
          'Show a "Changes saved" banner on every keystroke',
        ],
        sourceUrl: 'https://linear.app/docs/editing-issues',
      },
      {
        id: 'airtable-grid-cell',
        source: 'airtable',
        variation: 'Spreadsheet cell',
        name: 'Grid view cell editing',
        summary: 'Airtable grid: Enter or F2 edits the selected cell, Space expands the record, Shift+Space expands the cell, and paste fills a selected range.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', frame: 'bar', pad: 1, gap: 2, align: 'center', note: 'View toolbar', children: [
              { t: 'button', label: 'Grid view', variant: 'ghost' }, { t: 'button', label: 'Hide fields', variant: 'ghost' }, { t: 'button', label: 'Filter', variant: 'ghost' }, { t: 'button', label: 'Group', variant: 'ghost' }, { t: 'button', label: 'Sort', variant: 'ghost' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Find in view', icon: 'search', w: '20%' },
            ] },
            { t: 'stack', note: 'Read view', children: [ { t: 'table', cols: 6, rows: 12, header: ['Campaign', 'Status', 'Owner', 'Launch date', 'Budget', 'Channel'], select: true } ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Single select dropdown anchored under the selected Status cell, opened with Enter', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '260px', note: 'Edit control', children: [
                { t: 'input', placeholder: 'Find an option', icon: 'search' },
                { t: 'chip', label: 'Planning' },
                { t: 'chip', label: 'In review', active: true },
                { t: 'chip', label: 'Live' },
                { t: 'chip', label: 'Paused' },
              ] },
            ] },
            { t: 'row', frame: 'bar', pad: 1, gap: 2, note: 'Expanded record', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 60, label: '412 records · Space expands record · Shift+Space expands cell' } ] },
          ],
        },
        anatomy: ['Read view', 'Edit control', 'Expanded record'],
        do: [
          'Start editing the selected cell on Enter or F2',
          'Let Space open the full record for long values',
          'Paste one value across a selected range',
        ],
        dont: [
          'Enter edit mode on a single click; select first',
          'Trap arrow keys inside a cell that is only selected',
          'Remove undo after a bulk paste',
        ],
        sourceUrl: 'https://support.airtable.com/articles/7980233311-airtable-keyboard-shortcuts',
      },
      {
        id: 'jira-detail-fields',
        source: 'jira',
        variation: 'Property panel',
        name: 'Work item context fields',
        summary: 'Jira: context fields run down the right in Pinned, Details and More fields groups; empty ones below a divider wait under More fields.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Description fields', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'CHK / CHK-731' },
              { t: 'text', size: 'xl', w: 80, label: 'Address autocomplete drops apartment numbers' },
              { t: 'text', size: 'sm', w: 20, label: 'Description' },
              { t: 'text', size: 'sm', lines: 3, label: 'When a suggestion is picked, the second address line is cleared. Seen on Safari 18 and Chrome 131 for UK postcodes.' },
              { t: 'text', size: 'sm', w: 20, label: 'Child work items' },
              { t: 'table', cols: 4, rows: 3, header: ['Key', 'Summary', 'Assignee', 'Status'] },
              { t: 'tabs', items: ['All', 'Comments', 'History', 'Work log'], active: 1 },
              { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '340px', frame: 'panel', note: 'Context fields', subject: true, children: [
              { t: 'row', gap: 2, children: [ { t: 'button', label: 'In Progress', variant: 'secondary' }, { t: 'button', label: 'Improve work item', variant: 'ghost' } ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Pinned fields', children: [ { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Story point estimate' }, { t: 'text', size: 'xs', w: 10, label: '3' } ] } ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'text', size: 'sm', w: 30, label: 'Details' },
                { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Assignee' }, { t: 'row', gap: 1, children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', w: 30, label: 'Priya Raman' } ] } ] },
                { t: 'stack', note: 'Edit control', children: [ { t: 'input', label: 'Priority', placeholder: 'High', icon: 'chevron' } ] },
                { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Labels' }, { t: 'chip', label: 'checkout' } ] },
                { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Sprint' }, { t: 'text', size: 'xs', w: 30, label: 'CHK Sprint 58' } ] },
              ] },
              { t: 'row', frame: 'card', pad: 2, justify: 'between', note: 'More fields', children: [ { t: 'text', size: 'sm', w: 40, label: 'More fields' }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Components, Fix versions' } ] },
            ] },
          ],
        },
        anatomy: ['Description fields', 'Context fields', 'Pinned fields', 'Edit control', 'More fields'],
        do: [
          'Let each person pin their most-used fields to the top',
          'Tuck empty secondary fields under More fields',
          'Move never-used fields to the Hidden fields section',
        ],
        dont: [
          'List every context field even when empty',
          'Put core description fields in the narrow side column',
          'Mix read-only and editable fields without a visual cue',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // DATE RANGE PICKER
  // ---------------------------------------------------------------------------
  {
    slug: 'date-range-picker',
    name: 'Date range picker',
    category: 'forms-input',
    level: 'component',
    domains: ['analytics', 'saas', 'enterprise', 'consumer', 'commerce', 'erp'],
    composedOf: [],
    aliases: ['date range', 'calendar range', 'start and end date', 'period selector', 'time range picker'],
    names: [
      { source: 'carbon', name: 'Date picker', url: 'https://carbondesignsystem.com/components/date-picker/usage/' },
      { source: 'material', name: 'Date pickers', url: 'https://m3.material.io/components/date-pickers/guidelines' },
      { source: 'shadcn', name: 'Date Picker', url: 'https://ui.shadcn.com/docs/components/date-picker' },
      { source: 'ant', name: 'RangePicker', url: 'https://ant.design/components/date-picker' },
    ],
    description: 'Pick a start and end date by typing, clicking a calendar, or choosing a preset.',
    beginner: {
      what: 'A control for choosing "from" and "to" dates, like a hotel stay or report period. The days between get highlighted.',
      analogy: 'Like circling arrival and departure days on a wall calendar.',
      parts: [
        { name: 'Trigger field', what: 'The box showing chosen dates; clicking it opens the picker.' },
        { name: 'Preset list', what: 'Quick choices like "Last 7 days".' },
        { name: 'Calendar grid', what: 'One or more months of days to click.' },
        { name: 'Range highlight', what: 'The band marking every day from start to end.' },
        { name: 'Typed inputs', what: 'Boxes for typing the start and end dates.' },
        { name: 'Confirm button', what: 'The Save or Apply button that sets the range.' },
      ],
    },
    variations: [
      { name: 'Two-month popover', what: 'Two months side by side under split start and end fields.', bestFor: 'Travel and booking' },
      { name: 'Presets plus calendar', what: 'Relative periods first, with a calendar for custom ranges.', bestFor: 'Analytics and reports' },
      { name: 'Typed range fields', what: 'Two labelled text fields, with a calendar as backup.', bestFor: 'Data entry and expert users' },
      { name: 'Full-screen sheet', what: 'A full-screen picker with months scrolling vertically.', bestFor: 'Phones' },
    ],
    useWhen: [
      'Choose both a start and an end date',
      'Scope report or dashboard data to a period',
      'Show availability or prices that depend on the range',
    ],
    avoidWhen: [
      'Needing only a single date',
      'Asking for well-known past dates like birthdays',
      'Choosing among a few fixed periods (use a select)',
    ],
    a11y: [
      'Use role="grid" with arrow keys for days and months',
      'Give each day a full name, like "Tuesday 14 January 2027"',
      'Announce the chosen range and its length',
      'Mark unavailable days with aria-disabled and a non-colour cue',
    ],
    uiSdk: ['date-picker', 'calendar', 'date-input', 'popover', 'listbox', 'button', 'drawer', 'tabs'],
    related: ['filters', 'dashboard', 'calendar-view', 'report-builder', 'form-layout'],
    rules: ['defaults-matter', 'recognition-over-recall', 'keyboard-first', 'target-size', 'error-prevention', 'teslers-law'],
    variants: [
      {
        id: 'airbnb-stay-dates',
        source: 'airbnb',
        variation: 'Two-month popover',
        name: 'Stay dates in the search bar',
        summary: "Airbnb: the search bar's check-in and check-out open a calendar with Dates and Flexible tabs, plus chips to widen dates by a few days.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'row', frame: 'card', pad: 1, gap: 2, align: 'center', note: 'Trigger field', children: [
              { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'xs', w: 30, label: 'Where' }, { t: 'text', size: 'sm', tone: 'muted', w: 60, label: 'Lisbon, Portugal' } ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'xs', w: 40, label: 'Check in' }, { t: 'text', size: 'sm', w: 40, label: 'Mar 12' } ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'xs', w: 40, label: 'Check out' }, { t: 'text', size: 'sm', w: 40, label: 'Mar 16' } ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'xs', w: 30, label: 'Who' }, { t: 'text', size: 'sm', tone: 'muted', w: 50, label: 'Add guests' } ] },
              { t: 'button', label: 'Search', variant: 'primary' },
            ] },
            { t: 'overlay', place: 'top', scrim: false, size: 'floating', note: 'Calendar popover anchored under the Check in and Check out segments', children: [
            { t: 'stack', gap: 2, frame: 'card', pad: 3, w: '80%', children: [
              { t: 'tabs', items: ['Dates', 'Months', 'Flexible'], active: 0, style: 'pill' },
              { t: 'grid', cols: 2, gap: 3, note: 'Calendar grid', children: [
                { t: 'stack', gap: 1, children: [ { t: 'text', size: 'sm', w: 40, label: 'March 2027' }, { t: 'table', cols: 7, rows: 5, header: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] } ] },
                { t: 'stack', gap: 1, children: [ { t: 'text', size: 'sm', w: 40, label: 'April 2027' }, { t: 'table', cols: 7, rows: 5, header: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] } ] },
              ] },
              { t: 'row', note: 'Range highlight', children: [ { t: 'text', size: 'sm', w: 50, label: 'Mar 12 to Mar 16 · 4 nights' } ] },
              { t: 'row', gap: 1, wrap: true, note: 'Flexibility chips', children: [
                { t: 'chip', label: 'Exact dates', active: true }, { t: 'chip', label: '± 1 day' }, { t: 'chip', label: '± 2 days' }, { t: 'chip', label: '± 3 days' }, { t: 'chip', label: '± 7 days' },
              ] },
            ] },
            ] },
          ],
        },
        anatomy: ['Trigger field', 'Calendar grid', 'Range highlight', 'Flexibility chips'],
        do: [
          'Split check-in and check-out into two labelled segments',
          'Offer ± day chips for people with loose plans',
          'Grey out nights that cannot be booked',
        ],
        dont: [
          'Force exact dates on people just browsing',
          'Hide the night count once a range is chosen',
          'Close the calendar before the end date is picked',
        ],
        sourceUrl: 'https://www.airbnb.com/help/article/252',
      },
      {
        id: 'mixpanel-date-presets',
        source: 'mixpanel',
        variation: 'Presets plus calendar',
        name: 'Report date range selector',
        summary: 'Mixpanel: the shared date selector defaults to 30D; Custom opens Fixed, Last, Since, Period to date and Previous period options.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'text', size: 'lg', w: 30, label: 'Signups by platform' },
              { t: 'spacer', grow: true },
              { t: 'row', note: 'Trigger field', children: [ { t: 'input', placeholder: '30D', icon: 'calendar', w: '120px' } ] },
              { t: 'button', label: 'Compare', variant: 'secondary' },
              { t: 'button', label: 'Save', variant: 'primary' },
            ] },
            { t: 'image', ratio: '16/5' },
            { t: 'table', cols: 4, rows: 4, header: ['Platform', 'Signups', 'vs. previous', 'Share'] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Date range popover anchored under the 30D selector', children: [
            { t: 'row', gap: 0, frame: 'card', w: '640px', subject: true, children: [
              { t: 'stack', gap: 0, pad: 1, w: '180px', note: 'Preset list', children: [
                { t: 'button', label: 'Custom', variant: 'ghost' }, { t: 'button', label: 'Today', variant: 'ghost' }, { t: 'button', label: 'Yesterday', variant: 'ghost' }, { t: 'button', label: 'Last 7 days', variant: 'ghost' }, { t: 'button', label: 'Last 30 days', variant: 'secondary' }, { t: 'button', label: 'Last 3 months', variant: 'ghost' }, { t: 'button', label: 'Last 6 months', variant: 'ghost' }, { t: 'button', label: 'Last 12 months', variant: 'ghost' },
              ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                { t: 'stack', note: 'Custom tabs', children: [ { t: 'tabs', items: ['Recently applied', 'Fixed', 'Last', 'Since', 'Period to date', 'Previous period'], active: 1 } ] },
                { t: 'row', gap: 2, note: 'Typed inputs', children: [ { t: 'input', label: 'Start', placeholder: 'Nov 1, 2026', grow: true }, { t: 'input', label: 'End', placeholder: 'Nov 30, 2026', grow: true } ] },
                { t: 'stack', note: 'Calendar grid', children: [ { t: 'table', cols: 7, rows: 5, header: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] } ] },
                { t: 'row', justify: 'between', align: 'center', children: [ { t: 'switch', on: false, label: 'Enable Time Ranges' }, { t: 'button', label: 'Apply', variant: 'primary' } ] },
              ] },
            ] },
            ] },
          ],
        },
        anatomy: ['Trigger field', 'Preset list', 'Custom tabs', 'Typed inputs', 'Calendar grid'],
        do: [
          'Default to a rolling window like the last 30 days',
          'Separate fixed, rolling and to-date ranges into tabs',
          'Show dates in the project time zone',
        ],
        dont: [
          'Make people click two dates for common periods',
          'Offer minute granularity where the range cannot use it',
          'Hide which time zone the range uses',
        ],
        sourceUrl: 'https://docs.mixpanel.com/docs/reports',
      },
      {
        id: 'carbon-range-inputs',
        source: 'carbon',
        variation: 'Typed range fields',
        name: 'Range date picker',
        summary: 'Carbon: start and end get separate labelled inputs with a format hint; the calendar opens on focus and closes once the end is picked.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, w: '520px', subject: true, children: [
            { t: 'row', gap: 2, note: 'Typed inputs', children: [
              { t: 'input', label: 'Start date (mm/dd/yyyy)', placeholder: '03/01/2027', icon: 'calendar', grow: true },
              { t: 'input', label: 'End date (mm/dd/yyyy)', placeholder: '03/14/2027', icon: 'calendar', grow: true },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Calendar menu anchored under the start date input; closes once the end date is picked', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '300px', note: 'Calendar grid', children: [
                { t: 'row', justify: 'between', align: 'center', children: [ { t: 'button', label: '‹', variant: 'icon' }, { t: 'text', size: 'sm', w: 40, label: 'March 2027' }, { t: 'button', label: '›', variant: 'icon' } ] },
                { t: 'table', cols: 7, rows: 5, header: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] },
                { t: 'row', note: 'Range highlight', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'Mar 1 to Mar 14 highlighted' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Typed inputs', 'Calendar grid', 'Range highlight'],
        do: [
          'Label the start and end inputs separately',
          'Show the date format beside the label, not just placeholder',
          'Set min and max dates to block impossible ranges',
        ],
        dont: [
          'Offer a calendar without typed entry',
          'Mark both inputs invalid when only one is wrong',
          'Use a calendar for memorable dates like birthdays',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/date-picker/usage/',
      },
      {
        id: 'material-fullscreen-range',
        source: 'material',
        variation: 'Full-screen sheet',
        name: 'Full-screen date range picker',
        summary: 'Material 3: on compact screens the range picker goes full screen; months scroll vertically, the span is highlighted, and a close icon and Save confirm.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', note: 'Top bar', children: [ { t: 'button', label: '✕', variant: 'icon' }, { t: 'row', note: 'Confirm button', children: [ { t: 'button', label: 'Save', variant: 'link' } ] } ] },
            { t: 'stack', gap: 0, note: 'Headline', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Select range' }, { t: 'text', size: 'xl', w: 70, label: 'Aug 17 – Aug 23' } ] },
            { t: 'divider' },
            { t: 'stack', gap: 2, note: 'Calendar grid', children: [
              { t: 'text', size: 'sm', w: 40, label: 'August 2026' },
              { t: 'table', cols: 7, rows: 5, header: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] },
              { t: 'row', note: 'Range highlight', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'Aug 17 to 23 joined by a soft band' } ] },
              { t: 'text', size: 'sm', w: 40, label: 'September 2026' },
              { t: 'table', cols: 7, rows: 5, header: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] },
            ] },
          ],
        },
        anatomy: ['Headline', 'Calendar grid', 'Range highlight', 'Confirm button'],
        do: [
          'Use the full-screen picker on phones for bigger touch targets',
          'Scroll months vertically when picking a range',
          'Let people switch to typed input with the edit icon',
        ],
        dont: [
          'Use a modal calendar for distant dates like birthdays',
          'Scale the date picker up for large screens',
          'Style today and the selected range the same way',
        ],
        sourceUrl: 'https://m3.material.io/components/date-pickers/guidelines',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // FILE UPLOAD
  // ---------------------------------------------------------------------------
  {
    slug: 'file-upload',
    name: 'File upload',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'enterprise', 'erp', 'public-services', 'consumer', 'commerce'],
    composedOf: ['upload-progress', 'inline-validation'],
    aliases: ['file uploader', 'drag and drop upload', 'dropzone', 'attachments', 'upload files'],
    names: [
      { source: 'govuk', name: 'File upload', url: 'https://design-system.service.gov.uk/components/file-upload/' },
      { source: 'carbon', name: 'File uploader', url: 'https://carbondesignsystem.com/components/file-uploader/usage/' },
      { source: 'ant', name: 'Upload', url: 'https://ant.design/components/upload' },
    ],
    description: 'Let people add files by browsing or dragging, then show progress and errors per file.',
    beginner: {
      what: 'A place to add files from your device, by clicking a button or dragging onto a box, with status for each file.',
      analogy: 'Like handing documents over a counter to be checked.',
      parts: [
        { name: 'Drop zone', what: 'A box you can drag files onto.' },
        { name: 'Browse button', what: "A button that opens your device's file chooser." },
        { name: 'Constraints hint', what: 'Text naming allowed file types and sizes.' },
        { name: 'File list', what: 'Rows showing each added file and its status.' },
        { name: 'Progress bar', what: 'A bar per file showing how much has been sent.' },
        { name: 'File error', what: 'A message on one failed file, with remove or retry.' },
      ],
    },
    variations: [
      { name: 'Drop zone with list', what: 'A large drop area with a list of files and per-file status.', bestFor: 'Many files, document-heavy work' },
      { name: 'Button-only field', what: 'A plain form field with a Choose file button.', bestFor: 'One required document in a form' },
      { name: 'Attachments panel', what: 'Files attached to a record or comment, shown as removable items.', bestFor: 'Tickets, tasks and CRM records' },
      { name: 'Upload menu', what: 'An Upload button offering files, a folder, or another cloud.', bestFor: 'File storage and document libraries' },
    ],
    useWhen: [
      'Collect documents, images or data files',
      'Attach evidence like receipts or screenshots to a record',
      'Store files people will find and share later',
    ],
    avoidWhen: [
      'Asking for scans of data people could type',
      'Importing rows that need column mapping (use CSV import)',
      'Offering drag and drop as the only way in',
    ],
    a11y: [
      'Provide a real file input; treat drag and drop as extra',
      "Announce each file's status change in a polite live region",
      'Label each progress bar with its file name',
      'Name remove and retry buttons with the file name',
    ],
    uiSdk: ['file-input', 'button', 'progress', 'field', 'toast', 'menu'],
    related: ['csv-import', 'form-layout', 'upload-progress', 'inline-validation', 'comments-mentions'],
    rules: ['feedback-and-system-status', 'error-prevention', 'microcopy-clarity', 'target-size', 'color-not-only', 'goal-gradient'],
    variants: [
      {
        id: 'govuk-file-upload',
        source: 'govuk',
        variation: 'Button-only field',
        name: 'File upload',
        summary: 'GOV.UK: a labelled field with a "Choose file" button and "No file chosen" text; an opt-in version adds a larger, always-visible drop zone.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'button', label: 'Back', variant: 'link' },
            { t: 'text', size: 'sm', tone: 'muted', w: 50, label: 'Proof of address' },
            { t: 'text', size: 'xl', w: 90, label: 'Upload a recent bank statement' },
            { t: 'stack', note: 'Constraints hint', children: [ { t: 'text', size: 'sm', tone: 'muted', w: 90, label: 'Your file must be a PDF or JPG and smaller than 10MB' } ] },
            { t: 'stack', note: 'File error', children: [ { t: 'text', size: 'sm', tone: 'accent', w: 90, label: 'Error: The selected file must be smaller than 10MB' } ] },
            { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 2, note: 'Browse button', children: [ { t: 'button', label: 'Choose file', variant: 'secondary' }, { t: 'text', size: 'sm', tone: 'muted', w: 40, label: 'No file chosen' } ] },
            { t: 'button', label: 'Continue', variant: 'primary', w: '50%' },
          ],
        },
        anatomy: ['Constraints hint', 'File error', 'Browse button'],
        do: [
          'Ask for uploads only when the service truly needs them',
          'Let people reuse a file uploaded earlier in the journey',
          'Name the broken rule in errors, like size or type',
        ],
        dont: [
          'Make dragging the only way to add a file',
          'Write long custom text on the choose button',
          'Accept empty files without telling people',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/components/file-upload/',
      },
      {
        id: 'ant-dragger-upload',
        source: 'ant',
        variation: 'Drop zone with list',
        name: 'Dragger upload',
        summary: 'Ant Design: Upload.Dragger makes one area both clickable and droppable; each file row shows an uploading, done, error or removed status.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, w: '560px', subject: true, children: [
            { t: 'stack', gap: 1, frame: 'card', pad: 4, align: 'center', note: 'Drop zone', children: [
              { t: 'icon', size: 'md' },
              { t: 'text', size: 'md', w: 80, label: 'Drop invoices here, or click to browse' },
              { t: 'stack', note: 'Constraints hint', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'PDF or XLSX, up to 20 MB each' } ] },
            ] },
            { t: 'stack', gap: 1, note: 'File list', children: [
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Q3-vendor-invoices.pdf' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Remove', variant: 'icon' } ] },
              { t: 'stack', gap: 0, note: 'Progress bar', children: [ { t: 'row', gap: 2, children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'supplier-contracts-2027.xlsx' } ] }, { t: 'progress', value: 62 } ] },
              { t: 'row', gap: 2, align: 'center', note: 'File error', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', tone: 'accent', w: 50, label: 'scan-0412.pdf' }, { t: 'badge', label: 'Upload error' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Remove', variant: 'icon' } ] },
            ] },
          ],
        },
        anatomy: ['Drop zone', 'Constraints hint', 'File list', 'Progress bar', 'File error'],
        do: [
          'Use beforeUpload to reject wrong file types early',
          'Set maxCount; at 1, a new file replaces the old',
          'Pick a picture list type when previews help',
        ],
        dont: [
          'Drop failed files silently from the list',
          'Make the area drag-only; clicking must open a picker',
          'Send large batches without per-file progress',
        ],
        sourceUrl: 'https://ant.design/components/upload',
      },
      {
        id: 'zendesk-ticket-attachments',
        source: 'zendesk',
        variation: 'Attachments panel',
        name: 'Comment attachments',
        summary: 'Zendesk: agents attach files from the paperclip in the composer to a Public reply or Internal note; files go out with that comment.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 2, w: '260px', frame: 'panel', note: 'Ticket fields', children: [
              { t: 'input', label: 'Requester', placeholder: 'Lena Fischer', icon: 'search' },
              { t: 'input', label: 'Assignee', placeholder: 'Billing / Omar Haddad', icon: 'chevron' },
              { t: 'input', label: 'Type', placeholder: 'Problem', icon: 'chevron' },
              { t: 'input', label: 'Priority', placeholder: 'High', icon: 'chevron' },
              { t: 'input', label: 'Tags', placeholder: 'refund invoice' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', size: 'lg', w: 60, label: 'Charged twice for the December invoice' },
              { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Composer', subject: true, children: [
                { t: 'tabs', items: ['Public reply', 'Internal note'], active: 0 },
                { t: 'input', placeholder: 'Hi Lena, I have refunded the duplicate charge. Receipt attached.', multiline: true },
                { t: 'row', gap: 1, wrap: true, note: 'Attached files', children: [ { t: 'chip', label: 'refund-receipt.pdf', removable: true }, { t: 'chip', label: 'invoice-INV-20931.pdf', removable: true } ] },
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'row', note: 'Browse button', children: [ { t: 'button', label: 'Attach', variant: 'icon' } ] },
                  { t: 'button', label: 'Macro', variant: 'ghost' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Submit as Solved', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Composer', 'Browse button', 'Attached files'],
        do: [
          'Attach files from the composer where the reply is written',
          'Allow attachments on internal notes as well as replies',
          'Let permitted agents redact harmful attachments later',
        ],
        dont: [
          'Send internal-note attachments to end users',
          'Expose linked attachments publicly when secure downloads matter',
          'Hide which comment a file belongs to',
        ],
        sourceUrl: 'https://support.zendesk.com/hc/en-us/articles/4408835822618-Adding-attachments-to-ticket-comments',
      },
      {
        id: 'dropbox-upload-menu',
        source: 'dropbox',
        variation: 'Upload menu',
        name: 'Upload button menu',
        summary: 'Dropbox: an Upload button under the search bar offers File, Folder, or import from Google Drive and OneDrive; web uploads go up to 350 GB.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', note: 'Folder sidebar', children: [
              { t: 'button', label: 'All files', variant: 'secondary' }, { t: 'button', label: 'Photos', variant: 'ghost' }, { t: 'button', label: 'Shared', variant: 'ghost' }, { t: 'button', label: 'File requests', variant: 'ghost' }, { t: 'button', label: 'Deleted files', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'input', placeholder: 'Search', icon: 'search', w: '60%' },
              { t: 'row', gap: 2, note: 'Browse button', children: [ { t: 'button', label: 'Upload', variant: 'primary' }, { t: 'button', label: 'Create', variant: 'secondary' }, { t: 'button', label: 'Get signatures', variant: 'secondary' } ] },
              { t: 'text', size: 'md', w: 30, label: 'Client projects' },
              { t: 'stack', note: 'File list', children: [ { t: 'table', cols: 3, rows: 8, header: ['Name', 'Who can access', 'Modified'], select: true } ] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Upload menu anchored under the Upload button', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '280px', note: 'Upload menu', subject: true, children: [
                { t: 'button', label: 'File', variant: 'ghost' }, { t: 'button', label: 'Folder', variant: 'ghost' }, { t: 'button', label: 'Import from Google Drive', variant: 'ghost' }, { t: 'button', label: 'Import from Microsoft OneDrive', variant: 'ghost' },
              ] },
            ] },
          ],
        },
        anatomy: ['Browse button', 'Upload menu', 'File list'],
        do: [
          'Upload into the folder people are currently viewing',
          'Offer folder upload, not just single files',
          'Offer imports from other cloud drives',
        ],
        dont: [
          'Hide size limits until an upload fails',
          'Force a desktop app for normal-size files',
          'Drop uploads into a location people did not choose',
        ],
        sourceUrl: 'https://help.dropbox.com/create-upload/add-files',
      },
      {
        id: 'clickup-task-attachments',
        source: 'clickup',
        variation: 'Attachments panel',
        name: 'Task attachments',
        summary: 'ClickUp: a task’s Attachments section takes files dropped on the task or uploaded, shows them as preview tiles, and downloads all as a zip.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 60, size: 'xl', label: 'Maya Okafor – Senior designer' },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'INTERVIEW', tone: 'accent' }, { t: 'avatar', size: 'sm' }, { t: 'text', w: 20, size: 'sm', label: 'Dec 2 → Dec 12' }] },
              { t: 'text', lines: 2, size: 'sm' },
              { t: 'stack', gap: 2, subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'text', w: 25, size: 'sm', label: '▾ Attachments 3' }, { t: 'spacer', grow: true },
                  { t: 'button', variant: 'icon', label: 'Download all' },
                  { t: 'row', gap: 0, note: 'Attach file', children: [{ t: 'button', variant: 'secondary', label: 'Upload' }] },
                ] },
                { t: 'grid', cols: 3, gap: 2, children: [
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Attachment tile', children: [{ t: 'image', ratio: '4/3' }, { t: 'text', w: 90, size: 'xs', label: 'portfolio-2026.pdf' }, { t: 'text', w: 50, size: 'xs', label: 'Dec 3', tone: 'muted' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '4/3' }, { t: 'text', w: 90, size: 'xs', label: 'case-study.png' }, { t: 'text', w: 50, size: 'xs', label: 'Dec 3', tone: 'muted' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '4/3' }, { t: 'text', w: 90, size: 'xs', label: 'panel-notes.docx' }, { t: 'text', w: 50, size: 'xs', label: 'Dec 9', tone: 'muted' }] },
                ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', align: 'center', note: 'Drop zone', children: [{ t: 'icon', size: 'md' }, { t: 'text', w: 50, size: 'sm', label: 'Drop files here to attach', tone: 'muted' }] },
              ] },
            ] },
            { t: 'stack', gap: 1, pad: 2, w: '30%', frame: 'panel', note: 'comments column', children: [
              { t: 'text', w: 30, size: 'sm', label: 'Comments' },
              { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Write a comment…' },
            ] },
          ],
        },
        anatomy: ['Attach file', 'Drop zone', 'Attachment tile', 'Download all'],
        do: ['Accept files dropped anywhere on the task’s left side', 'Show comment attachments in the same section too', 'Preview files in place before downloading', 'Offer a download-all zip for the whole set'],
        dont: ['Delete attachments without saying they can’t be restored', 'Hide the size limit until an upload fails', 'Split comment files and task files into separate places'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309666546199-Add-attachments-to-tasks',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // ASSIGNEE PICKER
  // ---------------------------------------------------------------------------
  {
    slug: 'assignee-picker',
    name: 'Assignee picker',
    category: 'forms-input',
    level: 'component',
    domains: ['project-management', 'saas', 'enterprise', 'crm', 'dev-tools'],
    composedOf: ['avatar-group'],
    aliases: ['people picker', 'user picker', 'assign to', 'owner field', 'member select', 'assign task'],
    names: [
      { source: 'fluent', name: 'TagPicker', url: 'https://fluent2.microsoft.design/components/web/react/core/tagpicker/usage' },
    ],
    description: 'Choose who owns a piece of work, with search, avatars and shortcuts.',
    beginner: {
      what: 'A small search menu listing teammates with their faces, so you can pick who is responsible for something.',
      analogy: "Like writing a mechanic's name on a repair ticket.",
      parts: [
        { name: 'Assignee trigger', what: 'The avatar or "Unassigned" text you click to change owner.' },
        { name: 'Search box', what: 'Where you type a name or username.' },
        { name: 'Person row', what: 'One person: avatar, name, sometimes email.' },
        { name: 'Selected state', what: 'A tick or chip showing who is assigned.' },
        { name: 'Assign to me', what: 'A shortcut to take the work yourself.' },
      ],
    },
    variations: [
      { name: 'Single-select popover', what: 'One owner per item, picked from a searchable list.', bestFor: 'Trackers wanting one clear owner' },
      { name: 'Multi-assignee', what: 'Several owners per item, shown as stacked avatars.', bestFor: 'Shared tasks and pull requests' },
      { name: 'Field with tokens', what: 'A form field turning each chosen person into a removable chip.', bestFor: 'Forms, approvals, reviewer lists' },
      { name: 'Keyboard command', what: 'Assign with a single key or a command menu.', bestFor: 'Power users triaging many items' },
    ],
    useWhen: [
      'Give each work item a responsible owner',
      'Hand off or reassign quickly from lists and boards',
      'Search directories too large for a plain dropdown',
    ],
    avoidWhen: [
      'Assigning automatically where people should not override',
      'Choosing between only two or three people',
      'Exposing people the viewer is not allowed to see',
    ],
    a11y: [
      'Use a combobox with listbox; Escape closes and restores focus',
      'Pair every avatar with a visible or accessible name',
      'Name chip remove buttons, like "Remove Mei Chen"',
      'Label deactivated users in text, not only grey styling',
    ],
    uiSdk: ['combobox', 'popover', 'listbox', 'avatar', 'token-input', 'command', 'async-options', 'shortcuts'],
    related: ['avatar-group', 'inline-edit', 'bulk-actions', 'command-palette', 'mentions-autocomplete', 'invite-members'],
    rules: ['recognition-over-recall', 'defaults-matter', 'keyboard-first', 'hicks-law', 'doherty-threshold', 'teslers-law'],
    variants: [
      {
        id: 'linear-assignee-menu',
        source: 'linear',
        variation: 'Keyboard command',
        name: 'Assign with A',
        summary: 'Linear: press A on a focused issue to open the assignee menu, I to assign yourself; one assignee per issue, plus an optional agent delegate.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 1, gap: 2, children: [ { t: 'text', size: 'sm', w: 20, label: 'Payments' }, { t: 'tabs', items: ['All issues', 'Active', 'Backlog'], active: 1, style: 'pill' } ] },
            { t: 'row', pad: 1, gap: 2, align: 'center', frame: 'panel', note: 'Assignee trigger', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 10, label: 'PAY-2184' }, { t: 'text', size: 'sm', w: 50, label: 'Retry failed webhook deliveries' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' } ] },
            { t: 'list', rows: 9, leading: 'icon', trailing: 'none', lines: 1 },
            { t: 'overlay', place: 'center', scrim: false, size: 'floating', note: 'Assignee menu opened with A on the hovered issue; the list stays visible behind it', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '340px', subject: true, children: [
                { t: 'stack', note: 'Search box', children: [ { t: 'input', placeholder: 'Assign to...' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'No assignee' } ] },
                { t: 'row', gap: 2, align: 'center', note: 'Selected state', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Maya Okafor' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', w: 10, label: '✓' } ] },
                { t: 'row', gap: 2, align: 'center', note: 'Person row', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Tomás Ruiz' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Hana Sato' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Delegate to agent' } ] },
                { t: 'row', note: 'Assign to me', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'Press I to assign to yourself' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Assignee trigger', 'Search box', 'Selected state', 'Person row', 'Assign to me'],
        do: [
          'Give assign and assign-to-me their own single-key shortcuts',
          'Reassign many issues by multi-selecting, then using one menu',
          'Include "No assignee" to clear ownership',
        ],
        dont: [
          'Allow several human assignees when ownership must be clear',
          'List people outside a private team',
          'Offer suspended users as assignees',
        ],
        sourceUrl: 'https://linear.app/docs/assigning-issues',
      },
      {
        id: 'jira-assignee-field',
        source: 'jira',
        variation: 'Single-select popover',
        name: 'Assignee field',
        summary: 'Jira: the Assignee field in the work item view opens a searchable people list, with an "Assign to me" shortcut for unassigned items.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'IT Help / ITH-4471' },
              { t: 'text', size: 'xl', w: 80, label: 'VPN drops every 20 minutes on hotel Wi-Fi' },
              { t: 'text', size: 'sm', lines: 3, label: 'Reported by 3 people in Sales since the client update on Monday. Logs attached.' },
              { t: 'tabs', items: ['All', 'Comments', 'History'], active: 1 },
              { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '340px', frame: 'panel', children: [
              { t: 'button', label: 'Waiting for support', variant: 'secondary' },
              { t: 'text', size: 'sm', w: 30, label: 'Details' },
              { t: 'row', gap: 2, align: 'center', note: 'Assignee trigger', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Assignee' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', w: 30, label: 'Unassigned' } ] },
              { t: 'row', note: 'Assign to me', children: [ { t: 'button', label: 'Assign to me', variant: 'link' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Reporter' }, { t: 'text', size: 'xs', w: 30, label: 'Lena Fischer' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Request type' }, { t: 'text', size: 'xs', w: 40, label: 'Get IT help' } ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'People list anchored under the Assignee field', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '300px', note: 'People list', subject: true, children: [
                { t: 'stack', note: 'Search box', children: [ { t: 'input', placeholder: 'Search', icon: 'search' } ] },
                { t: 'row', gap: 2, align: 'center', note: 'Person row', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Omar Haddad' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Grace Liu' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Unassigned' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Assignee trigger', 'Assign to me', 'Search box', 'Person row'],
        do: [
          'Keep "Assign to me" one click from an unassigned field',
          'Show avatar and full name for each person',
          'Let queue agents claim work straight from the field',
        ],
        dont: [
          'Show "Assign to me" to people who cannot be assignees',
          'Hide who currently owns the item',
          'Make people type exact usernames to find someone',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-service-management-cloud/docs/assign-yourself-to-a-customers-request/',
      },
      {
        id: 'clickup-multi-assignees',
        source: 'clickup',
        variation: 'Multi-assignee',
        name: 'Assignees and Teams',
        summary: 'ClickUp: the people icon assigns one person, several people or a Team; several assignees need the Multiple Assignees ClickApp turned on.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'lg', w: 30, label: 'Q1 Website Refresh' }, { t: 'tabs', items: ['List', 'Board', 'Calendar', 'Gantt'], active: 0 } ] },
            { t: 'table', cols: 5, rows: 8, header: ['Name', 'Assignee', 'Due date', 'Priority', 'Status'], select: true },
            { t: 'row', gap: 1, align: 'center', note: 'Assignee trigger', children: [ { t: 'text', size: 'sm', w: 30, label: 'Homepage hero copy' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'button', label: '+', variant: 'icon' } ] },
            { t: 'overlay', place: 'bottom-left', scrim: false, size: 'floating', note: 'People menu anchored to the people icon in the task row', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '300px', subject: true, children: [
                { t: 'stack', note: 'Search box', children: [ { t: 'input', placeholder: 'Search or enter email...', icon: 'search' } ] },
                { t: 'row', gap: 1, wrap: true, note: 'Selected state', children: [ { t: 'chip', label: 'Ana Costa', removable: true }, { t: 'chip', label: 'Leo Brandt', removable: true }, { t: 'chip', label: 'Me', removable: true } ] },
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'People' },
                { t: 'row', gap: 2, align: 'center', note: 'Person row', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Ravi Menon' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Sofia Lindqvist' } ] },
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Teams' },
                { t: 'row', gap: 2, align: 'center', note: 'Teams', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Brand Design (6)' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Assignee trigger', 'Search box', 'Selected state', 'Person row', 'Teams'],
        do: [
          'Let admins turn multiple assignees on or off',
          'Offer Teams so a whole group can be assigned',
          'Allow assigning from list, board, calendar and bulk actions',
        ],
        dont: [
          'Strip existing assignees when multi-assign is switched off',
          'Show one avatar when several people are assigned',
          'Bury team assignment on a separate screen',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309784302359-Assign-tasks',
      },
      {
        id: 'fluent-people-picker',
        source: 'fluent',
        variation: 'Field with tokens',
        name: 'Tag picker for people',
        summary: 'Fluent 2 TagPicker: typing filters options with the closest match active, Enter adds it as a tag, and Backspace removes the last tag.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 1, pad: 3, w: '480px', subject: true, children: [
            { t: 'text', size: 'sm', w: 30, label: 'Reviewers' },
            { t: 'row', gap: 1, wrap: true, align: 'center', frame: 'card', pad: 1, note: 'Tag field', children: [
              { t: 'chip', label: 'Mei Chen', removable: true },
              { t: 'chip', label: 'Arjun Patel', removable: true },
              { t: 'stack', grow: true, note: 'Search box', children: [ { t: 'input', placeholder: 'da' } ] },
              { t: 'row', note: 'Secondary action', children: [ { t: 'button', label: 'Clear all', variant: 'ghost' } ] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Dropdown of matches anchored under the tag field', children: [
            { t: 'stack', gap: 1, frame: 'card', pad: 1, w: '420px', children: [
              { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 1, note: 'Person row', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 50, label: 'Dana Whitfield' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Finance · Seattle' } ] } ] },
              { t: 'row', gap: 2, align: 'center', pad: 1, children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 50, label: 'Daniel Okoro' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Legal · London' } ] } ] },
              { t: 'row', gap: 2, align: 'center', pad: 1, children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 50, label: 'Dalia Haddad' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Procurement · Dubai' } ] } ] },
            ] },
            ] },
          ],
        },
        anatomy: ['Tag field', 'Search box', 'Secondary action', 'Person row'],
        do: [
          'Give the input an aria-label and explain Backspace removal',
          'Let tags wrap and grow the field height',
          'Add a Clear all action for long selections',
        ],
        dont: [
          'Truncate names so far that people look alike',
          'Require arrow keys before Enter picks the top match',
          'Show chosen people only inside the dropdown',
        ],
        sourceUrl: 'https://fluent2.microsoft.design/components/web/react/core/tagpicker/usage',
      },
      {
        id: 'github-assignees',
        source: 'github',
        variation: 'Multi-assignee',
        name: 'Issue assignees',
        summary: 'GitHub: the Assignees menu in the issue sidebar searches by username and allows up to ten people, including Copilot on supported repos.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', size: 'xl', w: 80, label: 'Flaky test: checkout_spec times out on CI #4821' },
              { t: 'row', gap: 1, children: [ { t: 'badge', label: 'Open' }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'opened 2 days ago · 6 comments' } ] },
              { t: 'list', rows: 4, leading: 'avatar', lines: 2 },
              { t: 'input', placeholder: 'Add a comment', multiline: true },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '320px', children: [
              { t: 'row', justify: 'between', note: 'Assignee trigger', children: [ { t: 'text', size: 'sm', w: 40, label: 'Assignees' }, { t: 'button', label: '⚙', variant: 'icon' } ] },
              { t: 'row', note: 'Assign to me', children: [ { t: 'button', label: 'Assign yourself', variant: 'link' } ] },
              { t: 'text', size: 'sm', w: 30, label: 'Labels' },
              { t: 'row', gap: 1, children: [ { t: 'chip', label: 'flaky-test' }, { t: 'chip', label: 'ci' } ] },
              { t: 'text', size: 'sm', w: 30, label: 'Projects' },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Assignees menu anchored under the Assignees gear', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '300px', note: 'Assignees menu', subject: true, children: [
                { t: 'stack', note: 'Search box', children: [ { t: 'input', placeholder: 'Type or choose a user', icon: 'search' } ] },
                { t: 'row', gap: 2, align: 'center', note: 'Selected state', children: [ { t: 'checkbox', on: true }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'mchen' } ] },
                { t: 'row', gap: 2, align: 'center', note: 'Person row', children: [ { t: 'checkbox', on: false }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'apatel' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox', on: false }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Copilot' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Assignee trigger', 'Search box', 'Selected state', 'Person row', 'Assign to me'],
        do: [
          'Limit assignees to people with access or who commented',
          'Allow bulk assignment from the issue list',
          'Cap assignees (GitHub allows ten) to keep ownership readable',
        ],
        dont: [
          'Let anyone without write access assign issues',
          'Treat assigning Copilot like assigning a person',
          'Hide the cap until someone hits it',
        ],
        sourceUrl: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/assigning-issues-and-pull-requests-to-other-github-users',
      },
    ],
  },
  // ---------------------------------------------------------------------------
  // FORM BUILDER
  // ---------------------------------------------------------------------------
  {
    slug: 'form-builder',
    name: 'Form builder',
    category: 'forms-input',
    level: 'screen',
    domains: ['saas', 'project-management', 'crm', 'consumer'],
    composedOf: ['form-layout', 'tabs', 'file-upload', 'custom-fields'],
    aliases: ['form editor', 'survey builder', 'intake form', 'form designer', 'questionnaire builder'],
    names: [
      { source: 'clickup', name: 'Form view', url: 'https://help.clickup.com/hc/en-us/articles/6310233090711-Intro-to-Forms-and-Form-view' },
      { source: 'google-workspace', name: 'Google Forms', url: 'https://support.google.com/docs/answer/2839737' },
      { source: 'airtable', name: 'Form builder', url: 'https://support.airtable.com/articles/9431794285-building-and-sharing-forms-in-airtable' },
    ],
    description: 'An editor where you assemble a form, then publish a link for others.',
    beginner: {
      what: 'A screen where you build a form by adding questions, choosing which ones are required, and then sharing a link people fill in.',
      analogy: 'Like laying out a paper sign-up sheet before photocopying it.',
      parts: [
        { name: 'Builder tabs', what: 'Switch between building, settings, preview or responses.' },
        { name: 'Publish button', what: 'Makes the form live and gives you its link.' },
        { name: 'Form canvas', what: 'The form shown almost as people will see it.' },
        { name: 'Field block', what: 'One question with its label and answer box.' },
        { name: 'Required toggle', what: 'Marks a question people must answer.' },
        { name: 'Field settings panel', what: 'Options for the selected question, shown on the side.' },
        { name: 'File drop zone', what: 'A question where people attach files.' },
      ],
    },
    variations: [
      { name: 'Form canvas builder', what: 'Edit the form as respondents see it, with a side settings panel.', bestFor: 'Branded intake and request forms' },
      { name: 'Question card list', what: 'Each question is a card; the selected card shows its options.', bestFor: 'Surveys, quizzes and quick polls' },
    ],
    useWhen: [
      'Collect structured requests from people outside the team',
      'Turn each submission into a record or task automatically',
      'Let non-technical people change questions without a developer',
    ],
    avoidWhen: [
      'Avoid it for one-off questions a short message answers',
      'Skip it when answers need back-and-forth discussion',
      'Avoid a builder when the form is fixed in code',
    ],
    a11y: [
      'Reorder questions with keyboard commands, not only dragging',
      'Give every built question a real label and required state',
      'Announce added, moved and removed questions to screen readers',
      'Preview the form with keyboard and screen reader before publishing',
    ],
    uiSdk: ['tabs', 'input', 'textarea', 'select', 'switch', 'file-input', 'button', 'menu'],
    related: ['form-layout', 'file-upload', 'custom-fields', 'inline-validation', 'stepper-wizard'],
    rules: ['recognition-over-recall', 'defaults-matter', 'progressive-disclosure', 'one-primary-action', 'proximity'],
    variants: [
      {
        id: 'clickup-form-builder',
        source: 'clickup',
        variation: 'Form canvas builder',
        name: 'Form view builder',
        summary: 'ClickUp: Build, Settings and Preview tabs sit beside Publish; a page rail flanks a canvas of two-column fields and a file upload question.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Candidate application' }, { t: 'text', w: 12, size: 'xs', label: '0 responses', tone: 'muted' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, note: 'Builder tabs', children: [{ t: 'tabs', items: ['Build', 'Settings', 'Preview'], active: 0, style: 'pill' }] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, note: 'Publish button', children: [{ t: 'button', variant: 'primary', label: 'Publish' }] },
            ] },
            { t: 'row', gap: 0, subject: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '180px', frame: 'panel', note: 'Page rail', children: [
                { t: 'chip', label: 'Start page', active: true },
                { t: 'text', w: 60, size: 'sm', label: 'End page', tone: 'muted' },
                { t: 'text', w: 60, size: 'sm', label: '+ Add page', tone: 'muted' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form canvas', children: [
                  { t: 'row', gap: 1, children: [{ t: 'button', variant: 'ghost', label: '+ Add cover' }, { t: 'button', variant: 'ghost', label: '+ Add logo' }] },
                  { t: 'text', w: 50, size: 'xl', label: 'Apply to Northwind' },
                  { t: 'text', w: 70, size: 'sm', label: 'Tell us about you. We reply within five working days.', tone: 'muted' },
                  { t: 'grid', cols: 2, gap: 2, children: [
                    { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'Field block', children: [{ t: 'input', label: 'Full name *', placeholder: 'Enter text' }] },
                    { t: 'stack', gap: 1, pad: 1, children: [{ t: 'input', label: 'Role *', placeholder: 'Select an option', icon: 'chevron' }] },
                    { t: 'stack', gap: 1, pad: 1, children: [{ t: 'input', label: 'Experience', placeholder: 'Select an option', icon: 'chevron' }] },
                    { t: 'stack', gap: 1, pad: 1, children: [{ t: 'input', label: 'Portfolio link', placeholder: 'https://' }] },
                  ] },
                  { t: 'input', label: 'Why Northwind?', placeholder: 'Enter text', multiline: true },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', align: 'center', note: 'File drop zone', children: [{ t: 'icon', size: 'md' }, { t: 'text', w: 50, size: 'sm', label: 'Drop your files here to upload', tone: 'muted' }] },
                  { t: 'row', gap: 0, children: [{ t: 'button', variant: 'primary', label: 'Submit' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Builder tabs', 'Publish button', 'Page rail', 'Form canvas', 'Field block', 'File drop zone'],
        do: ['Map every question to a task field or custom field', 'Show the count of responses beside the form name', 'Mark required questions with an asterisk in the label', 'Let people preview before sharing the link'],
        dont: ['Accept uploads larger than the stated per-file limit', 'Show every follow-up question to every respondent', 'Hide where submissions will be saved'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310233090711-Intro-to-Forms-and-Form-view',
      },
      {
        id: 'airtable-form-builder',
        source: 'airtable',
        variation: 'Form canvas builder',
        name: 'Form builder',
        summary: 'Airtable: the form builder edits a canvas with cover, logo and grouped fields side by side; a right properties panel configures the selected field.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 25, size: 'sm', label: 'Northwind Hiring · Forms' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Preview' }, { t: 'row', gap: 0, note: 'Publish button', children: [{ t: 'button', variant: 'primary', label: 'Publish' }] }] },
            { t: 'row', gap: 0, subject: true, children: [
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form canvas', children: [
                  { t: 'image', ratio: '7/2' },
                  { t: 'text', w: 50, size: 'xl', label: 'Referral form' },
                  { t: 'text', w: 70, size: 'sm', label: 'Know someone great? Add them here.', tone: 'muted' },
                  { t: 'text', w: 30, size: 'sm', label: 'About the candidate' },
                  { t: 'grid', cols: 2, gap: 2, children: [
                    { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Field block', children: [{ t: 'input', label: 'Candidate name', placeholder: '' }] },
                    { t: 'stack', gap: 1, pad: 1, children: [{ t: 'input', label: 'Role', placeholder: 'Choose an option', icon: 'chevron' }] },
                  ] },
                  { t: 'input', label: 'Why they fit', placeholder: '', multiline: true },
                  { t: 'text', w: 20, size: 'sm', label: '+ Add group', tone: 'muted' },
                ] },
              ] },
              { t: 'stack', gap: 2, pad: 2, w: '280px', frame: 'panel', note: 'Field settings panel', children: [
                { t: 'tabs', items: ['Form', 'Field'], active: 1, style: 'pill' },
                { t: 'input', label: 'Label', placeholder: 'Candidate name' },
                { t: 'input', label: 'Help text', placeholder: 'First and last name' },
                { t: 'row', gap: 0, note: 'Required toggle', children: [{ t: 'switch', on: true, label: 'Required' }] },
                { t: 'input', label: 'Default value', placeholder: 'None' },
                { t: 'text', w: 60, size: 'xs', label: 'Source table: Candidates', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Form canvas', 'Field block', 'Field settings panel', 'Required toggle', 'Publish button'],
        do: ['Let people place up to four fields side by side', 'Group related fields under named sections', 'Edit the selected field in a side panel'],
        dont: ['Change the source table after the form exists', 'Offer computed fields as questions', 'Rely on a cover image that crops key content'],
        sourceUrl: 'https://support.airtable.com/articles/9431794285-building-and-sharing-forms-in-airtable',
      },
      {
        id: 'google-forms-editor',
        source: 'google-workspace',
        variation: 'Question card list',
        name: 'Forms editor',
        summary: 'Google Forms: Questions, Responses and Settings tabs top the editor; each question card has a type picker and Required switch, beside a floating toolbar.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 25, size: 'sm', label: 'Interview feedback' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Preview' }, { t: 'row', gap: 0, note: 'Publish button', children: [{ t: 'button', variant: 'primary', label: 'Publish' }] }] },
            { t: 'row', gap: 0, pad: 0, justify: 'center', note: 'Builder tabs', children: [{ t: 'tabs', items: ['Questions', 'Responses', 'Settings'], active: 0, style: 'underline' }] },
            { t: 'row', gap: 2, pad: 3, justify: 'center', subject: true, children: [
              { t: 'stack', gap: 2, w: '560px', note: 'Form canvas', children: [
                { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 60, size: 'xl', label: 'Interview feedback' }, { t: 'text', w: 70, size: 'sm', label: 'One form per panelist, please.', tone: 'muted' }] },
                { t: 'stack', gap: 2, pad: 2, frame: 'card', tone: 'accent', note: 'Field block', children: [
                  { t: 'row', gap: 2, align: 'center', children: [{ t: 'input', placeholder: 'Overall recommendation', grow: true }, { t: 'input', placeholder: 'Multiple choice', icon: 'chevron', w: '180px' }] },
                  { t: 'radio', label: 'Strong yes' }, { t: 'radio', label: 'Yes' }, { t: 'radio', label: 'No' },
                  { t: 'divider' },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Duplicate' }, { t: 'button', variant: 'icon', label: 'Delete' }, { t: 'row', gap: 0, note: 'Required toggle', children: [{ t: 'switch', on: true, label: 'Required' }] }] },
                ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 40, size: 'sm', label: 'Notes for the hiring team' }, { t: 'text', w: 30, size: 'xs', label: 'Long answer text', tone: 'muted' }] },
              ] },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'floating add toolbar', children: [{ t: 'button', variant: 'icon', label: 'Add question' }, { t: 'button', variant: 'icon', label: 'Import questions' }, { t: 'button', variant: 'icon', label: 'Add title' }, { t: 'button', variant: 'icon', label: 'Add image' }, { t: 'button', variant: 'icon', label: 'Add section' }] },
            ] },
          ],
        },
        anatomy: ['Builder tabs', 'Form canvas', 'Field block', 'Required toggle', 'Publish button'],
        do: ['Put the question type picker on the card itself', 'Keep add actions in a toolbar that follows the selection', 'Split long forms into sections'],
        dont: ['Shuffle questions when their order matters', 'Make every question required by default', 'Hide responses on a separate site'],
        sourceUrl: 'https://support.google.com/docs/answer/2839737',
      },
    ],
  },
]
