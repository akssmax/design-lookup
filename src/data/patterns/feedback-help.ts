import type { Pattern } from '#/lib/types'

export const feedbackHelpPatterns: Pattern[] = [
  // ───────────────────────────────────────── banner-alert
  {
    slug: 'banner-alert',
    name: 'Banner alert',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'commerce', 'public-services', 'project-management', 'dev-tools'],
    composedOf: [],
    aliases: ['page banner', 'global banner', 'announcement bar', 'notification banner', 'system message', 'site-wide alert'],
    names: [
      { source: 'atlassian', name: 'Banner', url: 'https://atlassian.design/components/banner/examples' },
      { source: 'primer', name: 'Banner', url: 'https://primer.style/product/components/banner/' },
      { source: 'shopify', name: 'Banner', url: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/banner' },
      { source: 'fluent', name: 'Message bar', url: 'https://fluent2.microsoft.design/components/web/react/core/messagebar/usage' },
      { source: 'govuk', name: 'Notification banner', url: 'https://design-system.service.gov.uk/components/notification-banner/' },
      { source: 'ant', name: 'Alert', url: 'https://ant.design/components/alert/' },
      { source: 'shadcn', name: 'Alert', url: 'https://ui.shadcn.com/docs/components/base/alert' },
    ],
    description: "A wide message at the top of a page or app about something affecting everything.",
    beginner: {
      what: "A coloured strip at the top of the screen with a short message about something important, like an outage, deadline or account problem.",
      analogy: "Like a note on a shop door: \"Closing early Friday\".",
      parts: [
        { name: "Banner bar", what: "The coloured strip. Its colour hints at how serious it is." },
        { name: "Status icon", what: "A symbol, so meaning does not rely on colour alone." },
        { name: "Heading", what: "A short bold line saying what it is about." },
        { name: "Message", what: "One or two sentences of detail." },
        { name: "Action", what: "A link or button to fix it or learn more." },
        { name: "Dismiss", what: "A close (×) button to hide the banner." },
      ],
    },
    variations: [
      { name: "Full-width system banner", what: "A bar across the whole app, above the navigation.", bestFor: "Outages, billing, trial expiry" },
      { name: "In-page notification", what: "A boxed banner at the top of page content, content width.", bestFor: "Page-level news, last action's result" },
      { name: "Admin-authored announcement", what: "Text an admin enters in settings, shown to every user.", bestFor: "Maintenance notices, self-hosted tools" },
    ],
    useWhen: [
      "Warn about something affecting the whole product or page",
      "Block progress until people know (payment failing, read-only mode)",
      "Confirm the outcome of an action from the previous page",
    ],
    avoidWhen: [
      "Use an inline alert for one field or section",
      "Use a toast for brief, passing confirmations like \"Saved\"",
      "Avoid stacking several banners; merge them or show the top one",
      "Use an error summary for form validation instead",
    ],
    a11y: [
      "Give persistent banners role=\"region\" and an accessible name",
      "Reserve role=\"alert\" for urgent banners that appear mid-task",
      "Pair colour with an icon and a word like \"Warning\"",
      "Label the dismiss button, e.g. \"Dismiss maintenance notice\"",
    ],
    uiSdk: ['button', 'collapsible', 'separator'],
    related: ['inline-alert', 'toast', 'notifications-inbox', 'page-header', 'error-page', 'app-shell'],
    rules: ['feedback-and-system-status', 'color-not-only', 'contrast-ratio', 'microcopy-clarity', 'visual-hierarchy', 'one-primary-action'],
    variants: [
      {
        id: 'atlassian-banner',
        source: 'atlassian',
        variation: 'Full-width system banner',
        name: 'Banner',
        summary: "Atlassian: one-line bar at the very top in warning, error or announcement; announcements drop the icon, and long text truncates.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 0, note: 'banner sits above the product navigation', subject: true, children: [
              { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'accent', note: 'Banner bar', children: [
                { t: 'row', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] },
                { t: 'row', note: 'Message', grow: true, children: [
                  { t: 'text', w: 80, size: 'sm', label: 'Your Northwind trial ends in 3 days. Pick a plan to keep your boards.' },
                ] },
                { t: 'row', note: 'Action', children: [{ t: 'button', label: 'Choose a plan', variant: 'link' }] },
              ] },
              { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'product top navigation', children: [
                { t: 'icon' },
                { t: 'text', w: 12, size: 'sm', label: 'Your work' },
                { t: 'text', w: 10, size: 'sm', label: 'Projects' },
                { t: 'text', w: 10, size: 'sm', label: 'Filters' },
                { t: 'spacer', grow: true },
                { t: 'input', placeholder: 'Search', icon: 'search', w: '200px' },
                { t: 'avatar', size: 'sm' },
              ] },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', children: [
                { t: 'text', w: 70, size: 'sm', label: 'Mobile Platform' },
                { t: 'list', rows: 6, leading: 'icon', lines: 1 },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'text', w: 30, size: 'lg', label: 'MP board' },
                { t: 'grid', cols: 3, gap: 2, children: [
                  { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 40, size: 'xs', label: 'To do 6' }, { t: 'list', rows: 3, lines: 2 }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 50, size: 'xs', label: 'In progress 4' }, { t: 'list', rows: 3, lines: 2 }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'panel', children: [{ t: 'text', w: 40, size: 'xs', label: 'Done 11' }, { t: 'list', rows: 3, lines: 2 }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Banner bar', 'Status icon', 'Message', 'Action'],
        do: [
          "Reserve the error appearance for critical incidents that already happened",
          "Use the icon-free announcement appearance for admin notices",
          "Keep the message to one line",
        ],
        dont: [
          "Put must-read content in a bar that truncates",
          "Stack several app-wide banners on top of each other",
          "Use a warning banner without an action to resolve it",
        ],
        sourceUrl: 'https://atlassian.design/components/banner/examples',
      },
      {
        id: 'govuk-notification-banner',
        source: 'govuk',
        variation: 'In-page notification',
        name: 'Notification banner',
        summary: "GOV.UK: bordered box with an \"Important\" title strip, placed right before the h1 at content width; one per page.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'inverse', note: 'service header', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Northwind', tone: 'inverse' },
              { t: 'text', w: 30, size: 'sm', label: 'Renew a market trader permit', tone: 'inverse' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Sign out', variant: 'link' },
            ] },
            { t: 'row', gap: 0, pad: 3, children: [
              { t: 'stack', gap: 2, w: '66%', note: 'two-thirds column', children: [
                { t: 'button', label: '‹ Back', variant: 'link' },
                { t: 'stack', gap: 0, frame: 'card', note: 'Banner bar', subject: true, children: [
                  { t: 'row', pad: 1, frame: 'bar', tone: 'accent', note: 'Heading', children: [{ t: 'text', w: 20, size: 'sm', label: 'Important' }] },
                  { t: 'stack', gap: 1, pad: 2, children: [
                    { t: 'row', note: 'Message', children: [{ t: 'text', w: 80, size: 'md', label: 'Your permit expires on 31 January. Renew it before then to keep trading.' }] },
                    { t: 'row', note: 'Action', children: [{ t: 'button', label: 'Start renewal', variant: 'link' }] },
                  ] },
                ] },
                { t: 'text', w: 60, size: 'xl', label: 'Your permits' },
                { t: 'table', cols: 3, rows: 3, header: ['Permit', 'Status', 'Expires'] },
                { t: 'button', label: 'Apply for another permit', variant: 'primary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Banner bar', 'Heading', 'Message', 'Action'],
        do: [
          "Place it directly before the h1, matching content width",
          "Combine messages into one banner, or show the most important",
          "Use the success style to confirm the previous page's action",
        ],
        dont: [
          "Use it for validation errors; use an error summary",
          "Show it on the same page as an error summary",
          "Overuse banners; evidence shows people often miss them",
        ],
        sourceUrl: 'https://design-system.service.gov.uk/components/notification-banner/',
      },
      {
        id: 'polaris-banner',
        source: 'shopify',
        variation: 'In-page notification',
        name: 'Banner',
        summary: "Shopify admin: toned box with heading, body and up to two secondary buttons; page-wide or in a section, scrolls with content.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', note: 'admin sidebar', children: [
              { t: 'text', w: 40, size: 'sm', label: 'Home' },
              { t: 'text', w: 40, size: 'sm', label: 'Orders' },
              { t: 'text', w: 50, size: 'sm', label: 'Products' },
              { t: 'text', w: 50, size: 'sm', label: 'Customers' },
              { t: 'text', w: 40, size: 'sm', label: 'Analytics' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', align: 'center', children: [
                { t: 'text', w: 30, size: 'lg', label: 'Products' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Export', variant: 'secondary' },
                { t: 'button', label: 'Add product', variant: 'primary' },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', tone: 'accent', note: 'Banner bar', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'row', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] },
                  { t: 'row', note: 'Heading', grow: true, children: [{ t: 'text', w: 60, size: 'md', label: '42 products have no customs code' }] },
                  { t: 'row', note: 'Dismiss', children: [{ t: 'button', label: '×', variant: 'icon' }] },
                ] },
                { t: 'row', note: 'Message', children: [{ t: 'text', w: 85, size: 'sm', label: 'International orders for these items can be held at the border until a code is added.' }] },
                { t: 'row', gap: 1, note: 'Action', children: [
                  { t: 'button', label: 'Add codes', variant: 'secondary' },
                  { t: 'button', label: 'About customs codes', variant: 'secondary' },
                ] },
              ] },
              { t: 'tabs', items: ['All', 'Active', 'Draft', 'Archived'], active: 0 },
              { t: 'table', cols: 5, rows: 6, header: ['Product', 'Status', 'Inventory', 'Category', 'Vendor'], select: true },
            ] },
          ],
        },
        anatomy: ['Banner bar', 'Status icon', 'Heading', 'Message', 'Action', 'Dismiss'],
        do: [
          "Give info, warning and critical banners a concrete next step",
          "Place page-wide banners outside sections, contextual ones inside",
          "Persist the dismissed state yourself; the component does not",
        ],
        dont: [
          "Pack more than one message into a banner",
          "Expect it to stay pinned while scrolling",
          "Make banners undismissable unless action is truly required",
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/banner',
      },
      {
        id: 'jira-announcement-banner',
        source: 'jira',
        variation: 'Admin-authored announcement',
        name: 'Announcement banner (Data Center)',
        summary: "Jira Data Center: System Admins set HTML banner text in Administration → System, choose Public or Private, then Set banner.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'accent', note: 'Banner bar', children: [
              { t: 'row', note: 'Message', grow: true, children: [
                { t: 'text', w: 85, size: 'sm', label: 'Scheduled maintenance: this site is read-only on Saturday 14 Dec, 02:00–04:00 UTC.' },
              ] },
            ] },
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'product header', children: [
              { t: 'text', w: 10, size: 'sm', label: 'Dashboards' },
              { t: 'text', w: 10, size: 'sm', label: 'Projects' },
              { t: 'text', w: 8, size: 'sm', label: 'Issues' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Administration', variant: 'ghost' },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', note: 'System admin sidebar', children: [
                { t: 'text', w: 60, size: 'xs', label: 'USER INTERFACE', tone: 'muted' },
                { t: 'text', w: 60, size: 'sm', label: 'Look and feel' },
                { t: 'chip', label: 'Announcement banner', active: true },
                { t: 'text', w: 60, size: 'sm', label: 'Default user preferences' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Announcement settings', children: [
                { t: 'text', w: 40, size: 'lg', label: 'Announcement banner' },
                { t: 'input', label: 'Announcement', placeholder: '<b>Scheduled maintenance:</b> this site is read-only…', multiline: true },
                { t: 'text', w: 30, size: 'sm', label: 'Visibility level' },
                { t: 'radio', on: true, label: 'Private: logged-in users only' },
                { t: 'radio', label: 'Public: everyone' },
                { t: 'row', gap: 1, note: 'Action', children: [{ t: 'button', label: 'Set banner', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Banner bar', 'Message', 'Announcement settings', 'Action'],
        do: [
          "Write one dated sentence: what, when, impact",
          "Choose Private visibility for internal details",
          "Remove the banner as soon as the event ends",
        ],
        dont: [
          "Paste long HTML with images into an every-page banner",
          "Use it for one team's news; everyone sees it",
          "Leave stale announcements up; people learn to ignore them",
        ],
        sourceUrl: 'https://confluence.atlassian.com/adminjiraserver/configuring-an-announcement-banner-938846985.html',
      },
    ],
  },

  // ───────────────────────────────────────── inline-alert
  {
    slug: 'inline-alert',
    name: 'Inline alert',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'dev-tools', 'crm', 'erp', 'public-services'],
    composedOf: [],
    aliases: ['callout', 'section message', 'message bar', 'admonition', 'inline notification', 'alert box'],
    names: [
      { source: 'atlassian', name: 'Section message', url: 'https://atlassian.design/components/section-message/examples' },
      { source: 'atlassian', name: 'Inline message', url: 'https://atlassian.design/components/inline-message/examples' },
      { source: 'primer', name: 'InlineMessage', url: 'https://primer.style/product/components/inline-message/' },
      { source: 'fluent', name: 'Message bar', url: 'https://fluent2.microsoft.design/components/web/react/core/messagebar/usage' },
      { source: 'spectrum', name: 'InlineAlert', url: 'https://react-spectrum.adobe.com/v3/InlineAlert.html' },
      { source: 'ant', name: 'Alert', url: 'https://ant.design/components/alert/' },
      { source: 'shadcn', name: 'Alert', url: 'https://ui.shadcn.com/docs/components/base/alert' },
      { source: 'geist', name: 'Note', url: 'https://vercel.com/geist/note' },
    ],
    description: "A boxed message inside the content, next to the thing it is about.",
    beginner: {
      what: "A small coloured box inside a page, right next to the part it talks about, that warns, explains or confirms without covering anything.",
      analogy: "Like a sticky note on one page of a manual.",
      parts: [
        { name: "Alert container", what: "The coloured or bordered box grouping the message." },
        { name: "Status icon", what: "A symbol for info, success, warning or error." },
        { name: "Title", what: "A short bold line summing up the message." },
        { name: "Body text", what: "What happened and what to do." },
        { name: "Actions", what: "Links or buttons to fix it or learn more." },
        { name: "Close", what: "An optional × to hide the message." },
      ],
    },
    variations: [
      { name: "Section message", what: "Icon, title, text and links inside one region of a page.", bestFor: "Permissions, section warnings" },
      { name: "Surface message bar", what: "Compact bar atop a page, drawer, dialog or card; stacks and collapses.", bestFor: "Connection lost, read-only, sync errors" },
      { name: "Content callout", what: "A highlighted block an author writes into a document.", bestFor: "Docs, READMEs, wiki tips" },
    ],
    useWhen: [
      "Explain something about one section, card, drawer or dialog",
      "Keep a message visible while people work",
      "Explain why something is disabled or restricted",
    ],
    avoidWhen: [
      "Use a banner when the whole app is affected",
      "Use inline validation for a single invalid field",
      "Use a confirmation dialog to stop destructive actions",
    ],
    a11y: [
      "Skip role=\"alert\" for alerts present at page load",
      "Put alerts added after an action in a live region",
      "Expose the type in text, e.g. hidden \"Warning:\"",
      "Name links by destination, like \"Ask the owner\"",
    ],
    uiSdk: ['button', 'collapsible', 'accordion', 'separator'],
    related: ['banner-alert', 'inline-validation', 'toast', 'empty-state', 'permissions-matrix', 'form-layout'],
    rules: ['feedback-and-system-status', 'color-not-only', 'proximity', 'microcopy-clarity', 'common-region', 'error-prevention'],
    variants: [
      {
        id: 'atlassian-section-message',
        source: 'atlassian',
        variation: 'Section message',
        name: 'Section message',
        summary: "Atlassian: icon, optional title, body and dot-separated link actions; information, warning, success, error and discovery appearances.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Page restrictions dialog', children: [
            { t: 'text', w: 40, size: 'lg', label: 'Restrictions' },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', tone: 'accent', note: 'Alert container', subject: true, children: [
              { t: 'row', note: 'Status icon', children: [{ t: 'icon' }] },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', note: 'Title', children: [{ t: 'text', w: 40, size: 'md', label: 'Only space admins can change this' }] },
                { t: 'row', note: 'Body text', children: [{ t: 'text', w: 95, size: 'sm', lines: 2, label: 'Viewing rules for Q3 Roadmap are set by the Design space. Ask an admin to update them.' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Actions', children: [
                  { t: 'button', label: 'Ask the owner', variant: 'link' },
                  { t: 'text', w: 2, size: 'xs', label: '·' },
                  { t: 'button', label: 'How space access works', variant: 'link' },
                ] },
              ] },
            ] },
            { t: 'text', w: 30, size: 'sm', label: 'Who can view' },
            { t: 'list', rows: 3, leading: 'avatar', trailing: 'badge', lines: 1 },
            { t: 'row', justify: 'end', gap: 1, children: [
              { t: 'button', label: 'Cancel', variant: 'ghost' },
              { t: 'button', label: 'Apply', variant: 'primary' },
            ] },
          ],
        },
        anatomy: ['Alert container', 'Status icon', 'Title', 'Body text', 'Actions'],
        do: [
          "Pick the appearance by meaning, not by colour preference",
          "Offer the way out as an action, like asking an admin",
          "Use discovery for new features, not for problems",
        ],
        dont: [
          "Use it for app-wide incidents; that is a banner",
          "Write a title that only says \"Warning\"",
          "Add more than two actions",
        ],
        sourceUrl: 'https://atlassian.design/components/section-message/examples',
      },
      {
        id: 'fluent-message-bar',
        source: 'fluent',
        variation: 'Surface message bar',
        name: 'Message bar',
        summary: "Fluent 2: closable bars atop a page, drawer, dialog or card, stacked error → warning → success → info, optionally collapsed.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 30, size: 'lg', label: 'Q3 budget.xlsx' },
              { t: 'table', cols: 5, rows: 8, header: ['Cost centre', 'Owner', 'Q1', 'Q2', 'Q3'] },
            ] },
            { t: 'overlay', place: 'right', note: 'details drawer', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '360px', children: [
                { t: 'text', w: 50, size: 'md', label: 'Sharing' },
                { t: 'stack', gap: 1, note: 'stacked message bars, most severe first', subject: true, children: [
                  { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'panel', tone: 'accent', note: 'Alert container', children: [
                    { t: 'row', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] },
                    { t: 'row', note: 'Title', children: [{ t: 'text', w: 20, size: 'sm', label: 'Error' }] },
                    { t: 'row', note: 'Body text', grow: true, children: [{ t: 'text', w: 90, size: 'sm', label: 'Lost connection. Changes are not saved.' }] },
                    { t: 'row', note: 'Actions', children: [{ t: 'button', label: 'Retry', variant: 'secondary' }] },
                    { t: 'row', note: 'Close', children: [{ t: 'button', label: '×', variant: 'icon' }] },
                  ] },
                  { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'panel', children: [
                    { t: 'icon', size: 'sm' },
                    { t: 'text', w: 70, size: 'sm', label: 'External sharing is off for this site.' },
                    { t: 'button', label: 'Settings', variant: 'link' },
                    { t: 'button', label: '×', variant: 'icon' },
                  ] },
                ] },
                { t: 'input', label: 'Add people', placeholder: 'Name or email' },
                { t: 'list', rows: 4, leading: 'avatar', trailing: 'badge', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Alert container', 'Status icon', 'Title', 'Body text', 'Actions', 'Close'],
        do: [
          "Include a button or link on every warning and error",
          "Bring dismissed errors back next session until resolved",
          "Reflow long text; move actions below after two lines",
        ],
        dont: [
          "Use a message bar to stop destructive actions",
          "Use it for time-sensitive news from elsewhere; use a toast",
          "Truncate message bar text",
        ],
        sourceUrl: 'https://fluent2.microsoft.design/components/web/react/core/messagebar/usage',
      },
      {
        id: 'ant-alert',
        source: 'ant',
        variation: 'Section message',
        name: 'Alert',
        summary: "Ant Design: success, info, warning or error alert with optional icon, title, description, action and close; banner mode spans edge to edge.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', align: 'center', children: [
              { t: 'text', w: 30, size: 'lg', label: 'Edit supplier' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Cancel', variant: 'ghost' },
              { t: 'button', label: 'Save', variant: 'primary' },
            ] },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', tone: 'accent', align: 'start', note: 'Alert container', subject: true, children: [
              { t: 'row', note: 'Status icon', children: [{ t: 'icon' }] },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', note: 'Title', children: [{ t: 'text', w: 50, size: 'md', label: 'Bank details awaiting approval' }] },
                { t: 'row', note: 'Body text', children: [{ t: 'text', w: 90, size: 'sm', lines: 2, label: 'Payments to Nordic Steel AB are on hold until Finance approves the new IBAN submitted on 12 Dec.' }] },
              ] },
              { t: 'row', note: 'Actions', children: [{ t: 'button', label: 'View request', variant: 'secondary' }] },
              { t: 'row', note: 'Close', children: [{ t: 'button', label: '×', variant: 'icon' }] },
            ] },
            { t: 'grid', cols: 2, gap: 2, children: [
              { t: 'input', label: 'Supplier name', placeholder: 'Nordic Steel AB' },
              { t: 'input', label: 'VAT number', placeholder: 'SE556677889901' },
              { t: 'input', label: 'Payment terms', placeholder: 'Net 30', icon: 'chevron' },
              { t: 'input', label: 'Currency', placeholder: 'EUR', icon: 'chevron' },
            ] },
          ],
        },
        anatomy: ['Alert container', 'Status icon', 'Title', 'Body text', 'Actions', 'Close'],
        do: [
          "Turn the icon on so colour is not the only cue",
          "Use the action slot for the one resolving step",
          "Reserve banner mode for the very top of a page",
        ],
        dont: [
          "Line up several same-type alerts; merge them into one",
          "Let people close errors that remain unresolved",
          "Use alerts for field-level validation",
        ],
        sourceUrl: 'https://ant.design/components/alert/',
      },
      {
        id: 'github-markdown-alerts',
        source: 'github',
        variation: 'Content callout',
        name: 'Markdown alerts',
        summary: "GitHub: \"> [!NOTE]\" blockquotes render as callouts with coloured rule, icon and label: Note, Tip, Important, Warning, Caution.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'README.md', children: [
            { t: 'text', w: 30, size: 'xl', label: 'api-gateway' },
            { t: 'text', w: 95, size: 'sm', lines: 2, label: 'Edge proxy for internal services. Handles auth, rate limits and request logging.' },
            { t: 'text', w: 25, size: 'lg', label: 'Installation' },
            { t: 'row', gap: 2, pad: 1, note: 'Alert container', subject: true, children: [
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'row', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] },
                  { t: 'row', note: 'Title', children: [{ t: 'text', w: 10, size: 'sm', label: 'Note', tone: 'accent' }] },
                ] },
                { t: 'row', note: 'Body text', children: [{ t: 'text', w: 85, size: 'sm', label: 'Requires Node 20 or later and access to the internal npm registry.' }] },
              ] },
            ] },
            { t: 'image', ratio: '8/1', h: '48px' },
            { t: 'row', gap: 2, pad: 1, children: [
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 12, size: 'sm', label: 'Warning', tone: 'accent' }] },
                { t: 'text', w: 85, size: 'sm', label: 'Running migrate --reset drops every table in the target database.' },
              ] },
            ] },
            { t: 'text', w: 95, size: 'sm', lines: 3 },
          ],
        },
        anatomy: ['Alert container', 'Status icon', 'Title', 'Body text'],
        do: [
          "Limit each document to one or two callouts",
          "Pick the type by consequence: Caution for risky outcomes",
          "Separate callouts with normal text",
        ],
        dont: [
          "Nest callouts inside lists or other blocks",
          "Use Important or Warning for routine information",
          "Place callouts back to back",
        ],
        sourceUrl: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
      },
      {
        id: 'notion-callout',
        source: 'notion',
        variation: 'Content callout',
        name: 'Callout block',
        summary: "Notion: /callout block with an author-picked icon and background colour; holds bullets and headings and drags by its ⋮⋮ handle.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', note: 'workspace sidebar', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Northwind Ops' },
              { t: 'list', rows: 6, leading: 'icon', lines: 1 },
            ] },
            { t: 'stack', gap: 2, pad: 4, grow: true, children: [
              { t: 'text', w: 50, size: 'xl', label: 'On-call handbook' },
              { t: 'text', w: 90, size: 'sm', lines: 2 },
              { t: 'row', gap: 1, align: 'start', subject: true, children: [
                { t: 'button', label: '⋮⋮', variant: 'icon' },
                { t: 'row', gap: 2, pad: 2, grow: true, frame: 'panel', tone: 'accent', note: 'Alert container', children: [
                  { t: 'row', note: 'Status icon', children: [{ t: 'icon' }] },
                  { t: 'stack', gap: 1, grow: true, children: [
                    { t: 'row', note: 'Title', children: [{ t: 'text', w: 50, size: 'md', label: 'Before you page someone' }] },
                    { t: 'stack', gap: 1, note: 'Body text', children: [
                      { t: 'text', w: 70, size: 'sm', label: '• Check the status page for an open incident' },
                      { t: 'text', w: 70, size: 'sm', label: '• Search #ops-alerts for the error code' },
                      { t: 'text', w: 60, size: 'sm', label: '• Note the time it started' },
                    ] },
                  ] },
                ] },
              ] },
              { t: 'text', w: 30, size: 'lg', label: 'Escalation' },
              { t: 'table', cols: 3, rows: 4, header: ['Severity', 'First contact', 'Within'] },
            ] },
          ],
        },
        anatomy: ['Alert container', 'Status icon', 'Title', 'Body text'],
        do: [
          "Use one colour per meaning across the workspace",
          "Add a short heading so it appears in the outline",
          "Remove the icon when the callout is only grouping",
        ],
        dont: [
          "Wrap whole pages in callouts",
          "Rely on background colour alone to say \"warning\"",
          "Use random colours for the same kind of note",
        ],
        sourceUrl: 'https://www.notion.com/help/customize-and-style-your-content',
      },
    ],
  },

  // ───────────────────────────────────────── loading-button
  {
    slug: 'loading-button',
    name: 'Loading button',
    category: 'feedback',
    level: 'component',
    domains: ['saas', 'enterprise', 'commerce', 'dev-tools', 'consumer', 'crm'],
    composedOf: [],
    aliases: ['pending button', 'button spinner', 'busy button', 'submitting state', 'async button'],
    names: [
      { source: 'atlassian', name: 'Button (isLoading)', url: 'https://atlassian.design/components/button/examples' },
      { source: 'spectrum', name: 'Button (isPending)', url: 'https://react-spectrum.adobe.com/Button' },
      { source: 'primer', name: 'Button (loading)', url: 'https://primer.style/product/components/button/' },
      { source: 'ant', name: 'Button (loading)', url: 'https://ant.design/components/button/' },
    ],
    description: "A button that shows a spinner while the action it started is running.",
    beginner: {
      what: "After you press it, a small spinning circle appears and the button ignores extra presses, so you know it worked.",
      analogy: "Like a lift button that lights up when pressed.",
      parts: [
        { name: "Button", what: "What you pressed. While busy it ignores extra presses." },
        { name: "Label", what: "The words on the button, such as \"Save\"." },
        { name: "Spinner", what: "A spinning circle meaning \"working on it\"." },
        { name: "Status announcement", what: "Hidden text read to screen reader users, like \"Saving\"." },
        { name: "Form", what: "The fields or page the button belongs to." },
      ],
    },
    variations: [
      { name: "Spinner replaces label", what: "Label and icon hide; a spinner takes their place at the same width.", bestFor: "Primary form submits" },
      { name: "Spinner in icon slot", what: "Only the icon becomes a spinner; the label stays readable.", bestFor: "Consequential labels like \"Merge\"" },
      { name: "Spinner before label", what: "A spinner is added in front of the unchanged label.", bestFor: "Admin forms and toolbars" },
    ],
    useWhen: [
      "Show progress when an action waits on a server",
      "Prevent double submits for payments, orders or tickets",
      "Keep feedback where the result will appear",
    ],
    avoidWhen: [
      "Use a progress bar for work longer than a few seconds",
      "Update optimistically when undo on failure is possible",
      "Use skeletons when the whole page loads",
    ],
    a11y: [
      "Keep the button focusable; prefer aria-disabled over disabled",
      "Announce busy and result states through a live region",
      "Fix the button width so layout does not jump",
      "Respect reduced-motion settings for the spinner",
    ],
    uiSdk: ['button', 'progress'],
    related: ['toast', 'progress-indicator', 'skeleton-loading', 'inline-validation', 'form-layout', 'split-button'],
    rules: ['feedback-and-system-status', 'doherty-threshold', 'error-prevention', 'optimistic-ui', 'focus-visible', 'skeletons-over-spinners'],
    variants: [
      {
        id: 'atlassian-loading-button',
        source: 'atlassian',
        variation: 'Spinner replaces label',
        name: 'Button (loading)',
        summary: "Atlassian: isLoading swaps the label for a spinner, disables the button and blocks interaction until done.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form', children: [
            { t: 'text', w: 40, size: 'lg', label: 'Create issue' },
            { t: 'input', label: 'Project', placeholder: 'Mobile Platform (MP)', icon: 'chevron' },
            { t: 'input', label: 'Summary', placeholder: 'Crash on login with SSO' },
            { t: 'input', label: 'Assignee', placeholder: 'Priya Natarajan', icon: 'chevron' },
            { t: 'row', justify: 'end', gap: 1, children: [
              { t: 'button', label: 'Cancel', variant: 'ghost' },
              { t: 'row', pad: 1, w: '88px', justify: 'center', frame: 'card', tone: 'accent', note: 'Button', subject: true, children: [
                { t: 'row', note: 'Spinner', children: [{ t: 'icon', size: 'sm' }] },
              ] },
            ] },
            { t: 'row', note: 'Status announcement', children: [{ t: 'text', w: 30, size: 'xs', label: 'Creating issue…', tone: 'muted' }] },
          ],
        },
        anatomy: ['Form', 'Button', 'Spinner', 'Status announcement'],
        do: [
          "Keep the button's normal width while loading",
          "Announce the action in text since the label hides",
          "Restore the label once the request settles",
        ],
        dont: [
          "Disable buttons preemptively; disabled controls leave tab order",
          "Leave the spinner running without a timeout",
          "Hide errors behind a silently reset button",
        ],
        sourceUrl: 'https://atlassian.design/components/button/examples',
      },
      {
        id: 'spectrum-pending-button',
        source: 'spectrum',
        variation: 'Spinner replaces label',
        name: 'Button (pending)',
        summary: "Spectrum: isPending keeps focus but blocks presses; after 1 second a spinner replaces label and icon, announced to screen readers.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form', children: [
            { t: 'text', w: 40, size: 'lg', label: 'Export settings' },
            { t: 'input', label: 'File name', placeholder: 'campaign-hero-v3' },
            { t: 'row', gap: 2, children: [
              { t: 'input', label: 'Format', placeholder: 'PNG', icon: 'chevron', grow: true },
              { t: 'input', label: 'Scale', placeholder: '2x', icon: 'chevron', grow: true },
            ] },
            { t: 'row', justify: 'end', gap: 1, subject: true, children: [
              { t: 'button', label: 'Cancel', variant: 'secondary' },
              { t: 'row', pad: 1, w: '96px', justify: 'center', frame: 'card', tone: 'accent', note: 'Button', children: [
                { t: 'row', note: 'Spinner', children: [{ t: 'icon', size: 'sm' }] },
              ] },
            ] },
            { t: 'row', gap: 1, note: 'Status announcement', children: [{ t: 'text', w: 60, size: 'xs', label: 'Spinner appears only if export takes longer than 1 s', tone: 'muted' }] },
          ],
        },
        anatomy: ['Form', 'Button', 'Spinner', 'Status announcement'],
        do: [
          "Keep the short delay so quick actions never flash",
          "Reserve pending for actions finishing within seconds",
          "Leave the button in the tab order while pending",
        ],
        dont: [
          "Use pending for long exports; show real progress",
          "Let Enter fire a second request while pending",
          "Remove the delay to make it feel busier",
        ],
        sourceUrl: 'https://react-spectrum.adobe.com/Button',
      },
      {
        id: 'primer-loading-button',
        source: 'primer',
        variation: 'Spinner in icon slot',
        name: 'Button (loading)',
        summary: "Primer: loading sets aria-disabled and keeps focus; with a visual, only that slot becomes a spinner and the label stays.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form', children: [
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'icon' },
              { t: 'text', w: 60, size: 'md', label: 'This branch has no conflicts with the base branch' },
            ] },
            { t: 'text', w: 70, size: 'sm', label: 'Merging can be performed automatically.', tone: 'muted' },
            { t: 'row', gap: 1, align: 'center', subject: true, children: [
              { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'card', tone: 'accent', note: 'Button', children: [
                { t: 'row', note: 'Spinner', children: [{ t: 'icon', size: 'sm' }] },
                { t: 'row', note: 'Label', children: [{ t: 'text', w: 100, size: 'sm', label: 'Merge pull request' }] },
              ] },
              { t: 'button', label: '▾', variant: 'icon' },
            ] },
            { t: 'row', note: 'Status announcement', children: [{ t: 'text', w: 40, size: 'xs', label: 'Merging pull request', tone: 'muted' }] },
          ],
        },
        anatomy: ['Form', 'Button', 'Spinner', 'Label', 'Status announcement'],
        do: [
          "Keep the label visible for consequential actions",
          "Set a specific loadingAnnouncement, like \"Merging pull request\"",
          "Prefer loading over disabling so focus stays put",
        ],
        dont: [
          "Hide the label when people need to read it",
          "Use the inactive style as a loading indicator",
          "Announce a generic \"Loading\" for specific actions",
        ],
        sourceUrl: 'https://primer.style/product/components/button/',
      },
      {
        id: 'ant-loading-button',
        source: 'ant',
        variation: 'Spinner before label',
        name: 'Button (loading)',
        summary: "Ant Design: the loading prop adds a spinner to the button and is documented as a guard against duplicate submits.",
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Form', children: [
            { t: 'text', w: 40, size: 'lg', label: 'Purchase order PO-20431' },
            { t: 'table', cols: 4, rows: 3, header: ['Item', 'Qty', 'Unit price', 'Total'] },
            { t: 'row', justify: 'end', children: [{ t: 'text', w: 20, size: 'md', label: 'Total €18,240.00' }] },
            { t: 'row', justify: 'end', gap: 1, subject: true, children: [
              { t: 'button', label: 'Save draft', variant: 'secondary' },
              { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'card', tone: 'accent', note: 'Button', children: [
                { t: 'row', note: 'Spinner', children: [{ t: 'icon', size: 'sm' }] },
                { t: 'row', note: 'Label', children: [{ t: 'text', w: 100, size: 'sm', label: 'Submit for approval' }] },
              ] },
            ] },
            { t: 'row', note: 'Status announcement', children: [{ t: 'text', w: 40, size: 'xs', label: 'Submitting for approval…', tone: 'muted' }] },
          ],
        },
        anatomy: ['Form', 'Button', 'Spinner', 'Label', 'Status announcement'],
        do: [
          "Turn loading off in both success and error paths",
          "Keep only one button loading per form footer",
          "Set a minimum width so the label does not jump",
        ],
        dont: [
          "Rely on the spinner alone; also guard on the server",
          "Show loading on every toolbar button for one request",
          "Change the label text and width at once",
        ],
        sourceUrl: 'https://ant.design/components/button/',
      },
    ],
  },

  // ───────────────────────────────────────── upload-progress
  {
    slug: 'upload-progress',
    name: 'Upload progress',
    category: 'feedback',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'consumer', 'commerce', 'crm', 'project-management'],
    composedOf: ['file-upload', 'progress-indicator'],
    aliases: ['upload queue', 'file upload list', 'uploading files', 'upload tray', 'transfer progress'],
    names: [
      { source: 'carbon', name: 'File uploader', url: 'https://carbondesignsystem.com/components/file-uploader/usage/' },
      { source: 'ant', name: 'Upload', url: 'https://ant.design/components/upload/' },
    ],
    description: "A list of uploading files, each with progress, status and cancel or retry.",
    beginner: {
      what: "After you pick several files, a list shows each one, its progress and whether it worked, so you can wait, cancel or retry.",
      analogy: "Like a parcel tracker listing each box's status.",
      parts: [
        { name: "Drop zone", what: "An outlined area to drag files into, or click." },
        { name: "Queue header", what: "A summary like \"Uploading 3 of 8\"." },
        { name: "File row", what: "One line per file with name and size." },
        { name: "Progress bar", what: "A bar that fills as the file uploads." },
        { name: "File status", what: "Uploading, done, or failed with a reason." },
        { name: "Cancel or retry", what: "Buttons to stop, remove or retry a file." },
      ],
    },
    variations: [
      { name: "Inline file list", what: "Files stack under the upload button or drop zone, inside the form.", bestFor: "Upload as one form field" },
      { name: "Thumbnail grid", what: "Each file is a square tile with preview and progress.", bestFor: "Images and media" },
      { name: "Floating upload tray", what: "A bottom panel listing every upload while you keep working.", bestFor: "File managers, large media uploads" },
    ],
    useWhen: [
      "Track several or large files uploading at once",
      "Retry individual files that fail",
      "Let people keep working during long uploads",
    ],
    avoidWhen: [
      "Skip the queue for one small instant file",
      "Use one blocking progress bar when uploads gate everything",
      "Avoid it for server-side imports with no per-file state",
    ],
    a11y: [
      "Name each progressbar with its file name and current value",
      "Announce completions and failures politely, not every percent",
      "Include the file name in remove and retry labels",
      "Offer a keyboard button alternative to the drop zone",
    ],
    uiSdk: ['file-input', 'progress', 'button', 'tooltip', 'collapsible'],
    related: ['file-upload', 'progress-indicator', 'toast', 'csv-import', 'inline-alert'],
    rules: ['feedback-and-system-status', 'error-prevention', 'tools-open-mid-use', 'doherty-threshold', 'microcopy-clarity'],
    variants: [
      {
        id: 'carbon-file-uploader',
        source: 'carbon',
        variation: 'Inline file list',
        name: 'File uploader (drag and drop)',
        summary: "Carbon: heading, limits description and drop zone; files stack below through loading, success and uploaded states, with × and per-file errors.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'inverse', note: 'UI shell header', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind contracts', tone: 'inverse' },
              { t: 'spacer', grow: true },
              { t: 'icon', size: 'sm' },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 4, w: '60%', note: 'Contract form', subject: true, children: [
              { t: 'text', w: 40, size: 'lg', label: 'Supporting documents' },
              { t: 'text', w: 80, size: 'sm', label: 'PDF or DOCX, up to 50 MB each', tone: 'muted' },
              { t: 'stack', gap: 1, pad: 3, align: 'center', frame: 'card', note: 'Drop zone', children: [
                { t: 'text', w: 70, size: 'sm', label: 'Drop contract files here, or click to browse' },
              ] },
              { t: 'stack', gap: 1, note: 'files stack vertically', children: [
                { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'panel', note: 'File row', children: [
                  { t: 'text', w: 50, size: 'sm', label: 'MSA-Northwind-2025.pdf' },
                  { t: 'spacer', grow: true },
                  { t: 'row', note: 'File status', children: [{ t: 'icon', size: 'sm' }] },
                  { t: 'row', note: 'Cancel or retry', children: [{ t: 'button', label: '×', variant: 'icon' }] },
                ] },
                { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'panel', children: [
                  { t: 'text', w: 50, size: 'sm', label: 'SOW-phase-2.docx' },
                  { t: 'spacer', grow: true },
                  { t: 'badge', label: 'Uploading', tone: 'muted' },
                ] },
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', tone: 'accent', children: [
                  { t: 'row', gap: 2, align: 'center', children: [
                    { t: 'text', w: 50, size: 'sm', label: 'scan-0042.tiff' },
                    { t: 'spacer', grow: true },
                    { t: 'button', label: '×', variant: 'icon' },
                  ] },
                  { t: 'text', w: 80, size: 'xs', label: 'File type not supported. Upload a .pdf or .docx.' },
                ] },
              ] },
              { t: 'row', gap: 1, children: [{ t: 'button', label: 'Cancel', variant: 'secondary' }, { t: 'button', label: 'Submit', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Drop zone', 'File row', 'File status', 'Cancel or retry'],
        do: [
          "State size and format limits before anyone picks",
          "Show per-file errors that say how to fix them",
          "Use a tertiary add button beside an existing primary",
        ],
        dont: [
          "Put a multi-file uploader inside a modal",
          "Remove failed files from the list silently",
          "Truncate file names without a tooltip",
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/file-uploader/usage/',
      },
      {
        id: 'ant-upload-list',
        source: 'ant',
        variation: 'Inline file list',
        name: 'Upload (text list)',
        summary: "Ant Design: each listed file has uploading, done or error status and a percent line; supports drag, paste and directories.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', subject: true, children: [
            { t: 'text', w: 40, size: 'lg', label: 'Attach invoices' },
            { t: 'stack', gap: 1, pad: 3, align: 'center', frame: 'panel', note: 'Drop zone', children: [
              { t: 'icon' },
              { t: 'text', w: 60, size: 'sm', label: 'Drop invoices here or click to choose' },
              { t: 'text', w: 70, size: 'xs', label: 'Several at once is fine. PDF or XML.', tone: 'muted' },
            ] },
            { t: 'stack', gap: 1, children: [
              { t: 'stack', gap: 0, note: 'File row', children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'text', w: 50, size: 'sm', label: 'INV-88213.pdf (1.2 MB)' },
                  { t: 'spacer', grow: true },
                  { t: 'row', note: 'Cancel or retry', children: [{ t: 'button', label: '🗑', variant: 'icon' }] },
                ] },
                { t: 'row', note: 'Progress bar', children: [{ t: 'progress', value: 64 }] },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', w: 50, size: 'sm', label: 'INV-88214.pdf (0.9 MB)' },
                { t: 'spacer', grow: true },
                { t: 'row', note: 'File status', children: [{ t: 'badge', label: 'done', tone: 'muted' }] },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', w: 50, size: 'sm', label: 'INV-88215.xml', tone: 'accent' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'error', tone: 'accent' },
                { t: 'button', label: '🗑', variant: 'icon' },
              ] },
            ] },
          ],
        },
        anatomy: ['Drop zone', 'File row', 'Progress bar', 'File status', 'Cancel or retry'],
        do: [
          "Reject wrong file types before uploading and say why",
          "Show size next to each file name",
          "Set a maximum count for fixed-size fields",
        ],
        dont: [
          "Rely on red text alone for failed files",
          "Hide the list after upload completes",
          "Upload silently without showing the list",
        ],
        sourceUrl: 'https://ant.design/components/upload/',
      },
      {
        id: 'ant-picture-wall',
        source: 'ant',
        variation: 'Thumbnail grid',
        name: 'Upload (picture card)',
        summary: "Ant Design: picture-card tiles show preview and \"Uploading…\" state; the add tile disappears at the maximum count.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Product media', children: [
            { t: 'row', align: 'center', children: [
              { t: 'text', w: 30, size: 'lg', label: 'Product photos' },
              { t: 'spacer', grow: true },
              { t: 'row', note: 'Queue header', children: [{ t: 'text', w: 100, size: 'xs', label: '5 of 8 photos', tone: 'muted' }] },
            ] },
            { t: 'grid', cols: 4, gap: 2, subject: true, children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'File row', children: [{ t: 'image', ratio: '1/1' }] },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '1/1' }] },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '1/1' }] },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Cancel or retry', children: [
                { t: 'image', ratio: '1/1' },
                { t: 'row', justify: 'center', gap: 1, children: [{ t: 'button', label: '👁', variant: 'icon' }, { t: 'button', label: '🗑', variant: 'icon' }] },
              ] },
              { t: 'stack', gap: 1, pad: 2, align: 'center', frame: 'panel', note: 'File status', children: [
                { t: 'text', w: 80, size: 'xs', label: 'Uploading…' },
                { t: 'row', note: 'Progress bar', children: [{ t: 'progress', value: 40 }] },
              ] },
              { t: 'stack', gap: 1, pad: 3, align: 'center', frame: 'card', note: 'Drop zone', children: [
                { t: 'text', w: 20, size: 'lg', label: '+' },
                { t: 'text', w: 60, size: 'xs', label: 'Upload' },
              ] },
            ] },
          ],
        },
        anatomy: ['Queue header', 'File row', 'Progress bar', 'File status', 'Cancel or retry', 'Drop zone'],
        do: [
          "Show preview and remove actions on hover and focus",
          "Hide the add tile at the limit and state it",
          "Keep tiles equal size so the grid stays stable",
        ],
        dont: [
          "Use tiles for documents without meaningful previews",
          "Show uploading files as blank tiles",
          "Hide remove actions from keyboard users",
        ],
        sourceUrl: 'https://ant.design/components/upload/',
      },
      {
        id: 'dropbox-replay-upload-drawer',
        source: 'dropbox',
        variation: 'Floating upload tray',
        name: 'Replay upload drawer',
        summary: "Dropbox Replay: a drawer at the window's bottom lists uploads by name, with Cancel while in progress and Retry for failed local files.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Northwind' },
              { t: 'text', w: 10, size: 'sm', label: 'Home' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Add files', variant: 'primary' },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 30, size: 'lg', label: 'Spring campaign' },
              { t: 'grid', cols: 4, gap: 2, children: [
                { t: 'image', ratio: '16/9' },
                { t: 'image', ratio: '16/9' },
                { t: 'image', ratio: '16/9' },
                { t: 'image', ratio: '16/9' },
              ] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'upload drawer, stays open while you browse', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', note: 'Queue header', children: [
                  { t: 'text', w: 30, size: 'sm', label: 'Uploading 2 of 3' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: '⌄', variant: 'icon' },
                ] },
                { t: 'row', gap: 2, align: 'center', note: 'File row', children: [
                  { t: 'text', w: 30, size: 'sm', label: 'hero-cut-v4.mov' },
                  { t: 'row', grow: true, note: 'Progress bar', children: [{ t: 'progress', value: 58 }] },
                  { t: 'row', note: 'Cancel or retry', children: [{ t: 'button', label: 'Cancel', variant: 'link' }] },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'text', w: 30, size: 'sm', label: 'bts-interview.mp4' },
                  { t: 'row', grow: true, children: [{ t: 'progress', value: 12 }] },
                  { t: 'button', label: 'Cancel', variant: 'link' },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'text', w: 30, size: 'sm', label: 'logo-sting.mov' },
                  { t: 'row', grow: true, note: 'File status', children: [{ t: 'text', w: 40, size: 'xs', label: 'Upload failed', tone: 'accent' }] },
                  { t: 'button', label: 'Retry', variant: 'link' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Queue header', 'File row', 'Progress bar', 'File status', 'Cancel or retry'],
        do: [
          "Keep the tray open while people browse other pages",
          "Offer Retry on the failed row itself",
          "Collapse the tray to a summary when done",
        ],
        dont: [
          "Offer Retry where it cannot work, like cloud imports",
          "Cover the main call to action with the tray",
          "Close the tray while uploads are still running",
        ],
        sourceUrl: 'https://help.dropbox.com/create-upload/dropbox-replay-projects',
      },
    ],
  },

  // ───────────────────────────────────────── help-center-panel
  {
    slug: 'help-center-panel',
    name: 'Help centre panel',
    category: 'feedback',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'crm', 'commerce', 'consumer'],
    composedOf: ['search', 'drawer'],
    aliases: ['help panel', 'resource centre', 'help widget', 'in-app help', 'support launcher', 'help menu'],
    names: [
      { source: 'intercom', name: 'Help Space', url: 'https://www.intercom.com/help/en/articles/6612588-messenger-explained' },
      { source: 'zendesk', name: 'Web Widget (Classic)', url: 'https://support.zendesk.com/hc/en-us/articles/4408838063258-Configuring-components-in-Web-Widget-Classic' },
      { source: 'salesforce', name: 'Help menu', url: 'https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customhelpmenusection.html' },
    ],
    description: "An in-product panel to search help articles and reach support without leaving.",
    beginner: {
      what: "A help button that opens a small panel with search, suggested articles and a way to contact a person, while your page stays put.",
      analogy: "Like a help desk inside the store you're already in.",
      parts: [
        { name: "Help launcher", what: "The \"?\" or corner bubble that opens the panel." },
        { name: "Panel header", what: "The panel's title and close button." },
        { name: "Search field", what: "A box to type your question." },
        { name: "Suggested articles", what: "Help pages picked for the current page." },
        { name: "Contact option", what: "A button to chat or open a ticket." },
        { name: "Section tabs", what: "Tabs or sections for help, messages, news and more." },
      ],
    },
    variations: [
      { name: "Messenger with help space", what: "Corner chat panel with tabs; one tab is a full help centre.", bestFor: "Customer-facing SaaS with live chat" },
      { name: "Search-first widget", what: "Opens on help search; contact options sit beside results.", bestFor: "Deflecting common support questions" },
      { name: "Header help menu", what: "A header \"?\" menu with page help and admin-added resources.", bestFor: "Enterprise apps with internal guides" },
    ],
    useWhen: [
      "Answer questions that already have written help",
      "Keep help next to the work, not on another site",
      "Let admins add company-specific guides",
    ],
    avoidWhen: [
      "Skip it when inline hints and empty states suffice",
      "Avoid covering the form people need help with",
      "Hide contact options only when nobody staffs support",
    ],
    a11y: [
      "Make the launcher a real button named \"Help\"",
      "Move focus into the panel; return it on close",
      "Close the panel with Escape",
      "Announce search result counts politely while typing",
    ],
    uiSdk: ['drawer', 'popover', 'input', 'tabs', 'scroll-area', 'menu', 'button'],
    related: ['search', 'drawer', 'ai-assistant-panel', 'onboarding-checklist', 'tour-coachmarks', 'notifications-inbox'],
    rules: ['help-documentation', 'recognition-over-recall', 'tools-open-mid-use', 'progressive-disclosure', 'user-control-freedom'],
    variants: [
      {
        id: 'intercom-messenger-help-space',
        source: 'intercom',
        variation: 'Messenger with help space',
        name: 'Messenger Help space',
        summary: "Intercom: the corner Messenger has spaces (Home, Messages, Tickets, Help, News, Tasks); Help is a full in-context help centre.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Northwind Billing' },
              { t: 'spacer', grow: true },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 30, size: 'lg', label: 'Invoices' },
              { t: 'table', cols: 5, rows: 8, header: ['Invoice', 'Customer', 'Amount', 'Due', 'Status'] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'Messenger window anchored bottom-right', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '360px', subject: true, children: [
                { t: 'row', gap: 1, pad: 2, align: 'center', frame: 'bar', note: 'Panel header', children: [
                  { t: 'text', w: 30, size: 'md', label: 'Help' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'stack', gap: 2, pad: 2, children: [
                  { t: 'row', note: 'Search field', children: [{ t: 'input', placeholder: 'Search for help', icon: 'search', grow: true }] },
                  { t: 'text', w: 40, size: 'xs', label: '6 collections', tone: 'muted' },
                  { t: 'stack', gap: 0, note: 'Suggested articles', children: [
                    { t: 'list', rows: 5, leading: 'none', trailing: 'chevron', lines: 2 },
                  ] },
                ] },
                { t: 'row', pad: 1, frame: 'bar', note: 'Section tabs', children: [
                  { t: 'tabs', items: ['Home', 'Messages', 'Help', 'News'], active: 2, style: 'pill' },
                ] },
              ] },
            ] },
            { t: 'row', justify: 'end', pad: 2, note: 'Help launcher', children: [{ t: 'button', label: '💬', variant: 'icon' }] },
          ],
        },
        anatomy: ['Help launcher', 'Panel header', 'Search field', 'Suggested articles', 'Section tabs'],
        do: [
          "Add article search to Home before conversations",
          "Group articles into a handful of browsable collections",
          "Enable only spaces your team actually staffs",
        ],
        dont: [
          "Open the Messenger automatically on every page",
          "Send people to an external site for in-panel answers",
          "Rename spaces expecting it to work; names are fixed",
        ],
        sourceUrl: 'https://www.intercom.com/help/en/articles/6612588-messenger-explained',
      },
      {
        id: 'zendesk-web-widget-help',
        source: 'zendesk',
        variation: 'Search-first widget',
        name: 'Web Widget (Classic) help centre search',
        summary: "Zendesk: admins pick Web Widget (Classic) components; with help centre on, visitors search articles before reaching chat or contact forms.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Northwind' },
              { t: 'text', w: 10, size: 'sm', label: 'Pricing' },
              { t: 'text', w: 10, size: 'sm', label: 'Docs' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Log in', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 2, pad: 4, grow: true, children: [
              { t: 'text', w: 40, size: 'xl', label: 'Account settings' },
              { t: 'grid', cols: 2, gap: 2, children: [
                { t: 'input', label: 'Company', placeholder: 'Northwind Ltd' },
                { t: 'input', label: 'Billing email', placeholder: 'ap@northwind.example' },
              ] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'widget opens above its launcher', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '340px', subject: true, children: [
                { t: 'row', align: 'center', note: 'Panel header', children: [
                  { t: 'text', w: 40, size: 'md', label: 'Help' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: '–', variant: 'icon' },
                ] },
                { t: 'row', note: 'Search field', children: [{ t: 'input', placeholder: 'How can we help?', icon: 'search', grow: true }] },
                { t: 'text', w: 50, size: 'xs', label: 'Suggested for this page', tone: 'muted' },
                { t: 'stack', gap: 0, note: 'Suggested articles', children: [{ t: 'list', rows: 3, leading: 'icon', lines: 2 }] },
                { t: 'row', justify: 'end', note: 'Contact option', children: [{ t: 'button', label: 'Contact us', variant: 'primary' }] },
              ] },
            ] },
            { t: 'row', justify: 'end', pad: 2, note: 'Help launcher', children: [{ t: 'button', label: '? Help', variant: 'primary' }] },
          ],
        },
        anatomy: ['Help launcher', 'Panel header', 'Search field', 'Suggested articles', 'Contact option'],
        do: [
          "Suggest articles based on the visitor's current page",
          "Keep a visible contact route beside search results",
          "Turn on only channels your team answers quickly",
        ],
        dont: [
          "Force several searches before reaching a human",
          "Offer chat when no agents are online",
          "Expect setting changes to appear instantly; allow propagation",
        ],
        sourceUrl: 'https://support.zendesk.com/hc/en-us/articles/4408838063258-Configuring-components-in-Web-Widget-Classic',
      },
      {
        id: 'salesforce-help-menu',
        source: 'salesforce',
        variation: 'Header help menu',
        name: 'Lightning Experience Help menu',
        summary: "Salesforce: the header \"?\" opens the Help menu; admins may add one custom section of up to 15 org resources.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'global header', children: [
              { t: 'icon' },
              { t: 'input', placeholder: 'Search…', icon: 'search', w: '360px' },
              { t: 'spacer', grow: true },
              { t: 'row', note: 'Help launcher', children: [{ t: 'button', label: '?', variant: 'icon' }] },
              { t: 'icon', size: 'sm' },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'app navigation', children: [
              { t: 'button', label: '⋮⋮⋮', variant: 'icon' },
              { t: 'text', w: 8, size: 'sm', label: 'Northwind' },
              { t: 'tabs', items: ['Home', 'Opportunities', 'Leads', 'Accounts', 'Contacts', 'Reports'], active: 1 },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 30, size: 'lg', label: 'Opportunities: All Open' },
              { t: 'table', cols: 6, rows: 8, header: ['Name', 'Account', 'Amount', 'Close date', 'Stage', 'Owner'], select: true },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'menu drops from the ? icon', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '320px', subject: true, children: [
                { t: 'row', note: 'Panel header', children: [{ t: 'text', w: 40, size: 'md', label: 'Help' }] },
                { t: 'stack', gap: 1, note: 'Suggested articles', children: [
                  { t: 'text', w: 70, size: 'xs', label: 'NORTHWIND SALES PLAYBOOK', tone: 'muted' },
                  { t: 'list', rows: 3, leading: 'icon', lines: 1 },
                ] },
                { t: 'divider' },
                { t: 'stack', gap: 1, note: 'Section tabs', children: [
                  { t: 'text', w: 60, size: 'xs', label: 'HELP FOR THIS PAGE', tone: 'muted' },
                  { t: 'list', rows: 2, leading: 'icon', lines: 1 },
                  { t: 'text', w: 50, size: 'xs', label: 'MORE RESOURCES', tone: 'muted' },
                ] },
                { t: 'row', note: 'Search field', children: [{ t: 'input', placeholder: 'Search Salesforce Help', icon: 'search', grow: true }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Help launcher', 'Panel header', 'Suggested articles', 'Section tabs', 'Search field'],
        do: [
          "Fill the custom section with essential internal guides only",
          "Name resources by task, like \"Request a discount\"",
          "Review custom links every release",
        ],
        dont: [
          "Duplicate vendor help in the custom section",
          "Rely on the help menu alone for mobile users",
          "Exceed a short, scannable list of links",
        ],
        sourceUrl: 'https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customhelpmenusection.html',
      },
    ],
  },

  // ───────────────────────────────────────── tour-coachmarks
  {
    slug: 'tour-coachmarks',
    name: 'Product tour & coach marks',
    category: 'onboarding',
    level: 'flow',
    domains: ['saas', 'enterprise', 'crm', 'project-management', 'consumer', 'ai'],
    composedOf: ['tooltip'],
    aliases: ['product tour', 'coach marks', 'onboarding spotlight', 'walkthrough', 'feature tour', 'guided tour'],
    names: [
      { source: 'ant', name: 'Tour', url: 'https://ant.design/components/tour/' },
      { source: 'atlassian', name: 'Spotlight', url: 'https://atlassian.design/components/spotlight/examples' },
      { source: 'spectrum', name: 'Coach mark', url: 'https://spectrum.adobe.com/web/design-only/components/coach-mark' },
      { source: 'intercom', name: 'Product Tours', url: 'https://www.intercom.com/help/en/articles/2900885-product-tours-explained' },
      { source: 'salesforce', name: 'In-App Guidance', url: 'https://trailhead.salesforce.com/content/learn/modules/user-engagement/create-in-app-prompts' },
    ],
    description: "Short messages pointing at interface parts, one at a time, to introduce features.",
    beginner: {
      what: "Speech bubbles appear beside buttons, sometimes dimming the rest, to show new people or features. Click Next to continue, or close.",
      analogy: "Like a museum guide pointing at one painting at a time.",
      parts: [
        { name: "Highlighted target", what: "The control being explained, with a glow or ring." },
        { name: "Step card", what: "The bubble with a short title and text." },
        { name: "Step count", what: "Text like \"2 of 3\" showing tour length." },
        { name: "Next and Back", what: "Buttons to move through the steps." },
        { name: "Dismiss", what: "A way to close the tour at any time." },
        { name: "Media", what: "An optional image or video when words fall short." },
      ],
    },
    variations: [
      { name: "Single spotlight", what: "One highlighted element with one message.", bestFor: "One new feature in context" },
      { name: "Short guided tour", what: "A few chained steps on one screen, with count and Back.", bestFor: "First-run orientation" },
      { name: "Authored walkthrough", what: "No-code tours admins build, targeted by audience and page.", bestFor: "Adoption campaigns, internal enablement" },
    ],
    useWhen: [
      "Introduce a new feature that is easy to miss",
      "Point first-time users to two or three essential controls",
      "Roll out a process change to many users in-app",
    ],
    avoidWhen: [
      "Fix the design instead of explaining a confusing interface",
      "Avoid tours for upsells or promotions",
      "Use a checklist or article when many steps are needed",
    ],
    a11y: [
      "Focus the step card and give it a labelled dialog role",
      "Dismiss the tour with Escape",
      "Describe the highlighted target in text, not only visually",
      "Respect reduced motion for beacons and auto-scrolling",
    ],
    uiSdk: ['popover', 'dialog', 'button', 'tooltip'],
    related: ['onboarding-checklist', 'tooltip', 'empty-state', 'help-center-panel', 'stepper-wizard', 'modal-dialog'],
    rules: ['progressive-disclosure', 'user-control-freedom', 'designed-empty-first-run', 'cognitive-load', 'microcopy-clarity'],
    variants: [
      {
        id: 'atlassian-spotlight-tour',
        source: 'atlassian',
        variation: 'Short guided tour',
        name: 'Spotlight tour',
        summary: "Atlassian: prefer one spotlight; tours max three steps on one screen, show a step count, add Back from step two, never upsell.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 12, size: 'sm', label: 'Northwind' },
              { t: 'text', w: 8, size: 'sm', label: 'Spaces' },
              { t: 'spacer', grow: true },
              { t: 'row', pad: 1, frame: 'card', tone: 'accent', note: 'Highlighted target', children: [{ t: 'button', label: '+ Create', variant: 'primary' }] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 0, grow: true, note: 'page stays usable; no backdrop', children: [
              { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', children: [
                { t: 'text', w: 60, size: 'sm', label: 'Product docs' },
                { t: 'list', rows: 6, leading: 'icon', lines: 1 },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'text', w: 40, size: 'xl', label: 'Release notes 4.2' },
                { t: 'text', w: 90, size: 'sm', lines: 6 },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'card with arrow anchored under + Create', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '300px', note: 'Step card', subject: true, children: [
                { t: 'row', align: 'center', children: [
                  { t: 'text', w: 70, size: 'md', label: 'Create from templates' },
                  { t: 'spacer', grow: true },
                  { t: 'row', note: 'Dismiss', children: [{ t: 'button', label: '×', variant: 'icon' }] },
                ] },
                { t: 'text', w: 95, size: 'sm', lines: 2, label: 'Start a page, whiteboard or database from one place.' },
                { t: 'row', align: 'center', gap: 1, children: [
                  { t: 'row', note: 'Step count', children: [{ t: 'text', w: 100, size: 'xs', label: '2 of 3', tone: 'muted' }] },
                  { t: 'spacer', grow: true },
                  { t: 'row', gap: 1, note: 'Next and Back', children: [
                    { t: 'button', label: 'Back', variant: 'ghost' },
                    { t: 'button', label: 'Next', variant: 'primary' },
                  ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Highlighted target', 'Step card', 'Step count', 'Next and Back', 'Dismiss'],
        do: [
          "Try a single spotlight before building a tour",
          "Keep tours to three logically ordered steps",
          "Trigger spotlights from a flag's \"Show me\" when relevant",
        ],
        dont: [
          "Use spotlights for upsells or transactional messages",
          "Add step counts to spotlights triggered by other components",
          "Add media when text explains the feature",
        ],
        sourceUrl: 'https://atlassian.design/components/spotlight/usage',
      },
      {
        id: 'spectrum-coach-mark',
        source: 'spectrum',
        variation: 'Single spotlight',
        name: 'Coach mark',
        summary: "Spectrum: one coach mark beside a coach indicator ring, with optional image, title, description and an OK button; tours hide Skip in a menu.",
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 1, w: '56px', frame: 'panel', note: 'tool rail', children: [
              { t: 'icon' },
              { t: 'icon' },
              { t: 'row', pad: 1, frame: 'card', tone: 'accent', note: 'Highlighted target', children: [{ t: 'icon' }] },
              { t: 'icon' },
              { t: 'icon' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', align: 'center', children: [
                { t: 'text', w: 30, size: 'md', label: 'poster-final.psd' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Share', variant: 'primary' },
              ] },
              { t: 'image', ratio: '16/9' },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'anchored beside the ringed tool; outside clicks do not close it', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '280px', note: 'Step card', subject: true, children: [
                { t: 'row', note: 'Media', children: [{ t: 'image', ratio: '16/9' }] },
                { t: 'text', w: 70, size: 'md', label: 'Cut out a subject' },
                { t: 'text', w: 95, size: 'sm', lines: 2, label: 'Pick a layer, then use this tool to lift the subject off its backdrop.' },
                { t: 'row', justify: 'end', note: 'Dismiss', children: [{ t: 'button', label: 'OK', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Highlighted target', 'Step card', 'Media', 'Dismiss'],
        do: [
          "Mark the source with a coach indicator, not a pressed state",
          "Label a lone coach mark's action \"OK\"",
          "Place it so the related control stays visible",
        ],
        dont: [
          "Put Skip or Restart tour outside the more actions menu",
          "Repeat the title inside the description",
          "Rely on hover-triggered coach marks for task-critical steps",
        ],
        sourceUrl: 'https://spectrum.adobe.com/web/design-only/components/coach-mark',
      },
      {
        id: 'intercom-product-tours',
        source: 'intercom',
        variation: 'Authored walkthrough',
        name: 'Product Tours',
        summary: "Intercom: no-code tours of posts, pointers and video pointers; advance by Next or clicking the element; snooze, restart, optional confetti.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Northwind' },
              { t: 'tabs', items: ['Deals', 'Contacts', 'Reports'], active: 0 },
              { t: 'spacer', grow: true },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'page stays clickable during pointer steps', children: [
              { t: 'row', align: 'center', gap: 1, children: [
                { t: 'text', w: 20, size: 'lg', label: 'Deals' },
                { t: 'spacer', grow: true },
                { t: 'row', pad: 1, frame: 'card', tone: 'accent', note: 'Highlighted target', children: [{ t: 'button', label: 'Import CSV', variant: 'secondary' }] },
                { t: 'button', label: 'New deal', variant: 'primary' },
              ] },
              { t: 'table', cols: 5, rows: 7, header: ['Deal', 'Company', 'Value', 'Stage', 'Owner'] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'pointer step attached to Import CSV', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '300px', note: 'Step card', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'avatar', size: 'sm' },
                  { t: 'text', w: 50, size: 'xs', label: 'Maya from Northwind', tone: 'muted' },
                  { t: 'spacer', grow: true },
                  { t: 'row', note: 'Dismiss', children: [{ t: 'button', label: '×', variant: 'icon' }] },
                ] },
                { t: 'text', w: 80, size: 'md', label: 'Bring in your existing deals' },
                { t: 'text', w: 95, size: 'sm', lines: 2, label: 'Click Import CSV to upload last quarter\'s pipeline.' },
                { t: 'row', align: 'center', children: [
                  { t: 'row', note: 'Step count', children: [{ t: 'text', w: 100, size: 'xs', label: 'Step 2 of 4', tone: 'muted' }] },
                  { t: 'spacer', grow: true },
                  { t: 'row', note: 'Next and Back', children: [{ t: 'button', label: 'Next', variant: 'primary' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Highlighted target', 'Step card', 'Step count', 'Next and Back', 'Dismiss'],
        do: [
          "Open with a post, then point at real controls",
          "Let people advance by doing the action itself",
          "Ensure the first pointer's element exists on the page",
        ],
        dont: [
          "Point at elements inside modals or pop-ups",
          "Re-trigger tours for people who finished them",
          "Count snoozed restarts as fresh engagement",
        ],
        sourceUrl: 'https://www.intercom.com/help/en/articles/2900885-product-tours-explained',
      },
      {
        id: 'salesforce-in-app-guidance',
        source: 'salesforce',
        variation: 'Authored walkthrough',
        name: 'In-App Guidance prompts',
        summary: "Salesforce: admins build floating, targeted or docked prompts and walkthroughs with dismiss and action labels, schedules and profile targeting.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'global header', children: [
              { t: 'icon' },
              { t: 'input', placeholder: 'Search…', icon: 'search', w: '320px' },
              { t: 'spacer', grow: true },
              { t: 'row', pad: 1, frame: 'card', tone: 'accent', note: 'Highlighted target', children: [{ t: 'button', label: '?', variant: 'icon' }] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', w: 12, size: 'sm', label: 'Northwind Service' },
              { t: 'tabs', items: ['Cases', '00012841', '00012855'], active: 1 },
            ] },
            { t: 'row', gap: 2, pad: 2, grow: true, children: [
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', gap: 2, pad: 2, frame: 'card', note: 'highlights panel', children: [
                  { t: 'text', w: 30, size: 'md', label: 'Case 00012841' },
                  { t: 'badge', label: 'Escalated' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Close case', variant: 'secondary' },
                ] },
                { t: 'tabs', items: ['Feed', 'Details', 'Related'], active: 0 },
                { t: 'list', rows: 5, leading: 'avatar', lines: 2 },
              ] },
              { t: 'stack', gap: 1, pad: 2, w: '30%', frame: 'card', children: [
                { t: 'text', w: 60, size: 'sm', label: 'Knowledge' },
                { t: 'list', rows: 4, leading: 'icon', lines: 2 },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'targeted prompt pointing at the Help icon', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '300px', note: 'Step card', subject: true, children: [
                { t: 'text', w: 90, size: 'md', label: 'Case playbooks live here now' },
                { t: 'text', w: 95, size: 'sm', label: 'Open Help from any tab to find escalation steps and macros.' },
                { t: 'row', justify: 'end', gap: 1, children: [
                  { t: 'row', note: 'Dismiss', children: [{ t: 'button', label: 'Not now', variant: 'secondary' }] },
                  { t: 'row', note: 'Next and Back', children: [{ t: 'button', label: 'Show me', variant: 'primary' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Highlighted target', 'Step card', 'Next and Back', 'Dismiss'],
        do: [
          "Use docked prompts for longer step-by-step instructions",
          "Cap times shown, days between and end date",
          "Target prompts by profile or permission",
        ],
        dont: [
          "Build long walkthroughs; engagement drops with more steps",
          "Leave prompts running once the feature is familiar",
          "Show the same prompt to every role",
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/user-engagement/create-in-app-prompts',
      },
    ],
  },
]
