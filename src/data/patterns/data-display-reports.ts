import type { Pattern } from '#/lib/types'

export const dataDisplayReportPatterns: Pattern[] = [
  // ───────────────────────────── master-detail ─────────────────────────────
  {
    slug: 'master-detail',
    name: 'Master–detail',
    category: 'data-display',
    level: 'screen',
    domains: ['saas', 'enterprise', 'crm', 'erp', 'project-management', 'dev-tools'],
    composedOf: ['list-view', 'search', 'filters', 'page-header', 'record-page'],
    aliases: ['list detail', 'split view', 'two pane layout', 'inbox layout', 'object page', 'list and preview'],
    names: [
      { source: 'apple', name: 'Split views', url: 'https://developer.apple.com/design/human-interface-guidelines/split-views' },
      { source: 'linear', name: 'Peek preview', url: 'https://linear.app/docs/peek' },
      { source: 'fiori', name: 'Object page', url: 'https://www.sap.com/design-system/fiori-design-web/v1-96/page-types/floorplans/object-page' },
      { source: 'material', name: 'List-detail', url: 'https://m3.material.io/foundations/layout/canonical-examples/list-detail' },
      { source: 'salesforce', name: 'Split view', url: 'https://trailhead.salesforce.com/content/learn/modules/lightning-experience-for-salesforce-classic-users/navigate-around' },
    ],
    description: 'A list of records beside the full details of the one you picked.',
    beginner: {
      what: 'A screen in two parts: a list of things, and the full details of whichever one you pick, without leaving the list.',
      analogy: 'Like an email inbox beside the open message.',
      parts: [
        { name: 'Record list', what: 'The column of items, each showing just enough to recognise it.' },
        { name: 'List toolbar', what: 'Search and filter controls above the list.' },
        { name: 'Selected row', what: 'The highlighted item whose details are showing.' },
        { name: 'Detail header', what: 'Title, status and main buttons of the chosen record.' },
        { name: 'Detail sections', what: 'Groups of fields and related information, often in tabs.' },
        { name: 'Pane divider', what: 'The line between the two areas; sometimes draggable to resize.' },
      ],
    },
    variations: [
      { name: 'Side-by-side split', what: 'List and detail stay visible together in two or three panes.', bestFor: 'Desktop triage: inboxes, cases, issues' },
      { name: 'Preview overlay', what: 'A full-width list stays put; a quick preview floats over it.', bestFor: 'Wide tables, fast scanning' },
      { name: 'Drill-in (stacked)', what: 'Picking an item replaces the list with the detail and a Back control.', bestFor: 'Phones and narrow windows' },
      { name: 'Object page', what: 'A worklist opens a full-page record with rich header and sections.', bestFor: 'ERP and CRM records' },
    ],
    useWhen: [
      'Work through many records in a row: triage, review, approvals',
      'Show more per record than fits in a table row',
      'Switch records often while keeping your place in the list',
    ],
    avoidWhen: [
      'Use an expandable row when records have only a few fields',
      'Use drill-in when both panes would be cramped',
      'Use a data table when comparing many records side by side',
    ],
    a11y: [
      'Make the list a listbox or grid with arrow keys and aria-selected',
      'Update the detail without moving focus; offer a key to jump in',
      'Give each pane a labelled region landmark',
      'Return focus to the same list item after Back or Esc',
    ],
    uiSdk: ['listbox', 'resizable', 'tabs', 'input', 'button', 'scroll-area', 'drawer', 'hover-card'],
    related: ['list-view', 'data-table', 'drawer', 'page-header', 'record-page', 'property-panel'],
    rules: ['information-density', 'progressive-disclosure', 'keyboard-first', 'recognition-over-recall', 'common-region', 'flow', 'aesthetic-minimalist'],
    variants: [
      {
        id: 'apple-split-view',
        source: 'apple',
        variation: 'Side-by-side split',
        name: 'Split view (macOS / iPadOS)',
        summary: 'Apple HIG: split views keep the selection highlighted in each pane, use a thin draggable divider, and let hidden panes return via toolbar or shortcut.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', note: 'Window toolbar', children: [
              { t: 'button', label: 'Show sidebar', variant: 'icon' },
              { t: 'text', w: 20, size: 'sm', label: 'Inbox — 1,284 messages' },
              { t: 'row', gap: 1, children: [
                { t: 'button', label: 'Archive', variant: 'icon' },
                { t: 'button', label: 'Reply', variant: 'icon' },
                { t: 'input', placeholder: 'Search', icon: 'search', w: '160px' },
              ] },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Sidebar', children: [
                { t: 'text', w: 60, size: 'xs', label: 'Favorites', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', label: 'Inbox', tone: 'accent' },
                { t: 'text', w: 50, size: 'sm', label: 'Flagged' },
                { t: 'text', w: 50, size: 'sm', label: 'Sent' },
                { t: 'text', w: 60, size: 'xs', label: 'Mailboxes', tone: 'muted' },
                { t: 'text', w: 60, size: 'sm', label: 'Invoices' },
                { t: 'text', w: 60, size: 'sm', label: 'Suppliers' },
              ] },
              { t: 'stack', note: 'Pane divider', children: [ { t: 'divider', vertical: true } ] },
              { t: 'stack', gap: 1, pad: 2, w: '32%', note: 'Record list', children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', tone: 'accent', note: 'Selected row', children: [
                  { t: 'text', w: 50, size: 'sm', label: 'Hannah Weiss' },
                  { t: 'text', w: 80, size: 'xs', label: 'Q4 freight contract — signed copy' },
                ] },
                { t: 'list', rows: 7, leading: 'none', lines: 2 },
              ] },
              { t: 'stack', note: 'Pane divider', children: [ { t: 'divider', vertical: true } ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'stack', gap: 1, note: 'Detail header', children: [
                  { t: 'text', w: 70, size: 'lg', label: 'Q4 freight contract — signed copy' },
                  { t: 'row', gap: 1, align: 'center', children: [
                    { t: 'avatar', size: 'sm' },
                    { t: 'text', w: 50, size: 'xs', label: 'Hannah Weiss · Today 09:42', tone: 'muted' },
                  ] },
                ] },
                { t: 'divider' },
                { t: 'stack', gap: 2, note: 'Detail sections', children: [
                  { t: 'text', lines: 6 },
                  { t: 'row', gap: 1, children: [ { t: 'chip', label: 'Contract_Q4.pdf' }, { t: 'chip', label: 'Rates.xlsx' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Sidebar', 'Record list', 'Selected row', 'Pane divider', 'Detail header', 'Detail sections'],
        do: [
          'Highlight the selection in every pane leading to the detail',
          'Set minimum and maximum pane widths so the divider stays usable',
          'Restore hidden panes from a toolbar button and a shortcut',
        ],
        dont: [
          'Use split views in compact widths like an upright phone',
          'Use thick dividers unless thin lines would get lost',
          'Let a pane shrink until its divider disappears',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/split-views',
      },
      {
        id: 'salesforce-console-split-view',
        source: 'salesforce',
        variation: 'Side-by-side split',
        name: 'Console split view with workspace tabs',
        summary: 'Salesforce Lightning console: a collapsible split view keeps a list view beside records; each record opens a workspace tab, related records open as subtabs.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, align: 'center', pad: 1, frame: 'bar', note: 'Navigation bar', children: [
              { t: 'button', label: 'App Launcher', variant: 'icon' },
              { t: 'text', w: 10, size: 'sm', label: 'Service Console' },
              { t: 'button', label: 'Cases ▾', variant: 'ghost' },
              { t: 'tabs', items: ['00001026 · Acme', '00001031 · Globex', 'Lena Ortiz'], active: 0 },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '24%', frame: 'panel', note: 'Record list', children: [
                { t: 'row', justify: 'between', align: 'center', note: 'List toolbar', children: [
                  { t: 'text', w: 60, size: 'sm', label: 'My Open Cases ▾' },
                  { t: 'button', label: 'Collapse', variant: 'icon' },
                ] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', note: 'Selected row', children: [
                  { t: 'text', w: 50, size: 'sm', label: '00001026' },
                  { t: 'text', w: 80, size: 'xs', label: 'Acme · Escalated · High', tone: 'muted' },
                ] },
                { t: 'list', rows: 8, leading: 'none', lines: 2 },
              ] },
              { t: 'stack', note: 'Pane divider', children: [ { t: 'divider', vertical: true } ] },
              { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                { t: 'tabs', items: ['Case 00001026', 'Contact: Lena Ortiz', 'Account: Acme'], active: 0, style: 'pill' },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Detail header', children: [
                  { t: 'row', justify: 'between', align: 'center', children: [
                    { t: 'text', w: 40, size: 'lg', label: 'Shipment arrived damaged' },
                    { t: 'row', gap: 1, children: [ { t: 'button', label: 'Edit', variant: 'secondary' }, { t: 'button', label: 'Close Case', variant: 'primary' } ] },
                  ] },
                  { t: 'grid', cols: 4, gap: 2, children: [
                    { t: 'text', w: 80, size: 'xs', label: 'Priority: High' },
                    { t: 'text', w: 80, size: 'xs', label: 'Status: Escalated' },
                    { t: 'text', w: 80, size: 'xs', label: 'Owner: Ravi Shah' },
                    { t: 'text', w: 80, size: 'xs', label: 'Opened: 14 Dec 2026' },
                  ] },
                ] },
                { t: 'stack', gap: 1, note: 'Detail sections', children: [
                  { t: 'tabs', items: ['Feed', 'Details', 'Related'], active: 2, style: 'underline' },
                  { t: 'text', w: 30, size: 'sm', label: 'Case Comments (3)' },
                  { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
                  { t: 'text', w: 30, size: 'sm', label: 'Emails (5)' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Navigation bar', 'Record list', 'List toolbar', 'Selected row', 'Pane divider', 'Detail header', 'Detail sections'],
        do: [
          'Let the list panel collapse to give the record full width',
          'Open related records as subtabs under their parent',
          'Show only the 3–4 fields that help pick the next record',
        ],
        dont: [
          'Replace the open record when a related one opens',
          'Auto-refresh the list while someone edits a record from it',
          'Hide which list view the panel is showing',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/lightning-experience-for-salesforce-classic-users/navigate-around',
      },
      {
        id: 'linear-peek',
        source: 'linear',
        variation: 'Preview overlay',
        name: 'Peek preview',
        summary: 'Linear: Space toggles a Quick Look–style peek of the focused issue; arrow keys move through issues while it follows, and Esc closes it.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', note: 'List toolbar', children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 20, size: 'sm', label: 'Engineering › Active issues' },
                { t: 'button', label: 'Filter', variant: 'ghost' },
              ] },
              { t: 'button', label: 'Display', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 1, pad: 2, grow: true, note: 'Record list', children: [
              { t: 'text', w: 20, size: 'xs', label: 'In Progress · 14', tone: 'muted' },
              { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 1, note: 'Selected row', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', w: 12, size: 'xs', label: 'ENG-1482', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', label: 'Sync fails on large workspaces' },
                { t: 'avatar', size: 'sm' },
              ] },
              { t: 'list', rows: 6, leading: 'icon', trailing: 'badge' },
              { t: 'text', w: 20, size: 'xs', label: 'Todo · 31', tone: 'muted' },
              { t: 'list', rows: 4, leading: 'icon', trailing: 'badge' },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'Peek preview', children: [
              { t: 'stack', gap: 2, pad: 3, note: 'Non-modal: list keeps focus', children: [
                { t: 'stack', gap: 1, note: 'Detail header', children: [
                  { t: 'text', w: 30, size: 'xs', label: 'ENG-1482', tone: 'muted' },
                  { t: 'text', w: 90, size: 'lg', label: 'Sync fails on large workspaces' },
                ] },
                { t: 'stack', gap: 1, note: 'Detail sections', children: [
                  { t: 'text', lines: 4 },
                  { t: 'row', gap: 1, wrap: true, children: [
                    { t: 'chip', label: 'In Progress' },
                    { t: 'chip', label: 'Urgent' },
                    { t: 'chip', label: 'Maya Chen' },
                    { t: 'chip', label: 'Cycle 42' },
                    { t: 'chip', label: 'Bug' },
                    { t: 'chip', label: '3 pts' },
                  ] },
                  { t: 'text', w: 70, size: 'xs', label: 'Created 9 Dec · Updated 2h ago', tone: 'muted' },
                ] },
                { t: 'text', w: 60, size: 'xs', label: 'Space to close · ↑↓ next issue', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['List toolbar', 'Record list', 'Selected row', 'Peek preview', 'Detail header', 'Detail sections'],
        do: [
          'Let the preview follow keyboard focus through the list',
          'Show only the properties people check before opening',
          'Close the preview with the key that opened it, or Esc',
        ],
        dont: [
          'Move focus into the preview; keys keep acting on the list',
          'Put editing controls in a quick preview',
          'Open the preview on every mouse movement',
        ],
        sourceUrl: 'https://linear.app/docs/peek',
      },
      {
        id: 'zendesk-view-hover-preview',
        source: 'zendesk',
        variation: 'Preview overlay',
        name: 'Ticket view with hover preview',
        summary: 'Zendesk: views split into shared and personal lists; hovering a ticket title or status icon previews it, and clicking opens the ticket.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'Views list', children: [
              { t: 'text', w: 40, size: 'md', label: 'Views' },
              { t: 'text', w: 60, size: 'xs', label: 'Shared views', tone: 'muted' },
              { t: 'text', w: 80, size: 'sm', label: 'Your unsolved tickets  12' },
              { t: 'text', w: 80, size: 'sm', label: 'Unassigned tickets  214', tone: 'accent' },
              { t: 'text', w: 80, size: 'sm', label: 'Pending tickets  37' },
              { t: 'text', w: 60, size: 'xs', label: 'Personal views', tone: 'muted' },
              { t: 'text', w: 80, size: 'sm', label: 'VIP · Billing  6' },
              { t: 'text', w: 60, size: 'xs', label: 'Suspended tickets', tone: 'muted' },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'List toolbar', children: [
                { t: 'text', w: 40, size: 'md', label: 'Unassigned tickets · 214' },
                { t: 'button', label: 'Actions', variant: 'secondary' },
              ] },
              { t: 'stack', note: 'Record list', children: [
                { t: 'table', cols: 6, rows: 10, select: true, header: ['Subject', 'Requester', 'Requested', 'Type', 'Priority', 'Group'] },
              ] },
            ] },
            { t: 'overlay', place: 'center', scrim: false, size: 'floating', note: 'Hover preview', children: [
              { t: 'stack', gap: 2, pad: 2, note: 'Anchored to hovered ticket title', children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'badge', label: 'Open', tone: 'accent' },
                  { t: 'text', w: 30, size: 'xs', label: '#88231', tone: 'muted' },
                ] },
                { t: 'text', w: 85, size: 'md', label: 'Refund not received for order #88231' },
                { t: 'text', w: 60, size: 'xs', label: 'Daniel Okafor · 2 hours ago', tone: 'muted' },
                { t: 'text', lines: 3 },
                { t: 'text', w: 40, size: 'xs', label: 'Latest comment', tone: 'muted' },
                { t: 'text', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Views list', 'List toolbar', 'Record list', 'Hover preview'],
        do: [
          'Show the original request and latest comment in the preview',
          'Trigger the preview from the title or status icon only',
          'Offer Next ticket in view after an update',
        ],
        dont: [
          'Open previews on every pointer movement across the table',
          'Make hover the only way to read a ticket',
          'Cover the selection checkboxes with the preview',
        ],
        sourceUrl: 'https://support.zendesk.com/hc/en-us/articles/4408829483930-Accessing-your-views-of-tickets',
      },
      {
        id: 'material-list-detail',
        source: 'material',
        variation: 'Drill-in (stacked)',
        name: 'List-detail canonical layout (compact)',
        summary: 'Material 3 list-detail: one pane under 600dp, two from 840dp; single-pane detail gets Back, two-pane list keeps the highlight.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, align: 'center', pad: 2, frame: 'bar', note: 'Detail header', children: [
              { t: 'button', label: '←', variant: 'icon' },
              { t: 'text', w: 50, size: 'md', label: 'Ana Silva' },
              { t: 'button', label: '⋮', variant: 'icon' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Detail sections', children: [
              { t: 'text', w: 40, size: 'xs', label: 'Yesterday · 18:20', tone: 'muted' },
              { t: 'row', gap: 1, align: 'start', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', frame: 'card', pad: 1, children: [ { t: 'text', lines: 2 } ] } ] },
              { t: 'row', justify: 'end', children: [ { t: 'stack', frame: 'panel', pad: 1, w: '70%', children: [ { t: 'text', lines: 2 } ] } ] },
              { t: 'row', gap: 1, align: 'start', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', frame: 'card', pad: 1, children: [ { t: 'text', lines: 1 } ] } ] },
              { t: 'text', w: 40, size: 'xs', label: 'Today · 08:05', tone: 'muted' },
              { t: 'row', justify: 'end', children: [ { t: 'stack', frame: 'panel', pad: 1, w: '60%', children: [ { t: 'text', lines: 1 } ] } ] },
            ] },
            { t: 'row', gap: 1, pad: 2, align: 'center', frame: 'bar', children: [
              { t: 'input', placeholder: 'Message', grow: true },
              { t: 'button', label: 'Send', variant: 'icon' },
            ] },
          ],
        },
        anatomy: ['Detail header', 'Detail sections'],
        do: [
          'Show the detail with a Back button in single-pane layouts',
          'Keep the same item selected when space widens to two panes',
          'Keep read and unread state between detail views',
        ],
        dont: [
          'Show a selected highlight in a single-pane list',
          'Leave the two-pane detail blank; show placeholder content',
          'Jump to a different pane after the device rotates',
        ],
        sourceUrl: 'https://m3.material.io/foundations/layout/canonical-examples/list-detail',
      },
      {
        id: 'fiori-object-page',
        source: 'fiori',
        variation: 'Object page',
        name: 'List report → object page',
        summary: 'SAP Fiori object page: a dynamic header with title, key facts and actions collapses on scroll; anchor or tab navigation leads through sections.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 3, frame: 'panel', note: 'Detail header', children: [
              { t: 'text', w: 30, size: 'xs', label: 'Purchase Orders › 4500018233', tone: 'muted' },
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'text', w: 45, size: 'xl', label: 'PO 4500018233' },
                { t: 'row', gap: 1, children: [
                  { t: 'button', label: 'Edit', variant: 'primary' },
                  { t: 'button', label: 'Copy', variant: 'secondary' },
                  { t: 'button', label: '⋯', variant: 'icon' },
                ] },
              ] },
              { t: 'grid', cols: 4, gap: 2, children: [
                { t: 'stack', gap: 0, children: [ { t: 'text', w: 60, size: 'xs', label: 'Supplier', tone: 'muted' }, { t: 'text', w: 80, size: 'sm', label: 'Nordic Steel AB' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', w: 60, size: 'xs', label: 'Net value', tone: 'muted' }, { t: 'text', w: 70, size: 'md', label: '48,920.00 EUR' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', w: 60, size: 'xs', label: 'Status', tone: 'muted' }, { t: 'badge', label: 'Awaiting approval' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', w: 60, size: 'xs', label: 'Delivery', tone: 'muted' }, { t: 'text', w: 60, size: 'sm', label: '28 Jan 2027' } ] },
              ] },
            ] },
            { t: 'stack', note: 'Anchor bar', children: [
              { t: 'tabs', items: ['General Information', 'Items (12)', 'Delivery', 'Approvals', 'Change Log'], active: 1, style: 'underline' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Detail sections', children: [
              { t: 'row', justify: 'between', children: [
                { t: 'text', w: 20, size: 'md', label: 'Items' },
                { t: 'button', label: 'Add', variant: 'secondary' },
              ] },
              { t: 'table', cols: 6, rows: 6, header: ['Item', 'Material', 'Quantity', 'Net Price', 'Plant', 'Delivery Date'] },
              { t: 'text', w: 20, size: 'md', label: 'Delivery' },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'input', label: 'Incoterms', placeholder: 'FCA Gothenburg' },
                { t: 'input', label: 'Ship-to', placeholder: 'Plant 1010 Hamburg' },
                { t: 'input', label: 'Requested', placeholder: '20 Jan 2027', icon: 'calendar' },
              ] },
            ] },
          ],
        },
        anatomy: ['Detail header', 'Anchor bar', 'Detail sections'],
        do: [
          'Put the few facts people check first in the header',
          'Use anchor navigation so long objects can be jumped through',
          'Keep list report filters when people navigate back',
        ],
        dont: [
          'Put every field in the header',
          'Mix anchor and tab navigation on one page',
          'Hide the edit action in an overflow menu',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-96/page-types/floorplans/object-page',
      },
    ],
  },

  // ───────────────────────────── dashboard ─────────────────────────────
  {
    slug: 'dashboard',
    name: 'Dashboard',
    category: 'data-display',
    level: 'screen',
    domains: ['saas', 'enterprise', 'analytics', 'commerce', 'crm', 'erp', 'project-management', 'dev-tools'],
    composedOf: ['page-header', 'date-range-picker', 'filters', 'kpi-card', 'charts-widget', 'data-table', 'empty-state', 'skeleton-loading'],
    aliases: ['overview', 'home screen', 'kpi dashboard', 'analytics overview', 'metrics page', 'widgets'],
    names: [
      { source: 'carbon', name: 'Dashboards', url: 'https://carbondesignsystem.com/data-visualization/dashboards/' },
      { source: 'mixpanel', name: 'Boards', url: 'https://docs.mixpanel.com/docs/boards' },
      { source: 'jira', name: 'Gadgets', url: 'https://support.atlassian.com/jira-software-cloud/docs/add-and-customize-gadgets' },
      { source: 'clickup', name: 'Dashboards', url: 'https://help.clickup.com/hc/en-us/articles/14237901038231-Create-a-Dashboard' },
    ],
    description: 'One screen of key numbers, charts and lists showing how things are going.',
    beginner: {
      what: 'A single page that gathers the most important numbers and small charts, so you see at a glance whether things are fine.',
      analogy: 'Like a car dashboard: speed, fuel and warning lights together.',
      parts: [
        { name: 'Page header', what: 'Dashboard title and main buttons, such as Share or Edit.' },
        { name: 'Global filters', what: 'Controls like a date range that change every tile at once.' },
        { name: 'KPI tiles', what: 'Small boxes with one big number, often with a change arrow.' },
        { name: 'Chart widgets', what: 'Boxes holding a chart, such as a line over time.' },
        { name: 'List widgets', what: 'Boxes holding a short list, like "Overdue tasks".' },
        { name: 'Widget menu', what: 'A small button on each tile to edit, export or remove it.' },
      ],
    },
    variations: [
      { name: 'Fixed overview', what: 'A designed layout of the metrics that matter; people pick, not arrange.', bestFor: 'Product home, payments overview' },
      { name: 'Custom widget grid', what: 'People add, resize and arrange widgets on a grid, then share.', bestFor: 'Team and project reporting' },
      { name: 'Operational monitor', what: 'Live health charts on one time range, with drill-down to logs.', bestFor: 'Infrastructure, deployments, queues' },
      { name: 'Personal home', what: 'A greeting page of cards about your own work', bestFor: 'Personal start page, my tasks' },
    ],
    useWhen: [
      'Give people a quick daily check of a few key numbers',
      'Share one view of progress or health across a team',
      'Link each tile to a deeper report or list',
    ],
    avoidWhen: [
      'Skip it when no decision depends on the numbers',
      'Use a report builder when people need to slice data freely',
      'Put a single key number in the page header instead',
    ],
    a11y: [
      'Make each widget a region with a heading and text summary',
      'Pair colour changes with arrows and signed numbers like +12%',
      'Offer a keyboard Move menu wherever widgets can be dragged',
      'Announce only alerts, not every auto-refresh, in a polite live region',
    ],
    uiSdk: ['date-picker', 'select', 'menu', 'button', 'tabs', 'meter', 'progress', 'tooltip', 'switch'],
    related: ['report-builder', 'kpi-card', 'charts-widget', 'data-table', 'page-header', 'skeleton-loading'],
    rules: ['visual-hierarchy', 'information-density', 'serial-position', 'skeletons-over-spinners', 'color-not-only', 'alignment-grid', 'aesthetic-minimalist', 'aesthetic-usability'],
    variants: [
      {
        id: 'stripe-home-overview',
        source: 'stripe',
        variation: 'Fixed overview',
        name: 'Home: Today and Your overview',
        summary: 'Stripe Dashboard Home: today\'s volume, balance and payouts, notices like disputes, then a Your overview widget set people change with Add and Edit.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', gap: 2, note: 'Today', children: [
              { t: 'text', w: 15, size: 'lg', label: 'Today' },
              { t: 'row', gap: 3, children: [
                { t: 'stack', gap: 1, grow: true, note: 'Chart widgets', children: [
                  { t: 'text', w: 30, size: 'xs', label: 'Gross volume', tone: 'muted' },
                  { t: 'text', w: 25, size: 'lg', label: '$18,240.55' },
                  { t: 'image', ratio: '5/1' },
                  { t: 'text', w: 40, size: 'xs', label: 'Yesterday $15,902.10', tone: 'muted' },
                ] },
                { t: 'stack', gap: 2, w: '26%', note: 'KPI tiles', children: [
                  { t: 'stack', gap: 0, children: [ { t: 'text', w: 50, size: 'xs', label: 'GBP balance', tone: 'muted' }, { t: 'text', w: 60, size: 'md', label: '£42,118.90' } ] },
                  { t: 'stack', gap: 0, children: [ { t: 'text', w: 50, size: 'xs', label: 'Payouts', tone: 'muted' }, { t: 'text', w: 60, size: 'md', label: '£9,870.00 · Expected 19 Dec' } ] },
                ] },
              ] },
            ] },
            { t: 'row', gap: 1, align: 'center', pad: 1, frame: 'card', note: 'Notices', children: [
              { t: 'badge', label: '2 disputes', tone: 'accent' },
              { t: 'text', w: 50, size: 'sm', label: 'Respond by 23 Dec to avoid losing $640.00' },
            ] },
            { t: 'row', justify: 'between', align: 'center', note: 'Page header', children: [
              { t: 'text', w: 25, size: 'lg', label: 'Your overview' },
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Add', variant: 'secondary' }, { t: 'button', label: 'Edit', variant: 'ghost' } ] },
            ] },
            { t: 'row', gap: 1, note: 'Global filters', children: [
              { t: 'chip', label: 'Date range: Last 4 weeks', active: true },
              { t: 'chip', label: 'Daily' },
              { t: 'chip', label: 'Compare: Previous period' },
            ] },
            { t: 'grid', cols: 3, gap: 2, children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Payments', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '$412.3K  +8.1%' }, { t: 'image', ratio: '3/1' } ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Net volume', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '$398.7K  +7.4%' }, { t: 'image', ratio: '3/1' } ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'New customers', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '1,284  −2.0%' }, { t: 'image', ratio: '3/1' } ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Failed payments', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '96' }, { t: 'image', ratio: '3/1' } ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'List widgets', children: [ { t: 'text', w: 50, size: 'xs', label: 'Top customers by spend', tone: 'muted' }, { t: 'list', rows: 3, leading: 'none', trailing: 'none' } ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'MRR', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '$58.9K  +3.2%' }, { t: 'image', ratio: '3/1' } ] },
            ] },
          ],
        },
        anatomy: ['Today', 'Chart widgets', 'KPI tiles', 'Notices', 'Page header', 'Global filters', 'List widgets'],
        do: [
          'Separate today\'s live numbers from the period overview',
          'Surface items needing action, like disputes, above the charts',
          'Let people pick metrics without arranging a grid',
        ],
        dont: [
          'Show a change percentage without its comparison period',
          'Mix currencies in one total without naming the currency',
          'Bury disputes and verifications below the charts',
        ],
        sourceUrl: 'https://docs.stripe.com/dashboard/basics',
      },
      {
        id: 'carbon-presentation-dashboard',
        source: 'carbon',
        variation: 'Fixed overview',
        name: 'Presentation dashboard',
        summary: 'Carbon: presentation dashboards show KPIs at a glance, exploration ones allow drill-down; key data sits top-left, and each data set keeps one colour.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', tone: 'inverse', note: 'UI shell header', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind monitoring' },
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Search', variant: 'icon' }, { t: 'button', label: 'Notifications', variant: 'icon' }, { t: 'button', label: 'Switcher', variant: 'icon' } ] },
            ] },
            { t: 'stack', gap: 3, pad: 3, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Page header', children: [
                { t: 'text', w: 30, size: 'xl', label: 'Fleet health' },
                { t: 'row', gap: 1, note: 'Global filters', children: [
                  { t: 'input', placeholder: 'Last 30 days', icon: 'calendar', w: '160px' },
                  { t: 'button', label: 'Region: All', variant: 'secondary' },
                ] },
              ] },
              { t: 'grid', cols: 4, gap: 1, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'panel', note: 'KPI tiles', children: [ { t: 'text', w: 60, size: 'xs', label: 'Availability', tone: 'muted' }, { t: 'text', w: 50, size: 'xl', label: '99.94%' }, { t: 'text', w: 50, size: 'xs', label: '▲ 0.02 pts' } ] },
                { t: 'stack', gap: 0, pad: 2, frame: 'panel', children: [ { t: 'text', w: 60, size: 'xs', label: 'Open incidents', tone: 'muted' }, { t: 'text', w: 30, size: 'xl', label: '7' }, { t: 'text', w: 50, size: 'xs', label: '▼ 3 vs last month' } ] },
                { t: 'stack', gap: 0, pad: 2, frame: 'panel', children: [ { t: 'text', w: 60, size: 'xs', label: 'Mean time to resolve', tone: 'muted' }, { t: 'text', w: 40, size: 'xl', label: '42 min' }, { t: 'text', w: 50, size: 'xs', label: '▼ 6 min' } ] },
                { t: 'stack', gap: 0, pad: 2, frame: 'panel', children: [ { t: 'text', w: 60, size: 'xs', label: 'Cost (USD)', tone: 'muted' }, { t: 'text', w: 50, size: 'xl', label: '$184K' }, { t: 'text', w: 50, size: 'xs', label: '▲ 4.1%' } ] },
              ] },
              { t: 'grid', cols: '2fr 1fr', gap: 1, children: [
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', note: 'Chart widgets', children: [
                  { t: 'row', justify: 'between', children: [ { t: 'text', w: 40, size: 'sm', label: 'Requests by region' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                  { t: 'image', ratio: '3/1' },
                  { t: 'row', gap: 1, children: [ { t: 'chip', label: 'us-south' }, { t: 'chip', label: 'eu-de' }, { t: 'chip', label: 'jp-tok' } ] },
                ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', note: 'List widgets', children: [
                  { t: 'row', justify: 'between', children: [ { t: 'text', w: 50, size: 'sm', label: 'Top incidents' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                  { t: 'list', rows: 5, leading: 'icon', trailing: 'badge' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['UI shell header', 'Page header', 'Global filters', 'KPI tiles', 'Chart widgets', 'List widgets'],
        do: [
          'Decide first: present a few KPIs or support exploration',
          'Give the top metric the top-left spot and most contrast',
          'Keep each data set\'s colour and units the same everywhere',
        ],
        dont: [
          'Add metrics that do not guide the next look',
          'Let annotations cover the data they describe',
          'Switch measurement systems partway through the page',
        ],
        sourceUrl: 'https://carbondesignsystem.com/data-visualization/dashboards/',
      },
      {
        id: 'clickup-dashboard-cards',
        source: 'clickup',
        variation: 'Custom widget grid',
        name: 'Dashboard with cards',
        summary: 'ClickUp: start from a template or scratch, pick a Space, Folder or List as source, add cards with + Card, and toggle Auto refresh.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', note: 'Page header', children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 30, size: 'lg', label: 'Sprint 48 · Platform team' },
                { t: 'switch', on: true, label: 'Edit mode' },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 20, size: 'xs', label: 'Refreshed 2 min ago', tone: 'muted' },
                { t: 'button', label: 'Refresh', variant: 'icon' },
                { t: 'switch', on: true, label: 'Auto refresh' },
                { t: 'button', label: 'Share', variant: 'secondary' },
                { t: 'button', label: '+ Card', variant: 'primary' },
              ] },
            ] },
            { t: 'grid', cols: 3, gap: 2, children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'KPI tiles', children: [
                { t: 'text', w: 60, size: 'xs', label: 'Tasks completed', tone: 'muted' },
                { t: 'text', w: 30, size: 'xl', label: '128' },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'text', w: 60, size: 'xs', label: 'Time tracked this week', tone: 'muted' },
                { t: 'text', w: 40, size: 'xl', label: '312h 40m' },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', justify: 'between', note: 'Widget menu', children: [ { t: 'text', w: 50, size: 'xs', label: 'Priority breakdown', tone: 'muted' }, { t: 'button', label: '⚙', variant: 'icon' } ] },
                { t: 'image', ratio: '2/1' },
              ] },
            ] },
            { t: 'grid', cols: '2fr 1fr', gap: 2, children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Chart widgets', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 30, size: 'sm', label: 'Sprint burndown' }, { t: 'button', label: '⚙', variant: 'icon' } ] },
                { t: 'image', ratio: '3/1' },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'List widgets', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 50, size: 'sm', label: 'Overdue tasks' }, { t: 'button', label: '⚙', variant: 'icon' } ] },
                { t: 'list', rows: 5, leading: 'checkbox', trailing: 'badge' },
              ] },
            ] },
          ],
        },
        anatomy: ['Page header', 'KPI tiles', 'Widget menu', 'Chart widgets', 'List widgets'],
        do: [
          'Offer templates so a new dashboard is never empty',
          'Show the last refresh time and an Auto refresh toggle',
          'Let each card drill down to the tasks behind it',
        ],
        dont: [
          'Allow card edits outside an explicit Edit mode',
          'Hide which Space, Folder or List a card reads',
          'Refresh every card on every keystroke',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/14237901038231-Create-a-Dashboard',
      },
      {
        id: 'vercel-observability-monitor',
        source: 'vercel',
        variation: 'Operational monitor',
        name: 'Observability',
        summary: 'Vercel Observability: charts per data source on one time range; drag to zoom, sort routes by error rate or duration, then open logs.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Data sources', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Vercel Functions', tone: 'accent' },
              { t: 'text', w: 50, size: 'sm', label: 'CDN Requests' },
              { t: 'text', w: 50, size: 'sm', label: 'External APIs' },
              { t: 'text', w: 40, size: 'sm', label: 'Middleware' },
              { t: 'text', w: 60, size: 'sm', label: 'Image Optimization' },
              { t: 'text', w: 30, size: 'sm', label: 'ISR' },
              { t: 'text', w: 40, size: 'sm', label: 'AI Gateway' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Page header', children: [
                { t: 'text', w: 30, size: 'lg', label: 'Vercel Functions' },
                { t: 'row', gap: 1, note: 'Global filters', children: [
                  { t: 'button', label: 'Last 12 hours', variant: 'secondary' },
                  { t: 'button', label: 'Zoom In', variant: 'ghost' },
                ] },
              ] },
              { t: 'grid', cols: 3, gap: 2, note: 'Chart widgets', children: [
                { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Invocations', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '2.41M' }, { t: 'image', ratio: '3/1' } ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Error Rate', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '1.8%' }, { t: 'image', ratio: '3/1' } ] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [ { t: 'text', w: 50, size: 'xs', label: 'Duration p75', tone: 'muted' }, { t: 'text', w: 40, size: 'md', label: '284 ms' }, { t: 'image', ratio: '3/1' } ] },
              ] },
              { t: 'stack', gap: 1, note: 'List widgets', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 20, size: 'sm', label: 'Routes' }, { t: 'button', label: 'Sort: Error rate ▾', variant: 'ghost' } ] },
                { t: 'table', cols: 4, rows: 6, header: ['Route', 'Invocations', 'Error rate', 'Duration'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Data sources', 'Page header', 'Global filters', 'Chart widgets', 'List widgets'],
        do: [
          'Keep one time range for every chart so spikes align',
          'Let people zoom by dragging across a chart',
          'Link each route or function straight to its logs',
        ],
        dont: [
          'Show only averages; error rates and slow percentiles reveal incidents',
          'Hide plan-limited metrics until someone clicks them',
          'Mix team and project data without saying which',
        ],
        sourceUrl: 'https://vercel.com/docs/observability',
      },
      {
        id: 'clickup-personal-home',
        source: 'clickup',
        variation: 'Personal home',
        name: 'My Tasks home',
        summary: 'ClickUp: My Tasks greets you by name; Manage cards adds or hides cards such as Agenda, with calendar connect rows, and Assigned comments.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 2, pad: 3, subject: true, children: [
          { t: 'row', gap: 1, align: 'center', children: [
            { t: 'row', note: 'Greeting', children: [{ t: 'text', size: 'xl', w: 60, label: 'Good afternoon, Ana' }] },
            { t: 'spacer', grow: true },
            { t: 'button', label: 'Manage cards', variant: 'secondary' },
            { t: 'button', label: '⚙', variant: 'icon' },
          ] },
          { t: 'grid', cols: 2, gap: 2, children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Agenda card', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 30, label: 'Agenda' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Today ▾', variant: 'ghost' }] },
              { t: 'stack', gap: 1, pad: 2, frame: 'panel', note: 'Connect calendar', children: [
                { t: 'text', size: 'sm', tone: 'muted', label: 'Connect a calendar to see meetings beside your tasks' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Google Calendar' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Connect', variant: 'secondary' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 50, label: 'Outlook Calendar' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Connect', variant: 'secondary' }] },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Comments card', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Assigned comments' }, { t: 'spacer', grow: true }, { t: 'chip', label: 'Resolved' }, { t: 'chip', label: 'Last 90 days' }] },
              { t: 'list', rows: 4, leading: 'avatar', trailing: 'none', lines: 2 },
            ] },
            { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
              { t: 'text', size: 'sm', w: 40, label: 'Assigned to me' },
              { t: 'table', cols: 3, rows: 4, header: ['Name', 'Due date', 'Priority'] },
            ] },
            { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
              { t: 'text', size: 'sm', w: 40, label: 'Recents' },
              { t: 'list', rows: 4, leading: 'icon', trailing: 'none', lines: 1 },
            ] },
          ] },
        ] },
        anatomy: ['Greeting', 'Manage cards', 'Agenda card', 'Connect calendar', 'Comments card'],
        do: [
          'Greet by name, then show only that person\'s work',
          'Let people add, hide, resize and reorder cards',
          'Turn an empty Agenda into a Connect calendar prompt',
        ],
        dont: [
          'Fill a personal page with team-wide charts',
          'Leave an empty card without a next step',
          'Lock the card order for everyone',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/18944788880791-My-Tasks-page-formerly-Home',
      },
    ],
  },

  // ───────────────────────────── report-builder (deep) ─────────────────────────────
  {
    slug: 'report-builder',
    name: 'Report builder',
    category: 'data-display',
    level: 'pattern',
    domains: ['analytics', 'enterprise', 'crm', 'erp', 'saas', 'project-management'],
    composedOf: ['filters', 'date-range-picker', 'data-table', 'pivot-table', 'charts-widget', 'saved-views', 'empty-state', 'skeleton-loading'],
    aliases: ['query builder', 'custom report', 'analytics explorer', 'pivot table', 'chart builder', 'insights'],
    names: [
      { source: 'salesforce', name: 'Report Builder', url: 'https://admin.salesforce.com/blog/2020/overview-of-the-lightning-report-builder' },
      { source: 'hubspot', name: 'Custom report builder', url: 'https://knowledge.hubspot.com/reports/create-reports-with-the-custom-report-builder' },
      { source: 'mixpanel', name: 'Insights', url: 'https://docs.mixpanel.com/docs/reports/insights' },
      { source: 'fiori', name: 'Analytical list page', url: 'https://www.sap.com/design-system/fiori-design-web/v1-96/page-types/floorplans/analytical-list-page/usage' },
    ],
    description: 'Pick what to measure, split and filter it, then save the chart or table.',
    beginner: {
      what: 'A tool for making your own chart or summary table without code: choose what to count, how to split it, and which records count.',
      analogy: 'Like ordering a custom sandwich and watching it get made.',
      parts: [
        { name: 'Data source', what: 'Which records the report reads, like Deals or Tickets.' },
        { name: 'Field picker', what: 'A searchable list of usable fields, like Amount or Owner.' },
        { name: 'Measure', what: 'What gets counted or summed, like "sum of amount".' },
        { name: 'Group-by', what: 'How results split into rows, bars or lines, e.g. by month.' },
        { name: 'Filter rows', what: 'Conditions that keep only some records, like "Region is EMEA".' },
        { name: 'Chart preview', what: 'The live chart or table that redraws as you change settings.' },
        { name: 'Save and share', what: 'Buttons to save, add to a dashboard, schedule or export.' },
      ],
    },
    variations: [
      { name: 'Query sentence', what: 'Stacked blocks read as a sentence: measure, event, breakdown, filter.', bestFor: 'Product analytics on events' },
      { name: 'Field-panel builder', what: 'A field list feeds slots for rows, columns or axes, beside a preview.', bestFor: 'CRM records, many fields' },
      { name: 'Widget configurator', what: 'Settings for one dashboard widget: source, statistic, refresh.', bestFor: 'Work-management dashboards' },
      { name: 'Pivot / analytical table', what: 'Dimensions on rows and columns with totals, filters and drill-down.', bestFor: 'Finance and ops analysis, ERP' },
    ],
    useWhen: [
      'Answer many different questions from the same data',
      'Let managers save, schedule and share their own views',
      'Expose data with clear dimensions and measures',
    ],
    avoidWhen: [
      'Build fixed tiles when users ask the same few questions',
      'Wait when field names and data quality are not ready',
      'Use a table or form when people must edit records',
    ],
    a11y: [
      'Give every drag action a keyboard or menu alternative',
      'Make the field picker a searchable listbox with type labels',
      'Announce "Chart updated, 12 groups" politely without moving focus',
      'Offer a table view for every chart',
    ],
    uiSdk: ['combobox', 'listbox', 'select', 'menu', 'popover', 'segmented-control', 'date-picker', 'button', 'tabs', 'dialog', 'checkbox'],
    related: ['dashboard', 'pivot-table', 'charts-widget', 'data-table', 'filters', 'saved-views'],
    rules: ['progressive-disclosure', 'recognition-over-recall', 'feedback-and-system-status', 'defaults-matter', 'doherty-threshold', 'skeletons-over-spinners', 'choice-overload'],
    variants: [
      {
        id: 'mixpanel-insights-query',
        source: 'mixpanel',
        variation: 'Query sentence',
        name: 'Insights query builder',
        summary: 'Mixpanel Insights: stack metric blocks (event plus measurement) on the left, add inline or global filters and a breakdown; the chart redraws beside them.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, w: '32%', frame: 'panel', note: 'Query panel', children: [
              { t: 'stack', gap: 1, note: 'Measure', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Metrics', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, children: [ { t: 'badge', label: 'A' }, { t: 'text', w: 50, size: 'sm', label: 'Checkout Completed' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'text', w: 40, size: 'xs', label: 'Unique users ▾', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, children: [ { t: 'badge', label: 'B' }, { t: 'text', w: 50, size: 'sm', label: 'Signed Up' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'button', label: '+ Metric', variant: 'ghost' },
              ] },
              { t: 'stack', gap: 1, note: 'Filter rows', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Filter', tone: 'muted' },
                { t: 'chip', label: 'Country is Germany, France', removable: true },
              ] },
              { t: 'stack', gap: 1, note: 'Group-by', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Breakdown', tone: 'muted' },
                { t: 'chip', label: 'Platform', removable: true },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Save and share', children: [
                { t: 'text', w: 35, size: 'lg', label: 'Checkout by platform' },
                { t: 'row', gap: 1, children: [ { t: 'button', label: 'Add to Board', variant: 'secondary' }, { t: 'button', label: 'Save', variant: 'primary' } ] },
              ] },
              { t: 'row', gap: 1, children: [ { t: 'chip', label: 'Last 30 days', active: true }, { t: 'chip', label: 'Line ▾' }, { t: 'chip', label: 'Compare' } ] },
              { t: 'stack', gap: 1, note: 'Chart preview', children: [
                { t: 'image', ratio: '16/7' },
                { t: 'table', cols: 4, rows: 3, header: ['Platform', 'Checkout Completed', 'Signed Up', 'Change'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Query panel', 'Measure', 'Filter rows', 'Group-by', 'Save and share', 'Chart preview'],
        do: [
          'Read each metric block as a plain sentence: what, how counted',
          'Separate filters on one metric from filters on the whole report',
          'Redraw the chart after every change without a Run button',
        ],
        dont: [
          'Hide which filters apply before or after the breakdown',
          'Let unlimited metric blocks pile up; cap them and say so',
          'Show breakdown colours without a legend that names each value',
        ],
        sourceUrl: 'https://docs.mixpanel.com/docs/reports/insights',
      },
      {
        id: 'salesforce-report-builder',
        source: 'salesforce',
        variation: 'Field-panel builder',
        name: 'Lightning report builder',
        summary: 'Salesforce: pick a report type, then use Outline (groupings, columns) and Filters panes beside a preview that shows a limited set of rows.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', note: 'Save and share', children: [
              { t: 'stack', gap: 0, children: [ { t: 'text', w: 40, size: 'xs', label: 'Report: Opportunities', tone: 'muted' }, { t: 'text', w: 50, size: 'md', label: 'Pipeline by Stage — Q1' } ] },
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Add Chart', variant: 'secondary' }, { t: 'button', label: 'Save & Run', variant: 'primary' } ] },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 2, pad: 2, w: '30%', frame: 'panel', children: [
                { t: 'tabs', items: ['Outline', 'Filters (3)'], active: 0, style: 'underline' },
                { t: 'stack', gap: 1, note: 'Field picker', children: [ { t: 'input', placeholder: 'Add column…', icon: 'search' } ] },
                { t: 'stack', gap: 1, note: 'Group-by', children: [
                  { t: 'text', w: 40, size: 'xs', label: 'GROUP ROWS', tone: 'muted' },
                  { t: 'chip', label: 'Stage', removable: true },
                  { t: 'chip', label: 'Opportunity Owner', removable: true },
                  { t: 'text', w: 40, size: 'xs', label: 'GROUP COLUMNS', tone: 'muted' },
                  { t: 'chip', label: 'Close Date (Fiscal Quarter)', removable: true },
                ] },
                { t: 'stack', gap: 1, note: 'Measure', children: [
                  { t: 'text', w: 30, size: 'xs', label: 'COLUMNS', tone: 'muted' },
                  { t: 'list', rows: 4, leading: 'icon', trailing: 'none' },
                ] },
              ] },
              { t: 'stack', gap: 1, pad: 2, grow: true, note: 'Chart preview', children: [
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'text', w: 45, size: 'xs', label: 'Previewing a limited number of records', tone: 'muted' },
                  { t: 'checkbox', on: true, label: 'Update Preview Automatically' },
                ] },
                { t: 'table', cols: 5, rows: 9, header: ['Stage', 'Owner', 'Opportunity Name', 'Amount', 'Close Date'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Save and share', 'Field picker', 'Group-by', 'Measure', 'Chart preview'],
        do: [
          'Start from a report type that names the joined objects',
          'Label the preview as a sample so missing rows do not alarm',
          'Allow grouping straight from a preview column header menu',
        ],
        dont: [
          'Silently drop columns when a grouping is removed',
          'Run the full query on every edit for large report types',
          'Hide the filter count behind a closed tab',
        ],
        sourceUrl: 'https://admin.salesforce.com/blog/2020/overview-of-the-lightning-report-builder',
      },
      {
        id: 'hubspot-custom-report',
        source: 'hubspot',
        variation: 'Field-panel builder',
        name: 'Custom report builder',
        summary: 'HubSpot: fields from chosen data sources go into X-axis, Y-axis and Break down by slots; dimensions fit only X or Break down, measures only Y.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, w: '24%', frame: 'panel', note: 'Field picker', children: [
              { t: 'row', gap: 1, note: 'Data source', children: [ { t: 'chip', label: 'Deals', active: true }, { t: 'chip', label: 'Companies' } ] },
              { t: 'input', placeholder: 'Search fields', icon: 'search' },
              { t: 'text', w: 40, size: 'xs', label: 'Deal properties', tone: 'muted' },
              { t: 'list', rows: 8, leading: 'icon', trailing: 'none' },
            ] },
            { t: 'stack', gap: 2, pad: 2, w: '24%', children: [
              { t: 'tabs', items: ['Configure', 'Filters'], active: 0, style: 'underline' },
              { t: 'stack', gap: 1, note: 'Group-by', children: [
                { t: 'text', w: 30, size: 'xs', label: 'X-axis', tone: 'muted' },
                { t: 'chip', label: 'Close date (monthly)', removable: true },
                { t: 'text', w: 40, size: 'xs', label: 'Break down by', tone: 'muted' },
                { t: 'chip', label: 'Deal owner', removable: true },
              ] },
              { t: 'stack', gap: 1, note: 'Measure', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Y-axis', tone: 'muted' },
                { t: 'chip', label: 'Sum of Amount', removable: true },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Save and share', children: [
                { t: 'row', gap: 1, children: [ { t: 'chip', label: 'Bar', active: true }, { t: 'chip', label: 'Line' }, { t: 'chip', label: 'Table' }, { t: 'chip', label: 'KPI' } ] },
                { t: 'button', label: 'Save report', variant: 'primary' },
              ] },
              { t: 'stack', gap: 1, note: 'Chart preview', children: [
                { t: 'image', ratio: '16/9' },
                { t: 'text', w: 60, size: 'xs', label: 'Break down by: 6 values · Chart · Table', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Field picker', 'Data source', 'Group-by', 'Measure', 'Save and share', 'Chart preview'],
        do: [
          'Disable slots a field cannot go in, with a reason',
          'Warn when a Break down by field has too many values',
          'Keep the chart type switcher next to the preview',
        ],
        dont: [
          'Accept a measure on the X-axis and fail later',
          'Offer fields from sources the report does not include',
          'Hide that some reports cannot appear on dashboards',
        ],
        sourceUrl: 'https://knowledge.hubspot.com/reports/create-reports-with-the-custom-report-builder',
      },
      {
        id: 'jira-dashboard-gadget-config',
        source: 'jira',
        variation: 'Widget configurator',
        name: 'Dashboard gadget configuration',
        summary: 'Jira Cloud: in Edit mode, Add gadget places it top-left; its settings choose a space or saved filter, a statistic and refresh.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', note: 'Page header', children: [
              { t: 'text', w: 30, size: 'lg', label: 'Support team dashboard' },
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Add gadget', variant: 'secondary' }, { t: 'button', label: 'Done', variant: 'primary' } ] },
            ] },
            { t: 'grid', cols: 2, gap: 2, children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Gadget settings', children: [
                { t: 'text', w: 50, size: 'sm', label: 'Pie Chart' },
                { t: 'stack', gap: 1, note: 'Data source', children: [ { t: 'input', label: 'Space or saved filter', placeholder: 'Filter: Open bugs — Mobile', icon: 'search' } ] },
                { t: 'stack', gap: 1, note: 'Group-by', children: [ { t: 'input', label: 'Statistic type', placeholder: 'Assignee', icon: 'chevron' } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox', on: true, label: 'Refresh automatically' }, { t: 'text', w: 30, size: 'xs', label: 'Every 15 minutes', tone: 'muted' } ] },
                { t: 'row', gap: 1, note: 'Save and share', children: [ { t: 'button', label: 'Save', variant: 'primary' }, { t: 'button', label: 'Cancel', variant: 'ghost' } ] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Chart preview', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 50, size: 'sm', label: 'Created vs Resolved' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'image', ratio: '2/1' },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 50, size: 'sm', label: 'Filter Results: SLA breached' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'table', cols: 4, rows: 4, header: ['Key', 'Summary', 'Assignee', 'Status'] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 50, size: 'sm', label: 'Two Dimensional Filter Statistics' }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'table', cols: 4, rows: 4, header: ['Assignee', 'To Do', 'In Progress', 'Done'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Page header', 'Gadget settings', 'Data source', 'Group-by', 'Save and share', 'Chart preview'],
        do: [
          'Point each gadget at a saved filter people can reuse',
          'Show required fields a gadget needs before it renders',
          'Name the refresh interval next to the checkbox',
        ],
        dont: [
          'Let anyone without edit rights see an Add gadget button',
          'Render an empty chart when the filter is missing or private',
          'Refresh many gadgets in hidden tabs at once',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/add-and-customize-gadgets',
      },
      {
        id: 'zendesk-explore-builder',
        source: 'zendesk',
        variation: 'Pivot / analytical table',
        name: 'Explore report builder',
        summary: 'Zendesk Explore: metrics go in Metrics, attributes in Rows, Columns, Explosions or Filters; a pivot icon on Columns swaps rows and columns.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, w: '26%', frame: 'panel', note: 'Builder panels', children: [
              { t: 'stack', gap: 1, note: 'Measure', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Metrics', tone: 'muted' },
                { t: 'chip', label: 'COUNT(Tickets)', removable: true },
                { t: 'chip', label: 'MED(First reply time)', removable: true },
              ] },
              { t: 'stack', gap: 1, note: 'Group-by', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Rows', tone: 'muted' },
                { t: 'chip', label: 'Ticket group', removable: true },
                { t: 'row', justify: 'between', align: 'center', children: [ { t: 'text', w: 30, size: 'xs', label: 'Columns', tone: 'muted' }, { t: 'button', label: 'Pivot', variant: 'icon' } ] },
                { t: 'chip', label: 'Ticket created - Month', removable: true },
                { t: 'text', w: 30, size: 'xs', label: 'Explosions', tone: 'muted' },
                { t: 'button', label: '+ Add', variant: 'ghost' },
              ] },
              { t: 'stack', gap: 1, note: 'Filter rows', children: [
                { t: 'text', w: 30, size: 'xs', label: 'Filters', tone: 'muted' },
                { t: 'chip', label: 'Ticket channel: Email, Chat', removable: true },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Save and share', children: [
                { t: 'text', w: 40, size: 'md', label: 'Tickets by group and month' },
                { t: 'button', label: 'Save', variant: 'primary' },
              ] },
              { t: 'stack', gap: 1, note: 'Chart preview', children: [
                { t: 'table', cols: 6, rows: 8, header: ['Ticket group', 'Sep', 'Oct', 'Nov', 'Dec', 'Total'] },
                { t: 'text', w: 50, size: 'xs', label: 'Showing up to 50,000 rows', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Builder panels', 'Measure', 'Group-by', 'Filter rows', 'Save and share', 'Chart preview'],
        do: [
          'Require at least one metric before showing a result',
          'Let people copy an attribute from Rows to Filters in one click',
          'Say when results are capped at a row limit',
        ],
        dont: [
          'Explode by an attribute with hundreds of values without warning',
          'Put measures and attributes in one undifferentiated list',
          'Lose the panel setup when switching chart types',
        ],
        sourceUrl: 'https://support.zendesk.com/hc/en-us/articles/4408846733722-Adding-metrics-and-attributes',
      },
      {
        id: 'fiori-analytical-list-page',
        source: 'fiori',
        variation: 'Pivot / analytical table',
        name: 'Analytical list page',
        summary: 'SAP Fiori analytical list page: visual or standard filter bar above a hybrid chart-and-table view, switchable to chart-only or table-only.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'panel', note: 'Filter rows', children: [
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'text', w: 30, size: 'lg', label: 'Overdue Receivables' },
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'button', label: 'Adapt Filters (2)', variant: 'link' }, { t: 'chip', label: 'Visual filter', active: true }, { t: 'chip', label: 'Filter bar' } ] },
              ] },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 1, children: [ { t: 'text', w: 60, size: 'xs', label: 'Amount by Company Code', tone: 'muted' }, { t: 'image', ratio: '4/1' } ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 1, children: [ { t: 'text', w: 60, size: 'xs', label: 'Amount by Days Overdue', tone: 'muted' }, { t: 'image', ratio: '4/1' } ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 1, children: [ { t: 'text', w: 60, size: 'xs', label: 'Amount by Customer Group', tone: 'muted' }, { t: 'image', ratio: '4/1' } ] },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'row', justify: 'between', align: 'center', note: 'Save and share', children: [
                { t: 'text', w: 30, size: 'sm', label: 'Standard ▾ (page variant)' },
                { t: 'row', gap: 1, children: [ { t: 'chip', label: 'Hybrid', active: true }, { t: 'chip', label: 'Chart' }, { t: 'chip', label: 'Table' } ] },
              ] },
              { t: 'stack', gap: 1, note: 'Chart preview', children: [ { t: 'image', ratio: '6/1' } ] },
              { t: 'stack', gap: 1, note: 'Group-by', children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', w: 30, size: 'sm', label: 'Items (1,482)' }, { t: 'button', label: 'Settings', variant: 'icon' } ] },
                { t: 'table', cols: 6, rows: 6, header: ['Customer', 'Company Code', 'Days Overdue', 'Amount', 'Currency', 'Dunning Level'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Filter rows', 'Save and share', 'Chart preview', 'Group-by'],
        do: [
          'Let a click on a visual filter bar filter the whole page',
          'Save filter and view state together in a page variant',
          'Offer chart-only or table-only on small screens',
        ],
        dont: [
          'Show KPIs in the header below desktop size',
          'Mix visual filter and filter bar values without showing both',
          'Make the chart the only way to read exact amounts',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-96/page-types/floorplans/analytical-list-page/usage',
      },
    ],
  },

  // ───────────────────────────── audit-log (deep) ─────────────────────────────
  {
    slug: 'audit-log',
    name: 'Audit log',
    category: 'data-display',
    level: 'pattern',
    domains: ['enterprise', 'saas', 'dev-tools', 'erp', 'crm', 'public-services'],
    composedOf: ['data-table', 'filters', 'search', 'date-range-picker', 'timeline-activity', 'empty-state'],
    aliases: ['audit trail', 'activity log', 'event log', 'change history', 'security log', 'setup audit trail'],
    names: [
      { source: 'github', name: 'Audit log', url: 'https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization' },
      { source: 'salesforce', name: 'Setup Audit Trail', url: 'https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&type=5' },
      { source: 'vercel', name: 'Audit Logs', url: 'https://vercel.com/docs/audit-log' },
    ],
    description: 'A read-only record of who changed what, when, with before and after values.',
    beginner: {
      what: 'A list of every important change: who made it, what changed, and when. Nobody can edit it, so it can be trusted later.',
      analogy: 'Like a signed visitor book at an office front desk.',
      parts: [
        { name: 'Event row', what: 'One line per change: person, action, thing affected, time.' },
        { name: 'Actor', what: 'Who did it: a person, an API key or a job.' },
        { name: 'Action', what: 'A short name for what happened, like "role.updated".' },
        { name: 'Target', what: 'The thing changed, such as a repository or setting.' },
        { name: 'Timestamp', what: 'The exact date and time, with time zone.' },
        { name: 'Change diff', what: 'The before and after values of each changed field.' },
        { name: 'Log filters', what: 'Controls to narrow by person, action and date, plus export.' },
      ],
    },
    variations: [
      { name: 'Organisation audit table', what: 'A filterable, exportable table of admin and security events.', bestFor: 'Admins and compliance reviews' },
      { name: 'Event stream with inspector', what: 'A list of system or API events; picking one shows its payload.', bestFor: 'Developer platforms, integrations' },
      { name: 'Export and stream', what: 'No in-app browsing: export a time range or stream to a SIEM.', bestFor: 'Security teams with their own tools' },
      { name: 'Record history', what: 'A timeline of changes to one record, shown on that record.', bestFor: 'CRM, ERP and ticket records' },
    ],
    useWhen: [
      'Prove who changed what for compliance, security or finance',
      'Track settings that many people or integrations can change',
      'Help admins investigate what happened after the fact',
    ],
    avoidWhen: [
      'Use an activity feed for social updates about teammates',
      'Call it something else if users can edit entries',
      'Send raw debugging output to a logging tool instead',
    ],
    a11y: [
      'Use a real table so actor, action, target and time read together',
      'Show absolute timestamps with time zone, not only "3h ago"',
      'Mark diffs with "Before" and "After" text, not colour alone',
      'Announce result counts like "312 events" in a polite live region',
    ],
    uiSdk: ['combobox', 'date-picker', 'select', 'input', 'drawer', 'menu', 'pagination', 'button', 'tooltip', 'timeline', 'tabs'],
    related: ['data-table', 'filters', 'activity-feed', 'timeline-activity', 'permissions-matrix', 'settings-page'],
    rules: ['information-density', 'recognition-over-recall', 'color-not-only', 'consistency', 'responsive-tables', 'microcopy-clarity'],
    variants: [
      {
        id: 'github-org-audit-log',
        source: 'github',
        variation: 'Organisation audit table',
        name: 'Organization audit log',
        summary: 'GitHub: owners filter the audit log only with qualifiers such as actor:, action:, repo:, created: and country:, then export JSON or CSV.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Settings sidebar', children: [
              { t: 'text', w: 60, size: 'xs', label: 'Archive', tone: 'muted' },
              { t: 'text', w: 50, size: 'sm', label: 'Logs' },
              { t: 'text', w: 60, size: 'sm', label: 'Audit log', tone: 'accent' },
              { t: 'text', w: 60, size: 'xs', label: 'Security', tone: 'muted' },
              { t: 'text', w: 70, size: 'sm', label: 'Authentication security' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', w: 20, size: 'lg', label: 'Audit log' },
              { t: 'row', gap: 1, align: 'center', note: 'Log filters', children: [
                { t: 'input', placeholder: 'action:repo.destroy created:>=2026-11-01', icon: 'search', grow: true },
                { t: 'button', label: 'Export ▾', variant: 'secondary' },
              ] },
              { t: 'text', w: 30, size: 'xs', label: 'Recent events', tone: 'muted' },
              { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 1, note: 'Event row', children: [
                { t: 'row', gap: 1, align: 'center', w: '18%', note: 'Actor', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'mchen' } ] },
                { t: 'stack', w: '20%', note: 'Action', children: [ { t: 'text', w: 90, size: 'sm', label: 'repo.destroy' } ] },
                { t: 'stack', w: '26%', note: 'Target', children: [ { t: 'text', w: 90, size: 'sm', label: 'acme/billing-legacy' } ] },
                { t: 'text', w: 12, size: 'xs', label: 'Germany', tone: 'muted' },
                { t: 'stack', grow: true, note: 'Timestamp', children: [ { t: 'text', w: 90, size: 'xs', label: '16 Dec 2026 14:02 UTC', tone: 'muted' } ] },
              ] },
              { t: 'list', rows: 8, leading: 'avatar', trailing: 'none', lines: 2 },
            ] },
          ],
        },
        anatomy: ['Settings sidebar', 'Log filters', 'Event row', 'Actor', 'Action', 'Target', 'Timestamp'],
        do: [
          'Support exclusion qualifiers like -actor: for noisy bots',
          'Apply the current qualifiers to exports',
          'State the retention window and the default date range',
        ],
        dont: [
          'Imply free-text search works when only qualifiers do',
          'Export unbounded ranges without a size or time limit',
          'Show real names where only usernames are recorded',
        ],
        sourceUrl: 'https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization',
      },
      {
        id: 'salesforce-setup-audit-trail',
        source: 'salesforce',
        variation: 'Organisation audit table',
        name: 'View Setup Audit Trail',
        summary: 'Salesforce: Setup Audit Trail shows the 20 most recent configuration changes as sentences; a link downloads 180 days as CSV.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'text', w: 15, size: 'xs', label: 'SETUP', tone: 'muted' },
            { t: 'text', w: 40, size: 'xl', label: 'View Setup Audit Trail' },
            { t: 'row', gap: 2, align: 'center', note: 'Log filters', children: [
              { t: 'text', w: 50, size: 'sm', label: 'The last 20 entries for your organization are listed below.' },
              { t: 'button', label: 'Download setup audit trail for last six months (Excel .csv file)', variant: 'link' },
            ] },
            { t: 'stack', note: 'Event row', children: [
              { t: 'table', cols: 6, rows: 10, header: ['Date', 'User', 'Source Namespace Prefix', 'Action', 'Section', 'Delegate User'] },
            ] },
            { t: 'text', w: 80, size: 'xs', label: 'e.g. 12/16/2026 3:41 PM · r.shah@acme.com · Changed profile Sales User: field-level security for Opportunity.Discount', tone: 'muted' },
          ],
        },
        anatomy: ['Log filters', 'Event row'],
        do: [
          'Write each action as a readable sentence naming the setting',
          'Record the delegate when an admin acts as another user',
          'Remind admins to export before entries age out',
        ],
        dont: [
          'Rely on the on-screen list for investigations; it shows 20 rows',
          'Grant audit access through broad setup permissions',
          'Omit the section where the change happened',
        ],
        sourceUrl: 'https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.admin_monitorsetup.htm&type=5',
      },
      {
        id: 'stripe-workbench-events',
        source: 'stripe',
        variation: 'Event stream with inspector',
        name: 'Workbench Events and Logs',
        summary: 'Stripe Workbench: Events lists recent events with date, delivery status, type and resource filters; selecting one shows payload and delivery attempts beside it.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, note: 'Workbench pane, resizable or full screen', subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', note: 'Workbench tabs', children: [
              { t: 'tabs', items: ['Overview', 'Errors', 'Inspector', 'Logs', 'Events', 'Webhooks', 'Shell'], active: 4 },
              { t: 'button', label: 'Refresh events', variant: 'ghost' },
            ] },
            { t: 'row', gap: 1, pad: 1, note: 'Log filters', children: [
              { t: 'chip', label: 'Date: Last 7 days' },
              { t: 'chip', label: 'Delivery: Failed', active: true },
              { t: 'chip', label: 'Type: customer.*' },
              { t: 'chip', label: 'Resource' },
            ] },
            { t: 'row', gap: 0, grow: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '38%', children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', note: 'Event row', children: [
                  { t: 'text', w: 80, size: 'sm', label: 'customer.subscription.updated' },
                  { t: 'text', w: 60, size: 'xs', label: 'evt_1QxR… · 16 Dec 14:02:11', tone: 'muted' },
                ] },
                { t: 'list', rows: 8, leading: 'none', trailing: 'badge', lines: 2 },
              ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 2, pad: 2, grow: true, note: 'Event detail', children: [
                { t: 'text', w: 60, size: 'md', label: 'customer.subscription.updated' },
                { t: 'stack', gap: 1, note: 'Change diff', children: [
                  { t: 'text', w: 40, size: 'xs', label: 'Event data', tone: 'muted' },
                  { t: 'text', lines: 3 },
                  { t: 'text', w: 60, size: 'xs', label: 'previous_attributes: status "trialing" → "active"' },
                ] },
                { t: 'tabs', items: ['Succeeded', 'Failed'], active: 1, style: 'pill' },
                { t: 'row', justify: 'between', align: 'center', frame: 'card', pad: 1, children: [
                  { t: 'text', w: 60, size: 'xs', label: 'https://api.acme.io/hooks · 500 · 14:02:14' },
                  { t: 'button', label: 'Resend', variant: 'secondary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Workbench tabs', 'Log filters', 'Event row', 'Event detail', 'Change diff'],
        do: [
          'Support wildcard type filters such as customer.*',
          'Show each delivery attempt with status and a Resend action',
          'Link request logs to the user or API key that acted',
        ],
        dont: [
          'Auto-refresh the list while someone reads an event',
          'Hide previous values; show what changed, not only the new state',
          'Mix succeeded and failed deliveries without a filter',
        ],
        sourceUrl: 'https://docs.stripe.com/workbench/overview',
      },
      {
        id: 'vercel-audit-log-export',
        source: 'vercel',
        variation: 'Export and stream',
        name: 'Audit log export',
        summary: 'Vercel: owners pick a timeframe and Export CSV; a download link arrives by email. Enterprise teams can stream events to a SIEM.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'Settings sidebar', children: [
              { t: 'text', w: 50, size: 'sm', label: 'General' },
              { t: 'text', w: 50, size: 'sm', label: 'Members' },
              { t: 'text', w: 70, size: 'sm', label: 'Security & Privacy', tone: 'accent' },
              { t: 'text', w: 50, size: 'sm', label: 'Billing' },
            ] },
            { t: 'stack', gap: 3, pad: 3, grow: true, subject: true, children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Log filters', children: [
                { t: 'text', w: 30, size: 'md', label: 'Audit Log' },
                { t: 'text', w: 80, size: 'sm', label: 'Export team events from the last 90 days. We will email you a link valid for 24 hours.', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'input', placeholder: 'Last 30 days', icon: 'calendar', w: '200px' },
                  { t: 'button', label: 'Export CSV', variant: 'primary' },
                ] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Event row', children: [
                { t: 'text', w: 40, size: 'xs', label: 'CSV columns', tone: 'muted' },
                { t: 'row', gap: 1, wrap: true, children: [
                  { t: 'chip', label: 'timestamp' }, { t: 'chip', label: 'action' }, { t: 'chip', label: 'actor_name' },
                  { t: 'chip', label: 'location' }, { t: 'chip', label: 'previous' }, { t: 'chip', label: 'next' },
                ] },
              ] },
              { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Log streaming', children: [
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'text', w: 40, size: 'md', label: 'Audit Log Drains' },
                  { t: 'button', label: 'Configure', variant: 'secondary' },
                ] },
                { t: 'row', gap: 1, children: [ { t: 'chip', label: 'Splunk' }, { t: 'chip', label: 'Datadog' }, { t: 'chip', label: 'AWS S3' }, { t: 'chip', label: 'Google Cloud Storage' }, { t: 'chip', label: 'HTTP POST' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Settings sidebar', 'Log filters', 'Event row', 'Log streaming'],
        do: [
          'State the retention window next to the time range picker',
          'Log the export request and download as audit events too',
          'Include previous and next values in every exported row',
        ],
        dont: [
          'Email the export itself; send an expiring link instead',
          'Offer streaming without listing the supported destinations',
          'Show this page to roles that cannot export',
        ],
        sourceUrl: 'https://vercel.com/docs/audit-log',
      },
      {
        id: 'jira-work-item-history',
        source: 'jira',
        variation: 'Record history',
        name: 'Work item History',
        summary: 'Jira Cloud: a work item\'s Activity section has Comments, History and Work log; History lists field edits and workflow moves, sortable newest or oldest first.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', w: 20, size: 'xs', label: 'MOB-2291', tone: 'muted' },
              { t: 'text', w: 60, size: 'lg', label: 'Login fails after password reset on Android 15' },
              { t: 'text', lines: 3 },
              { t: 'row', justify: 'between', align: 'center', note: 'Log filters', children: [
                { t: 'tabs', items: ['All', 'Comments', 'History', 'Work log'], active: 2, style: 'pill' },
                { t: 'button', label: 'Newest first ▾', variant: 'ghost' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Event row', children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'avatar', size: 'sm' },
                  { t: 'text', w: 60, size: 'sm', label: 'Priya Raman changed the Status' },
                  { t: 'text', w: 20, size: 'xs', label: '16 Dec 2026, 14:02', tone: 'muted' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Change diff', children: [ { t: 'badge', label: 'In Review' }, { t: 'text', w: 5, size: 'sm', label: '→' }, { t: 'badge', label: 'Done', tone: 'accent' } ] },
              ] },
              { t: 'list', rows: 5, leading: 'avatar', lines: 2 },
            ] },
            { t: 'stack', gap: 2, pad: 2, w: '28%', frame: 'panel', note: 'Details panel', children: [
              { t: 'input', label: 'Assignee', placeholder: 'Priya Raman' },
              { t: 'input', label: 'Priority', placeholder: 'High' },
              { t: 'input', label: 'Sprint', placeholder: 'MOB Sprint 31' },
            ] },
          ],
        },
        anatomy: ['Log filters', 'Event row', 'Change diff', 'Details panel'],
        do: [
          'Separate history from comments so edits do not drown discussion',
          'Show old and new values side by side for each field',
          'Let readers choose newest or oldest first',
        ],
        dont: [
          'Merge many edits into one vague "updated" entry',
          'Let people delete or edit history entries',
          'Show relative times without an exact timestamp nearby',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/what-are-the-different-types-of-activity-on-an-issue',
      },
      {
        id: 'primer-timeline-history',
        source: 'primer',
        variation: 'Record history',
        name: 'Timeline',
        summary: 'Primer Timeline: items joined by a vertical line, each with an icon badge and body; condensed items for minor events, a decorative break between groups.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, note: 'Timeline', subject: true, children: [
            { t: 'row', gap: 2, align: 'start', note: 'Event row', children: [
              { t: 'icon', size: 'md' },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'octo-lee opened this pull request' } ] },
                { t: 'text', w: 30, size: 'xs', label: '3 days ago', tone: 'muted' },
              ] },
            ] },
            { t: 'row', gap: 2, align: 'center', note: 'Condensed item', children: [
              { t: 'icon', size: 'sm' },
              { t: 'text', w: 70, size: 'xs', label: 'mona added the bug label 2 days ago', tone: 'muted' },
            ] },
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'icon', size: 'sm' },
              { t: 'text', w: 70, size: 'xs', label: 'mona requested review from hubot', tone: 'muted' },
            ] },
            { t: 'stack', note: 'Timeline break', children: [ { t: 'divider' } ] },
            { t: 'row', gap: 2, align: 'start', children: [
              { t: 'icon', size: 'md' },
              { t: 'stack', gap: 1, grow: true, frame: 'card', pad: 1, note: 'Change diff', children: [
                { t: 'text', w: 70, size: 'sm', label: 'hubot changed the base branch from main to release-4.2' },
                { t: 'text', w: 30, size: 'xs', label: 'yesterday', tone: 'muted' },
              ] },
            ] },
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'badge', label: 'Merged', tone: 'accent' },
              { t: 'text', w: 60, size: 'sm', label: 'octo-lee merged commit 4f2a9c1' },
            ] },
          ],
        },
        anatomy: ['Timeline', 'Event row', 'Condensed item', 'Timeline break', 'Change diff'],
        do: [
          'Render the timeline as a labelled ordered list',
          'Link each timestamp to a stable permalink for that event',
          'State status in the item text, not only the badge colour',
        ],
        dont: [
          'Put text or controls inside a timeline break',
          'Rely on a tooltip alone for the exact time',
          'Generate event ids from list positions',
        ],
        sourceUrl: 'https://primer.style/product/components/timeline/',
      },
    ],
  },

  // ───────────────────────────── status-badge ─────────────────────────────
  {
    slug: 'status-badge',
    name: 'Status badge',
    category: 'data-display',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'commerce', 'dev-tools', 'crm', 'erp'],
    composedOf: [],
    aliases: ['status pill', 'lozenge', 'state label', 'status dot', 'state indicator', 'status chip'],
    names: [
      { source: 'atlassian', name: 'Lozenge', url: 'https://atlassian.design/components/lozenge/usage' },
      { source: 'shopify', name: 'Badge', url: 'https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge' },
      { source: 'geist', name: 'Status dot', url: 'https://vercel.com/geist/status-dot' },
      { source: 'primer', name: 'StateLabel', url: 'https://primer.style/product/components/state-label/' },
      { source: 'primer', name: 'Label', url: 'https://primer.style/product/components/label/' },
      { source: 'ant', name: 'Badge', url: 'https://ant.design/components/badge' },
      { source: 'ant', name: 'Tag', url: 'https://ant.design/components/tag' },
      { source: 'shadcn', name: 'Badge', url: 'https://ui.shadcn.com/docs/components/badge' },
      { source: 'carbon', name: 'Status indicators', url: 'https://carbondesignsystem.com/patterns/status-indicator-pattern/' },
      { source: 'spectrum', name: 'Status light', url: 'https://react-spectrum.adobe.com/v3/StatusLight.html' },
      { source: 'fluent', name: 'Badge', url: 'https://fluent2.microsoft.design/components/web/react/core/badge/usage' },
      { source: 'govuk', name: 'Tag', url: 'https://design-system.service.gov.uk/components/tag/' },
    ],
    description: 'A small coloured label showing an item\'s current state, like Paid or Blocked.',
    beginner: {
      what: 'A short word in a small coloured shape next to an item, telling you its state at a glance, like "Paid".',
      analogy: 'Like the "Open" or "Closed" sign on a shop door.',
      parts: [
        { name: 'Label', what: 'The word for the state, such as "In review". Always present.' },
        { name: 'Colour tone', what: 'A colour hinting at meaning: green done, red problem, grey neutral.' },
        { name: 'Status icon', what: 'An optional symbol so meaning does not rely on colour.' },
        { name: 'Container', what: 'The pill or rounded shape around the label.' },
        { name: 'Status menu', what: 'In some apps, a list that opens to change the status.' },
      ],
    },
    variations: [
      { name: 'Subtle pill', what: 'Pale fill and darker text, quiet enough for every table row.', bestFor: 'Dense tables and lists', example: 'status-badge/subtle-pill' },
      { name: 'Bold / solid', what: 'Solid fill with an icon for the one state that matters most.', bestFor: 'Item headers, lifecycle state', example: 'status-badge/bold-solid' },
      { name: 'Dot + text', what: 'A small coloured dot before plain text, with no container.', bestFor: 'Deploy and system status', example: 'status-badge/dot-text' },
      { name: 'Interactive status', what: 'The badge opens a menu to change the status in place.', bestFor: 'Custom workflows', example: 'status-badge/interactive-status' },
    ],
    useWhen: [
      'Show items moving through a small, known set of states',
      'Help people scan a list for items in one state',
      'Show state without opening the item',
    ],
    avoidWhen: [
      'Use a tag for free text or user categories',
      'Avoid when nearly every row needs a different colour',
      'Pair destructive status changes with a separate, explicit control',
    ],
    a11y: [
      'Carry meaning in the label text, never colour alone',
      'Meet 4.5:1 text contrast on the badge fill in both themes',
      'Make interactive badges real buttons with aria-haspopup',
      'Announce status changes made elsewhere in a polite live region',
    ],
    uiSdk: ['select', 'menu', 'tooltip', 'button', 'combobox'],
    related: ['data-table', 'list-view', 'kanban-card', 'approval-workflow', 'filters'],
    rules: ['color-not-only', 'contrast-ratio', 'consistency', 'similarity', 'microcopy-clarity', 'pragnanz', 'match-real-world'],
    variants: [
      {
        id: 'atlassian-lozenge',
        example: 'status-badge/atlassian-lozenge',
        source: 'atlassian',
        variation: 'Subtle pill',
        name: 'Lozenge',
        summary: 'Atlassian Lozenge: sentence-case labels in semantic colours, subtle or bold; truncates at 200px; a lozenge dropdown trigger changes the status.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 4, pad: 4, subject: true, children: [
            { t: 'row', gap: 3, align: 'center', wrap: true, children: [
              { t: 'text', size: 'md', label: 'WEB-321 Store locator shows closed stores' },
              { t: 'row', note: 'Status menu', children: [{ t: 'badge', label: 'In progress ▾', tone: 'accent' }] },
            ] },
            { t: 'stack', gap: 0, frame: 'card', note: 'Colour tone', children: [
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-318' },
                { t: 'text', w: 60, size: 'sm', label: 'Checkout button overlaps footer on small screens' },
                { t: 'spacer', grow: true },
                { t: 'row', note: 'Container', children: [{ t: 'badge', label: 'In progress', tone: 'accent' }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-317' },
                { t: 'text', w: 60, size: 'sm', label: 'Add Apple Pay to the express checkout' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'New' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-312' },
                { t: 'text', w: 60, size: 'sm', label: 'Cookie banner text out of date' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'Done' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-309' },
                { t: 'text', w: 60, size: 'sm', label: 'Payment form loses state on back' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'Blocked', tone: 'inverse' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-305' },
                { t: 'text', w: 60, size: 'sm', label: 'Migrate order emails to new templates' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'Moved' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'WEB-301' },
                { t: 'text', w: 40, size: 'sm', label: 'Refund flow for partial orders' },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, note: 'Label', children: [
                  { t: 'badge', label: 'Waiting for customer approva…', tone: 'muted' },
                  { t: 'badge', label: '3', tone: 'muted' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Colour tone', 'Container', 'Label', 'Status menu'],
        do: [
          'Use semantic colours for workflow status, risk and permissions',
          'Write labels in sentence case',
          'Use a dropdown trigger when the status must be changeable',
        ],
        dont: [
          'Use lozenges for descriptive metadata; use a tag instead',
          'Give a semantic label an accent colour',
          'Write labels long enough to truncate; hidden text cannot be read',
        ],
        sourceUrl: 'https://atlassian.design/components/lozenge/usage',
      },
      {
        id: 'polaris-badge',
        example: 'status-badge/polaris-badge',
        source: 'shopify',
        variation: 'Subtle pill',
        name: 'Badge (s-badge)',
        summary: 'Shopify admin: Payment and Fulfillment badges in the orders table, tones from neutral to critical, icons that fill as orders progress; short labels like "Refunded".',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 4, children: [
            { t: 'text', size: 'lg', label: 'Orders' },
            { t: 'stack', gap: 0, frame: 'card', subject: true, children: [
              { t: 'grid', cols: 6, gap: 2, pad: 2, note: 'Colour tone', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Order' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Date' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Customer' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Total' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Payment status' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Fulfillment status' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'row', note: 'Container', children: [{ t: 'badge', label: 'Paid', tone: 'muted' }] }, { t: 'badge', label: 'Unfulfilled' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'row', note: 'Status icon', children: [{ t: 'badge', label: 'Partially paid' }] }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Payment pending' }, { t: 'badge', label: 'On hold' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Unfulfilled' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'row', note: 'Label', children: [{ t: 'badge', label: 'Refunded', tone: 'muted' }] }, { t: 'badge', label: 'In progress', tone: 'accent' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Unfulfilled' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Partially paid' }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Payment pending' }, { t: 'badge', label: 'On hold' },
                { t: 'text', w: 50, size: 'sm', tone: 'accent' }, { t: 'text', w: 80, size: 'sm' }, { t: 'text', w: 70, size: 'sm' }, { t: 'text', w: 50, size: 'sm' }, { t: 'badge', label: 'Paid', tone: 'muted' }, { t: 'badge', label: 'Fulfilled', tone: 'muted' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 1, pad: 1, align: 'center', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Viewing' }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }, { t: 'text', size: 'xs', tone: 'muted', label: '–' }, { t: 'text', size: 'xs', tone: 'muted', label: '12' }, { t: 'text', size: 'xs', tone: 'muted', label: 'of' }, { t: 'text', size: 'xs', tone: 'muted', label: '12' }, { t: 'text', size: 'xs', tone: 'muted', label: 'results' },
                { t: 'spacer', grow: true },
                { t: 'button', label: '‹', variant: 'icon' },
                { t: 'button', label: '›', variant: 'icon' },
              ] },
            ] },
          ],
        },
        anatomy: ['Colour tone', 'Container', 'Status icon', 'Label'],
        do: [
          'Keep labels to one or two words, past tense for outcomes',
          'Use base size in tables and large for a page status',
          'Apply the same tone to the same status everywhere',
        ],
        dont: [
          'Use badges for merchant-created tags; use a chip',
          'Write labels that wrap; badges truncate instead',
          'Use critical tone for anything but urgent problems',
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge',
      },
      {
        id: 'geist-status-dot',
        example: 'status-badge/geist-status-dot',
        source: 'geist',
        variation: 'Dot + text',
        name: 'Status Dot',
        summary: 'Geist Status Dot: deployment states only (Queued, Building, Error, Ready, Canceled, Deleted); the dot animates while Queued or Building.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 4, children: [
            { t: 'text', size: 'md', label: 'Deployments' },
            { t: 'stack', gap: 0, frame: 'card', subject: true, children: [
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Fix cart total rounding' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'main' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: '9f3c2a1' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Production' },
                { t: 'row', gap: 1, align: 'center', w: '15%', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Queued' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '—' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: 'just now' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Add store locator map' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'feat/locator' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: '7d1e0b4' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Preview' },
                { t: 'row', gap: 1, align: 'center', w: '15%', note: 'Colour tone', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Building' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '38s' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: '1m ago' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Bump image loader' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'deps/images' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: '41aa9c8' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Preview' },
                { t: 'row', gap: 1, align: 'center', w: '15%', note: 'Label', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Error' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '52s' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: '12m ago' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Copy edits on pricing' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'main' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: 'c93d556' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Production' },
                { t: 'row', gap: 1, align: 'center', w: '15%', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Ready' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '1m 04s' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: '1h ago' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Try edge caching for search' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'exp/edge-cache' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: '0be2f17' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Preview' },
                { t: 'row', gap: 1, align: 'center', w: '15%', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Canceled' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '—' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: '3h ago' },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Release 4.2' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'main' }, { t: 'text', size: 'xs', tone: 'muted', label: '·' }, { t: 'text', size: 'xs', tone: 'muted', label: 'a7b210e' }] },
                ] },
                { t: 'text', w: 15, size: 'sm', label: 'Production' },
                { t: 'row', gap: 1, align: 'center', w: '15%', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Ready' }] },
                { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '58s' },
                { t: 'text', w: 12, size: 'xs', tone: 'muted', label: 'Yesterday' },
              ] },
            ] },
          ],
        },
        anatomy: ['Colour tone', 'Label', 'Status icon'],
        do: [
          'Use the label only when the dot stands alone',
          'Hide the dot from screen readers when text names the state',
          'Pair the dot with a relative time when timing matters',
        ],
        dont: [
          'Reuse the dot for non-deployment states; use a badge',
          'Add a spinner beside a Building dot',
          'Write "Status: Ready"; the label already names the state',
        ],
        sourceUrl: 'https://vercel.com/geist/status-dot',
      },
      {
        id: 'primer-state-label',
        example: 'status-badge/primer-state-label',
        source: 'primer',
        variation: 'Bold / solid',
        name: 'StateLabel',
        summary: 'Primer StateLabel: a solid pill whose icon follows issue or pull request state (Draft, Open, Merged, Closed), sized small or medium.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 4, subject: true, children: [
            { t: 'stack', gap: 1, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', size: 'lg', label: 'Store locator: hide closed stores' },
                { t: 'text', size: 'lg', tone: 'muted', label: '#482' },
              ] },
              { t: 'row', gap: 1, align: 'center', wrap: true, children: [
                { t: 'row', gap: 0, align: 'center', note: 'Status icon', children: [{ t: 'icon', size: 'sm' }, { t: 'badge', label: 'Open', tone: 'inverse' }] },
                { t: 'text', size: 'sm', tone: 'muted', label: 'amara wants to merge 3 commits into main from fix/locator' },
              ] },
            ] },
            { t: 'divider' },
            { t: 'stack', gap: 0, frame: 'card', note: 'Colour tone', children: [
              { t: 'row', gap: 2, pad: 1, align: 'start', children: [
                { t: 'row', note: 'Container', children: [{ t: 'badge', label: 'Open', tone: 'inverse' }] },
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Store locator: hide closed stores' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: '#482' }, { t: 'text', size: 'xs', tone: 'muted', label: 'opened 2 hours ago by amara' }] },
                ] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 1, align: 'start', children: [
                { t: 'badge', label: 'Draft', tone: 'muted' },
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Move order emails to new templates' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: '#479' }, { t: 'text', size: 'xs', tone: 'muted', label: 'opened yesterday by kai' }] },
                ] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 1, align: 'start', children: [
                { t: 'row', note: 'Label', children: [{ t: 'badge', label: 'Merged', tone: 'inverse' }] },
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Round cart totals once, at checkout' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: '#476' }, { t: 'text', size: 'xs', tone: 'muted', label: 'merged 3 days ago by priya' }] },
                ] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 1, align: 'start', children: [
                { t: 'badge', label: 'Closed', tone: 'inverse' },
                { t: 'stack', gap: 0, grow: true, children: [
                  { t: 'text', size: 'sm', label: 'Try edge caching for search' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', tone: 'muted', label: '#471' }, { t: 'text', size: 'xs', tone: 'muted', label: 'closed last week by gus' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Colour tone', 'Container', 'Label', 'Status icon'],
        do: [
          'Pick the status by object type, issue or pull request',
          'Keep the matching icon so state reads without colour',
          'Use the small size in dense lists',
        ],
        dont: [
          'Use StateLabel for custom labels; use a label component',
          'Show more than one state label per item',
          'Recolour states per repository',
        ],
        sourceUrl: 'https://primer.style/product/components/state-label/',
      },
      {
        id: 'clickup-status-picker',
        example: 'status-badge/clickup-status-picker',
        source: 'clickup',
        variation: 'Interactive status',
        name: 'Task status picker',
        summary: 'ClickUp: statuses sit in Not Started, Active, Done and Closed groups; clicking a status opens Search Statuses; Mark Complete jumps to Closed.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 4, subject: true, children: [
            { t: 'text', size: 'md', label: 'Marketing sprint' },
            { t: 'stack', gap: 0, frame: 'card', children: [
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'row', note: 'Container', children: [{ t: 'badge', label: 'In progress ▾', tone: 'accent' }] },
                { t: 'text', size: 'sm', label: 'Store locator map' },
                { t: 'spacer', grow: true },
                { t: 'avatar', size: 'sm' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 18' }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'row', note: 'Label', children: [{ t: 'badge', label: 'Review ▾', tone: 'inverse' }] },
                { t: 'text', size: 'sm', label: 'Partner newsletter, March' },
                { t: 'spacer', grow: true },
                { t: 'avatar', size: 'sm' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 20' }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'badge', label: 'To do ▾', tone: 'muted' },
                { t: 'text', size: 'sm', label: 'Pricing page copy' },
                { t: 'spacer', grow: true },
                { t: 'avatar', size: 'sm' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 22' }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'badge', label: 'Ready to ship ▾', tone: 'inverse' },
                { t: 'text', size: 'sm', label: 'Order email templates' },
                { t: 'spacer', grow: true },
                { t: 'avatar', size: 'sm' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 14' }] },
              ] },
              { t: 'divider' },
              { t: 'row', gap: 3, pad: 1, align: 'center', children: [
                { t: 'badge', label: 'Complete ▾', tone: 'inverse' },
                { t: 'text', size: 'sm', label: 'Spring launch brief' },
                { t: 'spacer', grow: true },
                { t: 'avatar', size: 'sm' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 10' }] },
              ] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Status menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '40%', children: [
                { t: 'input', placeholder: 'Search statuses', icon: 'search' },
                { t: 'stack', gap: 1, note: 'Colour tone', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Not started' },
                  { t: 'row', children: [{ t: 'badge', label: 'To do', tone: 'muted' }] },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Active' },
                  { t: 'row', align: 'center', children: [{ t: 'badge', label: 'In progress', tone: 'accent' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }] },
                  { t: 'row', children: [{ t: 'badge', label: 'Review', tone: 'inverse' }] },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Done' },
                  { t: 'row', children: [{ t: 'badge', label: 'Ready to ship', tone: 'inverse' }] },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Closed' },
                  { t: 'row', children: [{ t: 'badge', label: 'Complete', tone: 'inverse' }] },
                ] },
                { t: 'divider' },
                { t: 'button', label: 'Mark complete', variant: 'ghost' },
              ] },
            ] },
          ],
        },
        anatomy: ['Container', 'Status menu', 'Colour tone', 'Label'],
        do: [
          'Group custom statuses so reports know what counts as done',
          'Offer a one-click way to move to the next status',
          'Make the status list searchable when lists have many statuses',
        ],
        dont: [
          'Let each list invent colours that clash with group meaning',
          'Hide the Closed status from the picker entirely',
          'Make the coloured status the only cue for progress',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34958607300887-Use-statuses-on-tasks',
      },
      {
        id: 'clickup-status-pill',
        source: 'clickup',
        variation: 'Bold / solid',
        name: 'Solid status pill',
        summary: 'ClickUp: statuses render as small uppercase pills filled with each status’s own colour, with white text, in list rows and group headers.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 0, w: '560px', frame: 'card', subject: true, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', children: [
              { t: 'row', gap: 0, note: 'Status icon', children: [{ t: 'icon', size: 'sm' }] },
              { t: 'text', w: 40, size: 'sm', label: 'Update pricing page' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, note: 'Container', children: [{ t: 'badge', label: 'IN PROGRESS', tone: 'accent' }] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 2, pad: 1, align: 'center', children: [
              { t: 'icon', size: 'sm' },
              { t: 'text', w: 40, size: 'sm', label: 'Q3 launch checklist' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, note: 'Label', children: [{ t: 'badge', label: 'TO DO', tone: 'muted' }] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 2, pad: 1, align: 'center', children: [
              { t: 'icon', size: 'sm' },
              { t: 'text', w: 40, size: 'sm', label: 'Refresh onboarding emails' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, note: 'Colour tone', children: [{ t: 'badge', label: 'REVIEW', tone: 'inverse' }] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 2, pad: 1, align: 'center', children: [
              { t: 'icon', size: 'sm' },
              { t: 'text', w: 40, size: 'sm', tone: 'muted', label: 'Book venue for offsite' },
              { t: 'spacer', grow: true },
              { t: 'badge', label: 'COMPLETE', tone: 'accent' },
              { t: 'avatar', size: 'sm' },
            ] },
          ],
        },
        anatomy: ['Label', 'Colour tone', 'Container', 'Status icon'],
        do: [
          'Keep each status’s colour the same in every view',
          'Write status names as short uppercase words',
          'Pair the pill with a status icon on the row',
        ],
        dont: [
          'Pick status colours too pale for white text',
          'Give open and closed statuses the same colour',
          'Let long custom status names wrap inside the pill',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34958607300887-Use-statuses-on-tasks',
      },
    ],
  },

  // ───────────────────────────── avatar-group ─────────────────────────────
  {
    slug: 'avatar-group',
    name: 'Avatar group',
    category: 'data-display',
    level: 'component',
    domains: ['saas', 'project-management', 'enterprise', 'consumer', 'dev-tools', 'crm'],
    composedOf: [],
    aliases: ['avatar stack', 'facepile', 'people stack', 'member list', 'assignees', 'collaborators'],
    names: [
      { source: 'primer', name: 'AvatarStack', url: 'https://primer.style/product/components/avatar-stack/' },
      { source: 'atlassian', name: 'Avatar group', url: 'https://atlassian.design/components/avatar-group/examples' },
      { source: 'ant', name: 'Avatar', url: 'https://ant.design/components/avatar' },
      { source: 'asana', name: 'Collaborators', url: 'https://help.asana.com/s/article/collaborating-in-asana' },
    ],
    description: 'A row of small, often overlapping profile pictures, with "+N" for the rest.',
    beginner: {
      what: 'A compact row of small round profile pictures showing who is involved. When there are too many, the rest show as "+5".',
      analogy: 'Like faces peeking over each other in a group photo.',
      parts: [
        { name: 'Avatar', what: 'A small circle with a person\'s photo or initials.' },
        { name: 'Overlap', what: 'Each avatar slightly covers the previous one to save space.' },
        { name: 'Overflow count', what: 'A "+N" circle standing in for people not shown.' },
        { name: 'Name tooltip', what: 'The person\'s name, shown on hover or focus.' },
        { name: 'People list', what: 'A popover listing everyone, opened from the overflow count.' },
        { name: 'Presence dot', what: 'An optional dot or cursor showing someone is here now.' },
      ],
    },
    variations: [
      { name: 'Stacked facepile', what: 'Overlapping avatars with a +N overflow.', bestFor: 'Assignees and members, tight spaces' },
      { name: 'Live presence', what: 'Avatars of people here now, tied to their cursors.', bestFor: 'Real-time collaborative editors' },
      { name: 'Spaced list', what: 'Separate avatars for a few people, often with add and leave actions.', bestFor: 'Task and record detail pages' },
    ],
    useWhen: [
      'Show that several people are attached without listing names',
      'Fit people into a table cell or card footer',
      'Help people coordinate by showing who is here now',
    ],
    avoidWhen: [
      'Show names when they matter more than faces',
      'Use a single avatar with a name for one person',
      'Hide faces the viewer is not allowed to see',
    ],
    a11y: [
      'Name the group, e.g. "Maya Chen, Leo Park and 3 others"',
      'Give each avatar alt text with the person\'s name',
      'Make +N a keyboard-reachable button that opens the list',
      'Show tooltips on focus too; back presence colour with text',
    ],
    uiSdk: ['avatar', 'tooltip', 'popover', 'hover-card', 'button'],
    related: ['assignee-picker', 'presence', 'kanban-card', 'data-table', 'invite-members'],
    rules: ['information-density', 'proximity', 'recognition-over-recall', 'millers-law', 'target-size', 'pragnanz'],
    variants: [
      {
        id: 'ant-avatar-group',
        source: 'ant',
        variation: 'Stacked facepile',
        name: 'Avatar.Group',
        summary: 'Ant Design Avatar.Group: max.count caps visible avatars, the rest collapse into +N with a hover popover; size and circle or square shape apply to all.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 2, subject: true, children: [
            { t: 'row', gap: 0, align: 'center', note: 'Overlap', children: [
              { t: 'avatar', size: 'md' }, { t: 'avatar', size: 'md' }, { t: 'avatar', size: 'md' }, { t: 'avatar', size: 'md' },
              { t: 'stack', note: 'Overflow count', children: [ { t: 'badge', label: '+5' } ] },
            ] },
            { t: 'row', gap: 1, align: 'center', note: 'Avatar', children: [
              { t: 'text', w: 30, size: 'xs', label: 'Small · square', tone: 'muted' },
              { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'badge', label: '+2' },
            ] },
            { t: 'overlay', place: 'bottom-left', scrim: false, size: 'floating', note: 'People list', children: [
              { t: 'stack', gap: 1, pad: 2, note: 'Popover anchored to +5; opens on hover by default', children: [
                { t: 'row', gap: 1, children: [ { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' } ] },
              ] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Name tooltip', children: [
              { t: 'stack', pad: 1, note: 'Tooltip anchored to the hovered avatar', children: [ { t: 'text', w: 60, size: 'xs', label: 'Maya Chen' } ] },
            ] },
          ],
        },
        anatomy: ['Overlap', 'Overflow count', 'People list', 'Name tooltip', 'Avatar'],
        do: [
          'Cap visible avatars and put the rest behind +N',
          'Open the hidden people in a popover from +N',
          'Set size and shape once on the group',
        ],
        dont: [
          'Mix circle and square avatars in one group',
          'Let the group grow to fill the row',
          'Make the +N popover hover-only for keyboard users',
        ],
        sourceUrl: 'https://ant.design/components/avatar',
      },
      {
        id: 'primer-avatar-stack',
        source: 'primer',
        variation: 'Stacked facepile',
        name: 'AvatarStack',
        summary: 'Primer AvatarStack: 2–4 overlapping avatars that spread apart on hover; cascade adds overlap from the third, and it can right-align.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 3, pad: 2, subject: true, children: [
            { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 1, children: [
              { t: 'badge', label: 'Open', tone: 'accent' },
              { t: 'text', w: 50, size: 'sm', label: 'Flaky test in checkout-service' },
              { t: 'row', gap: 0, note: 'Overlap', children: [ { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' } ] },
            ] },
            { t: 'stack', gap: 1, note: 'Spread on hover', children: [
              { t: 'text', w: 40, size: 'xs', label: 'Spread on hover', tone: 'muted' },
              { t: 'row', gap: 1, note: 'Avatar', children: [ { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' } ] },
            ] },
          ],
        },
        anatomy: ['Overlap', 'Spread on hover', 'Avatar'],
        do: [
          'Use it only when space is limited',
          'Give each avatar alt text with the person\'s name',
          'Right-align stacks that sit at the end of a row',
        ],
        dont: [
          'Stack four or fewer avatars when they fit side by side',
          'Put more than four avatars in one stack',
          'Disable the hover expand without another way to see faces',
        ],
        sourceUrl: 'https://primer.style/product/components/avatar-stack/',
      },
      {
        id: 'figma-multiplayer-avatars',
        source: 'figma',
        variation: 'Live presence',
        name: 'Multiplayer avatars',
        summary: 'Figma: avatars of people in the file sit in the toolbar; clicking one follows their view, and your own avatar opens Spotlight me.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', pad: 1, frame: 'bar', note: 'Toolbar', children: [
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Move', variant: 'icon' }, { t: 'button', label: 'Frame', variant: 'icon' }, { t: 'button', label: 'Pen', variant: 'icon' } ] },
              { t: 'text', w: 20, size: 'sm', label: 'Checkout redesign' },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', gap: 0, note: 'Overlap', children: [ { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' } ] },
                { t: 'stack', note: 'Overflow count', children: [ { t: 'badge', label: '+4' } ] },
                { t: 'button', label: 'Share', variant: 'primary' },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Canvas', children: [
              { t: 'row', gap: 3, children: [ { t: 'image', ratio: '9/16', w: '22%' }, { t: 'image', ratio: '9/16', w: '22%' }, { t: 'image', ratio: '9/16', w: '22%' } ] },
              { t: 'row', gap: 1, align: 'center', note: 'Presence dot', children: [ { t: 'icon', size: 'sm' }, { t: 'chip', label: 'Leo Park' } ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Multiplayer tools', children: [
              { t: 'stack', gap: 1, pad: 2, note: 'Dropdown anchored to your toolbar avatar', children: [
                { t: 'text', w: 40, size: 'sm', label: 'You (Maya Chen)' },
                { t: 'button', label: 'Spotlight me', variant: 'secondary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Toolbar', 'Overlap', 'Overflow count', 'Canvas', 'Presence dot', 'Multiplayer tools'],
        do: [
          'Match each avatar ring to that person\'s cursor colour',
          'Follow a person\'s view with one click on their avatar',
          'Let presenters invite everyone to follow them',
        ],
        dont: [
          'Show avatars of people who left the file',
          'Trap followers; any click or scroll should release them',
          'Use colour alone to link avatars and cursors; show names',
        ],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360040322673-Present-to-collaborators-using-spotlight',
      },
      {
        id: 'asana-task-collaborators',
        source: 'asana',
        variation: 'Spaced list',
        name: 'Task collaborators',
        summary: 'Asana: the task pane footer lists collaborators as separate avatars with a + button; the bell at bottom right offers Leave task.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', justify: 'between', align: 'center', children: [
              { t: 'button', label: '✓ Mark complete', variant: 'secondary' },
              { t: 'button', label: '⋯', variant: 'icon' },
            ] },
            { t: 'text', w: 60, size: 'lg', label: 'Finalize Q1 launch brief' },
            { t: 'grid', cols: '120px 1fr', gap: 2, children: [
              { t: 'text', w: 80, size: 'sm', label: 'Assignee', tone: 'muted' }, { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Maya Chen' } ] },
              { t: 'text', w: 80, size: 'sm', label: 'Due date', tone: 'muted' }, { t: 'text', w: 30, size: 'sm', label: 'Jan 14' },
              { t: 'text', w: 80, size: 'sm', label: 'Projects', tone: 'muted' }, { t: 'chip', label: 'Launch plan' },
            ] },
            { t: 'text', lines: 3 },
            { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
            { t: 'stack', gap: 1, pad: 2, frame: 'bar', subject: true, children: [
              { t: 'input', placeholder: 'Add a comment', multiline: true },
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'row', gap: 1, align: 'center', note: 'Avatar', children: [
                  { t: 'text', w: 30, size: 'xs', label: 'Collaborators', tone: 'muted' },
                  { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' },
                  { t: 'button', label: '+', variant: 'icon' },
                ] },
                { t: 'stack', note: 'Bell menu: Leave task', children: [ { t: 'button', label: 'Notifications', variant: 'icon' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Avatar'],
        do: [
          'Place collaborators near the comment box they get notified by',
          'Let anyone remove a collaborator from the avatar itself',
          'Offer a Leave task action for people who want fewer notifications',
        ],
        dont: [
          'Overlap avatars when only a few people are listed',
          'Remove the last collaborator of a private task without warning',
          'Add collaborators silently without telling them',
        ],
        sourceUrl: 'https://help.asana.com/s/article/understanding-tasks',
      },
    ],
  },

]
