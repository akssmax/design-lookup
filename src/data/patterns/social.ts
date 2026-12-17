import type { Pattern } from '#/lib/types'

export const socialPatterns: Pattern[] = [
  // ───────────────────────────── comments-mentions ─────────────────────────────
  {
    slug: 'comments-mentions',
    name: 'Comments and mentions',
    category: 'social',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'crm'],
    composedOf: ['mentions-autocomplete', 'notifications-inbox'],
    aliases: ['comment thread', '@mention', 'discussion', 'replies', 'annotations', 'review comments'],
    names: [
      { source: 'atlassian', name: 'Comment', url: 'https://atlassian.design/components/comment/examples' },
    ],
    description: 'Threaded conversation attached to work, with @mentions that notify people.',
    beginner: {
      what: 'A conversation next to the thing being discussed. Typing @ and a name pings that person.',
      analogy: 'Like sticky notes on a shared document, addressed to someone.',
      parts: [
        { name: 'Comment composer', what: 'The box where you write a comment or reply.' },
        { name: 'Mention picker', what: 'A list that pops up when you type @.' },
        { name: 'Comment item', what: 'One message: avatar, name, time and text.' },
        { name: 'Thread replies', what: 'Answers grouped under the comment they reply to.' },
        { name: 'Reactions', what: 'Small emoji counts instead of "+1" replies.' },
        { name: 'Resolve control', what: 'Marks the discussion finished and tucks it away.' },
      ],
    },
    variations: [
      { name: 'Inline thread under item', what: 'Comments run as a list at the bottom of a record.', bestFor: 'Issues, tickets, CRM records' },
      { name: 'Anchored margin comments', what: 'Comments pin to text or a canvas spot and list in a margin.', bestFor: 'Documents and design files' },
      { name: 'Code review thread', what: 'Comments attach to diff lines and resolve one by one.', bestFor: 'Code and change review' },
    ],
    useWhen: [
      'Keep decisions about an item with the item',
      'Pull a specific colleague into a discussion',
      'Track feedback until it is resolved',
    ],
    avoidWhen: [
      'Use chat when fast back-and-forth is the main job',
      'Skip comments on public items you cannot moderate',
      'Avoid comments where an approval step is needed',
    ],
    a11y: [
      'Build the mention picker as a combobox with arrow-key navigation',
      'Mark each comment as an article with author and time',
      'Label reaction toggles with emoji name, count and your state',
      'Show the submit shortcut, such as Cmd+Enter, near the button',
    ],
    uiSdk: ['textarea', 'autocomplete', 'avatar', 'button', 'toggle', 'menu', 'popover'],
    related: ['activity-feed', 'notifications-inbox', 'presence', 'mentions-autocomplete', 'rich-text-editor'],
    rules: ['proximity', 'keyboard-first', 'feedback-and-system-status', 'optimistic-ui', 'undo-over-confirm', 'mental-model'],
    variants: [
      {
        id: 'linear-issue-comments',
        source: 'linear',
        variation: 'Inline thread under item',
        name: 'Issue comments and threads',
        summary: 'Linear: "Leave a comment…" sits under the issue; Cmd+Enter posts, replies form threads, and the root message menu resolves them.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', grow: true, gap: 2, pad: 3, subject: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'ENG-1482', w: 15 },
              { t: 'text', size: 'xl', label: 'Retry failed webhooks with backoff', w: 60 },
              { t: 'text', size: 'sm', lines: 3, label: 'Webhook deliveries that fail with a 5xx should retry up to five times with exponential backoff.' },
              { t: 'divider' },
              { t: 'text', size: 'sm', label: 'Activity', w: 15 },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Comment item', children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Ana Ruiz · 2h ago', w: 30 }, { t: 'spacer', grow: true }, { t: 'button', label: '⋯', variant: 'icon' } ] },
                { t: 'text', size: 'sm', lines: 2, label: 'Should the retry window respect the customer timeout setting?' },
                { t: 'row', gap: 1, note: 'Reactions', children: [ { t: 'chip', label: '👍 3' }, { t: 'chip', label: '👀 1' } ] },
                { t: 'stack', gap: 1, pad: 1, frame: 'panel', note: 'Thread replies', children: [
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Tom Becker: Yes, cap at the configured timeout.', w: 80 } ] },
                  { t: 'row', note: 'Resolve control', children: [ { t: 'badge', label: 'Resolved by Ana', tone: 'muted' } ] },
                ] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Comment composer', children: [
                { t: 'input', placeholder: 'Leave a comment…', multiline: true },
                { t: 'row', justify: 'between', children: [ { t: 'button', label: '📎', variant: 'icon' }, { t: 'button', label: 'Comment', variant: 'primary' } ] },
              ] },
            ] },
            { t: 'stack', w: '240px', gap: 1, pad: 2, frame: 'panel', note: 'issue properties', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Status: In Progress', w: 80 },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Assignee: Tom Becker', w: 80 },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Priority: High', w: 60 },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Reactions', 'Thread replies', 'Resolve control', 'Comment composer'],
        do: ['Keep unsent comments as drafts', 'Resolve from a specific reply to highlight the answer', 'Let people react on comments and the description'],
        dont: ['Post on Enter alone in a multi-line box', 'Hide resolved threads with no way back', 'Mix system history into the comment thread'],
        sourceUrl: 'https://linear.app/docs/comment-on-issues',
      },
      {
        id: 'atlassian-comment',
        source: 'atlassian',
        variation: 'Inline thread under item',
        name: 'Comment',
        summary: 'Atlassian: avatar, author, author badge, time, Edited and restriction label, then Reply, Edit and Like actions; nests replies; shows saving and highlighted states.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '560px', subject: true, children: [
            { t: 'row', gap: 2, note: 'Comment item', children: [
              { t: 'avatar', size: 'md' },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', gap: 1, align: 'center', wrap: true, children: [
                  { t: 'text', size: 'sm', label: 'Priya Raman', w: 20 },
                  { t: 'badge', label: 'author', tone: 'muted' },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 14, 2027 · Edited', w: 25 },
                  { t: 'badge', label: 'Restricted to Admins Only', tone: 'muted' },
                ] },
                { t: 'text', size: 'sm', lines: 2, label: 'Moving the cut-over to Friday so finance can close the month first.' },
                { t: 'row', gap: 1, note: 'Reactions', children: [
                  { t: 'button', label: 'Reply', variant: 'link' },
                  { t: 'button', label: 'Edit', variant: 'link' },
                  { t: 'button', label: 'Like', variant: 'link' },
                ] },
              ] },
            ] },
            { t: 'row', gap: 2, pad: 1, note: 'Thread replies', children: [
              { t: 'spacer', h: '1px' },
              { t: 'avatar', size: 'sm' },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'text', size: 'sm', label: 'Jon Smith · Mar 14, 2027', w: 40 },
                { t: 'text', size: 'sm', label: 'Works for us. I will update the runbook.', w: 70 },
              ] },
            ] },
            { t: 'row', gap: 2, pad: 1, frame: 'panel', note: 'saving state until the server confirms', children: [
              { t: 'avatar', size: 'sm' },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Saving…', w: 20 },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Reactions', 'Thread replies'],
        do: ['Show "Edited" when a comment changed', 'Label who can see a restricted comment', 'Show a saving state until the server confirms'],
        dont: ['Nest replies so deep that text gets narrow', 'Rely on colour alone for highlighted comments', 'Drop the timestamp to save space'],
        sourceUrl: 'https://atlassian.design/components/comment/examples',
      },
      {
        id: 'clickup-chat-composer',
        source: 'clickup',
        variation: 'Inline thread under item',
        name: 'Channel composer with modes',
        summary: 'ClickUp: Message, Post and Ask tabs sit above the Channel composer; the toolbar adds AI, mentions, Clips and tasks; posts need a type.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 2, frame: 'bar', align: 'center', children: [
              { t: 'text', size: 'md', w: 20, label: '# launch-team' },
              { t: 'tabs', items: ['Channel', 'Overview', 'List'], active: 0, style: 'underline' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'stack', gap: 1, note: 'Comment item', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 30, label: 'Ana · 10:42' }] },
                { t: 'text', size: 'sm', lines: 2, label: 'Pricing page copy is ready. @Ben can you check the plan table before Thursday?' },
                { t: 'row', gap: 1, note: 'Reactions', children: [{ t: 'chip', label: '👍 2' }, { t: 'chip', label: '👀 1' }] },
                { t: 'row', note: 'Thread replies', children: [{ t: 'button', label: '3 replies · last 5m ago', variant: 'link' }] },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Sam · Moved the launch review to 3 pm.' }] },
              { t: 'spacer', grow: true },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Comment composer', children: [
                { t: 'tabs', items: ['Message', 'Post', 'Ask'], active: 0, style: 'pill' },
                { t: 'input', placeholder: "Write to #launch-team, press 'space' for AI, '/' for commands", multiline: true },
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'button', label: '+', variant: 'icon' },
                  { t: 'button', label: 'AI', variant: 'ghost' },
                  { t: 'button', label: '☺', variant: 'icon' },
                  { t: 'button', label: '@', variant: 'icon' },
                  { t: 'button', label: '🎙', variant: 'icon' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Send ▾', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Reactions', 'Thread replies', 'Comment composer'],
        do: [
          'Put the message type switch right above the text box',
          'Name the AI and slash shortcuts in the placeholder',
          'Keep replies in threads so the channel stays scannable',
        ],
        dont: [
          'Hide Post types until after the message is sent',
          'Crowd the toolbar; tuck rare inserts behind +',
          'Send on Enter while a mention list is open',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/30092277071511-Message-a-Channel',
      },
      {
        id: 'figma-canvas-comments',
        source: 'figma',
        variation: 'Anchored margin comments',
        name: 'Canvas comment pins',
        summary: 'Figma: comments pin to canvas points or regions and cluster when zoomed out; comment mode (C) lists them in the right sidebar.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', grow: true, pad: 3, frame: 'panel', note: 'canvas', children: [
              { t: 'row', gap: 4, children: [
                { t: 'image', ratio: '9/16', w: '160px' },
                { t: 'image', ratio: '9/16', w: '160px' },
              ] },
              { t: 'row', gap: 1, note: 'pin on the canvas; hover previews', children: [ { t: 'avatar', size: 'sm' }, { t: 'badge', label: '3', tone: 'accent' } ] },
            ] },
            { t: 'stack', w: '260px', gap: 1, pad: 2, frame: 'panel', note: 'right sidebar in comment mode', children: [
              { t: 'row', justify: 'between', children: [ { t: 'input', placeholder: 'Search', icon: 'search', grow: true }, { t: 'button', label: '⚙', variant: 'icon' } ] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Sort by unread · Only your threads', w: 80 },
              { t: 'list', rows: 6, leading: 'avatar', lines: 2 },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'thread opens beside its pin on the canvas', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '280px', note: 'Comment item', subject: true, children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', size: 'sm', label: 'Mei Chen · 1h', w: 40 }, { t: 'row', note: 'Resolve control', children: [ { t: 'button', label: '✓', variant: 'icon' } ] } ] },
                { t: 'text', size: 'sm', label: '@Leo can the CTA move above the fold?', w: 90 },
                { t: 'row', note: 'Thread replies', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Leo Park: Trying it now.', w: 60 } ] },
                { t: 'row', note: 'Comment composer', children: [ { t: 'input', placeholder: 'Reply', grow: true } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Resolve control', 'Thread replies', 'Comment composer'],
        do: ['Cluster nearby pins when zoomed out', 'Show the page for each comment in the list', 'Let people hide pins with a shortcut'],
        dont: ['Allow edits to objects while in comment mode', 'Delete threads without warning that replies go too', 'Hide resolved comments with no filter to show them'],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360041547593-View-and-manage-comments',
      },
      {
        id: 'notion-inline-comments',
        source: 'notion',
        variation: 'Anchored margin comments',
        name: 'Inline and page discussions',
        summary: 'Notion: inline comments sit right of the text they belong to; page-level discussions open at the top; replies go one level deep.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', grow: true, gap: 2, children: [
              { t: 'row', note: 'page discussion at the top', children: [ { t: 'button', label: 'Add comment', variant: 'ghost' } ] },
              { t: 'text', size: 'xl', label: 'Q3 launch plan', w: 40 },
              { t: 'text', size: 'sm', lines: 3, label: 'We ship the new onboarding to all workspaces on 12 September, after a two-week beta.' },
              { t: 'row', gap: 1, frame: 'panel', pad: 1, note: 'highlighted text with a comment', children: [ { t: 'text', size: 'sm', label: 'Beta starts 29 August with 40 customers.', w: 80 } ] },
              { t: 'text', size: 'sm', lines: 2, label: 'Support gets a briefing deck the week before launch.' },
            ] },
            { t: 'stack', w: '280px', gap: 2, note: 'comments shown to the right of the text', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Comment item', children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Sara Kim · 3h', w: 50 }, { t: 'spacer', grow: true }, { t: 'row', note: 'Resolve control', children: [ { t: 'button', label: '✓', variant: 'icon' } ] } ] },
                { t: 'text', size: 'sm', label: '@Omar is 40 enough for the beta?', w: 90 },
                { t: 'row', note: 'Thread replies', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Omar Farouk: Let us go to 60.', w: 70 } ] },
                { t: 'row', note: 'Reactions', children: [ { t: 'chip', label: '👍 2' } ] },
                { t: 'row', note: 'Comment composer', children: [ { t: 'input', placeholder: 'Reply…', grow: true } ] },
              ] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'anchored below the @ typed in the reply field', children: [
              { t: 'row', w: '260px', frame: 'card', note: 'Mention picker', children: [ { t: 'list', rows: 3, leading: 'avatar' } ] },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Resolve control', 'Thread replies', 'Reactions', 'Comment composer', 'Mention picker'],
        do: ['Resolve one thread without closing the others', 'Offer a side panel listing every discussion', 'Offer Cmd+Shift+M to comment on the selection'],
        dont: ['Allow one comment across several blocks', 'Nest replies more than one level deep', 'Reopen every thread when one is reopened'],
        sourceUrl: 'https://www.notion.com/help/comments-mentions-and-reminders',
      },
      {
        id: 'github-review-comments',
        source: 'github',
        variation: 'Code review thread',
        name: 'Pull request line comments',
        summary: 'GitHub: in Files changed, comment on a line or range, add a suggestion, then Add single comment or Start a review.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'tabs', items: ['Conversation', 'Commits 4', 'Checks 3', 'Files changed 6'], active: 3, style: 'underline' },
            { t: 'row', justify: 'between', align: 'center', children: [ { t: 'button', label: 'Conversations ▾', variant: 'secondary' }, { t: 'button', label: 'Finish your review', variant: 'primary' } ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'diff: src/retry.ts', subject: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', label: '@@ -40,6 +40,9 @@ export function scheduleRetry', w: 70 },
              { t: 'text', size: 'xs', label: '+ const delay = base * 2 ** attempt', w: 60 },
              { t: 'stack', gap: 1, pad: 2, frame: 'panel', note: 'Comment item', children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'kmorgan commented on lines +41 to +43', w: 60 } ] },
                { t: 'text', size: 'sm', label: 'Add jitter so retries do not stampede.', w: 70 },
                { t: 'row', note: 'Thread replies', children: [ { t: 'text', size: 'xs', tone: 'muted', label: '1 reply from dlee', w: 30 } ] },
                { t: 'row', note: 'Resolve control', children: [ { t: 'button', label: 'Resolve conversation', variant: 'secondary' } ] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Comment composer', children: [
                { t: 'input', placeholder: 'Leave a comment', multiline: true },
                { t: 'row', gap: 1, justify: 'end', children: [ { t: 'button', label: 'Add single comment', variant: 'secondary' }, { t: 'button', label: 'Start a review', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Comment item', 'Thread replies', 'Resolve control', 'Comment composer'],
        do: ['Batch comments in a review to send one notification', 'Offer suggested changes the author can apply', 'List unresolved, resolved and outdated conversations'],
        dont: ['Notify watchers for every single comment in a review', 'Let resolved threads stay expanded', 'Lose comments when the diff changes; mark them outdated'],
        sourceUrl: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/commenting-on-a-pull-request',
      },
    ],
  },

  // ───────────────────────────── activity-feed ─────────────────────────────
  {
    slug: 'activity-feed',
    name: 'Activity feed',
    category: 'social',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'project-management', 'crm', 'dev-tools'],
    composedOf: ['avatar-group', 'filters'],
    aliases: ['activity stream', 'timeline', 'history', 'recent activity', 'activity log', 'news feed'],
    names: [
      { source: 'primer', name: 'Timeline', url: 'https://primer.style/product/components/timeline/' },
      { source: 'ant', name: 'Timeline', url: 'https://ant.design/components/timeline' },
      { source: 'salesforce', name: 'Activity Timeline', url: 'https://v1.lightningdesignsystem.com/components/activity-timeline/' },
    ],
    description: 'A time-ordered stream of who did what, so others can catch up.',
    beginner: {
      what: 'A running list of "who did what, when", newest first, so you can catch up without asking.',
      analogy: 'Like the visitor logbook at a reception desk.',
      parts: [
        { name: 'Event row', what: 'One line describing one thing that happened.' },
        { name: 'Actor avatar', what: 'The picture of the person or system that did it.' },
        { name: 'Timestamp', what: 'When it happened, with the exact time on hover.' },
        { name: 'Date group header', what: 'A label such as "Today" that splits the list.' },
        { name: 'Activity filter', what: 'Controls to show only some kinds of events.' },
        { name: 'Grouped events', what: 'Similar events folded into one line or section.' },
      ],
    },
    variations: [
      { name: 'Record timeline', what: 'A vertical timeline on one record showing everything that touched it.', bestFor: 'CRM records, issues, orders' },
      { name: 'Workspace feed', what: 'A feed across many items or projects, often on a home page.', bestFor: 'Catching up across a team' },
      { name: 'Compact history list', what: 'A dense list of field changes with old and new values.', bestFor: 'Admins who need exact changes' },
    ],
    useWhen: [
      'Show changes when many people and automations edit items',
      'Help people catch up after time away',
      'Show record history without opening an audit tool',
    ],
    avoidWhen: [
      'Use an audit log for tamper-proof compliance records',
      'Group or filter when events would flood the feed',
      'Skip it for single-user items with no history',
    ],
    a11y: [
      'Use a list or feed role; make date headers real headings',
      'Use the time element with the full date available',
      'Offer a "3 new updates" button instead of inserting under readers',
      'Give event-type icons text equivalents',
    ],
    uiSdk: ['timeline', 'avatar', 'tabs', 'select', 'collapsible', 'tooltip', 'button'],
    related: ['audit-log', 'comments-mentions', 'notifications-inbox', 'timeline-activity', 'record-page'],
    rules: ['information-density', 'similarity', 'progressive-disclosure', 'feedback-and-system-status', 'realistic-sample-content', 'closure'],
    variants: [
      {
        id: 'salesforce-activity-timeline',
        source: 'salesforce',
        variation: 'Record timeline',
        name: 'Activity timeline',
        summary: 'Salesforce: a composer for calls, tasks, events and email above Upcoming & Overdue, then past activity grouped by month, with filters and Expand All.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Activity tab on an opportunity record', subject: true, children: [
            { t: 'tabs', items: ['Log a Call', 'New Task', 'New Event', 'Email'], active: 0 },
            { t: 'input', placeholder: 'Recap your call…', multiline: true },
            { t: 'row', justify: 'between', align: 'center', note: 'Activity filter', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Filters: All time · All activities · All types', w: 60 },
              { t: 'row', gap: 1, children: [ { t: 'button', label: '⚙', variant: 'icon' }, { t: 'button', label: 'Refresh', variant: 'ghost' }, { t: 'button', label: 'Expand All', variant: 'link' } ] },
            ] },
            { t: 'row', note: 'Date group header', children: [ { t: 'text', size: 'sm', label: 'Upcoming & Overdue', w: 40 } ] },
            { t: 'row', gap: 1, align: 'center', note: 'Event row', children: [ { t: 'icon' }, { t: 'text', size: 'sm', label: 'Task: Send revised quote to Globex', w: 55 }, { t: 'spacer', grow: true }, { t: 'badge', label: 'Overdue · Mar 3', tone: 'inverse' } ] },
            { t: 'text', size: 'sm', label: 'March 2027', w: 25 },
            { t: 'stack', gap: 1, note: 'Grouped events', children: [
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon' }, { t: 'text', size: 'sm', label: 'Call logged: Pricing walkthrough', w: 50 }, { t: 'spacer', grow: true }, { t: 'row', note: 'Timestamp', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Mar 2', w: 100 } ] } ] },
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'row', note: 'Actor avatar', children: [ { t: 'avatar', size: 'sm' } ] }, { t: 'text', size: 'sm', label: 'Email: Contract draft v2 sent by Dana Lee', w: 60 } ] },
            ] },
          ],
        },
        anatomy: ['Activity filter', 'Date group header', 'Event row', 'Grouped events', 'Timestamp', 'Actor avatar'],
        do: ['Keep overdue items pinned at the top', 'Filter by date range and activity type', 'Let people expand all items at once'],
        dont: ['Hide overdue tasks behind the date filter', 'Load years of activity in one request', 'Separate logging actions from the timeline'],
        sourceUrl: 'https://help.salesforce.com/s/articleView?language=en_US&id=sales.activity_timeline_parent.htm&type=5',
      },
      {
        id: 'primer-timeline',
        source: 'primer',
        variation: 'Record timeline',
        name: 'Timeline',
        summary: 'Primer: items join along a vertical line with coloured badges, avatars and bodies; condensed items shrink minor events; Timeline.Break separates sections.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '560px', note: 'vertical line connects badges', subject: true, children: [
            { t: 'row', gap: 2, note: 'Event row', children: [
              { t: 'badge', label: '●', tone: 'accent' },
              { t: 'row', note: 'Actor avatar', children: [ { t: 'avatar', size: 'sm' } ] },
              { t: 'text', size: 'sm', label: 'monalisa opened this pull request', w: 60 },
              { t: 'row', note: 'Timestamp', children: [ { t: 'text', size: 'xs', tone: 'muted', label: '3 days ago', w: 100 } ] },
            ] },
            { t: 'stack', gap: 1, note: 'Grouped events', children: [
              { t: 'row', gap: 2, children: [ { t: 'badge', label: '·', tone: 'muted' }, { t: 'text', size: 'xs', tone: 'muted', label: 'hubot added the bug label', w: 60 } ] },
              { t: 'row', gap: 2, children: [ { t: 'badge', label: '·', tone: 'muted' }, { t: 'text', size: 'xs', tone: 'muted', label: 'octocat requested a review from dlee', w: 70 } ] },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 2, children: [ { t: 'badge', label: '✓', tone: 'accent' }, { t: 'text', size: 'sm', label: 'dlee approved these changes', w: 50 } ] },
            { t: 'row', gap: 2, children: [ { t: 'badge', label: '⑂', tone: 'inverse' }, { t: 'text', size: 'sm', label: 'monalisa merged commit 4f2a9c1 into main', w: 70 } ] },
          ],
        },
        anatomy: ['Event row', 'Actor avatar', 'Timestamp', 'Grouped events'],
        do: ['Condense minor events like label changes', 'Use badge colours that match state meaning', 'Clip the line above the first item'],
        dont: ['Rely on the decorative break to convey meaning', 'Use badge colour as the only state signal', 'Give every minor event a full-size row'],
        sourceUrl: 'https://primer.style/product/components/timeline/',
      },
      {
        id: 'github-dashboard-feed',
        source: 'github',
        variation: 'Workspace feed',
        name: 'Personal dashboard feeds',
        summary: 'GitHub: the dashboard has Following and For you feeds, with recent activity and top repositories in a side column.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, children: [
            { t: 'stack', w: '24%', gap: 1, frame: 'panel', pad: 2, note: 'Top repositories', children: [
              { t: 'input', placeholder: 'Find a repository…', icon: 'search' },
              { t: 'list', rows: 6, leading: 'avatar' },
            ] },
            { t: 'stack', grow: true, gap: 2, subject: true, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Recent activity: up to 4 updates from the last two weeks', children: [
                { t: 'list', rows: 3, leading: 'icon', trailing: 'badge' },
              ] },
              { t: 'row', note: 'Activity filter', children: [ { t: 'tabs', items: ['Following', 'For you'], active: 0, style: 'underline' } ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Event row', children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'row', note: 'Actor avatar', children: [ { t: 'avatar', size: 'sm' } ] }, { t: 'text', size: 'sm', label: 'octocat starred vercel/turborepo', w: 60 }, { t: 'spacer', grow: true }, { t: 'row', note: 'Timestamp', children: [ { t: 'text', size: 'xs', tone: 'muted', label: '2h', w: 100 } ] } ] },
                { t: 'image', ratio: '6/1' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'text', size: 'sm', label: 'dlee published release v4.2.0 of acme/cli', w: 70 },
                { t: 'text', size: 'xs', tone: 'muted', lines: 2, label: 'Adds retry flags and fixes the Windows path bug.' },
              ] },
            ] },
          ],
        },
        anatomy: ['Activity filter', 'Event row', 'Actor avatar', 'Timestamp'],
        do: ['Split followed activity from recommendations', 'Show a short recent-activity block above the feed', 'Show richer cards for releases and new repositories'],
        dont: ['Mix recommendations into the Following feed', 'Show stale items in recent activity', 'Let feed cards grow into full pages'],
        sourceUrl: 'https://docs.github.com/en/enterprise-server@3.21/account-and-profile/reference/personal-dashboard',
      },
      {
        id: 'jira-activity-history',
        source: 'jira',
        variation: 'Compact history list',
        name: 'Work item Activity › History',
        summary: 'Jira: the work item Activity section filters All, Comments, History or Work log; History lists field edits and workflow moves.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Activity section below the work item description', subject: true, children: [
            { t: 'text', size: 'md', label: 'Activity', w: 20 },
            { t: 'row', note: 'Activity filter', children: [ { t: 'tabs', items: ['All', 'Comments', 'History', 'Work log'], active: 2, style: 'pill' } ] },
            { t: 'stack', gap: 1, note: 'Event row', children: [
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'row', note: 'Actor avatar', children: [ { t: 'avatar', size: 'sm' } ] }, { t: 'text', size: 'sm', label: 'Ravi Shah changed the Status', w: 40 }, { t: 'row', note: 'Timestamp', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'March 14, 2027 at 10:42 AM', w: 100 } ] } ] },
              { t: 'row', gap: 1, children: [ { t: 'badge', label: 'IN PROGRESS', tone: 'muted' }, { t: 'text', size: 'xs', label: '→', w: 5 }, { t: 'badge', label: 'IN REVIEW', tone: 'accent' } ] },
            ] },
            { t: 'divider' },
            { t: 'stack', gap: 1, note: 'Grouped events', children: [
              { t: 'text', size: 'sm', label: 'Ravi Shah updated the Story Points: 3 → 5', w: 60 },
              { t: 'text', size: 'sm', label: 'Ravi Shah updated the Fix versions: None → 2027.03', w: 70 },
              { t: 'text', size: 'sm', label: 'Automation for Jira changed the Assignee: Unassigned → Mei Chen', w: 85 },
            ] },
          ],
        },
        anatomy: ['Activity filter', 'Event row', 'Actor avatar', 'Timestamp', 'Grouped events'],
        do: ['Show old and new values side by side', 'Name automations as the actor', 'Offer one "All" view that merges every type'],
        dont: ['Mix work log entries into History', 'Show relative times without the exact time', 'Drop the field name from a change'],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/what-are-the-different-types-of-activity-on-an-issue/',
      },
      {
        id: 'monday-activity-log',
        source: 'monday',
        variation: 'Compact history list',
        name: 'Board Activity Log',
        summary: 'monday.com: each row shows when, who, item, column and old → new value; tabs for Last viewed and AI Powered; filter and Excel export.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', grow: true, gap: 2, pad: 2, note: 'board behind the log', children: [
              { t: 'text', size: 'lg', label: 'Q2 Campaigns', w: 30 },
              { t: 'table', cols: 4, rows: 6, header: ['Item', 'Owner', 'Status', 'Date'] },
            ] },
            { t: 'overlay', place: 'right', note: 'log opens over half the board', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '480px', subject: true, children: [
                { t: 'tabs', items: ['Activity', 'Last viewed', 'AI Powered'], active: 0, style: 'underline' },
                { t: 'row', gap: 1, note: 'Activity filter', children: [ { t: 'button', label: 'Person', variant: 'secondary' }, { t: 'button', label: 'Filter Log', variant: 'secondary' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Export to Excel', variant: 'ghost' } ] },
                { t: 'row', gap: 1, align: 'center', note: 'Event row', children: [
                  { t: 'row', note: 'Timestamp', children: [ { t: 'text', size: 'xs', tone: 'muted', label: '2h', w: 100 } ] },
                  { t: 'row', note: 'Actor avatar', children: [ { t: 'avatar', size: 'sm' } ] },
                  { t: 'text', size: 'xs', label: 'Spring promo · Status', w: 30 },
                  { t: 'chip', label: 'Working on it' }, { t: 'text', size: 'xs', label: '→', w: 5 }, { t: 'chip', label: 'Done', active: true },
                ] },
                { t: 'stack', gap: 1, note: 'Grouped events', children: [
                  { t: 'text', size: 'xs', label: '3h · 🤖 Automation · Webinar · Owner → Ana Ruiz', w: 90 },
                  { t: 'text', size: 'xs', label: '1d · Lee Wong · Board permissions changed to Edit everything', w: 95 },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Activity filter', 'Event row', 'Timestamp', 'Actor avatar', 'Grouped events'],
        do: ['Show automation changes with a distinct actor icon', 'Show exact time when hovering relative times', 'Offer an item-level log as well as a board log'],
        dont: ['Promise undo from the log when it only records', 'Hide plan limits on how far history goes back', 'Mix comment updates into field-change history'],
        sourceUrl: 'https://support.monday.com/hc/en-us/articles/115005310745-The-Activity-Log',
      },
      {
        id: 'clickup-task-activity',
        source: 'clickup',
        variation: 'Record timeline',
        name: 'Task comments and activity',
        summary: 'ClickUp: a task’s right column mixes comments with key changes by date; a header offers search, filter and followers, and the composer sits below.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', w: 30, size: 'xs', label: 'Northwind / Hiring / Product engineer', tone: 'muted' },
              { t: 'text', w: 60, size: 'xl', label: 'Leo Brandt – Product engineer' },
              { t: 'grid', cols: '1fr 2fr', gap: 1, children: [
                { t: 'text', w: 60, size: 'xs', label: 'Status', tone: 'muted' }, { t: 'row', gap: 0, children: [{ t: 'badge', label: 'OFFER', tone: 'accent' }] },
                { t: 'text', w: 60, size: 'xs', label: 'Assignees', tone: 'muted' }, { t: 'avatar', size: 'sm' },
                { t: 'text', w: 60, size: 'xs', label: 'Dates', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'Dec 1 → Dec 18' },
              ] },
              { t: 'text', lines: 4, size: 'sm' },
            ] },
            { t: 'stack', gap: 1, pad: 2, w: '42%', frame: 'panel', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', note: 'Activity header', children: [
                { t: 'text', w: 25, size: 'sm', label: 'Comments' }, { t: 'spacer', grow: true },
                { t: 'button', variant: 'icon', label: 'Search' }, { t: 'button', variant: 'icon', label: 'Filter' }, { t: 'text', w: 15, size: 'xs', label: '4 following', tone: 'muted' },
              ] },
              { t: 'text', w: 40, size: 'xs', label: 'Created by Ana · Nov 28', tone: 'muted' },
              { t: 'row', gap: 0, note: 'Date group', children: [{ t: 'text', w: 100, size: 'xs', label: 'Dec 9', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', note: 'Change entry', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'xs', label: 'Ana changed status from INTERVIEW to OFFER', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: '9:42', tone: 'muted' }] },
              { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 30, size: 'xs', label: 'Priya · 10:05' }, { t: 'text', w: 90, size: 'sm', label: 'Offer draft is ready for review. Start date Jan 12?' }] }] },
              { t: 'text', w: 40, size: 'xs', label: 'Today', tone: 'muted' },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'xs', label: 'Ben changed due date to Dec 18', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: '8:15', tone: 'muted' }] },
              { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 30, size: 'xs', label: 'Ben · 8:20' }, { t: 'text', w: 80, size: 'sm', label: 'Approved. Sending today.' }] }] },
              { t: 'spacer', grow: true },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Comment composer', children: [{ t: 'tabs', items: ['Comment', 'Post', 'Email'], active: 0, style: 'pill' }, { t: 'input', placeholder: 'Write a comment…', multiline: true }] },
            ] },
          ],
        },
        anatomy: ['Activity header', 'Date group', 'Change entry', 'Comment composer'],
        do: ['Group entries under date headings', 'Keep status, assignee and date changes inline with comments', 'Move field-level history to a separate Activity view', 'Mark unread comments on the icon that opens the panel'],
        dont: ['Let minor field edits drown the conversation', 'Separate the composer from the thread it adds to', 'Show times without a date heading above them'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/29723182607127-Task-activity-and-comments',
      },
    ],
  },

  // ───────────────────────────── presence ─────────────────────────────
  {
    slug: 'presence',
    name: 'Presence',
    category: 'social',
    level: 'component',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'consumer', 'erp'],
    composedOf: ['avatar-group'],
    aliases: ['who is online', 'live cursors', 'multiplayer', 'collaborators', 'online status', 'locked by'],
    names: [
      { source: 'fluent', name: 'Presence badge', url: 'https://fluent2.microsoft.design/components/web/react/core/avatar/usage' },
      { source: 'atlassian', name: 'Avatar presence', url: 'https://atlassian.design/components/avatar/examples' },
    ],
    description: 'Shows who else is here now, online or editing, to avoid clashes.',
    beginner: {
      what: 'Signals that other people are here with you: faces in a corner, a status dot, or named cursors moving around.',
      analogy: 'Like seeing a colleague through a meeting room\'s glass wall.',
      parts: [
        { name: 'Avatar stack', what: 'Overlapping faces of people here now.' },
        { name: 'Status dot', what: 'A small mark showing active, away or busy.' },
        { name: 'Live cursor', what: 'Another person\'s pointer with their name tag.' },
        { name: 'Selection highlight', what: 'A coloured outline around what someone else is editing.' },
        { name: 'Follow control', what: 'Click an avatar to make your view follow theirs.' },
        { name: 'Editing lock notice', what: 'A message that someone else is editing this record.' },
      ],
    },
    variations: [
      { name: 'Avatar stack', what: 'Faces of current viewers in the page or file header.', bestFor: 'Documents, records, boards' },
      { name: 'Live cursors', what: 'Named pointers and selections drawn in real time.', bestFor: 'Canvases and shared editors' },
      { name: 'Status indicator', what: 'A dot, badge or emoji on a person showing availability.', bestFor: 'Chat, directories, people pickers' },
      { name: 'Record lock', what: 'A marker that someone else has a draft, blocking edits.', bestFor: 'ERP records, costly conflicts' },
    ],
    useWhen: [
      'Show co-editors when several people edit together',
      'Show availability when it changes what people do next',
      'Lock records when conflicting saves would be expensive',
    ],
    avoidWhen: [
      'Skip it for private, single-person items',
      'Hide viewers when visits reveal private matters, such as HR cases',
      'Avoid live cursors in dense forms; they distract',
    ],
    a11y: [
      'Pair status colour with an icon shape or text',
      'Label avatar stacks, e.g. "4 people viewing: Ana, Tom…"',
      'Hide live cursors from screen readers; offer a list instead',
      'Add text or tooltips for badges on avatars of 32px or less',
    ],
    uiSdk: ['avatar', 'tooltip', 'hover-card', 'popover', 'toast'],
    related: ['avatar-group', 'comments-mentions', 'activity-feed', 'page-header', 'record-page'],
    rules: ['color-not-only', 'feedback-and-system-status', 'figure-ground', 'error-prevention', 'information-density'],
    variants: [
      {
        id: 'figma-multiplayer',
        source: 'figma',
        variation: 'Live cursors',
        name: 'Multiplayer cursors and following',
        summary: 'Figma: viewer avatars sit in the toolbar and names ride on cursors; clicking an avatar follows that person, framing the canvas in their colour.',
        frame: 'desktop',
        layout: {
          t: 'stack', children: [
            { t: 'row', justify: 'between', align: 'center', frame: 'bar', pad: 1, children: [
              { t: 'text', size: 'sm', label: 'Checkout redesign', w: 20 },
              { t: 'row', gap: 1, align: 'center', note: 'Avatar stack', children: [
                { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'badge', label: '+4', tone: 'muted' },
                { t: 'row', note: 'Follow control', children: [ { t: 'button', label: 'Spotlight me', variant: 'ghost' } ] },
                { t: 'button', label: 'Share', variant: 'primary' },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 3, frame: 'panel', note: 'canvas framed in the followed person\'s colour', subject: true, children: [
              { t: 'row', justify: 'center', children: [ { t: 'badge', label: 'Following Mei Chen · Stop following', tone: 'accent' } ] },
              { t: 'row', gap: 4, children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '220px', note: 'Selection highlight', children: [ { t: 'image', ratio: '9/16' } ] },
                { t: 'stack', gap: 1, children: [
                  { t: 'row', gap: 1, note: 'Live cursor', children: [ { t: 'icon', size: 'sm' }, { t: 'badge', label: 'Mei Chen', tone: 'accent' } ] },
                  { t: 'row', gap: 1, children: [ { t: 'icon', size: 'sm' }, { t: 'badge', label: 'Leo Park', tone: 'inverse' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Avatar stack', 'Follow control', 'Live cursor', 'Selection highlight'],
        do: ['Tint each person\'s cursor and avatar the same colour', 'Show a clear "Stop following" control', 'Give a few seconds to decline a spotlight'],
        dont: ['Tell people who silently follows them', 'Hide cursors of the person being followed', 'Share toolbar or sidebar actions during spotlight'],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360040322673-Present-to-collaborators-using-spotlight',
      },
      {
        id: 'notion-page-avatars',
        source: 'notion',
        variation: 'Avatar stack',
        name: 'Page collaborator avatars',
        summary: 'Notion: avatars of people with access sit in the top bar, faded unless on the page; clicking an active one jumps to their spot.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', frame: 'bar', pad: 1, children: [
              { t: 'text', size: 'sm', label: 'Engineering / Q3 launch plan', w: 35 },
              { t: 'row', gap: 1, align: 'center', note: 'Avatar stack', children: [
                { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: '2 faded: not on page', w: 100 },
                { t: 'button', label: 'Share', variant: 'secondary' }, { t: 'button', label: '⋯', variant: 'icon' },
              ] },
            ] },
            { t: 'row', gap: 2, pad: 3, children: [
              { t: 'stack', grow: true, gap: 2, children: [
                { t: 'text', size: 'xl', label: 'Q3 launch plan', w: 40 },
                { t: 'row', gap: 1, align: 'center', note: 'Selection highlight', children: [ { t: 'text', size: 'sm', label: 'Beta starts 29 August with 60 customers.', w: 70 } ] },
                { t: 'text', size: 'sm', lines: 3, label: 'Support gets a briefing deck the week before launch.' },
              ] },
              { t: 'stack', gap: 1, w: '40px', note: 'Live cursor', children: [ { t: 'avatar', size: 'sm' } ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Follow control', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '240px', children: [
                { t: 'text', size: 'sm', label: 'Omar Farouk', w: 60 },
                { t: 'text', size: 'xs', tone: 'muted', label: 'omar@northwind.com · On this page now · click to jump there', w: 100 },
              ] },
            ] },
          ],
        },
        anatomy: ['Avatar stack', 'Selection highlight', 'Live cursor', 'Follow control'],
        do: ['Fade avatars of people not on the page', 'Show name, email and last visit on hover', 'Move avatars beside the block each person is on'],
        dont: ['Show only active viewers and hide who has access', 'Use colour alone to mark who is present', 'Block reading while others type'],
        sourceUrl: 'https://www.notion.com/help/sharing-and-permissions',
      },
      {
        id: 'slack-status-availability',
        source: 'slack',
        variation: 'Status indicator',
        name: 'Status and availability',
        summary: 'Slack: a dot beside names shows active or away (away after 10 idle minutes); a status emoji with expiry follows the name.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', w: '240px', gap: 1, pad: 2, frame: 'panel', note: 'sidebar direct messages', subject: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Direct messages', w: 60 },
              { t: 'row', gap: 1, align: 'center', note: 'Status dot', children: [ { t: 'badge', label: '●', tone: 'accent' }, { t: 'text', size: 'sm', label: 'Ana Ruiz 🌴', w: 60 } ] },
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'badge', label: '○', tone: 'muted' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Tom Becker 📅', w: 60 } ] },
              { t: 'row', gap: 1, align: 'center', children: [ { t: 'badge', label: '●', tone: 'accent' }, { t: 'text', size: 'sm', label: 'Mei Chen 💬', w: 60 } ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Update your status dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', children: [
                { t: 'text', size: 'lg', label: 'Set a status', w: 40 },
                { t: 'input', placeholder: '🌴 Vacationing' },
                { t: 'input', label: 'Remove status after…', icon: 'chevron', placeholder: 'Choose a start and end time' },
                { t: 'checkbox', label: 'Pause notifications' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Shown next to your name everywhere it appears', w: 90 },
                { t: 'row', justify: 'end', children: [ { t: 'button', label: 'Save', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Status dot'],
        do: ['Set away automatically after inactivity', 'Let statuses clear themselves at a set time', 'Show the full status text on hover'],
        dont: ['Make the dot the only sign of availability', 'Keep stale statuses after they should expire', 'Force people to share status outside the organisation'],
        sourceUrl: 'https://slack.com/help/articles/201864558-Set-your-Slack-status-and-availability',
      },
      {
        id: 'fluent-avatar-presence',
        source: 'fluent',
        variation: 'Status indicator',
        name: 'Avatar presence badge and persona',
        summary: 'Fluent 2: avatars carry a presence badge and an activity ring for live collaboration; personas add up to four text lines or presence-only mode.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '480px', subject: true, children: [
            { t: 'row', gap: 2, align: 'center', note: 'Avatar stack', children: [
              { t: 'avatar', size: 'lg' },
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'sm', label: 'Kat Larsson', w: 60 },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Designer · Available', w: 70 },
                { t: 'text', size: 'xs', tone: 'muted', label: 'In a call since 10:30', w: 70 },
              ] },
            ] },
            { t: 'row', gap: 1, align: 'center', note: 'Status dot', children: [
              { t: 'badge', label: '✓ Available', tone: 'accent' }, { t: 'badge', label: '– Busy', tone: 'inverse' }, { t: 'badge', label: '◷ Away', tone: 'muted' }, { t: 'badge', label: '⊘ Do not disturb', tone: 'inverse' },
            ] },
            { t: 'row', gap: 1, align: 'center', note: 'Selection highlight', children: [ { t: 'avatar', size: 'md' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Activity ring: typing in this document', w: 70 } ] },
          ],
        },
        anatomy: ['Avatar stack', 'Status dot', 'Selection highlight'],
        do: ['Add a tooltip for badges on small avatars', 'Use presence-only personas in tight layouts', 'Keep persona text to one short phrase per line'],
        dont: ['Rely on badge icons below 32px alone', 'Make static avatars focusable without an action', 'Use square group avatars for single people'],
        sourceUrl: 'https://fluent2.microsoft.design/components/web/react/core/avatar/usage',
      },
      {
        id: 'fiori-draft-lock',
        source: 'fiori',
        variation: 'Record lock',
        name: 'Draft handling: Locked by user',
        summary: 'SAP Fiori: a draft locks the object and others see "Locked by [name]"; after 30 idle minutes it shows Unsaved Changes and allows takeover.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', justify: 'between', align: 'center', frame: 'bar', pad: 1, note: 'object page header', subject: true, children: [
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'lg', label: 'Purchase Order 4500017321', w: 60 },
                { t: 'row', gap: 1, note: 'Editing lock notice', children: [ { t: 'badge', label: '🔒 Locked by Anna Weber', tone: 'muted' } ] },
              ] },
              { t: 'row', gap: 1, children: [ { t: 'button', label: 'Edit', variant: 'secondary' }, { t: 'button', label: 'Delete', variant: 'ghost' } ] },
            ] },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Select the lock to see who holds it and since when.', w: 70 },
            { t: 'table', cols: 5, rows: 4, header: ['Item', 'Material', 'Quantity', 'Net Price', 'Plant'] },
            { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 1, note: 'after the lock expires', children: [
              { t: 'badge', label: 'Unsaved Changes by Another User', tone: 'muted' },
              { t: 'text', size: 'xs', label: 'Editing discards Anna Weber\'s unsaved draft.', w: 50 },
              { t: 'button', label: 'Edit', variant: 'primary' },
            ] },
          ],
        },
        anatomy: ['Editing lock notice'],
        do: ['Name the lock holder in a popover', 'Auto-save drafts while Save still publishes', 'Warn before taking over an expired draft'],
        dont: ['Let a lock last forever; expire it after idle time', 'Save over a newer version without warning', 'Hide locked rows from list filters'],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-148/foundations/best-practices/global-patterns/object-handling/draft-handling',
      },
    ],
  },
]
