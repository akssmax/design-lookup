import type { Pattern, WireNode } from '#/lib/types'

/** Wraps nodes in a row whose note is an anatomy part name, so the numbered marker lands on it. */
const part = (note: string, ...children: WireNode[]): WireNode => ({ t: 'row', note, gap: 1, align: 'center', children })
/** One menu row: leading icon, label, optional trailing hint. */
const item = (label: string, hint?: string): WireNode => ({
  t: 'row', gap: 1, pad: 1, align: 'center', children: [
    { t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label }, { t: 'spacer', grow: true },
    ...(hint ? [{ t: 'text', w: 20, size: 'xs', label: hint, tone: 'muted' } as WireNode] : []),
  ],
})

export const overlaysPatterns: Pattern[] = [
  // ───────────────────────────── Modal dialog ─────────────────────────────
  {
    slug: 'modal-dialog',
    name: 'Modal dialog',
    category: 'overlays',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'crm', 'consumer', 'dev-tools'],
    composedOf: ['form-layout'],
    aliases: ['modal', 'dialog box', 'popup window', 'lightbox', 'overlay window'],
    names: [
      { source: 'material', name: 'Dialogs', url: 'https://m3.material.io/components/dialogs/overview' },
      { source: 'carbon', name: 'Modal', url: 'https://carbondesignsystem.com/components/modal/usage/' },
      { source: 'atlassian', name: 'Modal dialog', url: 'https://atlassian.design/components/modal-dialog/' },
      { source: 'primer', name: 'Dialog', url: 'https://primer.style/product/components/dialog/' },
      { source: 'ant', name: 'Modal', url: 'https://ant.design/components/modal' },
      { source: 'shadcn', name: 'Dialog', url: 'https://ui.shadcn.com/docs/components/dialog' },
      { source: 'fluent', name: 'Dialog', url: 'https://fluent2.microsoft.design/components/web/react/core/dialog/usage' },
      { source: 'geist', name: 'Modal', url: 'https://vercel.com/geist/modal' },
    ],
    description: 'A window over the page that holds one focused task until closed.',
    beginner: {
      what: 'A box in the middle of the screen that dims everything behind it, so you finish one small job before going back.',
      analogy: 'Like a cashier asking "Bag or no bag?" before anything continues.',
      parts: [
        { name: 'Scrim', what: 'The dim layer that covers and blocks the page behind.' },
        { name: 'Dialog title', what: 'A short heading saying what the box is for.' },
        { name: 'Close button', what: 'An × that closes the box without saving.' },
        { name: 'Dialog body', what: 'The content: a form, a message or a choice.' },
        { name: 'Footer actions', what: 'The bottom buttons, usually Cancel and a main action.' },
      ],
    },
    variations: [
      { name: 'Form dialog', what: 'A short form in a centred box with Cancel and a primary action.', bestFor: 'Small create or edit tasks', example: 'modal-dialog/form-dialog' },
      { name: 'Large create modal', what: 'A wide box with a big title field, description and property pickers.', bestFor: 'Creating work items in place', example: 'modal-dialog/large-create-modal' },
      { name: 'Full-screen dialog', what: 'Fills the phone screen, with close and Save in the top bar.', bestFor: 'Mobile forms needing space', example: 'modal-dialog/full-screen-dialog' },
    ],
    useWhen: [
      'Finish or cancel a short task before continuing',
      'Create an item without leaving the current list or board',
      'Collect a few inputs that only make sense in context',
    ],
    avoidWhen: [
      'Use a drawer or page for long tasks needing the background',
      'Use a toast or inline message for non-blocking news',
      'Avoid opening one modal from another',
    ],
    a11y: [
      'Use role="dialog", aria-modal and aria-labelledby on the title',
      'Move focus inside on open and trap Tab within the dialog',
      'Close on Escape and return focus to the trigger',
      'Make the page behind inert to screen readers',
    ],
    uiSdk: ['dialog', 'button', 'field', 'input', 'textarea', 'select'],
    related: ['drawer', 'confirm-destructive', 'form-layout', 'inline-validation', 'stepper-wizard'],
    rules: ['one-primary-action', 'focus-visible', 'keyboard-first', 'progressive-disclosure', 'error-prevention', 'visual-hierarchy', 'line-length'],
    variants: [
      {
        id: 'carbon-form-modal',
        example: 'modal-dialog/carbon-form-modal',
        source: 'carbon',
        variation: 'Form dialog',
        name: 'Transactional modal',
        summary: 'Carbon: header (optional label, title, close ×), body and footer over an overlay; footer buttons span the full width, sizes run xs to lg.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: '48px dark UI shell header', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Northwind', tone: 'inverse' }, { t: 'text', w: 8, size: 'sm', label: 'cloud', tone: 'inverse' },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'row', align: 'end', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', w: 20, size: 'xs', label: 'Manage › Access', tone: 'muted' },
                  { t: 'text', w: 25, size: 'lg', label: 'Access groups' },
                ] },
                { t: 'button', label: 'Create access group', variant: 'primary' },
              ] },
              { t: 'table', cols: 4, rows: 4, header: ['Group', 'Members', 'Policies', 'Created'] },
            ] },
            { t: 'overlay', place: 'center', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '520px', subject: true, children: [
                { t: 'row', align: 'start', note: 'header', children: [
                  { t: 'stack', gap: 0, grow: true, children: [
                    { t: 'text', w: 40, size: 'xs', label: 'Account resources', tone: 'muted' },
                    part('Dialog title', { t: 'text', w: 100, size: 'lg', label: 'Create access group' }),
                  ] },
                  part('Close button', { t: 'button', variant: 'icon', label: '×' }),
                ] },
                { t: 'stack', gap: 2, note: 'Dialog body', children: [
                  { t: 'input', label: 'Name', placeholder: 'finance-approvers' },
                  { t: 'input', label: 'Description (optional)' },
                  { t: 'input', label: 'Region', icon: 'chevron', placeholder: 'eu-de' },
                ] },
                { t: 'grid', cols: 2, gap: 0, note: 'Footer actions', children: [
                  { t: 'button', label: 'Cancel', variant: 'secondary' },
                  { t: 'button', label: 'Create', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Dialog title', 'Close button', 'Dialog body', 'Footer actions'],
        do: ['Name the primary button after the action in the title', 'Pick the size from the content; short text gets xs or s', 'Let form inputs span the full modal width'],
        dont: ['Use a plain transactional modal for destructive actions', 'Stretch body text across the full width', 'Overuse modals; they interrupt work'],
        sourceUrl: 'https://carbondesignsystem.com/components/modal/usage/',
      },
      {
        id: 'linear-create-issue',
        example: 'modal-dialog/linear-create-issue',
        source: 'linear',
        variation: 'Large create modal',
        name: 'Create issue',
        summary: 'Linear: C opens New issue anywhere; Esc offers to save a draft, and a Create more toggle sits beside Create issue.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'list page header', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Issues' }, { t: 'text', w: 10, size: 'xs', label: '8 open', tone: 'muted' }, { t: 'spacer', grow: true },
              { t: 'button', label: 'New issue  C', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 0, note: 'issue rows: key, status icon, title', children: [
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 10, size: 'xs', label: 'ENG-482', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Checkout fails when coupon and gift card are combined' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 10, size: 'xs', label: 'ENG-479', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 45, size: 'sm', label: 'Add bulk export to CSV for invoices' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 10, size: 'xs', label: 'ENG-476', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 55, size: 'sm', label: 'Onboarding checklist skips the invite step on mobile' }] },
              { t: 'list', rows: 5, leading: 'icon', trailing: 'none', lines: 1 },
            ] },
            { t: 'overlay', place: 'center', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '680px', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'badge', label: 'ENG' }, part('Dialog title', { t: 'text', w: 100, size: 'sm', label: 'New issue' }), { t: 'spacer', grow: true },
                  { t: 'button', variant: 'icon', label: 'Expand' }, part('Close button', { t: 'button', variant: 'icon', label: '×' }),
                ] },
                { t: 'stack', gap: 2, note: 'Dialog body', children: [
                  { t: 'text', w: 60, size: 'lg', label: 'Retry failed webhooks with backoff' },
                  { t: 'input', placeholder: 'Add description…', multiline: true },
                  { t: 'row', gap: 1, wrap: true, note: 'property chips: Status, Priority, Assignee', children: [
                    { t: 'chip', label: 'Backlog' }, { t: 'chip', label: 'High' }, { t: 'chip', label: 'Maya Chen' },
                  ] },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', note: 'Footer actions', children: [
                  { t: 'button', variant: 'icon', label: 'Attach files' }, { t: 'spacer', grow: true }, { t: 'switch', on: false, label: 'Create more' }, { t: 'button', label: 'Create issue', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Dialog title', 'Close button', 'Dialog body', 'Footer actions'],
        do: ['Open creation from one key anywhere in the app', 'Keep a draft when the modal is dismissed mid-edit', 'Offer templates for repeated issue shapes'],
        dont: ['Require every property before creating', 'Lose typed content on an accidental close', 'Log property tweaks made right after creation as edits'],
        sourceUrl: 'https://linear.app/docs/creating-issues',
      },
      {
        id: 'atlassian-modal-dialog',
        example: 'modal-dialog/atlassian-modal-dialog',
        source: 'atlassian',
        variation: 'Form dialog',
        name: 'Modal dialog',
        summary: 'Atlassian: header with h1 title and an always-present close button, body, footer with primary and cancel; focus starts on close.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Northwind' }, { t: 'text', w: 10, size: 'sm', label: 'Payments', tone: 'muted' },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'row', align: 'center', children: [{ t: 'text', w: 30, size: 'lg', label: 'PAY Sprint 42' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Complete sprint', variant: 'secondary' }] },
              { t: 'stack', gap: 1, note: 'sprint work items: status icon, key, title', children: [
                { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 10, size: 'xs', label: 'PAY-311', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'Refund to original card' }] },
                { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 10, size: 'xs', label: 'PAY-318', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'Invoice PDF footer overlaps' }] },
                { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 10, size: 'xs', label: 'PAY-322', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'Retry declined SEPA debits' }] },
                { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 10, size: 'xs', label: 'PAY-327', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: '3-D Secure fallback copy' }] },
                { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 10, size: 'xs', label: 'PAY-330', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'Currency rounding on payouts' }] },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '560px', subject: true, children: [
                { t: 'row', align: 'center', note: 'header', children: [
                  part('Dialog title', { t: 'text', w: 100, size: 'lg', label: 'Complete Sprint 42' }), { t: 'spacer', grow: true },
                  part('Close button', { t: 'button', variant: 'icon', label: '×' }),
                ] },
                { t: 'stack', gap: 2, note: 'Dialog body', children: [
                  { t: 'text', w: 90, size: 'sm', label: 'This sprint has 18 done and 4 open work items.' },
                  { t: 'input', label: 'Move open work items to', icon: 'chevron', placeholder: 'Sprint 43' },
                ] },
                { t: 'row', gap: 1, justify: 'end', note: 'Footer actions', children: [{ t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Complete sprint', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Dialog title', 'Close button', 'Dialog body', 'Footer actions'],
        do: ['Always give the modal a visible title', 'Include a close button in the header', 'Return focus to the trigger on close'],
        dont: ['Build multi-step flows inside one modal', 'Signal severity with colour alone', 'Send people elsewhere for information they need'],
        sourceUrl: 'https://atlassian.design/components/modal-dialog/usage',
      },
      {
        id: 'material-full-screen-dialog',
        example: 'modal-dialog/material-full-screen-dialog',
        source: 'material',
        variation: 'Full-screen dialog',
        name: 'Full-screen dialog',
        summary: 'Material 3: fills the screen for multi-field tasks; close icon and Save sit in the top bar, and unsaved close asks to discard.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', children: [
              part('Close button', { t: 'button', variant: 'icon', label: '×' }),
              part('Dialog title', { t: 'text', w: 100, size: 'md', label: 'New event' }),
              { t: 'spacer', grow: true },
              part('Footer actions', { t: 'button', label: 'Save', variant: 'link' }),
            ] },
            { t: 'stack', gap: 2, pad: 2, note: 'Dialog body', children: [
              { t: 'input', label: 'Title', placeholder: 'Design review' },
              { t: 'row', gap: 2, children: [{ t: 'input', label: 'Starts', placeholder: 'Thu, 16:30', grow: true }, { t: 'input', label: 'Ends', placeholder: 'Thu, 17:30', grow: true }] },
              { t: 'row', align: 'center', justify: 'between', children: [{ t: 'text', w: 20, size: 'sm', label: 'All day' }, { t: 'switch' }] },
              { t: 'input', label: 'Location', placeholder: 'Room 4B' },
              { t: 'input', label: 'Guests', placeholder: 'Add people' },
              { t: 'input', label: 'Notes', multiline: true },
            ] },
          ],
        },
        anatomy: ['Close button', 'Dialog title', 'Footer actions', 'Dialog body'],
        do: ['Label the confirm action Save', 'Ask before discarding unsaved changes on close', 'Name actions clearly, like Send or Create'],
        dont: ['Use vague labels like Done, OK or Close', 'Disable the confirm button', 'Add more than two actions to a basic dialog'],
        sourceUrl: 'https://m3.material.io/components/dialogs/guidelines',
      },
      {
        id: 'shadcn-dialog',
        example: 'modal-dialog/shadcn-dialog',
        source: 'shadcn',
        variation: 'Form dialog',
        name: 'Dialog with sticky footer',
        summary: 'shadcn/ui: Base UI dialog with title, description and close button; long content scrolls while header stays, and close can be hidden.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 4, align: 'center', note: 'page behind: the trigger', children: [
              { t: 'row', gap: 1, justify: 'center', children: [{ t: 'text', w: 20, size: 'sm', label: 'Signed in as', tone: 'muted' }, { t: 'text', w: 15, size: 'sm', label: 'Ana Ruiz' }] },
              { t: 'button', label: 'Edit profile', variant: 'secondary' },
            ] },
            { t: 'overlay', place: 'center', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '440px', subject: true, children: [
                { t: 'row', align: 'start', children: [
                  { t: 'stack', gap: 1, grow: true, children: [
                    part('Dialog title', { t: 'text', w: 100, size: 'md', label: 'Edit profile' }),
                    { t: 'text', w: 90, size: 'sm', label: 'Change your name and handle, then save.', tone: 'muted' },
                  ] },
                  part('Close button', { t: 'button', variant: 'icon', label: '×' }),
                ] },
                { t: 'stack', gap: 2, note: 'Dialog body', children: [
                  { t: 'input', label: 'Name', placeholder: 'Ana Ruiz' },
                  { t: 'input', label: 'Username', placeholder: '@anaruiz' },
                  { t: 'input', label: 'Bio', multiline: true, placeholder: 'Product designer in Lisbon.' },
                  { t: 'input', label: 'Website', placeholder: 'anaruiz.design' },
                  { t: 'input', label: 'Location', placeholder: 'Lisbon, Portugal' },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 1, justify: 'end', note: 'Footer actions', children: [{ t: 'button', label: 'Cancel', variant: 'secondary' }, { t: 'button', label: 'Save changes', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Dialog title', 'Close button', 'Dialog body', 'Footer actions'],
        do: ['Add a one-line description under the title', 'Keep the footer visible while long content scrolls', 'Keep a single primary action'],
        dont: ['Hide the close button without another way out', 'Remove the focus ring on the first field', 'Rely on × alone when edits are unsaved'],
        sourceUrl: 'https://ui.shadcn.com/docs/components/base/dialog',
      },
      {
        id: 'clickup-create-dialog',
        source: 'clickup',
        variation: 'Large create modal',
        name: 'Create dialog',
        summary: 'ClickUp: one Create modal switches between Task, Doc, Reminder and more via tabs; location chip, name, then property chips and a Create Task split button.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 12, size: 'sm', label: 'Northwind' }, { t: 'text', w: 20, size: 'sm', label: 'Marketing › Q3 launch', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'tabs', items: ['List', 'Board', 'Calendar'], active: 0, style: 'underline' },
              { t: 'list', rows: 8, leading: 'icon', trailing: 'badge', lines: 1 },
            ] },
            { t: 'overlay', place: 'center', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '720px', subject: true, children: [
                { t: 'row', align: 'center', note: 'Object type tabs', children: [
                  { t: 'tabs', items: ['Task', 'Doc', 'Reminder', 'Whiteboard', 'Dashboard'], active: 0, style: 'pill' }, { t: 'spacer', grow: true },
                  { t: 'button', variant: 'icon', label: '×' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Location chip', children: [
                  { t: 'chip', label: 'Q3 launch ▾' }, { t: 'chip', label: 'Task ▾' },
                ] },
                { t: 'stack', gap: 1, note: 'Name field', children: [
                  { t: 'text', w: 70, size: 'xl', label: 'Update pricing page' },
                  { t: 'text', w: 60, size: 'sm', label: 'Add description, or write with AI', tone: 'muted' },
                ] },
                { t: 'row', gap: 1, wrap: true, note: 'Attribute chips', children: [
                  { t: 'chip', label: 'TO DO' }, { t: 'chip', label: 'Assignee' }, { t: 'chip', label: 'Due date' }, { t: 'chip', label: 'Priority' }, { t: 'chip', label: 'Tags' }, { t: 'chip', label: '…' },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'button', label: 'Templates', variant: 'ghost' }, { t: 'spacer', grow: true }, { t: 'text', w: 8, size: 'xs', label: '2 watching', tone: 'muted' },
                  part('Create split button', { t: 'button', label: 'Create Task', variant: 'primary' }, { t: 'button', label: '▾', variant: 'primary' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Object type tabs', 'Location chip', 'Name field', 'Attribute chips', 'Create split button'],
        do: ['Require only a name and a location', 'Show properties as one-click chips, not form fields', 'Switch object types with tabs inside one dialog'],
        dont: ['Ask for every property before creating', 'Hide where the new item will be saved', 'Build a separate create dialog per object type'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309647350807-Create-a-task',
      },
    ],
  },

  // ───────────────────────────── Confirm destructive ─────────────────────────────
  {
    slug: 'confirm-destructive',
    name: 'Confirm destructive action',
    category: 'overlays',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'dev-tools', 'erp', 'crm', 'project-management'],
    composedOf: ['modal-dialog', 'toast'],
    aliases: ['delete confirmation', 'are you sure dialog', 'danger zone', 'type to confirm', 'undo delete', 'popconfirm'],
    names: [
      { source: 'carbon', name: 'Danger modal', url: 'https://carbondesignsystem.com/components/modal/usage/' },
      { source: 'primer', name: 'ConfirmationDialog', url: 'https://primer.style/product/components/confirmation-dialog/' },
      { source: 'ant', name: 'Popconfirm', url: 'https://ant.design/components/popconfirm' },
      { source: 'shadcn', name: 'Alert Dialog', url: 'https://ui.shadcn.com/docs/components/alert-dialog' },
    ],
    description: 'Prevents data loss with undo, or a deliberate confirmation when undo is impossible.',
    beginner: {
      what: 'Before something important is deleted, the app lets you undo it or asks you to confirm clearly, sometimes by typing its name.',
      analogy: 'Like a desktop bin: deleted files wait there before vanishing.',
      parts: [
        { name: 'Destructive trigger', what: 'The Delete or Remove control that starts the action.' },
        { name: 'Consequence text', what: 'Plain words on what is lost and if it returns.' },
        { name: 'Confirmation input', what: 'A box where you type the exact name to proceed.' },
        { name: 'Destructive button', what: 'The final button, named after the action.' },
        { name: 'Cancel button', what: 'The safe way out that changes nothing.' },
        { name: 'Undo path', what: 'An Undo shortcut or a bin of recently deleted items.' },
      ],
    },
    variations: [
      { name: 'Undo instead of confirm', what: 'Act at once, then offer undo and a recovery bin.', bestFor: 'Frequent, reversible deletes', example: 'confirm-destructive/undo-instead-of-confirm' },
      { name: 'Confirm dialog', what: 'A small dialog states the consequence and names the action.', bestFor: 'Irreversible single-item actions', example: 'confirm-destructive/confirm-dialog' },
      { name: 'Type to confirm', what: 'Typing the exact name unlocks the final button.', bestFor: 'Rare, catastrophic deletes', example: 'confirm-destructive/type-to-confirm' },
      { name: 'Inline confirm', what: 'A small bubble anchored to the trigger asks once.', bestFor: 'Row actions in dense tables', example: 'confirm-destructive/inline-confirm' },
    ],
    useWhen: [
      'Guard actions that delete, overwrite, revoke or send',
      'Protect actions that affect other people',
      'Check bulk actions touching hundreds of records',
    ],
    avoidWhen: [
      'Prefer undo when the action can be reversed',
      'Skip confirmations for routine, harmless actions',
      'Avoid type-to-confirm for everyday deletes',
    ],
    a11y: [
      'Use role="alertdialog" so the consequence is read at once',
      'Put initial focus on Cancel, the safe option',
      'Name the action on the button, not just red colour',
      'Label type-to-confirm inputs with the exact text and allow paste',
    ],
    uiSdk: ['alert-dialog', 'toast', 'button', 'input', 'popover'],
    related: ['modal-dialog', 'toast', 'bulk-actions', 'settings-page', 'audit-log'],
    rules: ['undo-over-confirm', 'error-prevention', 'microcopy-clarity', 'one-primary-action', 'color-not-only', 'confirmshaming'],
    variants: [
      {
        id: 'carbon-danger-modal',
        example: 'confirm-destructive/carbon-danger-modal',
        source: 'carbon',
        variation: 'Confirm dialog',
        name: 'Danger modal',
        summary: 'Carbon: a transactional danger modal for destructive or irreversible actions; the title and red primary button name the action.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Northwind', tone: 'inverse' }, { t: 'text', w: 8, size: 'sm', label: 'cloud', tone: 'inverse' },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'text', w: 30, size: 'lg', label: 'Object storage' },
              { t: 'stack', gap: 0, frame: 'card', note: 'bucket table; every row ends in Delete', children: [
                { t: 'row', gap: 2, pad: 1, tone: 'muted', children: [{ t: 'text', w: 20, size: 'sm', label: 'Bucket' }, { t: 'text', w: 15, size: 'sm', label: 'Region' }, { t: 'text', w: 15, size: 'sm', label: 'Objects' }, { t: 'text', w: 15, size: 'sm', label: 'Size' }] },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 20, size: 'sm', label: 'logs-eu-archive' }, { t: 'text', w: 15, size: 'sm', label: 'eu-de' }, { t: 'text', w: 15, size: 'sm', label: '48,210' }, { t: 'text', w: 15, size: 'sm', label: '1.2 TB' }, { t: 'spacer', grow: true }, part('Destructive trigger', { t: 'button', label: 'Delete', variant: 'ghost' })] },
                { t: 'table', cols: 5, rows: 3 },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'danger modal: scrim blocks the page', children: [
              { t: 'stack', gap: 2, pad: 3, w: '480px', subject: true, children: [
                { t: 'text', w: 30, size: 'xs', label: 'Object storage', tone: 'muted' },
                { t: 'row', align: 'center', children: [{ t: 'text', w: 80, size: 'lg', label: 'Delete bucket logs-eu-archive?' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                part('Consequence text', { t: 'text', w: 100, size: 'sm', label: 'All 48,210 objects in this bucket will be deleted. This cannot be undone.' }),
                { t: 'grid', cols: 2, gap: 0, note: 'footer: two half-width buttons, full bleed', children: [
                  part('Cancel button', { t: 'button', label: 'Cancel', variant: 'secondary' }),
                  part('Destructive button', { t: 'button', label: 'Delete bucket', variant: 'primary' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Destructive trigger', 'Consequence text', 'Cancel button', 'Destructive button'],
        do: ['Name the item and action in the title', 'Label the danger button with the verb', 'State plainly that it cannot be undone'],
        dont: ['Label the button OK or Done', 'Title the modal differently from its trigger', 'Use the danger modal for reversible actions'],
        sourceUrl: 'https://carbondesignsystem.com/components/modal/usage/',
      },
      {
        id: 'linear-delete-undo',
        example: 'confirm-destructive/linear-delete-undo',
        source: 'linear',
        variation: 'Undo instead of confirm',
        name: 'Delete, undo or restore',
        summary: 'Linear: deleting is immediate; Cmd/Ctrl Z undoes it, and Recently deleted issues in team archives keeps items 30 days.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'view toggle: the list or the deleted bin', children: [
              { t: 'button', label: 'Issues', variant: 'secondary' }, { t: 'button', label: 'Archive › Deleted (1)', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 0, note: 'live issues; ENG-1301 was just deleted with ⌘⌫', children: [
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 12, size: 'xs', label: 'ENG-1298', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Webhook retries ignore 429 responses' }, { t: 'spacer', grow: true }, part('Destructive trigger', { t: 'button', variant: 'icon', label: 'Delete issue' })] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 12, size: 'xs', label: 'ENG-1295', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 35, size: 'sm', label: 'Export audit log as CSV' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Delete issue' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 12, size: 'xs', label: 'ENG-1291', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Billing page shows stale plan after upgrade' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Delete issue' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 12, size: 'xs', label: 'ENG-1288', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Dark mode focus ring on tables' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Delete issue' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'text', w: 12, size: 'xs', label: 'ENG-1284', tone: 'muted' }, { t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Invite link expires too early' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Delete issue' }] },
            ] },
            { t: 'overlay', place: 'bottom-center', scrim: false, note: 'snackbar, bottom centre of the list', children: [
              { t: 'row', gap: 2, pad: 1, tone: 'inverse', align: 'center', note: 'Undo path', children: [
                part('Consequence text', { t: 'text', w: 100, size: 'sm', label: 'ENG-1301 deleted. You can restore it from Archive › Deleted for 30 days.', tone: 'inverse' }),
                { t: 'button', label: 'Undo  ⌘Z', variant: 'ghost' },
              ] },
            ] },
          ],
        },
        anatomy: ['Destructive trigger', 'Undo path', 'Consequence text'],
        do: ['Let Cmd/Ctrl Z undo the last delete', 'Keep deleted items restorable for a set period', 'Say when items are removed for good'],
        dont: ['Add "Are you sure?" on top of working undo', 'Purge items before the recovery period ends', 'Hide where deleted items can be found'],
        sourceUrl: 'https://linear.app/docs/delete-archive-issues',
      },
      {
        id: 'github-delete-repository',
        example: 'confirm-destructive/github-delete-repository',
        source: 'github',
        variation: 'Type to confirm',
        name: 'Delete repository',
        summary: 'GitHub: Danger Zone ends settings; deleting asks you to read the effects, confirm you understand, then type the repository name.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'text', w: 30, size: 'lg', label: 'Danger Zone' },
            { t: 'stack', gap: 0, frame: 'card', note: 'red-bordered group of irreversible settings', children: [
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Change repository visibility' }, { t: 'text', w: 70, size: 'xs', label: 'This repository is currently private.', tone: 'muted' }] }, { t: 'button', label: 'Change visibility', variant: 'secondary' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Transfer ownership' }, { t: 'text', w: 70, size: 'xs', label: 'Move this repository to another user or organisation.', tone: 'muted' }] }, { t: 'button', label: 'Transfer', variant: 'secondary' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Archive this repository' }, { t: 'text', w: 70, size: 'xs', label: 'Make it read-only for everyone.', tone: 'muted' }] }, { t: 'button', label: 'Archive this repository', variant: 'secondary' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Delete this repository' }, { t: 'text', w: 70, size: 'xs', label: 'Once you delete a repository, there is no going back.', tone: 'muted' }] }, part('Destructive trigger', { t: 'button', label: 'Delete this repository', variant: 'secondary' })] },
            ] },
            { t: 'overlay', place: 'center', note: 'steps: I want to delete this repository, then I have read and understand these effects, then type the name', children: [
              { t: 'stack', gap: 2, pad: 3, w: '480px', subject: true, children: [
                { t: 'row', align: 'center', children: [{ t: 'text', w: 70, size: 'md', label: 'Delete northwind/payments-api' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'divider' },
                { t: 'stack', gap: 1, align: 'center', note: 'Consequence text', children: [
                  { t: 'icon', size: 'md' },
                  { t: 'text', w: 50, size: 'sm', label: 'northwind/payments-api' },
                  { t: 'text', w: 40, size: 'xs', label: '142 stars · 38 watchers', tone: 'muted' },
                  { t: 'stack', gap: 1, pad: 1, frame: 'panel', note: 'warning list, shown at the second step', children: [
                    { t: 'text', w: 100, size: 'xs', label: 'This permanently deletes the repository, wiki, issues, comments, packages, secrets and team permissions.' },
                    { t: 'text', w: 80, size: 'xs', label: 'Forks stay, but lose their link to this repository.' },
                  ] },
                ] },
                part('Confirmation input', { t: 'input', label: 'To confirm, type “northwind/payments-api” in the box below', grow: true }),
                part('Destructive button', { t: 'button', label: 'Delete this repository', variant: 'primary', w: '100%' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Destructive trigger', 'Consequence text', 'Confirmation input', 'Destructive button'],
        do: ['Group irreversible settings at the end of the page', 'Show the effects before asking for the name', 'Keep the button locked until the name matches'],
        dont: ['Use type-to-confirm for everyday deletes', 'Block pasting into the confirmation field', 'Hide which repository is being deleted'],
        sourceUrl: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository',
      },
      {
        id: 'vercel-delete-project',
        example: 'confirm-destructive/vercel-delete-project',
        source: 'vercel',
        variation: 'Type to confirm',
        name: 'Delete project',
        summary: 'Vercel: Delete Project ends General settings, below Pause Project; the dialog asks for the project name and a fixed phrase, then Continue.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '22%%', note: 'settings sidebar', children: [
                { t: 'chip', label: 'General', active: true }, { t: 'text', w: 60, size: 'sm', label: 'Domains' }, { t: 'text', w: 90, size: 'sm', label: 'Environment Variables' }, { t: 'text', w: 30, size: 'sm', label: 'Git' }, { t: 'text', w: 50, size: 'sm', label: 'Security' },
              ] },
              { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                { t: 'stack', gap: 0, frame: 'card', children: [
                  { t: 'stack', gap: 0, pad: 2, children: [{ t: 'text', w: 30, size: 'md', label: 'Pause Project' }, { t: 'text', w: 70, size: 'sm', label: 'Stop serving traffic without deleting anything.', tone: 'muted' }] },
                  { t: 'row', pad: 1, justify: 'end', tone: 'muted', children: [{ t: 'button', label: 'Pause Project', variant: 'secondary' }] },
                ] },
                { t: 'stack', gap: 0, frame: 'card', note: 'last section of General, red border', children: [
                  { t: 'stack', gap: 0, pad: 2, children: [{ t: 'text', w: 30, size: 'md', label: 'Delete Project' }, { t: 'text', w: 100, size: 'sm', label: 'Permanently removes this project, its deployments and its settings. Move domains you want to keep first.', tone: 'muted' }] },
                  { t: 'row', pad: 1, justify: 'end', children: [part('Destructive trigger', { t: 'button', label: 'Delete', variant: 'primary' })] },
                ] },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Delete Project dialog', children: [
              { t: 'stack', gap: 2, pad: 3, w: '480px', subject: true, children: [
                { t: 'text', w: 40, size: 'lg', label: 'Delete Project' },
                part('Consequence text', { t: 'text', w: 100, size: 'sm', label: 'storefront-web, its deployments, domains, environment variables and settings are deleted.', tone: 'muted' }),
                { t: 'text', w: 100, size: 'sm', label: 'This action is not reversible. Please be certain.' },
                { t: 'stack', gap: 2, note: 'Confirmation input', children: [
                  { t: 'input', label: 'Enter the project name storefront-web to continue:' },
                  { t: 'input', label: 'To verify, type delete my project below:' },
                ] },
                { t: 'divider' },
                { t: 'row', justify: 'between', children: [part('Cancel button', { t: 'button', label: 'Cancel', variant: 'secondary' }), part('Destructive button', { t: 'button', label: 'Continue', variant: 'primary' })] },
              ] },
            ] },
          ],
        },
        anatomy: ['Destructive trigger', 'Consequence text', 'Confirmation input', 'Cancel button', 'Destructive button'],
        do: ['List the resources deleted with the project', 'Keep Continue disabled until both fields match', 'Suggest moving domains you want to keep first'],
        dont: ['Make the phrase case-sensitive without saying so', 'Hide which project is being deleted', 'Place delete among everyday settings'],
        sourceUrl: 'https://vercel.com/docs/projects/managing-projects',
      },
      {
        id: 'ant-popconfirm',
        example: 'confirm-destructive/ant-popconfirm',
        source: 'ant',
        variation: 'Inline confirm',
        name: 'Popconfirm',
        summary: 'Ant Design: Popconfirm anchors a small bubble with title, optional description, Cancel and a confirm button that defaults to "OK".',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', pad: 1, frame: 'bar', children: [{ t: 'text', w: 20, size: 'sm', label: 'Suppliers' }] },
            { t: 'stack', gap: 0, pad: 2, note: 'table pushed down to leave room for the bubble', children: [
              { t: 'spacer', h: '72px' },
              { t: 'row', gap: 2, pad: 1, tone: 'muted', children: [{ t: 'text', w: 25, size: 'sm', label: 'Name' }, { t: 'text', w: 15, size: 'sm', label: 'Country' }, { t: 'text', w: 15, size: 'sm', label: 'Category' }, { t: 'text', w: 12, size: 'sm', label: 'Contracts' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', note: 'row being deleted', children: [{ t: 'text', w: 25, size: 'sm', label: 'Kestrel Metals' }, { t: 'text', w: 15, size: 'sm', label: 'Poland' }, { t: 'text', w: 15, size: 'sm', label: 'Steel' }, { t: 'text', w: 12, size: 'sm', label: '2' }, { t: 'spacer', grow: true }, part('Destructive trigger', { t: 'button', label: 'Delete', variant: 'link' })] },
              { t: 'table', cols: 5, rows: 3 },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'bubble opens above the Delete link on the Kestrel Metals row', children: [
              { t: 'stack', gap: 1, pad: 2, w: '280px', frame: 'card', note: 'bubble anchored to Delete', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 90, size: 'sm', label: 'Delete supplier Kestrel Metals?' }] },
                part('Consequence text', { t: 'text', w: 100, size: 'xs', label: '2 open contracts will be unlinked.', tone: 'muted' }),
                { t: 'row', gap: 1, justify: 'end', children: [part('Cancel button', { t: 'button', label: 'Cancel', variant: 'secondary' }), part('Destructive button', { t: 'button', label: 'Delete', variant: 'primary' })] },
              ] },
            ] },
          ],
        },
        anatomy: ['Destructive trigger', 'Consequence text', 'Cancel button', 'Destructive button'],
        do: ['Change okText from "OK" to the action verb', 'Use the description for side effects', 'Mark the confirm button as danger'],
        dont: ['Use a popconfirm for bulk deletes', 'Keep the default "OK" label', 'Put a long form inside the bubble'],
        sourceUrl: 'https://ant.design/components/popconfirm',
      },
    ],
  },

  // ───────────────────────────── Drawer ─────────────────────────────
  {
    slug: 'drawer',
    name: 'Drawer',
    category: 'overlays',
    level: 'component',
    domains: ['saas', 'enterprise', 'crm', 'project-management', 'consumer'],
    composedOf: [],
    aliases: ['side panel', 'side sheet', 'slide-over', 'flyout', 'bottom sheet', 'off-canvas'],
    names: [
      { source: 'atlassian', name: 'Drawer', url: 'https://atlassian.design/components/drawer/' },
      { source: 'ant', name: 'Drawer', url: 'https://ant.design/components/drawer' },
      { source: 'shadcn', name: 'Sheet', url: 'https://ui.shadcn.com/docs/components/sheet' },
      { source: 'shadcn', name: 'Drawer', url: 'https://ui.shadcn.com/docs/components/drawer' },
      { source: 'fluent', name: 'Drawer', url: 'https://fluent2.microsoft.design/components/web/react/core/drawer/usage' },
      { source: 'material', name: 'Side sheets', url: 'https://m3.material.io/components/side-sheets/overview' },
      { source: 'apple', name: 'Sheets', url: 'https://developer.apple.com/design/human-interface-guidelines/sheets' },
    ],
    description: 'A panel from a screen edge for details, forms or navigation without leaving.',
    beginner: {
      what: 'A panel that slides in from the side, or up from the bottom on phones, while the page stays behind it.',
      analogy: 'Like pulling out a desk drawer: the desk stays put.',
      parts: [
        { name: 'Panel', what: 'The sliding surface that holds the content.' },
        { name: 'Panel header', what: 'Title of what is open, plus close and expand buttons.' },
        { name: 'Panel body', what: 'The details, form fields or links inside.' },
        { name: 'Panel footer', what: 'Save and Cancel buttons fixed at the bottom.' },
        { name: 'Scrim', what: 'An optional dim layer; without it, the page stays usable.' },
        { name: 'Drag handle', what: 'On bottom sheets, a small bar to pull up or down.' },
      ],
    },
    variations: [
      { name: 'Detail side panel', what: 'Opens a record beside or over a list, keeping the list in view.', bestFor: 'Previewing records from lists and boards' },
      { name: 'Form drawer', what: 'A modal side panel for create or edit forms.', bestFor: 'Forms too long for a dialog' },
      { name: 'Navigation drawer', what: 'Slides in from the left with the main navigation.', bestFor: 'Compact and mobile layouts' },
      { name: 'Bottom sheet', what: 'Rises from the bottom and rests at set heights.', bestFor: 'Phone tasks within thumb reach' },
    ],
    useWhen: [
      'Show or edit an item while keeping the list visible',
      'Fit forms that are too long for a dialog',
      'Hide navigation on small screens',
    ],
    avoidWhen: [
      'Give main destinations their own page and URL',
      'Avoid stacking a drawer on top of another drawer',
      'Use a dialog to confirm risky actions inside drawers',
    ],
    a11y: [
      'Trap focus only in modal drawers; label non-modal panels as regions',
      'Move focus to the panel heading, then back to the trigger',
      'Close on Escape and warn first about unsaved changes',
      'Give bottom sheets a close button, not just a drag gesture',
    ],
    uiSdk: ['drawer', 'dialog', 'button', 'tabs', 'field', 'scroll-area'],
    related: ['modal-dialog', 'master-detail', 'side-navigation', 'property-panel', 'record-page'],
    rules: ['progressive-disclosure', 'tools-open-mid-use', 'common-region', 'focus-visible', 'keyboard-first', 'figure-ground', 'flow'],
    variants: [
      {
        id: 'jira-work-item-sidebar', example: 'drawer/jira-issue-side-panel',
        source: 'jira',
        variation: 'Detail side panel',
        name: 'Work item in sidebar',
        summary: 'Jira: a board setting opens selected work items as a right sidebar instead of a centred dialog, so the board stays visible.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'md', label: 'NW board' }, { t: 'text', w: 15, size: 'xs', label: 'Sprint 25', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Filter' }] },
              { t: 'grid', cols: 4, gap: 2, children: [
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 40, size: 'xs', label: 'Todo 3', tone: 'muted' }, { t: 'list', rows: 3, lines: 2 }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 50, size: 'xs', label: 'In progress 2', tone: 'muted' }, { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'active card: NW-482', children: [{ t: 'text', size: 'sm', label: 'Checkout fails when coupon and gift card are combined' }, { t: 'text', w: 30, size: 'xs', label: 'NW-482', tone: 'muted' }] }, { t: 'list', rows: 1, lines: 2 }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 50, size: 'xs', label: 'In review 2', tone: 'muted' }, { t: 'list', rows: 2, lines: 2 }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 40, size: 'xs', label: 'Done 1', tone: 'muted' }, { t: 'list', rows: 1, lines: 2 }] },
              ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'non-modal: the board stays usable behind', children: [{ t: 'stack', gap: 2, pad: 2, w: '40%', frame: 'card', note: 'Panel', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', note: 'Panel header', children: [{ t: 'text', w: 20, size: 'xs', label: 'Northwind', tone: 'muted' }, { t: 'text', w: 15, size: 'xs', label: '› NW-482' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Watch' }, { t: 'button', variant: 'icon', label: 'Open full page' }, { t: 'button', variant: 'icon', label: 'Close issue' }] },
              { t: 'stack', gap: 2, note: 'Panel body', children: [
                { t: 'text', w: 90, size: 'lg', label: 'Checkout fails when coupon and gift card are combined' },
                { t: 'row', gap: 1, children: [{ t: 'button', label: 'In progress ▾', variant: 'secondary' }, { t: 'button', label: 'Create branch', variant: 'secondary' }] },
                { t: 'text', w: 30, size: 'xs', label: 'Description', tone: 'muted' },
                { t: 'text', lines: 2, size: 'sm' },
                { t: 'grid', cols: '1fr 2fr', gap: 1, children: [
                  { t: 'text', w: 60, size: 'xs', label: 'Assignee', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Priya Raman' }] },
                  { t: 'text', w: 60, size: 'xs', label: 'Reporter', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Sam Okafor' }] },
                  { t: 'text', w: 60, size: 'xs', label: 'Priority', tone: 'muted' }, { t: 'text', w: 30, size: 'sm', label: 'Urgent' },
                  { t: 'text', w: 60, size: 'xs', label: 'Labels', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'badge' }, { t: 'badge' }] },
                  { t: 'text', w: 60, size: 'xs', label: 'Due', tone: 'muted' }, { t: 'text', w: 30, size: 'sm', label: 'Dec 19' },
                ] },
                { t: 'text', w: 30, size: 'xs', label: 'Activity', tone: 'muted' },
                { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'Jonas Weber' }, { t: 'text', size: 'sm', label: 'Reproduced on staging with code HOLIDAY20.' }] },
              ] },
            ] }] },
          ],
        },
        anatomy: ['Panel', 'Panel header', 'Panel body'],
        do: ['Keep the board usable so the next card is one click away', 'Let people choose sidebar or dialog in view settings', 'Offer a way to open the item in a new tab'],
        dont: ['Add a scrim to a panel meant for browsing', 'Reset the panel tab when switching cards', 'Squeeze the board until cards become unreadable'],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/customize-your-view-of-the-board-and-backlog/',
      },
      {
        id: 'hubspot-record-preview',
        source: 'hubspot',
        variation: 'Detail side panel',
        name: 'Record preview',
        summary: 'HubSpot: hovering a table row reveals a preview icon; the right panel holds properties, activities and associations, with View record at the bottom.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', children: [{ t: 'icon' }, { t: 'input', placeholder: 'Search HubSpot', icon: 'search', w: '260px' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'lg', label: 'Contacts' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Create contact', variant: 'primary' }] },
              { t: 'tabs', items: ['All contacts', 'My contacts', 'Unassigned contacts'], active: 0 },
              { t: 'table', cols: 6, rows: 9, header: ['Name', 'Email', 'Phone', 'Contact owner', 'Lead status', 'Last activity'], select: true },
            ] },
            { t: 'overlay', place: 'right', note: 'Panel', children: [
              { t: 'stack', gap: 2, pad: 2, w: '380px', subject: true, children: [
                { t: 'row', gap: 2, align: 'center', note: 'Panel header', children: [{ t: 'text', w: 30, size: 'sm', label: 'Contact preview' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'stack', gap: 2, note: 'Panel body', children: [
                  { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'lg' }, { t: 'stack', gap: 0, children: [{ t: 'text', w: 80, size: 'md', label: 'Hana Sato' }, { t: 'text', w: 80, size: 'xs', label: 'VP Ops, Brightline Freight', tone: 'muted' }] }] },
                  { t: 'text', w: 40, size: 'sm', label: 'About this contact' },
                  { t: 'grid', cols: '1fr 1fr', gap: 1, children: [
                    { t: 'text', w: 60, size: 'xs', label: 'Lifecycle stage', tone: 'muted' }, { t: 'text', w: 60, size: 'sm', label: 'Opportunity' },
                    { t: 'text', w: 60, size: 'xs', label: 'Contact owner', tone: 'muted' }, { t: 'text', w: 60, size: 'sm', label: 'Leo Martins' },
                  ] },
                  { t: 'text', w: 40, size: 'sm', label: 'Recent activities' },
                  { t: 'list', rows: 2, leading: 'icon', lines: 2 },
                  { t: 'text', w: 40, size: 'sm', label: 'Upcoming activities' },
                  { t: 'list', rows: 1, leading: 'icon', lines: 2 },
                  { t: 'text', w: 40, size: 'sm', label: 'Companies (1)' },
                ] },
                { t: 'row', note: 'Panel footer', children: [{ t: 'button', label: 'View record', variant: 'secondary', w: '100%' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Panel', 'Panel header', 'Panel body', 'Panel footer'],
        do: ['Show the properties people check most', 'Autosave edits made in the preview', 'Link to the full record from the panel foot'],
        dont: ['Duplicate the whole record page in the panel', 'Lose table selection when the preview closes', 'Hide section headers that collapse long groups'],
        sourceUrl: 'https://knowledge.hubspot.com/records/preview-a-record',
      },
      {
        id: 'fluent-overlay-drawer',
        source: 'fluent',
        variation: 'Form drawer',
        name: 'Overlay drawer',
        summary: 'Fluent 2: overlay drawers are modal by default and grey out the page; keep them to two or three steps and never stack them.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'accent', align: 'center', children: [{ t: 'icon' }, { t: 'text', w: 30, size: 'sm', label: 'Northwind admin center' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'text', w: 20, size: 'lg', label: 'Active users' },
              { t: 'table', cols: 5, rows: 9, header: ['Display name', 'Username', 'Licenses', 'Department', 'Sign-in'], select: true },
            ] },
            { t: 'overlay', place: 'right', note: 'Scrim', children: [
              { t: 'stack', gap: 2, pad: 3, w: '420px', h: '100%', note: 'Panel', subject: true, children: [
                { t: 'row', align: 'center', note: 'Panel header', children: [{ t: 'text', w: 50, size: 'lg', label: 'Add a user' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'stack', gap: 2, grow: true, note: 'Panel body', children: [
                  { t: 'row', gap: 2, children: [{ t: 'input', label: 'First name', grow: true }, { t: 'input', label: 'Last name', grow: true }] },
                  { t: 'input', label: 'Display name', placeholder: 'Jordan Patel' },
                  { t: 'input', label: 'Username', placeholder: 'jordan.patel@contoso.com' },
                  { t: 'input', label: 'Department', icon: 'chevron', placeholder: 'Finance' },
                  { t: 'checkbox', on: true, label: 'Assign Microsoft 365 E3 license' },
                ] },
                { t: 'row', gap: 1, note: 'Panel footer', children: [{ t: 'button', label: 'Add user', variant: 'primary' }, { t: 'button', label: 'Cancel', variant: 'secondary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Panel', 'Panel header', 'Panel body', 'Panel footer'],
        do: ['Keep drawer tasks to two or three steps', 'Warn before closing when inputs would be lost', 'Show errors inline next to the failing section'],
        dont: ['Open several overlay drawers at once', 'Put frequently confirmed actions in an overlay drawer', 'Use a drawer for long, complex workflows'],
        sourceUrl: 'https://fluent2.microsoft.design/components/web/react/core/drawer/usage',
      },
      {
        id: 'material-modal-navigation-drawer', example: 'drawer/material-navigation-drawer',
        source: 'material',
        variation: 'Navigation drawer',
        name: 'Modal navigation drawer',
        summary: 'Material 3: a modal navigation drawer is a list in a side sheet over a scrim; tap the scrim or swipe to dismiss.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', children: [{ t: 'button', variant: 'icon', label: 'Open navigation' }, { t: 'text', w: 40, size: 'md', label: 'My files' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'text', w: 60, size: 'sm', label: 'Q4 board deck.pdf' },
              { t: 'text', w: 60, size: 'sm', label: 'Holiday lookbook' },
              { t: 'text', w: 60, size: 'sm', label: 'Supplier contracts' },
              { t: 'text', w: 60, size: 'sm', label: 'Inventory December.xlsx' },
              { t: 'list', rows: 3, leading: 'icon', lines: 2 },
            ] },
            { t: 'overlay', place: 'left', note: 'Scrim', children: [
              { t: 'stack', gap: 1, pad: 2, w: '80%', h: '100%', note: 'Panel', subject: true, children: [
                part('Panel header', { t: 'text', w: 60, size: 'sm', label: 'Files', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Close navigation' }),
                { t: 'stack', gap: 1, note: 'Panel body', children: [
                  { t: 'row', gap: 2, pad: 1, frame: 'panel', align: 'center', note: 'active destination', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'My files' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Shared with me' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: '6' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Recent' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Starred' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Trash' }] },
                  { t: 'divider' },
                  { t: 'text', w: 30, size: 'xs', label: 'Folders', tone: 'muted' },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Finance' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Product photos' }] },
                  { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Contracts' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Scrim', 'Panel', 'Panel header', 'Panel body'],
        do: ['Keep one destination marked active at all times', 'Use short labels that never truncate', 'Place icons before labels when used'],
        dont: ['Pair the drawer with a navigation bar', 'Anchor it to the end edge in left-to-right layouts', 'Hide core actions only inside the drawer'],
        sourceUrl: 'https://m3.material.io/components/navigation-drawer/guidelines',
      },
      {
        id: 'apple-nonmodal-sheet', example: 'drawer/apple-sheet-detents',
        source: 'apple',
        variation: 'Bottom sheet',
        name: 'Nonmodal sheet with detents',
        summary: 'Apple HIG: resizable sheets rest at medium or large detents with a grabber; a nonmodal sheet leaves the map behind it usable.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 2, grow: true, note: 'map stays usable behind the sheet', children: [
              { t: 'row', justify: 'end', children: [{ t: 'button', variant: 'icon', label: 'Search places' }] },
              { t: 'image', ratio: '4/3' },
            ] },
            { t: 'overlay', place: 'bottom', scrim: false, note: 'nonmodal sheet at the medium detent', children: [{ t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Panel', subject: true, children: [
              { t: 'row', justify: 'center', note: 'Drag handle', children: [{ t: 'text', w: 10, size: 'xs', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', note: 'Panel header', children: [{ t: 'input', placeholder: 'Search places', icon: 'search', grow: true }, { t: 'button', variant: 'icon', label: 'Close sheet' }] },
              { t: 'stack', gap: 2, note: 'Panel body', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Favourites', tone: 'muted' },
                { t: 'row', gap: 3, children: [
                  { t: 'stack', gap: 0, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'text', size: 'xs', label: 'Home' }, { t: 'text', size: 'xs', label: '12 min', tone: 'muted' }] },
                  { t: 'stack', gap: 0, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'text', size: 'xs', label: 'Work' }, { t: 'text', size: 'xs', label: '24 min', tone: 'muted' }] },
                  { t: 'stack', gap: 0, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'text', size: 'xs', label: 'Add' }] },
                ] },
                { t: 'text', w: 30, size: 'xs', label: 'Nearby', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Tartine Bakery' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'xs', label: 'Bakery · 0.4 mi', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Dolores Park' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'xs', label: 'Park · 0.5 mi', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Ritual Coffee' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'xs', label: 'Coffee · 0.7 mi', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Bi-Rite Market' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'xs', label: 'Grocery · 0.8 mi', tone: 'muted' }] },
              ] },
            ] }] },
          ],
        },
        anatomy: ['Drag handle', 'Panel', 'Panel header', 'Panel body'],
        do: ['Include a grabber on resizable sheets', 'Pair Done with Cancel or Back', 'Use nonmodal sheets when people must keep editing behind'],
        dont: ['Show Cancel, Done and Back together', 'Rely on the drag gesture as the only way out', 'Use medium detents for content needing full height'],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/sheets',
      },
      {
        id: 'clickup-task-drawer',
        source: 'clickup',
        variation: 'Detail side panel',
        name: 'Task in sidebar mode',
        summary: 'ClickUp: in sidebar mode a task docks narrow on the right with no scrim; a Switch layout button flips between sidebar, modal and full screen.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 30, size: 'lg', label: 'Website refresh' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'primary', label: 'Add task' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'IN PROGRESS', tone: 'accent' }, { t: 'text', w: 5, size: 'xs', tone: 'muted', label: '4' }] },
              { t: 'table', cols: 4, rows: 4, header: ['Name', 'Assignee', 'Due date', 'Priority'] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'TO DO', tone: 'muted' }, { t: 'text', w: 5, size: 'xs', tone: 'muted', label: '6' }] },
              { t: 'table', cols: 4, rows: 3, header: ['Name', 'Assignee', 'Due date', 'Priority'] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'non-modal: the list stays usable behind', children: [{ t: 'stack', gap: 2, pad: 2, w: '36%', frame: 'card', note: 'Panel', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', note: 'Panel header', children: [
                { t: 'text', w: 40, size: 'xs', tone: 'muted', label: 'Website refresh / NW-142' },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 0, note: 'Layout switch', children: [{ t: 'button', variant: 'icon', label: 'Switch layout' }] },
                { t: 'button', variant: 'icon', label: 'Expand' },
                { t: 'button', variant: 'icon', label: 'Close' },
              ] },
              { t: 'stack', gap: 2, note: 'Panel body', children: [
                { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Task' }] },
                { t: 'text', w: 80, size: 'lg', label: 'Update pricing page' },
                { t: 'grid', cols: '1fr 2fr', gap: 1, children: [
                  { t: 'text', w: 70, size: 'xs', tone: 'muted', label: 'Status' }, { t: 'row', gap: 0, children: [{ t: 'badge', label: 'IN PROGRESS', tone: 'accent' }] },
                  { t: 'text', w: 70, size: 'xs', tone: 'muted', label: 'Assignees' }, { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ana' }] },
                  { t: 'text', w: 70, size: 'xs', tone: 'muted', label: 'Dates' }, { t: 'text', w: 60, size: 'sm', label: 'Apr 2 → Apr 9' },
                  { t: 'text', w: 70, size: 'xs', tone: 'muted', label: 'Priority' }, { t: 'text', w: 30, size: 'sm', label: 'High' },
                ] },
                { t: 'text', lines: 3, size: 'sm' },
                { t: 'text', w: 40, size: 'sm', label: '▸ Subtasks 3' },
              ] },
            ] }] },
          ],
        },
        anatomy: ['Panel', 'Panel header', 'Layout switch', 'Panel body'],
        do: [
          'Keep the list usable while a task is docked',
          'Remember the chosen layout for the next task',
          'Offer a one-click switch to full screen',
        ],
        dont: [
          'Dim the list behind a docked task',
          'Close the panel when people click the list',
          'Cram every task section into the narrow panel',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/29665520762647-Task-layouts',
      },
    ],
  },

  // ───────────────────────────── Popover menu ─────────────────────────────
  {
    slug: 'popover-menu',
    name: 'Popover menu',
    category: 'overlays',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'consumer'],
    composedOf: [],
    aliases: ['dropdown menu', 'action menu', 'context menu', 'kebab menu', 'overflow menu', 'slash menu'],
    names: [
      { source: 'material', name: 'Menus', url: 'https://m3.material.io/components/menus/overview' },
      { source: 'carbon', name: 'Menu', url: 'https://carbondesignsystem.com/components/menu/usage/' },
      { source: 'atlassian', name: 'Dropdown menu', url: 'https://atlassian.design/components/dropdown-menu/' },
      { source: 'primer', name: 'ActionMenu', url: 'https://primer.style/product/components/action-menu/' },
      { source: 'ant', name: 'Dropdown', url: 'https://ant.design/components/dropdown' },
      { source: 'shadcn', name: 'Dropdown Menu', url: 'https://ui.shadcn.com/docs/components/dropdown-menu' },
      { source: 'shadcn', name: 'Popover', url: 'https://ui.shadcn.com/docs/components/popover' },
      { source: 'shadcn', name: 'Context Menu', url: 'https://ui.shadcn.com/docs/components/context-menu' },
    ],
    description: 'A small list of actions or options that opens beside its trigger.',
    beginner: {
      what: 'A little list that drops down when you click "⋯" or right-click something, showing what you can do. It closes after a pick.',
      analogy: 'Like a waiter bringing the dessert menu only when asked.',
      parts: [
        { name: 'Trigger', what: 'The button, item or key that opens the menu.' },
        { name: 'Menu surface', what: 'The floating box holding the options.' },
        { name: 'Menu item', what: 'One action or option, with an optional icon.' },
        { name: 'Shortcut hint', what: 'The keyboard keys for that action, on the right.' },
        { name: 'Group divider', what: 'A thin line or title separating related groups.' },
        { name: 'Submenu', what: 'An item with an arrow that opens a side list.' },
        { name: 'Menu search', what: 'Typed text that narrows a long list.' },
      ],
    },
    variations: [
      { name: 'Action menu', what: 'A button, often ⋯, opens actions for one object.', bestFor: 'Row and card actions' },
      { name: 'Context menu', what: 'Right-click opens actions where the pointer is.', bestFor: 'Dense lists, boards and canvases' },
      { name: 'Searchable menu', what: 'Typing narrows a long list of commands or block types.', bestFor: 'Inserting or converting content' },
      { name: 'Option picker', what: 'Sets one value, like status, with the current value checked.', bestFor: 'Status, priority and type fields' },
    ],
    useWhen: [
      'Hold actions that do not fit as visible buttons',
      'Keep secondary actions from competing with the primary one',
      'Give power users right-click access on items',
    ],
    avoidWhen: [
      'Show one or two actions as plain buttons instead',
      'Keep the screen\'s main action out of menus',
      'Use real navigation for moving between sections',
    ],
    a11y: [
      'Use aria-haspopup, aria-expanded, role="menu" and role="menuitem"',
      'Move with arrows, close with Escape, return focus to trigger',
      'Offer every context-menu action through a visible control too',
      'Mark destructive items with text and icon, not red alone',
    ],
    uiSdk: ['menu', 'trigger-menu', 'popover', 'command', 'listbox', 'button', 'shortcuts'],
    related: ['command-palette', 'tooltip', 'bulk-actions', 'keyboard-shortcuts', 'split-button'],
    rules: ['progressive-disclosure', 'hicks-law', 'keyboard-first', 'recognition-over-recall', 'proximity', 'figure-ground'],
    variants: [
      {
        id: 'primer-action-menu',
        source: 'primer',
        variation: 'Action menu',
        name: 'ActionMenu',
        summary: 'Primer: ActionMenu combines ActionList and Overlay; dividers and section titles group items, and it holds no inputs or checkboxes.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 2, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'card', children: [
              { t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Migrate settlement job to Node 22 #2231' }, { t: 'chip', label: 'infra' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' },
              part('Trigger', { t: 'button', variant: 'icon', label: '⋯' }),
            ] },
            { t: 'list', rows: 6, leading: 'icon', trailing: 'button', lines: 1 },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored below the ⋯ trigger', children: [
              { t: 'stack', gap: 0, pad: 1, w: '260px', frame: 'card', note: 'Menu surface', subject: true, children: [
                { t: 'text', w: 40, size: 'xs', label: 'Comment', tone: 'muted' },
                { t: 'stack', gap: 0, note: 'Menu item', children: [item('Copy link'), item('Quote reply', 'R')] },
                item('Reference in new issue'),
                { t: 'divider' },
                item('Edit'), item('Hide'),
                { t: 'stack', gap: 0, note: 'Group divider', children: [{ t: 'divider' }] },
                { t: 'row', gap: 1, pad: 1, align: 'center', note: 'danger item', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Delete comment' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger', 'Menu surface', 'Menu item', 'Group divider'],
        do: ['Group items with dividers and section titles', 'Give every item an icon, or none at all', 'Reserve trailing visuals for submenus and shortcuts'],
        dont: ['Put a filter input or checkbox inside the menu', 'Use crossmark icons on selectable items', 'Show selected submenu values as trailing visuals'],
        sourceUrl: 'https://primer.style/product/components/action-menu/guidelines',
      },
      {
        id: 'linear-context-menu',
        source: 'linear',
        variation: 'Context menu',
        name: 'Issue context menu',
        summary: 'Linear: right-click any issue in a list, board or sub-issue list to change properties or copy details like the branch name.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 2, pad: 2, children: [
            { t: 'stack', gap: 1, grow: true, children: [
              { t: 'list', rows: 3, leading: 'checkbox', trailing: 'badge', lines: 1 },
              { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', note: 'Trigger', children: [{ t: 'checkbox' }, { t: 'text', w: 15, size: 'xs', label: 'ENG-1301', tone: 'muted' }, { t: 'text', w: 50, size: 'sm', label: 'Rate-limit public search API' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'Todo' }] },
              { t: 'list', rows: 5, leading: 'checkbox', trailing: 'badge', lines: 1 },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'opens at the pointer after right-clicking ENG-1301', children: [{ t: 'row', gap: 1, align: 'start', subject: true, children: [
            { t: 'stack', gap: 0, pad: 1, w: '240px', frame: 'card', note: 'Menu surface', children: [
              { t: 'stack', gap: 0, note: 'Menu item', children: [item('Status', 'S ›')] },
              item('Assignee', 'A ›'), item('Priority', 'P ›'), item('Labels', 'L ›'),
              { t: 'divider' },
              { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Copy ID' }, { t: 'spacer', grow: true }, part('Shortcut hint', { t: 'text', w: 100, size: 'xs', label: '⌘.', tone: 'muted' })] },
              item('Copy git branch name', '⌘⇧.'),
              { t: 'stack', gap: 0, note: 'Group divider', children: [{ t: 'divider' }] },
              item('Delete', '⌘⌫'),
            ] },
            { t: 'stack', gap: 0, pad: 1, w: '180px', frame: 'card', note: 'Submenu', children: [
              { t: 'input', placeholder: 'Change status…' },
              { t: 'radio', label: 'Backlog' }, { t: 'radio', on: true, label: 'Todo' }, { t: 'radio', label: 'In Progress' }, { t: 'radio', label: 'Done' }, { t: 'radio', label: 'Canceled' },
            ] },
            ] }] },
          ],
        },
        anatomy: ['Trigger', 'Menu surface', 'Menu item', 'Shortcut hint', 'Group divider', 'Submenu'],
        do: ['Show each item\'s shortcut so the menu teaches keys', 'Apply the action to every selected row', 'Offer the same menu on boards and lists'],
        dont: ['Hide actions only in the context menu', 'Open submenus with no hover delay', 'Mix copy actions into property groups'],
        sourceUrl: 'https://linear.app/changelog/2020-08-26-better-menus-and-view-options',
      },
      {
        id: 'notion-block-menu',
        idAliases: ['notion-slash-menu'],
        source: 'notion',
        variation: 'Searchable menu',
        name: 'Block handle menu',
        summary: 'Notion: the ⋮⋮ handle beside a block opens its actions with search on top; Turn into, Duplicate, Copy link and Delete act on that block.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 2, pad: 3, subject: true, children: [
            { t: 'stack', gap: 1, grow: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                part('Trigger', { t: 'button', variant: 'icon', label: '⋮⋮' }),
                { t: 'text', w: 70, size: 'xl', label: 'Holiday launch checklist' },
              ] },
              { t: 'text', size: 'sm', label: 'Everything that has to ship before the storefront banner goes live on December 20.' },
              { t: 'checkbox', on: true, label: 'Final copy for the gift guide approved by Maya' },
              { t: 'checkbox', label: 'Discount codes tested with gift cards (see NW-482)' },
              { t: 'stack', pad: 1, frame: 'panel', children: [{ t: 'text', size: 'sm', label: 'Freeze deploys from Dec 23 to Jan 2, except hotfixes.' }] },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'opens to the left of the handle beside the heading', children: [
              { t: 'stack', gap: 0, pad: 1, w: '260px', frame: 'card', note: 'Menu surface', children: [
                part('Menu search', { t: 'input', placeholder: 'Search actions…', icon: 'search', grow: true }),
                { t: 'text', w: 40, size: 'xs', label: 'Heading', tone: 'muted' },
                { t: 'stack', gap: 0, note: 'Menu item', children: [item('Delete', 'Del')] },
                item('Duplicate', '⌘D'),
                { t: 'stack', gap: 0, note: 'Submenu', children: [item('Turn into', '›')] },
                item('Copy link to block'),
                { t: 'stack', gap: 0, note: 'Group divider', children: [{ t: 'divider' }] },
                { t: 'text', w: 40, size: 'xs', label: 'Colour', tone: 'muted' },
                item('Default'), item('Highlight'),
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger', 'Menu surface', 'Menu search', 'Menu item', 'Submenu', 'Group divider'],
        do: ['Start the menu with a search field', 'Title the first group with the block\'s current type', 'Open Turn into as its own searchable list'],
        dont: ['Show handles on every block when nothing is hovered', 'Lose the search text when Turn into opens', 'Split dragging and the menu across two handles'],
        sourceUrl: 'https://www.notion.com/help/writing-and-editing-basics',
      },
      {
        id: 'clickup-status-picker',
        source: 'clickup',
        variation: 'Option picker',
        name: 'Status picker',
        summary: 'ClickUp: statuses sit in Active, Done and Closed groups, plus Not Started via a ClickApp; Complete is the default Closed status.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '420px', children: [
            { t: 'text', w: 80, size: 'lg', label: 'Update onboarding emails for Q3' },
            { t: 'grid', cols: '1fr 2fr', gap: 1, children: [
              { t: 'text', w: 60, size: 'xs', label: 'Status', tone: 'muted' }, part('Trigger', { t: 'badge', label: 'IN REVIEW', tone: 'accent' }),
              { t: 'text', w: 60, size: 'xs', label: 'Assignees', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }] },
              { t: 'text', w: 60, size: 'xs', label: 'Due date', tone: 'muted' }, { t: 'text', w: 30, size: 'sm', label: 'Aug 14' },
              { t: 'text', w: 60, size: 'xs', label: 'Priority', tone: 'muted' }, { t: 'text', w: 30, size: 'sm', label: 'High' },
            ] },
            { t: 'text', lines: 3, size: 'sm' },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'dropdown anchored below the IN REVIEW status badge', children: [
            { t: 'stack', gap: 0, pad: 1, w: '240px', frame: 'card', note: 'Menu surface', subject: true, children: [
              { t: 'stack', gap: 0, note: 'Group divider', children: [{ t: 'text', w: 40, size: 'xs', label: 'Not started', tone: 'muted' }] },
              { t: 'row', gap: 1, pad: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'TO DO' }] },
              { t: 'text', w: 40, size: 'xs', label: 'Active', tone: 'muted' },
              { t: 'row', gap: 1, pad: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'IN PROGRESS' }] },
              { t: 'row', gap: 1, pad: 1, frame: 'panel', note: 'Menu item', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'IN REVIEW' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '✓' }] },
              { t: 'text', w: 40, size: 'xs', label: 'Done', tone: 'muted' },
              { t: 'row', gap: 1, pad: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'SHIPPED' }] },
              { t: 'text', w: 40, size: 'xs', label: 'Closed', tone: 'muted' },
              { t: 'row', gap: 1, pad: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'COMPLETE' }] },
            ] },
            ] },
          ],
        },
        anatomy: ['Trigger', 'Menu surface', 'Group divider', 'Menu item'],
        do: ['Group options by meaning: not started, active, done, closed', 'Mark the current value with a check', 'Keep status names short and uppercase-consistent'],
        dont: ['Rely on colour dots alone to tell statuses apart', 'Drop the To do start or Complete end point', 'Mix custom statuses across groups without headers'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309452618647-Manage-task-statuses',
      },
      {
        id: 'clickup-row-context-menu',
        source: 'clickup',
        variation: 'Context menu',
        name: 'Task context menu',
        summary: 'ClickUp: right-clicking a task row opens quick Copy link, Copy ID and New tab buttons, grouped submenus, a danger group, then Sharing & Permissions.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 25, size: 'sm', label: 'Northwind · Hiring pipeline' }, { t: 'spacer', grow: true }, { t: 'tabs', items: ['List', 'Board', 'Table'], active: 0, style: 'underline' },
            ] },
            { t: 'row', gap: 2, children: [
              { t: 'stack', gap: 1, pad: 2, grow: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'INTERVIEW', tone: 'accent' }, { t: 'text', w: 10, size: 'xs', label: '3', tone: 'muted' }] },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Maya Okafor · Senior designer' }, { t: 'spacer', grow: true }, { t: 'chip', label: '5–8 yrs' }] },
                { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'card', note: 'right-clicked row', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Leo Brandt · Product engineer' }, { t: 'spacer', grow: true }, { t: 'chip', label: '2–4 yrs' }] },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ines Duarte · Data analyst' }, { t: 'spacer', grow: true }, { t: 'chip', label: '2–4 yrs' }] },
                { t: 'text', w: 15, size: 'sm', label: '+ Add task', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'OFFER' }, { t: 'text', w: 10, size: 'xs', label: '1', tone: 'muted' }] },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Sam Novak · Support lead' }, { t: 'spacer', grow: true }, { t: 'chip', label: '8+ yrs' }] },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'opens at the pointer on the right-clicked row', children: [
              { t: 'stack', gap: 0, pad: 1, w: '260px', frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, note: 'Quick action row', children: [{ t: 'button', variant: 'secondary', label: 'Copy link' }, { t: 'button', variant: 'secondary', label: 'Copy ID' }, { t: 'button', variant: 'secondary', label: 'New tab' }] },
                { t: 'divider' },
                { t: 'stack', gap: 0, note: 'Menu group', children: [item('Favorite', '›'), item('Rename'), item('Follow task'), item('Remind me in Inbox', '›')] },
                { t: 'divider' },
                item('Move to'),
                { t: 'stack', gap: 0, note: 'Submenu item', children: [item('Add to', '›')] },
                item('Merge'), item('Duplicate'), item('Convert to', '›'), item('Templates', '›'),
                { t: 'divider' },
                item('Relationships', '›'), item('Task type', '›'),
                { t: 'divider' },
                { t: 'stack', gap: 0, note: 'Danger group', children: [item('Archive'), item('Delete')] },
                { t: 'row', gap: 0, pad: 1, note: 'Sharing button', children: [{ t: 'button', variant: 'primary', label: 'Sharing & Permissions', w: '100%' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Quick action row', 'Menu group', 'Submenu item', 'Danger group', 'Sharing button'],
        do: ['Put the most-used copy actions as buttons on top', 'Group related actions between dividers', 'Keep Archive and Delete together at the bottom', 'Mark items that open submenus with an arrow'],
        dont: ['Show actions the person lacks permission for', 'Mix destructive items into everyday groups', 'Hide sharing deep inside a submenu'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34908401465111-Task-settings-menu',
      },
      {
        id: 'clickup-status-dropdown',
        source: 'clickup',
        variation: 'Searchable menu',
        name: 'Search statuses',
        summary: 'ClickUp: clicking a task’s status opens a searchable status list; each status shows a progress icon, the current one is ticked, and Closed sits apart.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '440px', children: [
            { t: 'text', w: 70, size: 'lg', label: 'Leo Brandt – Product engineer' },
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'text', w: 20, size: 'xs', label: 'Status', tone: 'muted' },
              { t: 'row', gap: 1, align: 'center', note: 'status pill opens the menu', children: [{ t: 'badge', label: 'SCREEN', tone: 'accent' }, { t: 'button', variant: 'icon', label: '›' }, { t: 'button', variant: 'icon', label: '✓' }] },
            ] },
            { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'xs', label: 'Assignees', tone: 'muted' }, { t: 'avatar', size: 'sm' }, { t: 'text', w: 20, size: 'sm', label: 'Priya' }] },
            { t: 'text', lines: 3, size: 'sm' },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'dropdown anchored below the SCREEN status pill', children: [
              { t: 'stack', gap: 0, pad: 1, w: '250px', frame: 'card', subject: true, children: [
                { t: 'stack', gap: 0, note: 'Status search', children: [{ t: 'input', placeholder: 'Search…', icon: 'search' }] },
                { t: 'stack', gap: 0, note: 'Status group', children: [
                  { t: 'text', w: 40, size: 'xs', label: 'Statuses', tone: 'muted' },
                  { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'row', gap: 0, note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] }, { t: 'text', w: 60, size: 'sm', label: 'APPLIED' }] },
                  { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'panel', note: 'Current check', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'SCREEN' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'sm', label: '✓' }] },
                  { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'INTERVIEW' }] },
                  { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'OFFER' }] },
                ] },
                { t: 'divider' },
                { t: 'stack', gap: 0, note: 'Closed group', children: [
                  { t: 'text', w: 40, size: 'xs', label: 'Closed', tone: 'muted' },
                  { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'HIRED' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Status search', 'Status group', 'Status icon', 'Current check', 'Closed group'],
        do: ['Focus the search field as the menu opens', 'Show progress with icons that fill toward done', 'Tick the current status and keep closed ones apart', 'Offer a one-click next-status arrow beside the pill'],
        dont: ['Tell statuses apart by colour alone', 'Mix closed statuses in with active ones', 'Reorder statuses alphabetically instead of by workflow'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34958607300887-Use-statuses-on-tasks',
      },
    ],
  },

  // ───────────────────────────── Tooltip ─────────────────────────────
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'overlays',
    level: 'component',
    domains: ['saas', 'enterprise', 'dev-tools', 'analytics', 'consumer'],
    composedOf: [],
    aliases: ['hint', 'hover text', 'info tip', 'toggletip', 'hover card', 'title text'],
    names: [
      { source: 'material', name: 'Tooltips', url: 'https://m3.material.io/components/tooltips/overview' },
      { source: 'carbon', name: 'Tooltip', url: 'https://carbondesignsystem.com/components/tooltip/usage/' },
      { source: 'atlassian', name: 'Tooltip', url: 'https://atlassian.design/components/tooltip/' },
      { source: 'primer', name: 'Tooltip', url: 'https://primer.style/product/components/tooltip/' },
      { source: 'ant', name: 'Tooltip', url: 'https://ant.design/components/tooltip' },
      { source: 'shadcn', name: 'Tooltip', url: 'https://ui.shadcn.com/docs/components/tooltip' },
      { source: 'carbon', name: 'Toggletip', url: 'https://carbondesignsystem.com/components/toggletip/usage/' },
      { source: 'shadcn', name: 'Hover Card', url: 'https://ui.shadcn.com/docs/components/hover-card' },
    ],
    description: 'A short label or explanation shown when hovering or focusing a control.',
    beginner: {
      what: 'A tiny label that pops up when you point at a button or icon, saying what it does. Bigger ones preview people or links.',
      analogy: 'Like a small "Kitchen" label under a light switch.',
      parts: [
        { name: 'Anchor', what: 'The thing you point at or focus, usually an icon button.' },
        { name: 'Tooltip bubble', what: 'The small floating box with the text.' },
        { name: 'Pointer arrow', what: 'A little triangle pointing back at the anchor.' },
        { name: 'Shortcut hint', what: 'The keyboard keys for the action, beside the label.' },
        { name: 'Rich content', what: 'In larger tips: a title, lines of text, a link or avatar.' },
      ],
    },
    variations: [
      { name: 'Label tooltip', what: 'A one-line name for an icon-only button.', bestFor: 'Toolbars and icon buttons' },
      { name: 'Shortcut tooltip', what: 'The action name plus its keyboard shortcut.', bestFor: 'Keyboard-first apps' },
      { name: 'Info toggletip', what: 'A button that opens a short explanation on click.', bestFor: 'Explaining fields and metrics' },
      { name: 'Hover card', what: 'A richer preview of a person, link or record on hover.', bestFor: 'Mentions and usernames' },
    ],
    useWhen: [
      'Name icon-only buttons visibly',
      'Teach keyboard shortcuts in context',
      'Add short extra detail most people do not need',
    ],
    avoidWhen: [
      'Put essential information on the page instead',
      'Use a toggletip on touch, where hover does not exist',
      'Use a popover for interactive content like forms',
    ],
    a11y: [
      'Link the tip with aria-describedby, or aria-labelledby as the name',
      'Show on keyboard focus too, and hide on Escape',
      'Keep it open while the pointer moves onto the bubble',
      'Use tooltips only on interactive elements, never plain text',
    ],
    uiSdk: ['tooltip', 'hover-card', 'popover', 'button', 'shortcuts'],
    related: ['popover-menu', 'keyboard-shortcuts', 'avatar-group', 'comments-mentions'],
    rules: ['recognition-over-recall', 'progressive-disclosure', 'contrast-ratio', 'keyboard-first', 'microcopy-clarity', 'figure-ground', 'help-documentation', 'paradox-active-user'],
    variants: [
      {
        id: 'material-plain-tooltip',
        source: 'material',
        variation: 'Label tooltip',
        name: 'Plain tooltip',
        summary: 'Material 3: plain tooltips label icon-only controls, sit above the element, or below it in an app bar, and leave after 1.5 s.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 1, pad: 2, frame: 'bar', align: 'center', children: [
              { t: 'button', variant: 'icon', label: '←' }, { t: 'text', w: 30, size: 'md', label: 'Photos' }, { t: 'spacer', grow: true },
              { t: 'button', variant: 'icon', label: 'Share' }, part('Anchor', { t: 'button', variant: 'icon', label: 'Add to album' }), { t: 'button', variant: 'icon', label: '⋮' },
            ] },
            { t: 'grid', cols: 3, gap: 1, pad: 1, children: [
              { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' },
              { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' },
              { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'shown just below the Add to album icon in the app bar', children: [
              { t: 'stack', pad: 1, frame: 'panel', tone: 'inverse', note: 'Tooltip bubble', children: [{ t: 'text', w: 100, size: 'xs', label: 'Add to album', tone: 'inverse' }] },
            ] },
          ],
        },
        anatomy: ['Anchor', 'Tooltip bubble'],
        do: ['Use the button\'s accessible name as the text', 'Keep it to a few words', 'Show it below elements in the top app bar'],
        dont: ['Repeat a visible text label', 'Cover the element the tooltip describes', 'Put critical instructions only in a tooltip'],
        sourceUrl: 'https://m3.material.io/components/tooltips/guidelines',
      },
      {
        id: 'primer-tooltip-keybinding',
        source: 'primer',
        variation: 'Shortcut tooltip',
        name: 'Tooltip with keybinding',
        summary: 'Primer: tooltips mainly label IconButtons and become their accessible name; a keybinding hint adds platform-aware shortcut keys.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 1, pad: 2, w: '420px', subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'tabs', items: ['Write', 'Preview'], active: 0 }, { t: 'spacer', grow: true },
              { t: 'button', variant: 'icon', label: 'Heading' }, part('Anchor', { t: 'button', variant: 'icon', label: 'Bold' }), { t: 'button', variant: 'icon', label: 'Italic' },
              { t: 'button', variant: 'icon', label: 'Quote' }, { t: 'button', variant: 'icon', label: 'Code' }, { t: 'button', variant: 'icon', label: 'Link' },
            ] },
            { t: 'input', placeholder: 'Leave a comment', multiline: true },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'shown below the Bold icon button on hover or focus', children: [
              { t: 'row', gap: 1, pad: 1, frame: 'panel', tone: 'inverse', align: 'center', note: 'Tooltip bubble', children: [
                { t: 'text', w: 40, size: 'xs', label: 'Bold', tone: 'inverse' },
                part('Shortcut hint', { t: 'chip', label: '⌘ B' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Anchor', 'Tooltip bubble', 'Shortcut hint'],
        do: ['Use tooltips mainly to label IconButtons', 'Write shortcuts with Mod so platforms show the right key', 'Keep the tooltip text minimal'],
        dont: ['Add tooltips to non-interactive elements', 'Put long content inside a tooltip', 'Duplicate a visible label in the tooltip'],
        sourceUrl: 'https://primer.style/product/components/tooltip/guidelines',
      },
      {
        id: 'linear-shortcut-tooltip',
        source: 'linear',
        variation: 'Shortcut tooltip',
        name: 'Shortcut keycaps',
        summary: 'Linear: hovering a toolbar icon names the action and draws its keys as small keycaps, such as C for Create issue.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 0, w: '440px', frame: 'card', subject: true, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Toolbar', children: [
              { t: 'text', w: 30, size: 'sm', label: 'Active issues' }, { t: 'spacer', grow: true },
              { t: 'button', variant: 'icon', label: 'Create issue' }, { t: 'button', variant: 'icon', label: 'Search' },
              { t: 'button', variant: 'icon', label: 'List view' }, part('Anchor', { t: 'button', variant: 'icon', label: 'Board view' }),
              { t: 'button', variant: 'icon', label: 'Filter' }, { t: 'button', variant: 'icon', label: 'Display options' },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Checkout fails when coupon and gift card are combined' }] },
            { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Add bulk export to CSV for invoices' }] },
            { t: 'row', gap: 1, pad: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Onboarding checklist skips the invite step on mobile' }] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'shown below the Board view icon on hover or focus', children: [
              { t: 'row', gap: 1, pad: 1, frame: 'panel', tone: 'inverse', align: 'center', note: 'Tooltip bubble', children: [
                { t: 'text', w: 50, size: 'xs', label: 'Board view', tone: 'inverse' },
                part('Shortcut hint', { t: 'chip', label: '⌘' }, { t: 'chip', label: '2' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Toolbar', 'Anchor', 'Tooltip bubble', 'Shortcut hint'],
        do: ['Draw each key as its own keycap', 'Show the platform key, ⌘ or Ctrl', 'Use the same shortcut text as the help list'],
        dont: ['Show shortcuts the current view cannot run', 'Open the tip without a short hover delay', 'Hide the action name behind the keys alone'],
        sourceUrl: 'https://linear.app/docs/joining-your-team-on-linear',
      },
      {
        id: 'carbon-toggletip',
        source: 'carbon',
        variation: 'Info toggletip',
        name: 'Toggletip beside a label',
        summary: 'Carbon: a toggletip opens on click or Enter, stays until dismissed with Escape, can hold links, and is at most 288px wide.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 1, pad: 2, w: '420px', children: [
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 50, size: 'sm', label: 'Retention period (days)' }, part('Anchor', { t: 'button', variant: 'icon', label: 'ⓘ' })] },
            { t: 'input', placeholder: '30' },
            { t: 'text', w: 60, size: 'sm', label: 'Archive tier' },
            { t: 'input', placeholder: 'Cold storage', icon: 'chevron' },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'opens below the ⓘ button on click or Enter; stays until dismissed', children: [
              { t: 'stack', gap: 1, pad: 2, w: '288px', frame: 'card', note: 'Tooltip bubble', subject: true, children: [
                part('Pointer arrow', { t: 'text', w: 10, size: 'xs', tone: 'muted' }),
                { t: 'stack', gap: 1, note: 'Rich content', children: [
                  { t: 'text', w: 95, size: 'sm', label: 'Logs older than this are deleted nightly. Longer periods cost more storage.' },
                  { t: 'button', label: 'Learn about retention', variant: 'link' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Anchor', 'Tooltip bubble', 'Pointer arrow', 'Rich content'],
        do: ['Use a toggletip when content has a link', 'Close it on Escape and outside click', 'Keep the width within four columns'],
        dont: ['Open a toggletip on hover', 'Put required input or critical information inside', 'Hide a field\'s required format in it'],
        sourceUrl: 'https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/guidelines',
      },
      {
        id: 'github-user-hovercard',
        source: 'github',
        variation: 'Hover card',
        name: 'User hovercard',
        summary: 'GitHub: hovering an avatar or username shows profile details plus context like shared teams, code owner status or first contribution.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 1, pad: 2, w: '380px', children: [
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, part('Anchor', { t: 'text', w: 100, size: 'sm', label: 'mkovacs' }), { t: 'text', w: 50, size: 'sm', label: 'approved these changes', tone: 'muted' }] },
            { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'appears below the hovered username after a short delay', children: [
            { t: 'stack', gap: 2, pad: 2, w: '320px', frame: 'card', note: 'Tooltip bubble', subject: true, children: [
              { t: 'stack', gap: 2, note: 'Rich content', children: [
                { t: 'avatar', size: 'lg' },
                { t: 'stack', gap: 0, children: [{ t: 'text', w: 50, size: 'md', label: 'Marta Kovács' }, { t: 'text', w: 30, size: 'xs', label: 'mkovacs', tone: 'muted' }] },
                { t: 'text', w: 90, size: 'sm', label: 'Payments platform. Rust and Postgres.' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'xs', label: 'Member of @acme/payments-core', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'xs', label: 'Owns files in this pull request', tone: 'muted' }] },
              ] },
            ] },
            ] },
          ],
        },
        anatomy: ['Anchor', 'Tooltip bubble', 'Rich content'],
        do: ['Show context about your relationship to the person', 'Use a hover delay so cards do not flash', 'Keep every detail available on the profile page'],
        dont: ['Rely on hover cards on touch devices', 'Load heavy data on every hover; cache it', 'Cover the text being read'],
        sourceUrl: 'https://github.blog/news-insights/user-hovercards/',
      },
    ],
  },
  // ───────────────────────────── Share dialog ─────────────────────────────
  {
    slug: 'share-dialog',
    name: 'Share dialog',
    category: 'overlays',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'consumer'],
    composedOf: ['modal-dialog', 'assignee-picker', 'avatar-group'],
    aliases: ['share modal', 'sharing settings', 'permissions dialog', 'share link', 'access settings', 'invite to file'],
    names: [
      { source: 'clickup', name: 'Sharing & Permissions', url: 'https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks' },
      { source: 'google-workspace', name: 'Share', url: 'https://support.google.com/drive/answer/7166529' },
      { source: 'notion', name: 'Share menu', url: 'https://www.notion.com/help/sharing-and-permissions' },
      { source: 'figma', name: 'Share', url: 'https://help.figma.com/hc/en-us/articles/1500007609322-Guide-to-sharing-and-permissions' },
    ],
    description: 'A dialog to invite people, set their access and copy a link.',
    beginner: {
      what: 'A small window where you choose who can see or change something, and how much, then copy a link to send them.',
      analogy: 'Like handing out house keys, some for the front door only.',
      parts: [
        { name: 'Invite input', what: 'A field to type a name or address to add.' },
        { name: 'Permission dropdown', what: 'Picks how much one person may do: view, comment, edit.' },
        { name: 'Access list', what: 'Everyone who already has access, with their level.' },
        { name: 'General access', what: 'One setting for who else can open the link.' },
        { name: 'Copy link', what: 'Copies the address so you can paste it anywhere.' },
        { name: 'Share-with tree', what: 'Groups and spaces that pass access down to the item.' },
        { name: 'Make private', what: 'Removes inherited access so only invited people stay.' },
      ],
    },
    variations: [
      { name: 'Object and view sharing', what: 'Stacked cards share the whole object or just one saved view.', bestFor: 'Hierarchies with many saved views' },
      { name: 'Invite and general access', what: 'An invite field, the people list, then one link-access setting.', bestFor: 'Files, docs and design files' },
    ],
    useWhen: [
      'Let owners grant access without visiting admin settings',
      'Show who can already see an item before adding more',
      'Offer a link for people who already have access',
    ],
    avoidWhen: [
      'Avoid it when access is managed only by admins centrally',
      'Skip per-item sharing when every member sees everything',
      'Avoid public links for data that must stay internal',
    ],
    a11y: [
      'Trap focus in the dialog and return it on close',
      'Label each permission dropdown with the person’s name',
      'Announce “Link copied” in a polite live region',
      'Describe the link-access level in text, not by icon',
    ],
    uiSdk: ['dialog', 'combobox', 'select', 'switch', 'button', 'avatar', 'toast'],
    related: ['invite-members', 'permissions-matrix', 'modal-dialog', 'avatar-group', 'popover-menu'],
    rules: ['defaults-matter', 'error-prevention', 'feedback-and-system-status', 'recognition-over-recall', 'progressive-disclosure'],
    variants: [
      {
        id: 'clickup-share-list',
        source: 'clickup',
        variation: 'Object and view sharing',
        name: 'Share this List',
        summary: 'ClickUp: the share modal stacks a List card (invite, private link, default permission, Share with tree, Make private) above a collapsed single-view card.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 25, size: 'sm', label: 'Northwind · Hiring pipeline' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Share' }] },
            { t: 'stack', gap: 1, pad: 2, children: [{ t: 'list', rows: 7, leading: 'icon', trailing: 'badge', lines: 1 }] },
            { t: 'overlay', place: 'center', note: 'Share modal, opened from Share in the location header', children: [
              { t: 'stack', gap: 2, w: '520px', subject: true, children: [
                { t: 'stack', gap: 2, pad: 2, frame: 'card', children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 40, size: 'md', label: 'Share this List ▾' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                  { t: 'text', w: 70, size: 'xs', label: 'Sharing List with all views · Hiring pipeline', tone: 'muted' },
                  { t: 'row', gap: 1, align: 'center', note: 'Invite input', children: [{ t: 'input', placeholder: 'Invite by name or email', grow: true }, { t: 'button', variant: 'primary', label: 'Invite' }] },
                  { t: 'row', gap: 1, align: 'center', note: 'Private link', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'Private link' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Copy link' }] },
                  { t: 'row', gap: 1, align: 'center', note: 'Default permission', children: [{ t: 'text', w: 40, size: 'sm', label: 'Default permission' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Full edit', icon: 'chevron', w: '140px' }] },
                  { t: 'text', w: 20, size: 'xs', label: 'Share with', tone: 'muted' },
                  { t: 'stack', gap: 1, note: 'Share-with tree', children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'Space · Hiring' }, { t: 'badge', label: '12 members' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'switch', on: true }] },
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'People ▸' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: '3 invited', tone: 'muted' }] },
                  ] },
                  { t: 'row', gap: 0, note: 'Make private', children: [{ t: 'button', variant: 'secondary', label: 'Make private' }] },
                ] },
                { t: 'row', gap: 1, pad: 2, frame: 'card', align: 'center', note: 'View share card', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Share this view (single view)' }, { t: 'spacer', grow: true }, { t: 'text', w: 5, size: 'sm', label: '›' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite input', 'Private link', 'Default permission', 'Share-with tree', 'Make private', 'View share card'],
        do: ['Separate sharing the whole List from sharing one view', 'Show inherited access from the Space with a member count', 'Default new people to a clear permission level'],
        dont: ['Let a private link grant access by itself', 'Remove an item’s creator without a warning', 'Hide which parent location grants someone access'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks',
      },
      {
        id: 'google-drive-share',
        source: 'google-workspace',
        variation: 'Invite and general access',
        name: 'Drive share dialog',
        summary: 'Google Drive: Share adds people as Viewer, Commenter or Editor, lists who has access, and sets General access to Restricted or Anyone with the link.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 15, size: 'sm', label: 'Northwind' }, { t: 'input', placeholder: 'Search in Drive', icon: 'search', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 1, pad: 2, children: [{ t: 'text', w: 20, size: 'md', label: 'Hiring' }, { t: 'table', cols: 4, rows: 6, header: ['Name', 'Owner', 'Last modified', 'File size'] }] },
            { t: 'overlay', place: 'center', note: 'modal opened from Share on a selected file', children: [
              { t: 'stack', gap: 2, pad: 3, w: '520px', frame: 'card', subject: true, children: [
                { t: 'text', w: 70, size: 'lg', label: 'Share “Interview scorecard”' },
                { t: 'row', gap: 0, note: 'Invite input', children: [{ t: 'input', placeholder: 'Add people or groups', grow: true }] },
                { t: 'text', w: 40, size: 'sm', label: 'People with access' },
                { t: 'stack', gap: 1, note: 'Access list', children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ana (you)' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'Owner', tone: 'muted' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ben' }, { t: 'spacer', grow: true }, { t: 'row', gap: 0, note: 'Permission dropdown', children: [{ t: 'input', placeholder: 'Editor', icon: 'chevron', w: '130px' }] }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Priya' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Commenter', icon: 'chevron', w: '130px' }] },
                ] },
                { t: 'text', w: 40, size: 'sm', label: 'General access' },
                { t: 'row', gap: 1, align: 'center', note: 'General access', children: [{ t: 'icon', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'input', placeholder: 'Restricted', icon: 'chevron', w: '160px' }, { t: 'text', w: 80, size: 'xs', label: 'Only people with access can open the link', tone: 'muted' }] }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'row', gap: 0, note: 'Copy link', children: [{ t: 'button', variant: 'secondary', label: 'Copy link' }] }, { t: 'spacer', grow: true }, { t: 'button', variant: 'primary', label: 'Done' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite input', 'Access list', 'Permission dropdown', 'General access', 'Copy link'],
        do: ['Offer three plain roles: view, comment, edit', 'Explain the chosen link setting in one line', 'Let owners set an expiry on someone’s access'],
        dont: ['Give a file less access than its folder grants', 'Switch link access to public without a clear label', 'Notify people silently with no opt-out checkbox'],
        sourceUrl: 'https://support.google.com/drive/answer/7166529',
      },
      {
        id: 'notion-share-menu',
        source: 'notion',
        variation: 'Invite and general access',
        name: 'Share menu',
        summary: 'Notion: Share at the top of a page opens Share and Publish tabs, an invite field, per-person access levels, and General access with Copy link.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 30, size: 'sm', label: 'Hiring / Interview guide' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Share' }, { t: 'button', variant: 'icon', label: '⋯' }] },
            { t: 'stack', gap: 2, pad: 3, children: [{ t: 'text', w: 40, size: 'xl', label: 'Interview guide' }, { t: 'text', lines: 4, size: 'md' }, { t: 'list', rows: 3, leading: 'checkbox', lines: 1 }] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored below the Share button', children: [
              { t: 'stack', gap: 2, pad: 2, w: '400px', frame: 'card', subject: true, children: [
                { t: 'tabs', items: ['Share', 'Publish'], active: 0, style: 'underline' },
                { t: 'row', gap: 1, align: 'center', note: 'Invite input', children: [{ t: 'input', placeholder: 'Add people, groups or emails', grow: true }, { t: 'button', variant: 'primary', label: 'Invite' }] },
                { t: 'stack', gap: 1, note: 'Access list', children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ana (You)' }, { t: 'spacer', grow: true }, { t: 'text', w: 25, size: 'xs', label: 'Full access ▾', tone: 'muted' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Hiring team' }, { t: 'spacer', grow: true }, { t: 'row', gap: 0, note: 'Permission dropdown', children: [{ t: 'text', w: 100, size: 'xs', label: 'Can edit ▾', tone: 'muted' }] }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ben' }, { t: 'spacer', grow: true }, { t: 'text', w: 25, size: 'xs', label: 'Can comment ▾', tone: 'muted' }] },
                ] },
                { t: 'text', w: 30, size: 'xs', label: 'General access', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', note: 'General access', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Everyone at Northwind ▾' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'Can view ▾', tone: 'muted' }] },
                { t: 'divider' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', variant: 'link', label: 'Learn about sharing' }, { t: 'spacer', grow: true }, { t: 'row', gap: 0, note: 'Copy link', children: [{ t: 'button', variant: 'secondary', label: 'Copy link' }] }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite input', 'Access list', 'Permission dropdown', 'General access', 'Copy link'],
        do: ['Keep web publishing on its own tab', 'Show where inherited access comes from on hover', 'Warn before a change unlinks a page from its parent'],
        dont: ['Grant narrower access than another rule already gives', 'Treat guests and members the same in the invite list', 'Leave public links without an optional expiry'],
        sourceUrl: 'https://www.notion.com/help/sharing-and-permissions',
      },
      {
        id: 'figma-share-file',
        source: 'figma',
        variation: 'Invite and general access',
        name: 'Share file',
        summary: 'Figma: the share modal invites by email with can view or can edit, lists collaborators, and sets who can open the file link.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'inverse', children: [{ t: 'text', w: 25, size: 'sm', label: 'Careers page redesign' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }, { t: 'button', variant: 'primary', label: 'Share' }] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', children: [{ t: 'text', w: 40, size: 'xs', label: 'Layers', tone: 'muted' }, { t: 'list', rows: 6, leading: 'icon', lines: 1 }] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [{ t: 'image', ratio: '16/9' }] },
            ] },
            { t: 'overlay', place: 'center', note: 'modal opened from the Share button', children: [
              { t: 'stack', gap: 2, pad: 3, w: '500px', frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 40, size: 'md', label: 'Share this file' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Invite input', children: [{ t: 'input', placeholder: 'Add people by email', grow: true }, { t: 'row', gap: 0, note: 'Permission dropdown', children: [{ t: 'input', placeholder: 'can view', icon: 'chevron', w: '110px' }] }, { t: 'button', variant: 'primary', label: 'Invite' }] },
                { t: 'row', gap: 1, align: 'center', note: 'General access', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Anyone with the link' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'can view ▾', tone: 'muted' }] },
                { t: 'stack', gap: 1, note: 'Access list', children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ana (you)' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'owner', tone: 'muted' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Ben' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'can edit ▾', tone: 'muted' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Priya' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'can view ▾', tone: 'muted' }] },
                ] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'row', gap: 0, note: 'Copy link', children: [{ t: 'button', variant: 'secondary', label: 'Copy link' }] }, { t: 'spacer', grow: true }, { t: 'button', variant: 'link', label: 'Get embed code' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite input', 'Permission dropdown', 'General access', 'Access list', 'Copy link'],
        do: ['Pick the role in the same row as the invite', 'Explain that editing also needs the right seat', 'Let people without access request it from the link'],
        dont: ['Confuse file permissions with paid seats', 'Assume team members can open every folder', 'Hide the link setting below a long people list'],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/1500007609322-Guide-to-sharing-and-permissions',
      },
    ],
  },
]
