import type { Pattern, WireNode } from '#/lib/types'

/** Wraps nodes in a row whose note is an anatomy part name, so the numbered marker lands on it. */
const part = (note: string, ...children: WireNode[]): WireNode => ({ t: 'row', note, gap: 1, align: 'center', children })
/** A muted placeholder bar used in skeletons. */
const bar = (w: number): WireNode => ({ t: 'text', w, tone: 'muted' })

export const feedbackPatterns: Pattern[] = [
  // ───────────────────────────── Toast ─────────────────────────────
  {
    slug: 'toast',
    name: 'Toast',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'consumer'],
    composedOf: [],
    aliases: ['snackbar', 'flash message', 'notification popup', 'transient alert', 'undo bar'],
    names: [
      { source: 'material', name: 'Snackbar', url: 'https://m3.material.io/components/snackbar/overview' },
      { source: 'carbon', name: 'Toast notification', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines' },
      { source: 'atlassian', name: 'Flag', url: 'https://atlassian.design/components/flag/examples' },
      { source: 'fluent', name: 'Toast', url: 'https://fluent2.microsoft.design/components/web/react/core/toast/usage' },
      { source: 'ant', name: 'Message', url: 'https://ant.design/components/message/' },
      { source: 'ant', name: 'Notification', url: 'https://ant.design/components/notification/' },
      { source: 'shadcn', name: 'Toast', url: 'https://ui.shadcn.com/docs/components/base/toast' },
      { source: 'geist', name: 'Toast', url: 'https://vercel.com/geist/toast' },
      { source: 'spectrum', name: 'Toast', url: 'https://react-spectrum.adobe.com/v3/Toast.html' },
      { source: 'shopify', name: 'Toast', url: 'https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/toast-api' },
    ],
    description: "A brief message that confirms an action or reports a background event.",
    beginner: {
      what: "A small box that pops up at the screen edge for a few seconds, says what just happened, then goes away.",
      analogy: "Like a microwave ding: it tells you, then steps aside.",
      parts: [
        { name: "Message", what: "One short sentence saying what happened." },
        { name: "Status icon", what: "A symbol for good news, a warning or a problem." },
        { name: "Action button", what: "An optional button, such as Undo or View." },
        { name: "Dismiss button", what: "An × that closes the toast early." },
        { name: "Toast region", what: "The screen area where toasts appear, like the bottom edge." },
      ],
    },
    variations: [
      { name: "Simple message", what: "Text and an icon; it closes on its own or when dismissed.", bestFor: "Low-stakes confirmations" },
      { name: "Action toast", what: "Adds one button, usually Undo or View.", bestFor: "Reversible actions: archive, send, delete" },
      { name: "Progress toast", what: "Starts as \"Working…\" and updates in place to success or failure.", bestFor: "Uploads, exports and saves" },
    ],
    useWhen: [
      "Confirm that an action the person just took succeeded",
      "Offer a short undo window for a reversible change",
      "Report a background job finishing while people keep working",
    ],
    avoidWhen: [
      "Show critical messages in an inline alert or dialog instead",
      "Keep failures that need fixing in a lasting message too",
      "Put field errors next to the field, not in a toast",
    ],
    a11y: [
      "Announce toasts through a polite live region without moving focus",
      "Pause auto-dismiss on hover and focus; give Undo 5–10 seconds",
      "Confirm results inline too, since fading text can be missed",
      "Pair status colour with an icon and a word like \"Failed\"",
    ],
    uiSdk: ['toast', 'button'],
    related: ['confirm-destructive', 'progress-indicator', 'notifications-inbox', 'banner-alert', 'inline-alert'],
    rules: ['feedback-and-system-status', 'undo-over-confirm', 'microcopy-clarity', 'color-not-only', 'doherty-threshold', 'figure-ground', 'selective-attention'],
    variants: [
      {
        id: 'material-snackbar',
        source: 'material',
        variation: 'Action toast',
        name: 'Snackbar',
        summary: "Material 3: one snackbar at a time near the bottom, one text action at most, placed above the FAB and clear of navigation.",
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 2, align: 'center', frame: 'bar', children: [
              { t: 'icon' }, { t: 'text', w: 40, size: 'md', label: 'Inbox' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'list', rows: 6, leading: 'avatar', lines: 2 },
            { t: 'row', justify: 'end', pad: 2, children: [{ t: 'button', label: 'Compose', variant: 'primary' }] },
            { t: 'row', justify: 'between', pad: 1, frame: 'bar', note: 'navigation bar stays uncovered', children: [
              { t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' },
            ] },
            { t: 'overlay', place: 'bottom-center', scrim: false, note: 'Toast region', children: [
              { t: 'row', gap: 2, pad: 2, align: 'center', frame: 'panel', tone: 'inverse', note: 'one snackbar at a time, above the FAB', subject: true, children: [
                part('Message', { t: 'text', w: 90, size: 'sm', label: '1 conversation archived', tone: 'inverse' }),
                { t: 'spacer', grow: true },
                part('Action button', { t: 'button', label: 'Undo', variant: 'link' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Toast region', 'Message', 'Action button'],
        do: [
          "Keep the text to one or two lines",
          "Offer one action at most, or none",
          "Mirror the message inline, like a button label changing",
        ],
        dont: [
          "Cover the navigation bar or often-tapped targets",
          "Make the snackbar the only route to a core task",
          "Show two snackbars at once",
        ],
        sourceUrl: 'https://m3.material.io/components/snackbar/guidelines',
      },
      {
        id: 'carbon-toast-notification',
        source: 'carbon',
        variation: 'Simple message',
        name: 'Toast notification',
        summary: "Carbon: non-modal toasts slide in at the top right, newest on top, with status icon, title, body and close ×.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: '48px dark UI shell header', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind cloud', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'icon' }, { t: 'icon' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'text', w: 40, size: 'lg', label: 'Virtual server instances' },
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'input', placeholder: 'Search instances', icon: 'search', grow: true },
                { t: 'button', label: 'Create +', variant: 'primary' },
              ] },
              { t: 'table', cols: 6, rows: 6, header: ['Name', 'Status', 'Zone', 'vCPU', 'Memory', 'Created'], select: true },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, note: 'Toast region', children: [
              { t: 'stack', gap: 1, w: '34%', subject: true, children: [
                { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'start', note: 'newest toast on top, slides in at top right over content', children: [
                  part('Status icon', { t: 'icon', size: 'sm' }),
                  { t: 'stack', gap: 1, grow: true, note: 'Message', children: [
                    { t: 'text', w: 70, size: 'sm', label: 'Snapshot created' },
                    { t: 'text', w: 95, size: 'xs', label: 'web-prod-03 was backed up to us-south.', tone: 'muted' },
                  ] },
                  part('Dismiss button', { t: 'button', variant: 'icon', label: '×' }),
                ] },
                { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'start', note: 'older error toast pushed down', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'stack', gap: 1, grow: true, children: [
                    { t: 'text', w: 70, size: 'sm', label: 'Backup failed' },
                    { t: 'text', w: 95, size: 'xs', label: 'db-prod-01 is over its snapshot quota.', tone: 'muted' },
                  ] },
                  { t: 'button', variant: 'icon', label: '×' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Status icon', 'Message', 'Dismiss button', 'Toast region'],
        do: [
          "Pick the status by the tone of the news",
          "Keep the icon alongside the status colour",
          "Switch to the actionable variant when a button is needed",
        ],
        dont: [
          "Send toasts for every small change",
          "Use a toast for guidance that must stay; use a callout",
          "Put links or long instructions in a plain toast",
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/notification/usage/',
      },
      {
        id: 'geist-undo-toast',
        source: 'geist',
        variation: 'Action toast',
        name: 'Undo toast',
        summary: "Geist (Vercel): completion toasts use a noun then a past participle, with no period; undo toasts last 5–10 seconds with one Undo button.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 30, size: 'sm', label: 'acme-team / storefront' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Feedback', variant: 'ghost' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'tabs', items: ['Overview', 'Deployments', 'Analytics', 'Logs', 'Settings'], active: 4 },
            { t: 'row', gap: 3, pad: 2, align: 'start', children: [
              { t: 'stack', gap: 1, w: '20%', children: [
                { t: 'text', w: 60, size: 'sm', label: 'General' }, { t: 'text', w: 60, size: 'sm', label: 'Domains' },
                { t: 'text', w: 90, size: 'sm', label: 'Environment Variables' }, { t: 'text', w: 60, size: 'sm', label: 'Git' }, { t: 'text', w: 60, size: 'sm', label: 'Security' },
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'text', w: 40, size: 'lg', label: 'Environment Variables' },
                { t: 'table', cols: 4, rows: 5, header: ['Key', 'Environments', 'Updated', ''] },
              ] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, note: 'Toast region', children: [
              { t: 'row', gap: 2, pad: 1, frame: 'card', align: 'center', note: 'stays 5–10 s', subject: true, children: [
                part('Message', { t: 'text', w: 100, size: 'sm', label: 'Environment variable deleted' }),
                part('Action button', { t: 'button', label: 'Undo', variant: 'secondary' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Message', 'Action button', 'Toast region'],
        do: [
          "Reuse the verb from the button that triggered it",
          "Keep undo toasts up for 5–10 seconds",
          "Skip Undo when reversing could lose data",
        ],
        dont: [
          "Add \"successfully\"; past tense already says it",
          "Fire a toast for every step of one task",
          "Rely on a toast alone for build or billing failures",
        ],
        sourceUrl: 'https://vercel.com/geist/toast',
      },
      {
        id: 'shadcn-toast-promise',
        source: 'shadcn',
        variation: 'Progress toast',
        name: 'Promise toast',
        summary: "shadcn/ui: toast.promise moves one toast from loading to success or error; type adds the icon, actionProps one button.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '380px', note: 'Toast region', subject: true, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', note: 'loading state', children: [
              part('Status icon', { t: 'icon', size: 'sm' }),
              part('Message', { t: 'text', w: 100, size: 'sm', label: 'Uploading invoice-2291.pdf…' }),
            ] },
            { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', note: 'same toast, resolved to success', children: [
              { t: 'icon', size: 'sm' },
              { t: 'stack', gap: 0, grow: true, children: [
                { t: 'text', w: 80, size: 'sm', label: 'Invoice uploaded' },
                { t: 'text', w: 90, size: 'xs', label: 'Acme Ltd · 2.4 MB · due Jan 15', tone: 'muted' },
              ] },
              part('Action button', { t: 'button', label: 'View', variant: 'secondary' }),
            ] },
          ],
        },
        anatomy: ['Toast region', 'Status icon', 'Message', 'Action button'],
        do: [
          "Drive one toast through loading, success and error",
          "Add a short description, like the file name or date",
          "Use the type option for status icons",
        ],
        dont: [
          "Stack three toasts for one task",
          "Leave a loading toast forever if the task hangs",
          "Draw your own icons when type already does it",
        ],
        sourceUrl: 'https://ui.shadcn.com/docs/components/base/toast',
      },
      {
        id: 'gmail-undo-send',
        source: 'google-workspace',
        variation: 'Action toast',
        name: 'Gmail undo send',
        summary: "Gmail: after Send, a notice offers Undo for a cancellation period set in settings to 5, 10, 20 or 30 seconds.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 2, w: '18%', children: [
              { t: 'button', label: 'Compose', variant: 'primary' },
              { t: 'text', w: 60, size: 'sm', label: 'Inbox 214' }, { t: 'text', w: 50, size: 'sm', label: 'Starred' }, { t: 'text', w: 50, size: 'sm', label: 'Snoozed' },
              { t: 'text', w: 50, size: 'sm', label: 'Sent' }, { t: 'text', w: 50, size: 'sm', label: 'Drafts 3' },
            ] },
            { t: 'stack', gap: 1, pad: 2, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'input', placeholder: 'Search mail', icon: 'search', grow: true }, { t: 'avatar', size: 'sm' }] },
              { t: 'tabs', items: ['Primary', 'Promotions', 'Social', 'Updates'], active: 0 },
              { t: 'list', rows: 8, leading: 'checkbox', lines: 1 },
            ] },
            { t: 'overlay', place: 'bottom-left', scrim: false, note: 'Toast region', children: [
              { t: 'row', gap: 2, pad: 1, frame: 'panel', tone: 'inverse', align: 'center', note: 'shown for the chosen cancellation period', subject: true, children: [
                part('Message', { t: 'text', w: 100, size: 'sm', label: 'Message sent', tone: 'inverse' }),
                part('Action button', { t: 'button', label: 'Undo', variant: 'link' }),
                { t: 'button', label: 'View message', variant: 'link' },
                part('Dismiss button', { t: 'button', variant: 'icon', label: '×' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Message', 'Action button', 'Dismiss button', 'Toast region'],
        do: [
          "Hold the real send until the undo window ends",
          "Let people lengthen the window in settings",
          "Offer a View message link beside Undo",
        ],
        dont: [
          "Suggest a message can be recalled after the window",
          "Bury the delay setting where nobody finds it",
          "Hide the notice before the window ends",
        ],
        sourceUrl: 'https://support.google.com/mail/answer/2819488',
      },
    ],
  },

  // ───────────────────────────── Empty state ─────────────────────────────
  {
    slug: 'empty-state',
    name: 'Empty state',
    category: 'feedback',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'project-management', 'crm', 'erp', 'dev-tools', 'commerce'],
    composedOf: [],
    aliases: ['blank slate', 'blankslate', 'zero state', 'no results', 'first-run screen', 'nothing here yet'],
    names: [
      { source: 'carbon', name: 'Empty states', url: 'https://carbondesignsystem.com/patterns/empty-states-pattern/' },
      { source: 'atlassian', name: 'Empty state', url: 'https://atlassian.design/components/empty-state/examples' },
      { source: 'primer', name: 'Blankslate', url: 'https://primer.style/product/components/blankslate/' },
      { source: 'ant', name: 'Empty', url: 'https://ant.design/components/empty/' },
      { source: 'spectrum', name: 'IllustratedMessage', url: 'https://react-spectrum.adobe.com/v3/IllustratedMessage.html' },
      { source: 'shadcn', name: 'Empty', url: 'https://ui.shadcn.com/docs/components/base/empty' },
      { source: 'geist', name: 'Empty State', url: 'https://vercel.com/geist/empty-state' },
      { source: 'shopify', name: 'Empty state', url: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state' },
      { source: 'fiori', name: 'Illustrated Message', url: 'https://www.sap.com/design-system/fiori-design-web/v1-148/ui-elements/illustrated-message/usage' },
    ],
    description: "What a screen shows when there is no data, no match, or no access.",
    beginner: {
      what: "The message shown where a list would be when it is empty. It says why and offers a button to fill it.",
      analogy: "Like a new photo album saying \"Add your first photo\".",
      parts: [
        { name: "Illustration", what: "A small picture or icon that makes the gap feel intentional." },
        { name: "Headline", what: "A short line on what is missing or what to do." },
        { name: "Explanation", what: "One or two sentences on why it is empty." },
        { name: "Primary action", what: "The main button that fills the space." },
        { name: "Secondary action", what: "A quieter option, like Import or Read the docs." },
        { name: "Context frame", what: "The page header, filters and columns that stay visible." },
      ],
    },
    variations: [
      { name: "First run", what: "A designed welcome for a new space with one way to start.", bestFor: "New projects and unused features" },
      { name: "No results", what: "Search or filters match nothing; points at what to change.", bestFor: "Filtered tables and search" },
      { name: "All done", what: "A calm note when a space is empty by nature.", bestFor: "Inboxes and cleared queues" },
      { name: "No access", what: "Content exists but is hidden; explains how to get access.", bestFor: "Permissioned data and shared links" },
    ],
    useWhen: [
      "Plan for every list, table or board that can be empty",
      "Teach what a feature does on its first visit",
      "Explain why filters or search removed every result",
    ],
    avoidWhen: [
      "Show a skeleton while data is still loading",
      "Show an error with a retry when the request failed",
      "Avoid fake sample rows people must delete later",
    ],
    a11y: [
      "Use a real heading at the right level for the headline",
      "Announce \"No results\" politely when filters empty the list",
      "Give decorative illustrations empty alt text",
      "Make the action a real button or link reachable by Tab",
    ],
    uiSdk: ['button'],
    related: ['skeleton-loading', 'error-page', 'onboarding-checklist', 'filters', 'search-results'],
    rules: ['empty-state-design', 'designed-empty-first-run', 'one-primary-action', 'microcopy-clarity', 'realistic-sample-content', 'visual-hierarchy', 'line-length', 'paradox-active-user'],
    variants: [
      {
        id: 'polaris-empty-state',
        source: 'shopify',
        variation: 'First run',
        name: 'Empty state (s-empty-state)',
        summary: "Shopify admin: the empty state centres an optional icon or image, heading, subheading, one primary and one secondary button.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Home' }, { t: 'text', w: 60, size: 'sm', label: 'Orders' }, { t: 'text', w: 60, size: 'sm', label: 'Products' },
              { t: 'text', w: 60, size: 'sm', label: 'Customers' }, { t: 'text', w: 60, size: 'sm', label: 'Analytics' }, { t: 'divider' }, { t: 'text', w: 70, size: 'xs', label: 'Apps', tone: 'muted' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Context frame', children: [
              { t: 'row', align: 'center', children: [{ t: 'text', w: 20, size: 'lg', label: 'Products' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Export', variant: 'ghost' }] },
              { t: 'stack', gap: 2, pad: 4, align: 'center', frame: 'card', subject: true, children: [
                part('Illustration', { t: 'icon', size: 'md' }),
                part('Headline', { t: 'text', w: 100, size: 'lg', label: 'Add your first product' }),
                part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'Add items to your catalog so customers can buy them online and in store.', tone: 'muted' }),
                { t: 'row', gap: 2, children: [
                  part('Primary action', { t: 'button', label: 'Add product', variant: 'primary' }),
                  part('Secondary action', { t: 'button', label: 'Import', variant: 'secondary' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Context frame', 'Illustration', 'Headline', 'Explanation', 'Primary action', 'Secondary action'],
        do: [
          "Write the heading as the first step to take",
          "Keep the page header visible above the empty state",
          "Reuse it in place of table rows when a query is empty",
        ],
        dont: [
          "Add a second secondary button; only one renders",
          "Put anything but a primary button in the primary slot",
          "Use a busy image that pushes actions out of view",
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state',
      },
      {
        id: 'carbon-first-use',
        source: 'carbon',
        variation: 'First run',
        name: 'Empty state pointing at the UI',
        summary: "Carbon: optional image, a positive title (\"Start by adding data assets\"), body naming the next step, optional secondary link.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: '48px dark UI shell header', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind data', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'icon' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 3, note: 'Context frame', children: [
              { t: 'text', w: 30, size: 'lg', label: 'Data assets' },
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'input', placeholder: 'Search assets', icon: 'search', grow: true },
                part('Primary action', { t: 'button', label: 'Add data +', variant: 'primary' }),
              ] },
              { t: 'table', cols: 5, rows: 0, header: ['Name', 'Type', 'Owner', 'Catalog', 'Last modified'] },
              { t: 'stack', gap: 2, pad: 4, align: 'start', note: 'replaces the table body; left-aligned block', subject: true, children: [
                part('Illustration', { t: 'image', w: '120px', ratio: '4/3' }),
                part('Headline', { t: 'text', w: 100, size: 'md', label: 'Start by adding data assets' }),
                part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'Use Add data in the toolbar to connect a source. Assets you add are listed here.', tone: 'muted' }),
                part('Secondary action', { t: 'button', label: 'Read about data assets', variant: 'link' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Context frame', 'Illustration', 'Headline', 'Explanation', 'Primary action', 'Secondary action'],
        do: [
          "Phrase the title as a positive next step",
          "Point at the real toolbar button so people learn it",
          "Put further reading in a secondary link below",
        ],
        dont: [
          "Write \"You don't have any…\" when a step fits better",
          "Pile on explanation during a first visit",
          "Make the image clickable; it is decoration",
        ],
        sourceUrl: 'https://carbondesignsystem.com/patterns/empty-states-pattern/',
      },
      {
        id: 'clickup-action-cards',
        source: 'clickup',
        variation: 'First run',
        name: 'New Channel action cards',
        summary: 'ClickUp: a new Channel shows tinted action cards, each an icon, title and one line, to track tasks, add a Doc or start a SyncUp.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', note: 'Context frame', children: [
              { t: 'text', w: 20, size: 'md', label: '# launch-team' },
              { t: 'tabs', items: ['Channel', 'Overview', '+ View'], active: 0, style: 'underline' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 2, pad: 4, align: 'center', grow: true, subject: true, children: [
              part('Headline', { t: 'text', w: 100, size: 'lg', label: 'Welcome to #launch-team' }),
              part('Explanation', { t: 'text', w: 100, size: 'sm', tone: 'muted', label: 'Plan the launch here: keep tasks, notes and calls next to the chat.' }),
              { t: 'grid', cols: 3, gap: 2, note: 'Action cards', children: [
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', tone: 'accent', children: [
                  part('Illustration', { t: 'icon', size: 'md' }),
                  part('Primary action', { t: 'text', w: 80, size: 'sm', label: 'Track tasks' }),
                  { t: 'text', w: 90, size: 'xs', tone: 'muted', label: 'Attach a List so work has a home' },
                ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', children: [
                  { t: 'icon', size: 'md' },
                  { t: 'text', w: 80, size: 'sm', label: 'Add a Doc' },
                  { t: 'text', w: 90, size: 'xs', tone: 'muted', label: 'Pin the launch brief as a tab' },
                ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', children: [
                  { t: 'icon', size: 'md' },
                  { t: 'text', w: 80, size: 'sm', label: 'Start a SyncUp' },
                  { t: 'text', w: 90, size: 'xs', tone: 'muted', label: 'Hop on a quick call with the team' },
                ] },
              ] },
            ] },
            { t: 'row', pad: 2, children: [{ t: 'input', placeholder: 'Write to #launch-team', multiline: true, grow: true }] },
          ],
        },
        anatomy: ['Context frame', 'Headline', 'Explanation', 'Action cards', 'Illustration', 'Primary action'],
        do: [
          'Offer two or three next steps as tinted cards',
          'Give each card an icon, a verb title and one line',
          'Keep the composer visible so people can just start talking',
        ],
        dont: [
          'Offer more than three cards in a first-run space',
          'Repeat the same card after someone has used it',
          'Tint every card the same strong colour',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/30090455657879-Create-a-Channel',
      },
      {
        id: 'fiori-illustrated-no-results',
        source: 'fiori',
        variation: 'No results',
        name: 'Illustrated message: no search results',
        summary: "SAP Fiori: an illustrated message pairs a themeable illustration with headline and description for one use case, like no results.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'shell bar', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Northwind' }, { t: 'text', w: 25, size: 'sm', label: 'Manage Sales Orders' }, { t: 'spacer', grow: true }, { t: 'icon' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 2, note: 'Context frame', children: [
              { t: 'row', gap: 2, align: 'end', frame: 'panel', pad: 2, note: 'filter bar', children: [
                { t: 'input', label: 'Search', placeholder: 'Bolt', icon: 'search', grow: true },
                { t: 'input', label: 'Sold-To Party', placeholder: 'Contoso GmbH', icon: 'chevron', grow: true },
                { t: 'input', label: 'Created On', placeholder: 'Q3 2026', icon: 'calendar', grow: true },
                { t: 'button', label: 'Go', variant: 'primary' },
              ] },
              { t: 'row', align: 'center', children: [{ t: 'text', w: 25, size: 'md', label: 'Sales Orders (0)' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Create', variant: 'ghost' }] },
              { t: 'table', cols: 6, rows: 0, header: ['Sales Order', 'Sold-To Party', 'Net Value', 'Created On', 'Delivery Status', 'Overall Status'] },
              { t: 'stack', gap: 2, pad: 3, align: 'center', note: 'illustration size follows the container', subject: true, children: [
                part('Illustration', { t: 'image', w: '160px', ratio: '4/3' }),
                part('Headline', { t: 'text', w: 100, size: 'md', label: 'No sales orders match' }),
                part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'Try a different search term or change the filter values.', tone: 'muted' }),
                part('Primary action', { t: 'button', label: 'Clear Filters', variant: 'secondary' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Context frame', 'Illustration', 'Headline', 'Explanation', 'Primary action'],
        do: [
          "Pick the illustration from the use-case library",
          "Let the illustration size follow its container",
          "Add a button only when a next step is clear",
        ],
        dont: [
          "Use illustrated messages for errors or problems",
          "Show an illustration without a headline and description",
          "Choose an illustration just because it looks nice",
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-148/ui-elements/illustrated-message/usage',
      },
      {
        id: 'primer-blankslate-notifications',
        source: 'primer',
        variation: 'All done',
        name: 'Blankslate: empty for now',
        summary: "Primer: a Blankslate has graphic, primary text, optional secondary text and one action; empty-by-nature spaces say so calmly.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', children: [
              { t: 'icon' }, { t: 'text', w: 20, size: 'sm', label: 'Notifications', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Type / to search', w: '240px' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 3, pad: 2, align: 'start', note: 'Context frame', children: [
              { t: 'stack', gap: 1, w: '22%', children: [
                { t: 'row', gap: 1, children: [{ t: 'text', w: 60, size: 'sm', label: 'Inbox' }] },
                { t: 'text', w: 50, size: 'sm', label: 'Saved' }, { t: 'text', w: 50, size: 'sm', label: 'Done' }, { t: 'divider' },
                { t: 'text', w: 50, size: 'xs', label: 'Filters', tone: 'muted' },
                { t: 'text', w: 60, size: 'sm', label: 'Assigned' }, { t: 'text', w: 60, size: 'sm', label: 'Participating' }, { t: 'text', w: 60, size: 'sm', label: 'Mentioned' }, { t: 'text', w: 70, size: 'sm', label: 'Team mentioned' }, { t: 'text', w: 70, size: 'sm', label: 'Review requested' },
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'tabs', items: ['All', 'Unread'], active: 0, style: 'pill' }, { t: 'input', placeholder: 'Filter notifications', icon: 'search', grow: true }, { t: 'button', label: 'Group by: Date', variant: 'secondary' }] },
                { t: 'stack', gap: 2, pad: 4, align: 'center', frame: 'card', note: 'Blankslate', subject: true, children: [
                  part('Illustration', { t: 'icon', size: 'md' }),
                  part('Headline', { t: 'text', w: 100, size: 'lg', label: 'All caught up' }),
                  part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'New activity on issues and pull requests you follow will show up here.', tone: 'muted' }),
                  part('Primary action', { t: 'button', label: 'Manage notification settings', variant: 'link' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Context frame', 'Illustration', 'Headline', 'Explanation', 'Primary action'],
        do: [
          "Say which kind of empty: unused, empty for now, or failed",
          "Keep one short primary action or link",
          "Use the alert icon when an error caused the emptiness",
        ],
        dont: [
          "Use a playful graphic for an error state",
          "Repeat the headline in the secondary text",
          "Add a button just because the space looks bare",
        ],
        sourceUrl: 'https://primer.style/product/ui-patterns/empty-states',
      },
      {
        id: 'atlassian-no-access',
        source: 'atlassian',
        variation: 'No access',
        name: 'No access to a work item',
        summary: "Atlassian: only the header is required; the no-access example adds a lock image, ask-an-admin text and Request access.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'icon' }, { t: 'text', w: 10, size: 'sm', label: 'Northwind' }, { t: 'input', placeholder: 'Search', icon: 'search', w: '260px' }, { t: 'button', label: '+ Create', variant: 'primary' }, { t: 'spacer', grow: true }, { t: 'icon' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 0, note: 'Context frame', children: [
              { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', children: [
                { t: 'text', w: 60, size: 'sm', label: 'For you' }, { t: 'text', w: 60, size: 'sm', label: 'Recent' }, { t: 'text', w: 60, size: 'sm', label: 'Spaces' }, { t: 'text', w: 60, size: 'sm', label: 'Filters' }, { t: 'text', w: 60, size: 'sm', label: 'Dashboards' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'text', w: 40, size: 'xs', label: 'Spaces / Payments / PAY-482', tone: 'muted' },
                { t: 'stack', gap: 2, pad: 4, align: 'center', subject: true, children: [
                  part('Illustration', { t: 'image', w: '120px', ratio: '1/1' }),
                  part('Headline', { t: 'text', w: 100, size: 'lg', label: "You don't have access to this work item" }),
                  part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'PAY-482 sits in a space you cannot view. A space admin can add you.', tone: 'muted' }),
                  part('Primary action', { t: 'button', label: 'Request access', variant: 'primary' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Context frame', 'Illustration', 'Headline', 'Explanation', 'Primary action'],
        do: [
          "Set the heading level to fit the page outline",
          "Offer one primary button for the best next step",
          "Say who can grant access",
        ],
        dont: [
          "Repeat the header in the description",
          "Leave people with no way forward",
          "Pretend restricted items do not exist unless secrecy matters",
        ],
        sourceUrl: 'https://atlassian.design/components/empty-state/examples',
      },
      {
        id: 'clickup-feature-intro',
        source: 'clickup',
        variation: 'First run',
        name: 'Feature intro page',
        summary: 'ClickUp: unused hubs like Goals open on a big headline, a one-line pitch, a slide carousel with arrows and one + New Goal button.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 1, w: '56px', align: 'center', tone: 'accent', frame: 'panel', children: [
              { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' },
            ] },
            { t: 'stack', gap: 3, pad: 4, grow: true, align: 'center', note: 'Context frame', children: [
              { t: 'stack', gap: 2, pad: 4, frame: 'card', w: '640px', align: 'center', subject: true, children: [
                part('Headline', { t: 'text', size: 'xl', w: 70, label: 'Set goals your team can measure' }),
                { t: 'text', size: 'sm', tone: 'muted', w: 80, label: 'Break each goal into targets and watch progress update as work gets done.' },
                { t: 'row', gap: 2, align: 'center', note: 'Intro carousel', children: [
                  { t: 'button', label: '‹', variant: 'icon' },
                  { t: 'image', ratio: '16/9', w: '420px' },
                  { t: 'button', label: '›', variant: 'icon' },
                ] },
                { t: 'text', size: 'xs', tone: 'muted', label: '● ○ ○' },
                part('Primary action', { t: 'button', label: '+ New Goal', variant: 'primary' }, { t: 'button', label: 'Learn more', variant: 'link' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Headline', 'Intro carousel', 'Primary action'],
        do: [
          'Lead with one headline naming the outcome',
          'Use a short carousel to show the feature at work',
          'Keep one primary button that creates the first item',
        ],
        dont: [
          'Autoplay the carousel; let people step through it',
          'Stack several equal buttons under the headline',
          'Show the intro again once the first item exists',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6325733579671-Create-a-Goal',
      },
      {
        id: 'clickup-empty-folder',
        source: 'clickup',
        variation: 'First run',
        name: 'Empty Folder',
        summary: 'ClickUp: a new Folder shows a line illustration, a one-line headline, a short hint and a single button to create its first List.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', note: 'Context frame', children: [
              { t: 'text', size: 'md', label: 'Northwind Hiring / Q2 roles' },
              { t: 'tabs', items: ['Overview', '+ View'], active: 0, style: 'underline' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 2, pad: 4, align: 'center', grow: true, subject: true, children: [
              part('Illustration', { t: 'image', ratio: '4/3', w: '160px' }),
              part('Headline', { t: 'text', size: 'lg', label: 'Nothing in this Folder yet' }),
              { t: 'text', size: 'sm', tone: 'muted', label: 'Add a List to start tracking candidates.' },
              part('Primary action', { t: 'button', label: '+ Create List', variant: 'primary' }),
            ] },
          ],
        },
        anatomy: ['Illustration', 'Headline', 'Primary action'],
        do: [
          'Say plainly that the container is empty',
          'Name the one thing to create next',
          'Keep the illustration small and line-drawn',
          'Explain that a Folder holds Lists, not tasks',
        ],
        dont: [
          'Offer several equal buttons in an empty Folder',
          'Fill the Folder with sample Lists people must delete',
          'Hide the location header above the empty state',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6311450560407-What-are-Folders',
      },
    ],
  },

  // ───────────────────────────── Skeleton loading ─────────────────────────────
  {
    slug: 'skeleton-loading',
    name: 'Skeleton loading',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'analytics', 'dev-tools', 'commerce'],
    composedOf: [],
    aliases: ['skeleton screen', 'placeholder loading', 'shimmer', 'ghost content', 'loading placeholder'],
    names: [
      { source: 'atlassian', name: 'Skeleton', url: 'https://atlassian.design/components/skeleton/examples' },
      { source: 'primer', name: 'SkeletonText', url: 'https://primer.style/product/components/skeleton-text/' },
      { source: 'ant', name: 'Skeleton', url: 'https://ant.design/components/skeleton/' },
      { source: 'fluent', name: 'Skeleton', url: 'https://fluent2.microsoft.design/components/web/react/core/skeleton/usage' },
      { source: 'shadcn', name: 'Skeleton', url: 'https://ui.shadcn.com/docs/components/base/skeleton' },
      { source: 'geist', name: 'Skeleton', url: 'https://vercel.com/geist/skeleton' },
    ],
    description: "Grey placeholder shapes that mirror the coming layout while content loads.",
    beginner: {
      what: "While a page loads, pale grey blocks shaped like the coming text and pictures show the layout straight away.",
      analogy: "Like a table set with plates before the food arrives.",
      parts: [
        { name: "Text bars", what: "Grey rounded bars standing in for lines of text." },
        { name: "Media blocks", what: "Grey shapes where images and avatars will be." },
        { name: "Shimmer", what: "A soft wave or pulse showing work is still happening." },
        { name: "Real chrome", what: "Headers, tabs and buttons that render for real at once." },
        { name: "Loaded content", what: "The real data that replaces each placeholder." },
      ],
    },
    variations: [
      { name: "Content-shaped skeleton", what: "Placeholders copy the broad shape of cards, people or messages.", bestFor: "Feeds, people lists, detail pages" },
      { name: "Table skeleton", what: "Real headers and toolbar with grey bars in each cell.", bestFor: "Data tables and admin lists" },
      { name: "Progressive load", what: "Each item appears once ready; the rest stay as placeholders.", bestFor: "Lists fed by several requests" },
    ],
    useWhen: [
      "Cover loads lasting from a moment to a few seconds",
      "Use when the layout of the coming content is known",
      "Load several regions independently without blocking the page",
    ],
    avoidWhen: [
      "Skip any indicator for waits under about 200 ms",
      "Use a progress indicator for long jobs instead",
      "Use a spinner or bar when the shape is unknown",
    ],
    a11y: [
      "Set aria-busy on the region and clear it when loaded",
      "Hide placeholder shapes from screen readers; label the region once",
      "Keep shimmer subtle, and gentler under reduced motion",
      "Keep keyboard focus still when real content arrives",
    ],
    uiSdk: ['progress'],
    related: ['progress-indicator', 'empty-state', 'data-table', 'dashboard', 'loading-button'],
    rules: ['skeletons-over-spinners', 'doherty-threshold', 'feedback-and-system-status', 'optimistic-ui'],
    variants: [
      {
        id: 'carbon-table-skeleton',
        source: 'carbon',
        variation: 'Table skeleton',
        name: 'Data table skeleton state',
        summary: "Carbon: skeletons cover data and container components like tables for a few seconds; never toasts, menus, modals or loaders.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: 'Real chrome', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind sustainability', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'icon' }, { t: 'icon' }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 2, note: 'aria-busy region', subject: true, children: [
              { t: 'text', w: 25, size: 'lg', label: 'Invoices' },
              { t: 'row', gap: 2, align: 'center', note: 'toolbar renders for real', children: [
                { t: 'input', placeholder: 'Search', icon: 'search', grow: true },
                { t: 'button', label: 'Export', variant: 'secondary' },
                { t: 'button', label: 'New invoice', variant: 'primary' },
              ] },
              { t: 'table', cols: 6, rows: 0, header: ['Invoice', 'Customer', 'Issued', 'Due', 'Amount', 'Status'] },
              { t: 'stack', gap: 2, note: 'Shimmer', children: [
                { t: 'grid', cols: 6, gap: 2, note: 'Text bars', children: [
                  bar(70), bar(90), bar(60), bar(60), bar(50), bar(40),
                  bar(70), bar(80), bar(60), bar(60), bar(50), bar(40),
                  bar(70), bar(90), bar(60), bar(60), bar(50), bar(40),
                  bar(70), bar(70), bar(60), bar(60), bar(50), bar(40),
                  bar(70), bar(85), bar(60), bar(60), bar(50), bar(40),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Real chrome', 'Text bars', 'Shimmer'],
        do: [
          "Render real headers and toolbar so nothing jumps",
          "Keep skeletons to a few seconds",
          "Switch to a progress indicator for longer waits",
        ],
        dont: [
          "Draw skeletons for buttons, inputs or toggles",
          "Show a skeleton modal, menu or toast",
          "Show a skeleton and a spinner together",
        ],
        sourceUrl: 'https://carbondesignsystem.com/patterns/loading-pattern/',
      },
      {
        id: 'ant-list-skeleton',
        source: 'ant',
        variation: 'Content-shaped skeleton',
        name: 'Skeleton with avatar and paragraph',
        summary: "Ant Design: Skeleton combines avatar, title bar and paragraph rows with a shorter last row; active animates it.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '480px', subject: true, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'start', note: 'Shimmer', children: [
              part('Media blocks', { t: 'avatar', size: 'md' }),
              { t: 'stack', gap: 1, grow: true, note: 'Text bars', children: [
                { t: 'text', w: 40, size: 'md', tone: 'muted' }, bar(100), bar(100), bar(60),
              ] },
            ] },
            { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'start', children: [
              { t: 'avatar', size: 'md' },
              { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 35, size: 'md', tone: 'muted' }, bar(100), bar(70)] },
            ] },
            { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'start', note: 'Loaded content', children: [
              { t: 'avatar', size: 'md' },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'text', w: 40, size: 'md', label: 'Wei Zhang' },
                { t: 'text', w: 100, size: 'sm', label: 'Approved the travel request for the Shanghai supplier visit.' },
                { t: 'text', w: 30, size: 'xs', label: '2 min ago', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Media blocks', 'Text bars', 'Shimmer', 'Loaded content'],
        do: [
          "Match paragraph row count to the real text",
          "Use it for first load and Spin for refreshes",
          "Use Skeleton.Avatar, Button or Input for single parts",
        ],
        dont: [
          "Use a square avatar when the real one is round",
          "Show the skeleton again on every refresh",
          "Mismatch padding so the layout jumps",
        ],
        sourceUrl: 'https://ant.design/components/skeleton',
      },
      {
        id: 'fluent-persona-skeleton',
        source: 'fluent',
        variation: 'Content-shaped skeleton',
        name: 'Skeleton for a people list',
        summary: "Fluent 2: skeletons hint at high-level structure only, like avatar, title and subtitle; wave is default and animations stay synced.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, frame: 'bar', note: 'Real chrome', children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'md', label: 'Contoso people' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Search people', icon: 'search', w: '240px' }] },
              { t: 'tabs', items: ['Directory', 'Favourites', 'Org chart'], active: 0 },
            ] },
            { t: 'grid', cols: 2, gap: 3, pad: 3, note: 'Shimmer', subject: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [part('Media blocks', { t: 'avatar', size: 'md' }), { t: 'stack', gap: 1, grow: true, note: 'Text bars', children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 50, size: 'md', tone: 'muted' }, bar(35)] }] },
            ] },
          ],
        },
        anatomy: ['Real chrome', 'Media blocks', 'Text bars', 'Shimmer'],
        do: [
          "Keep tabs and fixed chrome real",
          "Request data in parallel so groups resolve together",
          "Set aria-busy on a group until all of it loads",
        ],
        dont: [
          "Copy small details like presence badges",
          "Let staggered skeletons animate out of sync",
          "Use skeletons for long processes",
        ],
        sourceUrl: 'https://fluent2.microsoft.design/components/web/react/core/skeleton/usage',
      },
      {
        id: 'primer-incremental-loading',
        source: 'primer',
        variation: 'Progressive load',
        name: 'Incremental loading',
        summary: "Primer: show each collection item as soon as it arrives; big areas use SkeletonText, SkeletonAvatar or SkeletonBox.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: 'Real chrome', children: [
              { t: 'icon' }, { t: 'text', w: 25, size: 'sm', label: 'acme / payments-api', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'tabs', items: ['Code', 'Issues 86', 'Pull requests 12', 'Actions', 'Settings'], active: 2 },
            { t: 'stack', gap: 1, pad: 2, frame: 'card', subject: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'sm', label: '12 Open' }, { t: 'text', w: 20, size: 'sm', label: '1,204 Closed', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Author', variant: 'ghost' }, { t: 'button', label: 'Label', variant: 'ghost' }] },
              { t: 'divider' },
              { t: 'stack', gap: 1, note: 'Loaded content', children: [
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Add idempotency keys to refund endpoint' }, { t: 'chip', label: 'api' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Retry failed webhooks with backoff' }, { t: 'chip', label: 'reliability' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
              ] },
              { t: 'divider' },
              { t: 'stack', gap: 2, note: 'still loading', children: [
                { t: 'row', gap: 2, align: 'center', children: [part('Media blocks', { t: 'avatar', size: 'sm' }), { t: 'stack', gap: 1, grow: true, note: 'Text bars', children: [bar(60), bar(30)] }] },
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 1, grow: true, children: [bar(45), bar(25)] }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 2, align: 'center', note: 'failed item ends with a retry', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: '3 pull requests could not be loaded.', tone: 'muted' }, { t: 'button', label: 'Try again', variant: 'link' }] },
            ] },
          ],
        },
        anatomy: ['Real chrome', 'Loaded content', 'Media blocks', 'Text bars'],
        do: [
          "Show each item the moment it loads",
          "End a failed load with a message and Try again",
          "Use built-in component loading states first",
        ],
        dont: [
          "Hold the whole list until everything loads",
          "Use heavy or many loading animations",
          "Leave a failed item spinning forever",
        ],
        sourceUrl: 'https://primer.style/product/ui-patterns/loading',
      },
    ],
  },

  // ───────────────────────────── Error page ─────────────────────────────
  {
    slug: 'error-page',
    name: 'Error page',
    category: 'feedback',
    level: 'screen',
    domains: ['saas', 'enterprise', 'public-services', 'consumer', 'dev-tools'],
    composedOf: ['empty-state'],
    aliases: ['404 page', '500 error', 'page not found', 'something went wrong', 'access denied', 'degraded page'],
    names: [
      { source: 'govuk', name: 'Page not found pages', url: 'https://design-system.service.gov.uk/patterns/page-not-found-pages/' },
      { source: 'ant', name: 'Result', url: 'https://ant.design/components/result/' },
    ],
    description: "A screen, or part of one, explaining why content is missing and how to recover.",
    beginner: {
      what: "The page you see when something breaks: a bad link, a server problem, or no permission. It says what to do next.",
      analogy: "Like a \"Closed for repairs, try our other branch\" sign.",
      parts: [
        { name: "Error headline", what: "A plain sentence such as \"Page not found\"." },
        { name: "Explanation", what: "Why it happened and what to check, in everyday words." },
        { name: "Recovery actions", what: "Buttons or links: try again, request access, status page." },
        { name: "Site chrome", what: "The normal header and navigation, so nobody is stranded." },
        { name: "Support contact", what: "How to reach a person, with numbers and opening times." },
      ],
    },
    variations: [
      { name: "Not found", what: "The address does not match any page.", bestFor: "Broken links, deleted records" },
      { name: "Service problem", what: "The system failed; nothing the person did caused it.", bestFor: "Server errors and short outages" },
      { name: "No permission", what: "The page exists but this person cannot open it.", bestFor: "Shared links in permissioned tools" },
      { name: "Partial failure", what: "An optional part failed; the rest still renders and works.", bestFor: "Pages built from several services" },
    ],
    useWhen: [
      "Explain when a route or record cannot load at all",
      "Tell people the service is failing and what to do",
      "Explain denied access and offer a way to request it",
    ],
    avoidWhen: [
      "Use inline validation for form input mistakes",
      "Degrade only the failed section when an optional part breaks",
      "Avoid jokes, \"oops\" and raw codes like 404 as headlines",
    ],
    a11y: [
      "Put the error in the document title so it is announced",
      "Use one h1 headline; never rely on a \"404\" graphic",
      "Move focus to the heading after a client-side route error",
      "Mark problems with text, not red colour alone",
    ],
    uiSdk: ['button'],
    related: ['empty-state', 'banner-alert', 'inline-alert', 'app-shell', 'skeleton-loading'],
    rules: ['microcopy-clarity', 'feedback-and-system-status', 'error-recovery', 'color-not-only', 'symmetry-order', 'focal-point', 'match-real-world'],
    variants: [
      {
        id: 'govuk-page-not-found',
        source: 'govuk',
        variation: 'Not found',
        name: 'Page not found',
        summary: "GOV.UK: H1 is exactly \"Page not found\", then address checks and contact details; no breadcrumbs, \"404\", \"oops\" or red text.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', tone: 'inverse', align: 'center', note: 'Site chrome', children: [{ t: 'text', w: 15, size: 'md', label: 'Northwind services', tone: 'inverse' }, { t: 'text', w: 30, size: 'sm', label: 'Apply for a fishing licence', tone: 'inverse' }] },
            { t: 'stack', gap: 2, pad: 4, w: '66%', note: 'two-thirds column', subject: true, children: [
              part('Error headline', { t: 'text', w: 100, size: 'xl', label: 'Page not found' }),
              { t: 'stack', gap: 1, note: 'Explanation', children: [
                { t: 'text', w: 90, size: 'md', label: 'Check the web address for typing mistakes.' },
                { t: 'text', w: 90, size: 'md', label: 'If you pasted it, make sure nothing was cut off the end.' },
              ] },
              part('Support contact', { t: 'text', w: 100, size: 'md', label: 'If the address is correct, contact the Environment Agency helpline on 0300 123 4567, Monday to Friday, 8am to 6pm.' }),
            ] },
            { t: 'spacer', grow: true },
            { t: 'row', pad: 2, frame: 'bar', children: [{ t: 'text', w: 30, size: 'xs', label: 'Help · Cookies · Contact · Accessibility', tone: 'muted' }] },
          ],
        },
        anatomy: ['Site chrome', 'Error headline', 'Explanation', 'Support contact'],
        do: [
          "Title the page \"Page not found – service name – GOV.UK\"",
          "Tell people what to check in the address",
          "Give numbers and opening times, or link to them",
        ],
        dont: [
          "Show breadcrumbs or the code \"404\"",
          "Use humour or words like \"oops\"",
          "Use red text or blame the person",
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/page-not-found-pages/',
      },
      {
        id: 'govuk-problem-with-service',
        source: 'govuk',
        variation: 'Service problem',
        name: 'Sorry, there is a problem with the service',
        summary: "GOV.UK: one page for all unexpected errors: fixed H1, \"Try again later.\", what happened to answers, and contact details.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', tone: 'inverse', align: 'center', note: 'Site chrome', children: [{ t: 'text', w: 15, size: 'md', label: 'Northwind services', tone: 'inverse' }, { t: 'text', w: 30, size: 'sm', label: 'Apply for a Blue Badge', tone: 'inverse' }] },
            { t: 'stack', gap: 2, pad: 4, w: '66%', subject: true, children: [
              part('Error headline', { t: 'text', w: 100, size: 'xl', label: 'Sorry, there is a problem with the service' }),
              { t: 'stack', gap: 1, note: 'Explanation', children: [
                { t: 'text', w: 40, size: 'md', label: 'Try again later.' },
                { t: 'text', w: 90, size: 'md', label: 'Your answers are saved, and you can come back to them within 30 days.' },
              ] },
              part('Support contact', { t: 'button', label: 'Contact your local council about Blue Badges', variant: 'link' }),
            ] },
            { t: 'spacer', grow: true },
            { t: 'row', pad: 2, frame: 'bar', children: [{ t: 'text', w: 30, size: 'xs', label: 'Help · Cookies · Contact · Accessibility', tone: 'muted' }] },
          ],
        },
        anatomy: ['Site chrome', 'Error headline', 'Explanation', 'Support contact'],
        do: [
          "Say what happened to answers already entered",
          "Link to another service that does the same job",
          "Log every error and fix it fast",
        ],
        dont: [
          "Write \"We are experiencing technical difficulties\"",
          "Use jargon like \"500\" or \"bad request\"",
          "Leave it up long; use a service unavailable page",
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/',
      },
      {
        id: 'notion-request-access',
        source: 'notion',
        variation: 'No permission',
        name: 'Request access',
        summary: "Notion: a blocked page offers Request access with an optional note; everyone with Full access is notified and can approve.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'Site chrome', children: [{ t: 'icon' }, { t: 'text', w: 20, size: 'sm', label: 'Northwind HQ' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 2, pad: 4, align: 'center', subject: true, children: [
              { t: 'icon', size: 'md' },
              part('Error headline', { t: 'text', w: 100, size: 'lg', label: 'No access to this page' }),
              part('Explanation', { t: 'text', w: 100, size: 'sm', label: 'You are signed in as sam@northwind.co. Ask for access, or switch to the account that owns this page.', tone: 'muted' }),
              { t: 'stack', gap: 1, align: 'center', note: 'Recovery actions', children: [
                { t: 'input', placeholder: 'Add a note (optional)', w: '320px' },
                { t: 'button', label: 'Request access', variant: 'primary' },
                { t: 'button', label: 'Back to my workspace', variant: 'ghost' },
              ] },
            ] },
          ],
        },
        anatomy: ['Site chrome', 'Error headline', 'Explanation', 'Recovery actions'],
        do: [
          "Show which account is signed in",
          "Notify everyone with Full access to the page",
          "Confirm that the request was sent",
        ],
        dont: [
          "Show a generic \"not found\" when access is the issue",
          "Reveal a sensitive page title",
          "Strand people without a way back to their workspace",
        ],
        sourceUrl: 'https://www.notion.com/help/sharing-and-permissions',
      },
      {
        id: 'primer-degraded-experience',
        source: 'primer',
        variation: 'Partial failure',
        name: 'Degraded experience',
        summary: "Primer: if an optional service fails, render the page with a warning banner above global nav and replace only the affected part.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'panel', align: 'center', note: 'warning banner above the global nav', children: [
              { t: 'icon', size: 'sm' },
              part('Error headline', { t: 'text', w: 100, size: 'sm', label: 'Some features are unavailable right now.' }),
              { t: 'spacer', grow: true },
              part('Recovery actions', { t: 'button', label: 'GitHub Status', variant: 'link' }),
            ] },
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', note: 'Site chrome', children: [
              { t: 'icon' }, { t: 'text', w: 25, size: 'sm', label: 'acme / payments-api', tone: 'inverse' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 3, pad: 2, align: 'start', children: [
              { t: 'stack', gap: 2, grow: true, note: 'primary experience still renders', children: [
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 60, size: 'lg', label: 'Refunds over €10k need a second approver #2214' }, { t: 'badge', label: 'Open' }] },
                { t: 'text', lines: 4, size: 'sm' },
                { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
              ] },
              { t: 'stack', gap: 2, w: '28%', children: [
                { t: 'text', w: 40, size: 'xs', label: 'Assignees', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'dkim' }] },
                { t: 'text', w: 40, size: 'xs', label: 'Labels', tone: 'muted' }, { t: 'row', gap: 1, children: [{ t: 'chip', label: 'billing' }, { t: 'chip', label: 'p1' }] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', align: 'center', note: 'secondary section replaced by a message', children: [
                  { t: 'icon', size: 'sm' },
                  part('Explanation', { t: 'text', w: 100, size: 'xs', label: "Linked pull requests couldn't be loaded.", tone: 'muted' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Error headline', 'Recovery actions', 'Site chrome', 'Explanation'],
        do: [
          "Say plainly that something is wrong",
          "Link to the status page from the banner",
          "Name the content group that failed when known",
        ],
        dont: [
          "Hide or downplay the outage",
          "Let people think their data is lost",
          "Render a page whose primary content failed",
        ],
        sourceUrl: 'https://primer.style/product/ui-patterns/degraded-experiences',
      },
    ],
  },

  // ───────────────────────────── Progress indicator ─────────────────────────────
  {
    slug: 'progress-indicator',
    name: 'Progress indicator',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'dev-tools', 'consumer', 'erp'],
    composedOf: [],
    aliases: ['progress bar', 'loading spinner', 'loader', 'activity indicator', 'build status', 'job progress'],
    names: [
      { source: 'material', name: 'Progress indicators', url: 'https://m3.material.io/components/progress-indicators/overview' },
      { source: 'carbon', name: 'Progress bar', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines' },
      { source: 'atlassian', name: 'Progress bar', url: 'https://atlassian.design/components/progress-bar/examples' },
      { source: 'primer', name: 'ProgressBar', url: 'https://primer.style/product/components/progress-bar/' },
      { source: 'fluent', name: 'Progress bar', url: 'https://fluent2.microsoft.design/components/web/react/core/progressbar/usage' },
      { source: 'ant', name: 'Progress', url: 'https://ant.design/components/progress/' },
      { source: 'shadcn', name: 'Progress', url: 'https://ui.shadcn.com/docs/components/base/progress' },
      { source: 'geist', name: 'Progress', url: 'https://vercel.com/geist/progress' },
      { source: 'apple', name: 'Progress indicators', url: 'https://developer.apple.com/design/human-interface-guidelines/progress-indicators' },
      { source: 'spectrum', name: 'ProgressBar', url: 'https://react-spectrum.adobe.com/v3/ProgressBar.html' },
    ],
    description: "Shows that work is happening and, when known, how much is left.",
    beginner: {
      what: "A bar that fills or a shape that loops to show the computer is busy, and sometimes how far along it is.",
      analogy: "Like a bus display saying \"3 stops away\".",
      parts: [
        { name: "Track", what: "The empty background line or ring." },
        { name: "Indicator", what: "The filled part that grows, or the moving segment." },
        { name: "Label", what: "Text saying what is happening, like \"Importing vendors.csv\"." },
        { name: "Value text", what: "Amount done or time taken, like \"64%\" or \"47s\"." },
        { name: "Cancel action", what: "A button to stop or re-run the job." },
        { name: "Step list", what: "For multi-part jobs, each step with its own status." },
      ],
    },
    variations: [
      { name: "Determinate bar", what: "A bar that fills to a known amount and never goes back.", bestFor: "Uploads and imports with known totals" },
      { name: "Indeterminate", what: "A looping bar or spinner when the total is unknown.", bestFor: "Waits with no measurable progress" },
      { name: "Step progress", what: "Stages marked queued, running, done or failed, with logs.", bestFor: "Builds, deploys and pipelines" },
    ],
    useWhen: [
      "Show progress when an operation takes more than a moment",
      "Help people decide whether to wait or come back",
      "Break long jobs into named, trackable stages",
    ],
    avoidWhen: [
      "Use a skeleton when the coming layout is known",
      "Skip indicators for waits under about 200 ms",
      "Use a stepper when people drive progress themselves",
    ],
    a11y: [
      "Use role=\"progressbar\" with aria-valuenow, min and max",
      "Omit aria-valuenow on indeterminate indicators; give them a name",
      "Announce completion and failure politely, not every tick",
      "Stop looping motion when reduced motion is requested",
    ],
    uiSdk: ['progress', 'meter', 'button', 'collapsible'],
    related: ['skeleton-loading', 'toast', 'upload-progress', 'csv-import', 'stepper-wizard'],
    rules: ['feedback-and-system-status', 'doherty-threshold', 'skeletons-over-spinners', 'color-not-only', 'continuity', 'goal-gradient'],
    variants: [
      {
        id: 'material-linear-progress',
        source: 'material',
        variation: 'Indeterminate',
        name: 'Linear indicator on a container edge',
        summary: "Material 3: linear indicators sit on a container edge; none under 200 ms, switch to determinate once the total is known.",
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', children: [
              { t: 'icon' }, { t: 'text', w: 40, size: 'md', label: 'Shared files' }, { t: 'spacer', grow: true }, { t: 'icon' },
            ] },
            { t: 'stack', gap: 0, note: 'indeterminate: segment grows and shrinks along the track', children: [
              { t: 'stack', gap: 0, note: 'Track', children: [
                { t: 'row', gap: 0, note: 'Indicator', children: [{ t: 'progress', value: 35 }] },
              ] },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              part('Label', { t: 'text', w: 100, size: 'xs', label: 'Syncing shared files…', tone: 'muted' }),
              { t: 'list', rows: 7, leading: 'icon', trailing: 'none', lines: 2 },
            ] },
          ],
        },
        anatomy: ['Track', 'Indicator', 'Label'],
        do: [
          "Attach the bar to the edge of the loading container",
          "Use one indicator for a group of loading items",
          "Switch to determinate once progress is measurable",
        ],
        dont: [
          "Show indicators for waits under about 200 ms",
          "Overstate progress on a determinate bar",
          "Mix indicator types for the same process",
        ],
        sourceUrl: 'https://m3.material.io/components/progress-indicators/guidelines',
      },
      {
        id: 'carbon-progress-bar',
        source: 'carbon',
        variation: 'Determinate bar',
        name: 'Progress bar with helper text',
        summary: "Carbon: label above, a bar filling 0–100% without going back, helper text below, ending in success or error status.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 2, w: '480px', subject: true, children: [
            { t: 'stack', gap: 1, note: 'running', children: [
              { t: 'row', children: [part('Label', { t: 'text', w: 100, size: 'sm', label: 'Importing vendors.csv' }), { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'sm', label: '64%' }] },
              { t: 'stack', gap: 0, note: 'Track', children: [{ t: 'row', gap: 0, note: 'Indicator', children: [{ t: 'progress', value: 64 }] }] },
              part('Value text', { t: 'text', w: 100, size: 'xs', label: '6,412 of 10,000 rows', tone: 'muted' }),
            ] },
            { t: 'stack', gap: 1, note: 'finished status', children: [
              { t: 'row', children: [{ t: 'text', w: 60, size: 'sm', label: 'Importing cost-centres.csv' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }] },
              { t: 'progress', value: 100 },
              { t: 'text', w: 60, size: 'xs', label: '2,180 rows imported, 14 skipped', tone: 'muted' },
            ] },
            { t: 'stack', gap: 1, note: 'error status', children: [
              { t: 'row', children: [{ t: 'text', w: 60, size: 'sm', label: 'Importing suppliers.csv' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }] },
              { t: 'stack', gap: 0, note: 'error: bar fills full width in red', children: [{ t: 'progress', value: 100 }] },
              { t: 'text', w: 70, size: 'xs', label: 'Stopped at row 912: missing tax ID', tone: 'muted' },
            ] },
            { t: 'row', justify: 'end', children: [part('Cancel action', { t: 'button', label: 'Cancel import', variant: 'ghost' })] },
          ],
        },
        anatomy: ['Label', 'Track', 'Indicator', 'Value text', 'Cancel action'],
        do: [
          "Put the real count in helper text",
          "End with a clear success or error status",
          "Use a loading indicator for waits under 5 seconds",
        ],
        dont: [
          "Use it for progress people drive themselves",
          "Let a determinate bar decrease or restart",
          "Mark failure with colour alone",
        ],
        sourceUrl: 'https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines',
      },
      {
        id: 'github-actions-run-logs',
        source: 'github',
        variation: 'Step progress',
        name: 'Workflow run logs',
        summary: "GitHub Actions: each job lists steps between \"Set up job\" and \"Complete job\"; failed steps auto-expand and logs are searchable.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 2, pad: 2, children: [
            { t: 'stack', gap: 1, w: '26%', frame: 'panel', pad: 2, children: [
              { t: 'text', w: 60, size: 'sm', label: 'CI #1842' },
              { t: 'text', w: 40, size: 'xs', label: 'Jobs', tone: 'muted' },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'lint' }, { t: 'text', w: 20, size: 'xs', label: '38s', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'test (node 22)' }, { t: 'badge', label: 'Failed' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'deploy-preview' }, { t: 'badge', label: 'Skipped' }] },
            ] },
            { t: 'stack', gap: 1, grow: true, frame: 'card', pad: 2, subject: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [
                part('Label', { t: 'text', w: 100, size: 'md', label: 'test (node 22)' }),
                part('Value text', { t: 'text', w: 100, size: 'xs', label: 'failed 2 minutes ago in 1m 51s', tone: 'muted' }),
                { t: 'spacer', grow: true },
                { t: 'input', placeholder: 'Search logs', icon: 'search', w: '200px' },
                part('Cancel action', { t: 'button', label: 'Re-run jobs', variant: 'secondary' }),
              ] },
              { t: 'stack', gap: 1, note: 'Step list', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Set up job' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '2s', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Install dependencies' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '41s', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Run unit tests' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '1m 4s', tone: 'muted' }] },
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', tone: 'inverse', note: 'failed step expanded automatically', children: [{ t: 'text', lines: 5, size: 'xs', tone: 'inverse' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Upload coverage', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Complete job' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '1s', tone: 'muted' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Step list', 'Label', 'Value text', 'Cancel action'],
        do: [
          "Give each step its own status and duration",
          "Auto-expand the failed step's log",
          "Let people search the log output",
        ],
        dont: [
          "Show one spinner for a multi-stage job",
          "Rely on green and red alone",
          "Hide the re-run option after a failure",
        ],
        sourceUrl: 'https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs',
      },
      {
        id: 'vercel-build-logs',
        source: 'vercel',
        variation: 'Step progress',
        name: 'Deployment build logs',
        summary: "Vercel: deployment page stacks Build Logs, Deployment Summary and Assigning Custom Domains; log warnings show yellow, errors red.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'row', gap: 2, align: 'center', children: [
              part('Label', { t: 'text', w: 100, size: 'lg', label: 'Deployment' }),
              { t: 'badge', label: 'Building', tone: 'accent' },
              part('Value text', { t: 'text', w: 100, size: 'xs', label: '47s', tone: 'muted' }),
              { t: 'spacer', grow: true },
              part('Cancel action', { t: 'button', label: 'Cancel Deployment', variant: 'secondary' }),
            ] },
            { t: 'grid', cols: 3, gap: 2, children: [
              { t: 'text', w: 80, size: 'xs', label: 'Branch: feat/checkout-v3', tone: 'muted' },
              { t: 'text', w: 80, size: 'xs', label: 'Commit: a91f2c4 Fix tax rounding', tone: 'muted' },
              { t: 'text', w: 80, size: 'xs', label: 'Environment: Preview', tone: 'muted' },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Step list', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Build Logs' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '47s', tone: 'muted' }] },
              { t: 'stack', pad: 2, frame: 'panel', note: 'build logs stream here; warnings yellow, errors red', children: [{ t: 'text', lines: 6, size: 'xs', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Deployment Summary', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Assigning Custom Domains', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Runtime Logs', tone: 'muted' }] },
            ] },
          ],
        },
        anatomy: ['Label', 'Value text', 'Cancel action', 'Step list'],
        do: [
          "Keep build logs for every deployment",
          "Let people link to an exact log line",
          "Pair warning and error colours with text",
        ],
        dont: [
          "Hide logs behind extra clicks after a failure",
          "Show a made-up percentage for unmeasurable work",
          "Make people refresh to see new log lines",
        ],
        sourceUrl: 'https://vercel.com/docs/deployments/logs',
      },
    ],
  },

  // ───────────────────────────── Notifications inbox ─────────────────────────────
  {
    slug: 'notifications-inbox',
    name: 'Notifications inbox',
    category: 'feedback',
    level: 'screen',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'crm'],
    composedOf: ['list-view', 'bulk-actions', 'filters', 'empty-state'],
    aliases: ['notification center', 'activity inbox', 'bell menu', 'alerts', 'mentions', 'updates feed'],
    names: [
      { source: 'carbon', name: 'NotificationsPanel', url: 'https://ibm-products.carbondesignsystem.com/?path=/story/components-notificationspanel--default' },
      { source: 'jira', name: 'Notification drawer', url: 'https://support.atlassian.com/atlassian-cloud/kb/overview-of-in-app-notifications-in-atlassian-cloud-products/' },
      { source: 'github', name: 'Notifications inbox', url: 'https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/managing-notifications-from-your-inbox' },
      { source: 'linear', name: 'Inbox', url: 'https://linear.app/docs/inbox' },
      { source: 'clickup', name: 'Inbox', url: 'https://help.clickup.com/hc/en-us/articles/33947959867543-What-is-the-Inbox' },
    ],
    description: "A place that collects updates for you to read, triage and clear.",
    beginner: {
      what: "A list of updates that concern you, like mentions, assignments and review requests. Open, clear or snooze each one.",
      analogy: "Like an in-tray: new letters on top, filed once handled.",
      parts: [
        { name: "Bell trigger", what: "An icon with a count that opens the inbox." },
        { name: "Inbox tabs", what: "Quick splits such as Direct and Watching." },
        { name: "Notification row", what: "One update: who, what changed, where and when." },
        { name: "Unread marker", what: "A dot or bold text for unopened updates." },
        { name: "Triage actions", what: "Buttons to mark done, snooze, save or unsubscribe." },
        { name: "Preview pane", what: "A side area showing the full item in place." },
      ],
    },
    variations: [
      { name: "Bell panel", what: "A panel that opens from a bell in the top bar.", bestFor: "Light volume, quick checks" },
      { name: "Full-page inbox", what: "A dedicated page with tabs or filters and bulk actions.", bestFor: "Heavy daily triage" },
      { name: "Split inbox", what: "A list on the left, the selected item on the right.", bestFor: "Keyboard-driven triage" },
    ],
    useWhen: [
      "Collect mentions, assignments and subscriptions across many items",
      "Track updates that need action, not just reading",
      "Catch up on events that happened while away",
    ],
    avoidWhen: [
      "Use a banner when only a few system messages exist",
      "Use an activity feed for purely informational history",
      "Avoid sending every field change to the main tab",
    ],
    a11y: [
      "Include the unread count in the bell button's accessible name",
      "Give each row one focus stop and arrow or J/K movement",
      "Show unread with bold text or words, not a dot alone",
      "Move focus to the next row after clearing one",
    ],
    uiSdk: ['popover', 'drawer', 'tabs', 'listbox', 'button', 'checkbox', 'menu', 'switch', 'scroll-area'],
    related: ['toast', 'activity-feed', 'comments-mentions', 'bulk-actions', 'master-detail'],
    rules: ['information-density', 'keyboard-first', 'recognition-over-recall', 'feedback-and-system-status', 'color-not-only', 'von-restorff', 'selective-attention'],
    variants: [
      {
        id: 'jira-notifications-panel',
        source: 'jira',
        variation: 'Bell panel',
        name: 'Notifications panel',
        summary: "Jira: the bell count shows unseen Direct items only and clears when opened; Watching items sit in a second tab.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'icon' }, { t: 'text', w: 8, size: 'sm', label: 'Northwind' }, { t: 'input', placeholder: 'Search', icon: 'search', w: '240px' }, { t: 'button', label: '+ Create', variant: 'primary' }, { t: 'spacer', grow: true },
              part('Bell trigger', { t: 'button', variant: 'icon', label: 'Notifications' }, { t: 'badge', label: '9+', tone: 'accent' }), { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'text', w: 30, size: 'lg', label: 'PAY Sprint 42' },
              { t: 'grid', cols: 4, gap: 2, children: [{ t: 'list', rows: 4, lines: 2 }, { t: 'list', rows: 3, lines: 2 }, { t: 'list', rows: 2, lines: 2 }, { t: 'list', rows: 4, lines: 2 }] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'panel opens from the bell', children: [
              { t: 'stack', gap: 1, pad: 2, w: '380px', subject: true, children: [
                { t: 'row', align: 'center', children: [{ t: 'text', w: 40, size: 'md', label: 'Notifications' }, { t: 'spacer', grow: true }, { t: 'switch', on: true, label: 'Only show unread' }, part('Triage actions', { t: 'button', variant: 'icon', label: 'More: Mark all as read' })] },
                part('Inbox tabs', { t: 'tabs', items: ['Direct', 'Watching'], active: 0 }),
                { t: 'text', w: 20, size: 'xs', label: 'Today', tone: 'muted' },
                { t: 'row', gap: 1, align: 'start', note: 'Notification row', children: [
                  { t: 'avatar', size: 'sm' },
                  { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 90, size: 'sm', label: 'Dana Kim mentioned you on PAY-482' }, { t: 'text', w: 70, size: 'xs', label: '"can you check the refund rule?" · 12m', tone: 'muted' }] },
                  part('Unread marker', { t: 'badge', label: '•', tone: 'accent' }),
                ] },
                { t: 'row', gap: 1, align: 'start', children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 90, size: 'sm', label: 'Omar Haddad assigned PAY-501 to you' }, { t: 'text', w: 40, size: 'xs', label: 'To Do · 1h', tone: 'muted' }] }, { t: 'badge', label: '•', tone: 'accent' }] },
                { t: 'text', w: 20, size: 'xs', label: 'Yesterday', tone: 'muted' },
                { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Bell trigger', 'Inbox tabs', 'Notification row', 'Unread marker', 'Triage actions'],
        do: [
          "Split direct work from items you only watch",
          "Offer a persistent unread-only toggle",
          "Group rows by day",
        ],
        dont: [
          "Mark rows read just because the count cleared",
          "Count Watching items in the bell badge by default",
          "Close the panel after one row is read",
        ],
        sourceUrl: 'https://support.atlassian.com/atlassian-cloud/kb/overview-of-in-app-notifications-in-atlassian-cloud-products/',
      },
      {
        id: 'github-notifications-inbox',
        source: 'github',
        variation: 'Full-page inbox',
        name: 'Notifications inbox',
        summary: "GitHub: full page with Inbox, Saved and Done, default and custom filters, is:unread queries, and bulk triage of selected rows.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, subject: true, children: [
            { t: 'stack', gap: 1, w: '22%', children: [
              { t: 'row', gap: 1, children: [{ t: 'text', w: 50, size: 'sm', label: 'Inbox' }, { t: 'badge', label: '38' }] },
              { t: 'text', w: 40, size: 'sm', label: 'Saved' },
              { t: 'text', w: 40, size: 'sm', label: 'Done' },
              { t: 'divider' },
              { t: 'text', w: 50, size: 'xs', label: 'Filters', tone: 'muted' },
              { t: 'text', w: 60, size: 'sm', label: 'Assigned' }, { t: 'text', w: 60, size: 'sm', label: 'Participating' }, { t: 'text', w: 60, size: 'sm', label: 'Mentioned' },
              { t: 'text', w: 60, size: 'sm', label: 'Team mentioned' }, { t: 'text', w: 70, size: 'sm', label: 'Review requested' },
            ] },
            { t: 'stack', gap: 1, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [part('Inbox tabs', { t: 'tabs', items: ['All', 'Unread'], active: 1, style: 'pill' }), { t: 'input', placeholder: 'is:unread reason:review-requested', icon: 'search', grow: true }, { t: 'button', label: 'Group by: Repository', variant: 'secondary' }] },
              { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'Triage actions', children: [
                { t: 'checkbox', on: true, label: '3 selected' }, { t: 'button', label: 'Done', variant: 'secondary' }, { t: 'button', label: 'Unsubscribe', variant: 'ghost' }, { t: 'button', label: 'Mark as read', variant: 'ghost' }, { t: 'button', label: 'Save', variant: 'ghost' },
              ] },
              { t: 'text', w: 30, size: 'xs', label: 'acme/payments-api', tone: 'muted' },
              { t: 'row', gap: 2, align: 'center', note: 'Notification row', children: [{ t: 'checkbox', on: true }, part('Unread marker', { t: 'icon', size: 'sm' }), { t: 'text', w: 60, size: 'sm', label: 'Add idempotency keys to refund endpoint #2214' }, { t: 'chip', label: 'review requested' }, { t: 'text', w: 10, size: 'xs', label: '2h', tone: 'muted' }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'checkbox', on: true }, { t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Flaky test in settlement job #2198' }, { t: 'chip', label: 'mention' }, { t: 'text', w: 10, size: 'xs', label: '5h', tone: 'muted' }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'checkbox', on: true }, { t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Release v4.12.0' }, { t: 'chip', label: 'subscribed' }, { t: 'text', w: 10, size: 'xs', label: '1d', tone: 'muted' }] },
              { t: 'text', w: 30, size: 'xs', label: 'acme/web', tone: 'muted' },
              { t: 'list', rows: 5, leading: 'checkbox', trailing: 'badge', lines: 1 },
            ] },
          ],
        },
        anatomy: ['Inbox tabs', 'Triage actions', 'Notification row', 'Unread marker'],
        do: [
          "Show why each notification arrived",
          "Keep Done items recoverable for a while",
          "Support saved filters and query syntax",
        ],
        dont: [
          "Force one-by-one clearing after a burst",
          "Unsubscribe people from future mentions too",
          "Hide the reason label on rows",
        ],
        sourceUrl: 'https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/managing-notifications-from-your-inbox',
      },
      {
        id: 'linear-inbox-split',
        source: 'linear',
        variation: 'Split inbox',
        name: 'Inbox',
        summary: "Linear: G then I opens Inbox; Priority and Other tabs, J/K to move, U read, H snooze, Backspace delete.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '16%', frame: 'panel', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Acme' },
              { t: 'row', gap: 1, children: [{ t: 'text', w: 50, size: 'sm', label: 'Inbox' }, { t: 'badge', label: '7' }] },
              { t: 'text', w: 50, size: 'sm', label: 'My issues' }, { t: 'text', w: 50, size: 'sm', label: 'Reviews' }, { t: 'divider' },
              { t: 'text', w: 50, size: 'xs', label: 'Your teams', tone: 'muted' }, { t: 'text', w: 50, size: 'sm', label: 'Engineering' }, { t: 'text', w: 50, size: 'sm', label: 'Design' },
            ] },
            { t: 'stack', gap: 1, pad: 2, w: '32%', note: 'J/K move · U read · H snooze · Backspace delete', children: [
              { t: 'row', align: 'center', children: [part('Inbox tabs', { t: 'tabs', items: ['Priority 4', 'Other 12'], active: 0, style: 'pill' }), { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Display options' }] },
              { t: 'stack', gap: 0, pad: 1, frame: 'card', note: 'Notification row', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 70, size: 'sm', label: 'ENG-1293 Checkout fails on Safari 17' }, part('Unread marker', { t: 'badge', label: '•', tone: 'accent' })] },
                { t: 'text', w: 60, size: 'xs', label: 'Maya commented · 4m', tone: 'muted' },
              ] },
              { t: 'list', rows: 6, leading: 'avatar', lines: 2 },
            ] },
            { t: 'divider', vertical: true },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Preview pane', children: [
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'text', w: 15, size: 'xs', label: 'ENG-1293', tone: 'muted' }, { t: 'spacer', grow: true },
                part('Triage actions', { t: 'button', label: 'Snooze', variant: 'ghost' }, { t: 'button', label: 'Unsubscribe', variant: 'ghost' }, { t: 'button', label: 'Delete', variant: 'secondary' }),
              ] },
              { t: 'text', w: 60, size: 'lg', label: 'Checkout fails on Safari 17' },
              { t: 'row', gap: 1, children: [{ t: 'chip', label: 'In Progress' }, { t: 'chip', label: 'Urgent' }, { t: 'chip', label: 'Maya Chen' }] },
              { t: 'text', lines: 3, size: 'sm' },
              { t: 'divider' },
              { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
              { t: 'input', placeholder: 'Leave a comment…', multiline: true },
            ] },
          ],
        },
        anatomy: ['Inbox tabs', 'Notification row', 'Unread marker', 'Preview pane', 'Triage actions'],
        do: [
          "Open the full item beside the list",
          "Return snoozed items as unread when due",
          "Keep every shortcut also available as a button",
        ],
        dont: [
          "Navigate away from the inbox to show an item",
          "Require a mouse for snooze or delete",
          "Lose the selection after deleting a row",
        ],
        sourceUrl: 'https://linear.app/docs/inbox',
      },
      {
        id: 'clickup-inbox-tabs',
        source: 'clickup',
        variation: 'Full-page inbox',
        name: 'Inbox with Primary, Other, Later and Cleared',
        summary: 'ClickUp: Primary, Other, Later and Cleared tabs show counts under each name; updates group per task, and Clear all empties the current tab.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Home sidebar', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Home' },
              { t: 'row', gap: 1, children: [{ t: 'text', w: 50, size: 'sm', label: 'Inbox' }, { t: 'badge', label: '14' }] },
              { t: 'text', w: 50, size: 'sm', label: 'Replies' }, { t: 'text', w: 60, size: 'sm', label: 'Assigned Comments' }, { t: 'text', w: 50, size: 'sm', label: 'My Tasks' },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, subject: true, children: [
              { t: 'row', gap: 3, align: 'center', children: [
                { t: 'text', w: 10, size: 'lg', label: 'Inbox' },
                { t: 'row', gap: 3, align: 'end', note: 'Inbox tabs', children: [
                  { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', label: 'Primary' }, part('Tab count', { t: 'text', size: 'xs', tone: 'muted', label: '14' })] },
                  { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', tone: 'muted', label: 'Other' }, { t: 'text', size: 'xs', tone: 'muted', label: '52' }] },
                  { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', tone: 'muted', label: 'Later' }, { t: 'text', size: 'xs', tone: 'muted', label: '3' }] },
                  { t: 'stack', gap: 0, note: 'no count on Cleared', children: [{ t: 'text', size: 'sm', tone: 'muted', label: 'Cleared' }] },
                ] },
                { t: 'spacer', grow: true },
                { t: 'button', label: '⚙', variant: 'icon' },
                { t: 'button', label: 'Clear all', variant: 'ghost' },
              ] },
              { t: 'row', gap: 1, align: 'center', note: 'filters persist between visits', children: [{ t: 'chip', label: 'Mentions' }, { t: 'chip', label: 'Assigned' }, { t: 'chip', label: 'Unread', active: true }, { t: 'chip', label: 'Reminders' }] },
              { t: 'text', w: 15, size: 'xs', label: 'Today', tone: 'muted' },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 2, align: 'center', note: 'Notification row', children: [
                  { t: 'avatar', size: 'sm' },
                  { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 70, size: 'sm', label: 'Northwind / Website / Update pricing page' }, { t: 'text', w: 60, size: 'xs', label: '3 updates · Priya mentioned you and assigned a comment', tone: 'muted' }] },
                  { t: 'button', label: 'Snooze', variant: 'ghost' }, { t: 'button', label: 'Clear', variant: 'ghost' },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 70, size: 'sm', label: 'Northwind / Ops / Fix invoice export' }, { t: 'text', w: 60, size: 'xs', label: 'Assigned to you · due today', tone: 'muted' }] }, { t: 'button', label: 'Snooze', variant: 'ghost' }, { t: 'button', label: 'Clear', variant: 'ghost' }] },
                { t: 'divider' },
                { t: 'list', rows: 4, leading: 'avatar', trailing: 'button', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Inbox tabs', 'Tab count', 'Clear all', 'Notification row'],
        do: [
          'Show each tab\'s count under its name',
          'Group several updates on one task into one row',
          'Let Clear all respect the active filter',
        ],
        dont: [
          'Delete cleared items at once; keep a Cleared tab',
          'Mix followed-task changes with direct mentions',
          'Count the Cleared tab; it is history, not work',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/33947959867543-What-is-the-Inbox',
      },
    ],
  },
]
