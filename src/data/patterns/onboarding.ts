import type { Pattern } from '#/lib/types'

export const onboardingPatterns: Pattern[] = [
  // ───────────────────────────── onboarding-checklist ─────────────────────────────
  {
    slug: 'onboarding-checklist',
    name: 'Onboarding checklist',
    category: 'onboarding',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'project-management', 'commerce', 'crm'],
    composedOf: ['progress-indicator'],
    aliases: ['getting started', 'setup guide', 'first steps', 'setup checklist', 'activation checklist', 'quick start'],
    names: [
      { source: 'shopify', name: 'Setup guide', url: 'https://shopify.dev/docs/api/app-home/patterns/compositions/setup-guide' },
      { source: 'intercom', name: 'Checklists', url: 'https://www.intercom.com/help/en/articles/6612245-checklists-explained' },
      { source: 'hubspot', name: 'Checklists', url: 'https://knowledge.hubspot.com/help-and-resources/manage-onboarding-to-do-lists-with-checklists' },
    ],
    description: 'A short list of setup tasks that leads new people to their first useful moment.',
    beginner: {
      what: 'A to-do list the product gives you on day one. Each item is a setup step that ticks itself off when done.',
      analogy: 'Like the "before your first day" list from a new job.',
      parts: [
        { name: 'Checklist header', what: 'Title of the list, often with how many steps are done.' },
        { name: 'Progress bar', what: 'A bar that fills up as you finish steps.' },
        { name: 'Task rows', what: 'One line per setup step, with a tick when done.' },
        { name: 'Task action', what: 'A button that takes you to where the step happens.' },
        { name: 'Expanded task detail', what: 'A short explanation shown when you open one step.' },
        { name: 'Dismiss control', what: 'A way to hide the list once you are done.' },
      ],
    },
    variations: [
      { name: 'Home page card', what: 'The checklist is a card at the top of the home page.', bestFor: 'Admins landing on a home page' },
      { name: 'Floating launcher', what: 'A corner launcher opens the checklist over any page.', bestFor: 'Setup spread across many pages' },
      { name: 'Team checklist page', what: 'A full page of checklists with owners, due dates and statuses.', bestFor: 'Rollouts shared by several admins' },
    ],
    useWhen: [
      'Guide new admins through several setup steps',
      'Allow steps in any order across several sessions',
      'Show a clear path before a team is invited',
    ],
    avoidWhen: [
      'Use one empty-state action when only one step exists',
      'Use a stepper when steps must happen in strict order',
      'Skip busywork tasks added only to inflate completion',
    ],
    a11y: [
      'State each task status in text, not only a filled circle',
      'Expose progress as a labelled progressbar, e.g. "3 of 5 steps done"',
      'Announce steps completed in the background through a polite live region',
      'Move focus somewhere sensible after the checklist is dismissed',
    ],
    uiSdk: ['accordion', 'progress', 'button', 'popover', 'checkbox', 'collapsible', 'switch'],
    related: ['empty-state', 'stepper-wizard', 'invite-members', 'progress-indicator', 'tour-coachmarks'],
    rules: ['designed-empty-first-run', 'feedback-and-system-status', 'peak-end', 'progressive-disclosure', 'one-primary-action', 'closure', 'choice-overload', 'goal-gradient'],
    variants: [
      {
        id: 'polaris-setup-guide',
        source: 'shopify',
        variation: 'Home page card',
        name: 'Setup guide composition',
        summary: 'Shopify admin: home-page card with dismiss and collapse buttons; each checkbox step expands to a heading, description, illustration and one action.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'App Home page section, homepage template', subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', note: 'Checklist header', children: [
              { t: 'text', size: 'lg', label: 'Setup Guide', w: 40 },
              { t: 'row', gap: 1, note: 'Dismiss control', children: [
                { t: 'button', label: '×', variant: 'icon' },
                { t: 'button', label: '⌃', variant: 'icon' },
              ] },
            ] },
            { t: 'text', size: 'sm', label: 'Use this personalized guide to get your store ready for sales.', w: 80 },
            { t: 'row', gap: 2, align: 'center', note: 'Progress bar', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: '1 out of 3 steps completed', w: 30 },
              { t: 'progress', value: 33 },
            ] },
            { t: 'stack', gap: 1, note: 'Task rows', children: [
              { t: 'checkbox', on: true, label: 'Connect your product catalog' },
              { t: 'row', gap: 3, pad: 2, frame: 'panel', note: 'Expanded task detail', children: [
                { t: 'stack', gap: 1, grow: true, children: [
                  { t: 'checkbox', label: 'Set up bundle pricing rules' },
                  { t: 'text', size: 'sm', tone: 'muted', lines: 2, label: 'Choose which products can be bundled and the discount each bundle gets.' },
                  { t: 'row', note: 'Task action', children: [ { t: 'button', label: 'Set up pricing', variant: 'primary' } ] },
                ] },
                { t: 'image', ratio: '4/3', w: '120px' },
              ] },
              { t: 'checkbox', label: 'Add the bundle block to your theme' },
            ] },
          ],
        },
        anatomy: ['Checklist header', 'Dismiss control', 'Progress bar', 'Task rows', 'Expanded task detail', 'Task action'],
        do: ['Expand the first unfinished step by default', 'Mark steps complete only once the system confirms them', 'Give each step one action that opens the real screen'],
        dont: ['Expand every step at the same time', 'Hide the dismiss button so people feel trapped', 'Count optional steps toward the completion total'],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/patterns/compositions/setup-guide',
      },
      {
        id: 'shopify-home-setup',
        source: 'shopify',
        variation: 'Home page card',
        name: 'Shopify Home setup tasks and guides',
        summary: 'Shopify Admin: new stores see setup tasks on Home; guide cards show tasks done and the next task, and open Sidekick chat.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', w: '200px', gap: 1, pad: 2, frame: 'panel', note: 'admin sidebar', children: [
              { t: 'text', size: 'sm', label: 'Home', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Orders', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Products', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Customers', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Analytics', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Settings', w: 60 },
            ] },
            { t: 'stack', grow: true, gap: 2, pad: 3, children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'setup tasks shown before the store opens', subject: true, children: [
                { t: 'row', justify: 'between', align: 'center', note: 'Checklist header', children: [
                  { t: 'text', size: 'lg', label: 'Get ready to sell', w: 40 },
                  { t: 'badge', label: '2 of 5 tasks', tone: 'muted' },
                ] },
                { t: 'row', note: 'Progress bar', children: [ { t: 'progress', value: 40 } ] },
                { t: 'stack', gap: 1, note: 'Task rows', children: [
                  { t: 'checkbox', on: true, label: 'Add your first product' },
                  { t: 'checkbox', on: true, label: 'Design your store' },
                  { t: 'checkbox', label: 'Set up payments' },
                  { t: 'checkbox', label: 'Add a domain' },
                ] },
              ] },
              { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', note: 'Home card for a guide; hover shows dismiss', children: [
                { t: 'stack', gap: 1, grow: true, children: [
                  { t: 'text', size: 'md', label: 'Grow repeat sales', w: 40 },
                  { t: 'text', size: 'xs', tone: 'muted', label: '1 of 4 tasks · Next: create a welcome discount', w: 70 },
                ] },
                { t: 'row', note: 'Task action', children: [ { t: 'button', label: 'Continue', variant: 'secondary' } ] },
                { t: 'row', note: 'Dismiss control', children: [ { t: 'button', label: '×', variant: 'icon' } ] },
              ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'Sidekick chat opens when the guide card is selected', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '320px', children: [
                { t: 'text', size: 'md', label: 'Sidekick', w: 40 },
                { t: 'text', size: 'sm', lines: 3, label: 'Let us create a welcome discount for first-time buyers. What percentage should it be?' },
                { t: 'input', placeholder: 'Ask anything…' },
              ] },
            ] },
          ],
        },
        anatomy: ['Checklist header', 'Progress bar', 'Task rows', 'Task action', 'Dismiss control'],
        do: ['Show the next task on the card, not just a count', 'Let people dismiss guide cards they do not want', 'Replace setup tasks with metrics after the first sale'],
        dont: ['Let dismissible tips push urgent order tasks down', 'Keep setup cards after the store is clearly running', 'Open Sidekick chat before the card is selected'],
        sourceUrl: 'https://help.shopify.com/en/manual/shopify-admin/shopify-home',
      },
      {
        id: 'intercom-messenger-tasks',
        source: 'intercom',
        variation: 'Floating launcher',
        name: 'Checklist in the Messenger Tasks space',
        summary: 'Intercom: checklists open in a Tasks space of the Messenger; finished steps resolve and the next step opens automatically.',
        frame: 'desktop',
        layout: {
          t: 'row', pad: 2, children: [
            { t: 'stack', grow: true, gap: 2, note: 'customer product behind the Messenger', children: [
              { t: 'text', size: 'lg', label: 'Projects', w: 20 },
              { t: 'table', cols: 4, rows: 6, header: ['Project', 'Owner', 'Status', 'Updated'] },
            ] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'Messenger opened from the launcher, bottom-right', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '320px', subject: true, children: [
                { t: 'stack', gap: 1, note: 'Checklist header', children: [
                  { t: 'text', size: 'md', label: 'Launch your first project', w: 80 },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'About 9 minutes left', w: 50 },
                ] },
                { t: 'row', note: 'Progress bar', children: [ { t: 'progress', value: 50 } ] },
                { t: 'stack', gap: 1, note: 'Task rows', children: [
                  { t: 'checkbox', on: true, label: 'Create a project' },
                  { t: 'stack', gap: 1, pad: 1, frame: 'panel', note: 'Expanded task detail', children: [
                    { t: 'checkbox', label: 'Invite your team · 2 min' },
                    { t: 'text', size: 'xs', tone: 'muted', lines: 2, label: 'Projects move faster when owners can comment and assign work.' },
                    { t: 'row', gap: 1, note: 'Task action', children: [
                      { t: 'button', label: 'Start tour', variant: 'primary' },
                      { t: 'button', label: 'Mark as complete', variant: 'ghost' },
                    ] },
                  ] },
                  { t: 'checkbox', label: 'Connect Slack · 3 min' },
                  { t: 'checkbox', label: 'Set a due date · 1 min' },
                ] },
                { t: 'tabs', items: ['Home', 'Messages', 'Help', 'Tasks'], active: 3 },
              ] },
              { t: 'row', justify: 'end', note: 'Launcher button', children: [ { t: 'badge', label: '1', tone: 'accent' } ] },
            ] },
          ],
        },
        anatomy: ['Launcher button', 'Checklist header', 'Progress bar', 'Task rows', 'Expanded task detail', 'Task action'],
        do: ['Keep checklists to three to seven tasks', 'Show an estimated time for each step', 'Resolve steps automatically from product events where possible'],
        dont: ['Open the full checklist over every page load', 'Offer manual completion when the step cannot be undone', 'Exceed seven tasks in one checklist'],
        sourceUrl: 'https://www.intercom.com/help/en/articles/6612245-checklists-explained',
      },
      {
        id: 'hubspot-checklists',
        source: 'hubspot',
        variation: 'Team checklist page',
        name: 'Onboarding checklists tool',
        summary: 'HubSpot: Checklists page with a checklist sidebar, assignable tasks with due dates, a hide-completed switch and a details panel.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', note: 'Checklist header', children: [
              { t: 'text', size: 'xl', label: 'Checklists', w: 30 },
              { t: 'row', gap: 1, children: [
                { t: 'button', label: 'Create from template', variant: 'secondary' },
                { t: 'button', label: 'Create checklist', variant: 'primary' },
              ] },
            ] },
            { t: 'tabs', items: ['All Checklists', 'All Tasks', 'Checklist Templates'], active: 0, style: 'underline' },
            { t: 'row', gap: 2, children: [
              { t: 'stack', gap: 1, w: '22%', frame: 'panel', pad: 1, note: 'left sidebar: checklists', children: [
                { t: 'text', size: 'sm', label: 'CRM setup', w: 70 },
                { t: 'text', size: 'sm', tone: 'muted', label: 'Sales Hub rollout', w: 80 },
                { t: 'text', size: 'sm', tone: 'muted', label: 'Email domain setup', w: 80 },
                { t: 'spacer', grow: true },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Archived checklists', w: 70 },
              ] },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'row', gap: 2, align: 'center', note: 'Progress bar', children: [ { t: 'text', size: 'sm', label: '6 of 11 tasks', w: 30 }, { t: 'progress', value: 55 } ] },
                  { t: 'row', gap: 2, align: 'center', children: [
                    { t: 'row', note: 'Dismiss control', children: [ { t: 'switch', on: true, label: 'Hide completed tasks' } ] },
                    { t: 'row', note: 'Task action', children: [ { t: 'button', label: 'Show checklist details', variant: 'link' } ] },
                  ] },
                ] },
                { t: 'stack', gap: 0, note: 'Task rows', children: [
                  { t: 'table', cols: 4, rows: 6, select: true, header: ['Task', 'Assigned to', 'Status', 'Due'] },
                ] },
              ] },
            ] },
            { t: 'overlay', place: 'right', note: 'Expanded task detail', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '300px', children: [
                { t: 'checkbox', label: 'Import contacts from CSV' },
                { t: 'input', label: 'Assignee', icon: 'chevron', placeholder: 'Priya Raman' },
                { t: 'input', label: 'Due date', icon: 'calendar', placeholder: 'Mar 14, 2027' },
                { t: 'input', label: 'Description', multiline: true, placeholder: 'Add notes or @mention a teammate' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Attachments · 1 file', w: 50 },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Discussion · 2 comments', w: 60 },
              ] },
            ] },
          ],
        },
        anatomy: ['Checklist header', 'Progress bar', 'Dismiss control', 'Task rows', 'Task action', 'Expanded task detail'],
        do: ['Assign each task to a named owner with a due date', 'Offer templates for repeated rollouts', 'Hide completed tasks by default on long lists'],
        dont: ['Assign tasks to people who lack the needed access', 'Bury the discussion away from the task', 'Mix templates and live checklists in one list'],
        sourceUrl: 'https://knowledge.hubspot.com/help-and-resources/manage-onboarding-to-do-lists-with-checklists',
      },
    ],
  },

  // ───────────────────────────── stepper-wizard ─────────────────────────────
  {
    slug: 'stepper-wizard',
    name: 'Stepper wizard',
    category: 'onboarding',
    level: 'flow',
    domains: ['saas', 'enterprise', 'erp', 'public-services', 'commerce', 'crm'],
    composedOf: ['form-layout', 'inline-validation', 'progress-indicator'],
    aliases: ['wizard', 'multi-step form', 'stepper', 'step indicator', 'progress tracker', 'one thing per page'],
    names: [
      { source: 'carbon', name: 'Progress indicator', url: 'https://carbondesignsystem.com/components/progress-indicator/usage/' },
      { source: 'atlassian', name: 'Progress tracker', url: 'https://atlassian.design/components/progress-tracker/' },
      { source: 'ant', name: 'Steps', url: 'https://ant.design/components/steps' },
      { source: 'fiori', name: 'Wizard', url: 'https://www.sap.com/design-system/fiori-design-web/v1-154/ui-elements/wizard/usage' },
      { source: 'govuk', name: 'Question pages', url: 'https://design-system.service.gov.uk/patterns/question-pages/' },
    ],
    description: 'Splits a long task into ordered steps and shows where you are.',
    beginner: {
      what: 'A long form chopped into small pages. You finish one, press Next, and a row of steps shows your progress.',
      analogy: 'Like flat-pack furniture instructions, one step at a time.',
      parts: [
        { name: 'Step indicator', what: 'The row or column of steps: done, current, upcoming.' },
        { name: 'Step title', what: 'A heading naming what this step is about.' },
        { name: 'Step content', what: 'The questions or fields for this step only.' },
        { name: 'Back button', what: 'Goes to the previous step without losing answers.' },
        { name: 'Next button', what: 'Checks this step and moves to the next one.' },
        { name: 'Review summary', what: 'A final page listing every answer with change links.' },
      ],
    },
    variations: [
      { name: 'Horizontal stepper', what: 'Steps run across the top of the content.', bestFor: 'Three to six short steps' },
      { name: 'Vertical stepper', what: 'Steps stack down the side, next to the current form.', bestFor: 'Long setups, optional steps' },
      { name: 'One question per page', what: 'Each page asks one thing, with a back link and Continue.', bestFor: 'Public services, unfamiliar topics' },
      { name: 'Section-by-section walkthrough', what: 'Finished sections stay on one scrolling page; a summary page ends it.', bestFor: 'Long business documents in ERP' },
    ],
    useWhen: [
      'Split many fields into natural, ordered groups',
      'Branch later steps on earlier answers',
      'Guide people through a task they rarely do',
    ],
    avoidWhen: [
      'Give daily expert users one dense form instead',
      'Use tabs when steps are independent of each other',
      'Skip the wizard for fewer than three steps',
    ],
    a11y: [
      'Mark the current step with aria-current="step"',
      'Move focus to the new step heading after Next or Back',
      'Link an error summary to each invalid field',
      'Keep entered data on Back, errors and timeouts',
    ],
    uiSdk: ['button', 'field', 'input', 'radio', 'select', 'progress', 'dialog'],
    related: ['form-layout', 'inline-validation', 'onboarding-checklist', 'modal-dialog', 'progress-indicator'],
    rules: ['progressive-disclosure', 'error-prevention', 'feedback-and-system-status', 'millers-law', 'one-primary-action', 'continuity', 'uniform-connectedness', 'working-memory'],
    variants: [
      {
        id: 'ant-steps',
        source: 'ant',
        variation: 'Horizontal stepper',
        name: 'Steps',
        summary: 'Ant Design: numbered steps with title and description; statuses wait, process, finish and error; switches to vertical below 532px.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, frame: 'card', subject: true, children: [
            { t: 'row', gap: 2, align: 'center', note: 'Step indicator', children: [
              { t: 'badge', label: '✓', tone: 'accent' }, { t: 'text', size: 'sm', label: 'Account', w: 10 }, { t: 'divider' },
              { t: 'badge', label: '2', tone: 'accent' }, { t: 'text', size: 'sm', label: 'Company', w: 10 }, { t: 'divider' },
              { t: 'badge', label: '3', tone: 'muted' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Billing', w: 10 }, { t: 'divider' },
              { t: 'badge', label: '4', tone: 'muted' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Review', w: 10 },
            ] },
            { t: 'row', note: 'Step title', children: [ { t: 'text', size: 'lg', label: 'Company details', w: 40 } ] },
            { t: 'grid', cols: 2, gap: 2, note: 'Step content', children: [
              { t: 'input', label: 'Company name', placeholder: 'Northwind Traders' },
              { t: 'input', label: 'Industry', icon: 'chevron', placeholder: 'Select an industry' },
              { t: 'input', label: 'Country', icon: 'chevron', placeholder: 'Select a country' },
              { t: 'input', label: 'Team size', icon: 'chevron', placeholder: '51–200' },
            ] },
            { t: 'row', gap: 1, children: [
              { t: 'row', note: 'Next button', children: [ { t: 'button', label: 'Next', variant: 'primary' } ] },
              { t: 'row', note: 'Back button', children: [ { t: 'button', label: 'Previous', variant: 'secondary' } ] },
            ] },
          ],
        },
        anatomy: ['Step indicator', 'Step title', 'Step content', 'Next button', 'Back button'],
        do: ['Show an error status on the step that failed', 'Add a short description under each step title', 'Let people click finished steps to revisit them'],
        dont: ['Rely on the dot style when labels matter', 'Allow jumps ahead past steps that are not valid', 'Leave statuses unset so every step looks waiting'],
        sourceUrl: 'https://ant.design/components/steps',
      },
      {
        id: 'atlassian-progress-tracker',
        source: 'atlassian',
        variation: 'Horizontal stepper',
        name: 'Progress tracker',
        summary: 'Atlassian: horizontal bar of three to six steps; visited steps are links, the current step is coloured, unvisited and disabled steps fade.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', gap: 1, note: 'Step indicator', children: [
              { t: 'progress', value: 50 },
              { t: 'row', justify: 'between', children: [
                { t: 'button', label: 'Your details', variant: 'link' },
                { t: 'button', label: 'Plan', variant: 'link' },
                { t: 'text', size: 'sm', tone: 'accent', label: 'Payment', w: 15 },
                { t: 'text', size: 'sm', tone: 'muted', label: 'Confirm', w: 15 },
              ] },
            ] },
            { t: 'row', note: 'Step title', children: [ { t: 'text', size: 'lg', label: 'Payment', w: 30 } ] },
            { t: 'stack', gap: 2, w: '60%', note: 'Step content', children: [
              { t: 'radio', on: true, label: 'Pay monthly' },
              { t: 'radio', label: 'Pay annually' },
              { t: 'input', label: 'Billing contact email', placeholder: 'billing@company.com' },
            ] },
            { t: 'row', gap: 1, justify: 'end', children: [
              { t: 'row', note: 'Back button', children: [ { t: 'button', label: 'Back', variant: 'secondary' } ] },
              { t: 'row', note: 'Next button', children: [ { t: 'button', label: 'Next', variant: 'primary' } ] },
            ] },
          ],
        },
        anatomy: ['Step indicator', 'Step title', 'Step content', 'Back button', 'Next button'],
        do: ['Keep step labels to one or two words', 'Name steps by theme so they survive flow changes', 'Use a plain Next button for fewer than three steps'],
        dont: ['Exceed six steps; split the task instead', 'Make disabled steps look clickable', 'Use vague labels like "Processing"'],
        sourceUrl: 'https://atlassian.design/components/progress-tracker/usage',
      },
      {
        id: 'carbon-progress-indicator',
        source: 'carbon',
        variation: 'Vertical stepper',
        name: 'Progress indicator (vertical)',
        summary: 'Carbon: vertical steps marked completed, current, not started, error or disabled, with helper text for optional or invalid steps.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', gap: 2, w: '26%', note: 'Step indicator', children: [
              { t: 'checkbox', on: true, label: '1. Choose plan' },
              { t: 'checkbox', on: true, label: '2. Configure IdP' },
              { t: 'radio', on: true, label: '3. Define endpoints' },
              { t: 'stack', gap: 0, children: [ { t: 'radio', label: '4. Map attributes' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Optional', w: 40 } ] },
              { t: 'stack', gap: 0, children: [ { t: 'radio', label: '5. Test connection' }, { t: 'text', size: 'xs', tone: 'accent', label: '1 field needs attention', w: 80 } ] },
              { t: 'radio', label: '6. Review' },
            ] },
            { t: 'divider', vertical: true },
            { t: 'stack', gap: 2, grow: true, children: [
              { t: 'row', note: 'Step title', children: [ { t: 'text', size: 'lg', label: 'Define endpoints', w: 40 } ] },
              { t: 'stack', gap: 2, note: 'Step content', children: [
                { t: 'input', label: 'Sign-in URL', placeholder: 'https://idp.example.com/sso' },
                { t: 'input', label: 'Entity ID', placeholder: 'urn:example:sp' },
                { t: 'input', label: 'Certificate', multiline: true, placeholder: 'Paste the signing certificate' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 2, justify: 'end', frame: 'bar', pad: 1, note: 'sticky footer', children: [
                { t: 'button', label: 'Cancel', variant: 'ghost' },
                { t: 'row', note: 'Back button', children: [ { t: 'button', label: 'Back', variant: 'secondary' } ] },
                { t: 'row', note: 'Next button', children: [ { t: 'button', label: 'Next', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Step indicator', 'Step title', 'Step content', 'Back button', 'Next button'],
        do: ['Label steps with a verb and noun', 'Flag invalid steps in the indicator itself', 'Prefer vertical alignment for easier reading'],
        dont: ['Use it when steps can be done in any order', 'Use it when the step count changes with answers', 'Use it for processes under three steps'],
        sourceUrl: 'https://carbondesignsystem.com/components/progress-indicator/usage/',
      },
      {
        id: 'govuk-question-pages',
        source: 'govuk',
        variation: 'One question per page',
        name: 'Question pages and check answers',
        summary: 'GOV.UK: each page has a back link, the question as heading and Continue; a check-answers page with Change links ends it.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', note: 'Back button', children: [ { t: 'button', label: '‹ Back', variant: 'link' } ] },
            { t: 'row', note: 'Step title', children: [ { t: 'text', size: 'xl', label: 'Where do you live?', w: 90 } ] },
            { t: 'stack', gap: 1, note: 'Step content', children: [
              { t: 'radio', label: 'England' },
              { t: 'radio', label: 'Scotland' },
              { t: 'radio', label: 'Wales' },
              { t: 'radio', label: 'Northern Ireland' },
            ] },
            { t: 'row', note: 'Next button', children: [ { t: 'button', label: 'Continue', variant: 'primary' } ] },
            { t: 'divider' },
            { t: 'stack', gap: 2, frame: 'card', pad: 2, note: 'Review summary', children: [
              { t: 'text', size: 'lg', label: 'Check your answers before sending your application', w: 90 },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'sm', label: 'Name: Sam Okafor', w: 60 }, { t: 'button', label: 'Change', variant: 'link' } ] },
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'sm', label: 'Licence type: Full', w: 60 }, { t: 'button', label: 'Change', variant: 'link' } ] },
              { t: 'text', size: 'md', label: 'Now send your application', w: 70 },
              { t: 'button', label: 'Accept and send', variant: 'primary' },
            ] },
          ],
        },
        anatomy: ['Back button', 'Step title', 'Step content', 'Next button', 'Review summary'],
        do: ['Make the question itself the page heading', 'Ask for each piece of information only once', 'End with a check-answers page before submitting'],
        dont: ['Mark mandatory fields with asterisks', 'Break the browser back button', 'Ask several unrelated questions on one page'],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/question-pages/',
      },
      {
        id: 'fiori-wizard',
        source: 'fiori',
        variation: 'Section-by-section walkthrough',
        name: 'Wizard floorplan',
        summary: 'SAP Fiori: a progress bar under the header; sections appear one below another, then Review opens a read-only summary with edit paths.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', frame: 'bar', pad: 1, note: 'header title stays the same on every step', children: [ { t: 'text', size: 'md', label: 'Create Purchase Requisition', w: 40 } ] },
            { t: 'row', gap: 1, align: 'center', note: 'Step indicator', children: [
              { t: 'badge', label: '1', tone: 'accent' }, { t: 'divider' }, { t: 'badge', label: '2', tone: 'accent' }, { t: 'divider' }, { t: 'badge', label: '3', tone: 'muted' }, { t: 'divider' }, { t: 'badge', label: '4', tone: 'muted' },
            ] },
            { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'completed section stays visible above', children: [
              { t: 'text', size: 'sm', label: '1. Header Data', w: 25 },
              { t: 'grid', cols: 3, gap: 2, children: [ { t: 'input', label: 'Company Code', placeholder: '1010' }, { t: 'input', label: 'Plant', placeholder: 'Hamburg' }, { t: 'input', label: 'Delivery Date', icon: 'calendar', placeholder: '14.02.2027' } ] },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
              { t: 'row', note: 'Step title', children: [ { t: 'text', size: 'sm', label: '2. Items', w: 25 } ] },
              { t: 'stack', gap: 1, note: 'Step content', children: [
                { t: 'table', cols: 5, rows: 3, header: ['Material', 'Quantity', 'Unit', 'Price', 'Cost Center'], select: true },
                { t: 'button', label: '+ Add Item', variant: 'link' },
              ] },
            ] },
            { t: 'row', justify: 'end', gap: 1, frame: 'bar', pad: 1, note: 'footer toolbar', children: [
              { t: 'row', note: 'Back button', children: [ { t: 'button', label: 'Previous Step', variant: 'secondary' } ] },
              { t: 'row', note: 'Next button', children: [ { t: 'button', label: 'Step 3', variant: 'primary' } ] },
              { t: 'button', label: 'Cancel', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Review summary', children: [
              { t: 'text', size: 'sm', tone: 'muted', label: 'After the last step, Review opens a read-only summary with Edit buttons and Create.', w: 95 },
            ] },
          ],
        },
        anatomy: ['Step indicator', 'Step title', 'Step content', 'Back button', 'Next button', 'Review summary'],
        do: ['Keep the header title the same on every step', 'Put the final Create action on the summary page', 'Let people jump back via the progress bar'],
        dont: ['Use a wizard to edit an existing object', 'Show the progress bar on the summary page', 'Change the header title between steps'],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-154/ui-elements/wizard/usage',
      },
    ],
  },

  // ───────────────────────────── invite-members ─────────────────────────────
  {
    slug: 'invite-members',
    name: 'Invite members',
    category: 'onboarding',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'project-management', 'dev-tools', 'crm'],
    composedOf: ['modal-dialog', 'assignee-picker'],
    aliases: ['invite teammates', 'add people', 'add members', 'add users', 'team invite', 'invite link'],
    names: [
      { source: 'slack', name: 'Invite people', url: 'https://slack.com/help/articles/201330256-Invite-new-members-to-your-workspace' },
      { source: 'linear', name: 'Invite members', url: 'https://linear.app/docs/invite-members' },
      { source: 'github', name: 'Invite member', url: 'https://docs.github.com/en/organizations/managing-membership-in-your-organization/inviting-users-to-join-your-organization' },
      { source: 'notion', name: 'Add members', url: 'https://www.notion.com/help/add-members-admins-guests-and-groups' },
    ],
    description: 'Lets someone bring colleagues into a workspace by email or link, with a role.',
    beginner: {
      what: 'A small form where you type colleagues\' emails, pick what they may do, and send an invitation.',
      analogy: 'Like adding party guests and deciding who gets a key.',
      parts: [
        { name: 'Email entry', what: 'A box for one or more email addresses.' },
        { name: 'Role selector', what: 'Sets what new people can do, such as Member or Guest.' },
        { name: 'Invite link', what: 'A shareable link people can use to join.' },
        { name: 'Pending invites list', what: 'People invited but not joined yet, with resend or cancel.' },
        { name: 'Send button', what: 'Sends the invitations.' },
        { name: 'Seat notice', what: 'A line saying an invite will add a paid seat.' },
      ],
    },
    variations: [
      { name: 'Invite dialog', what: 'A modal with email field, role picker and send button.', bestFor: 'Inviting from anywhere' },
      { name: 'Onboarding step', what: 'Inviting is one screen of a setup flow, with a skip.', bestFor: 'Tools that need a team' },
      { name: 'Members admin page', what: 'A members table with roles, pending invites and bulk actions.', bestFor: 'Admins managing many seats' },
    ],
    useWhen: [
      'Make the product more useful with colleagues in it',
      'Control access by role from the first moment',
      'Show admins who has not accepted yet',
    ],
    avoidWhen: [
      'Show a read-only note when SCIM provisions users',
      'Skip invites entirely in single-player products',
      'Hide invite links when single sign-on is enforced',
    ],
    a11y: [
      'Label each email chip\'s remove button with the address',
      'Flag invalid addresses in text, not only red chips',
      'Announce results such as "3 invitations sent, 1 failed"',
      'Confirm copied links with visible, announced feedback',
    ],
    uiSdk: ['dialog', 'token-input', 'select', 'button', 'toast', 'menu', 'checkbox', 'tabs'],
    related: ['onboarding-checklist', 'permissions-matrix', 'settings-page', 'modal-dialog', 'avatar-group'],
    rules: ['defaults-matter', 'error-prevention', 'feedback-and-system-status', 'microcopy-clarity', 'forced-continuity', 'mental-model'],
    variants: [
      {
        id: 'slack-invite-dialog',
        source: 'slack',
        variation: 'Invite dialog',
        name: 'Invite people to workspace',
        summary: 'Slack: opened from the workspace name menu; emails plus a member-or-guest choice, channel customisation, and Copy invite link.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', w: '220px', gap: 1, pad: 2, frame: 'panel', note: 'sidebar; workspace name opens the menu', children: [
              { t: 'text', size: 'md', label: 'Acme Corp ▾', w: 70 },
              { t: 'list', rows: 6, leading: 'icon' },
            ] },
            { t: 'overlay', place: 'center', note: 'invite modal', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '520px', subject: true, children: [
                { t: 'row', justify: 'between', children: [ { t: 'text', size: 'lg', label: 'Invite people to Acme Corp', w: 70 }, { t: 'button', label: '×', variant: 'icon' } ] },
                { t: 'row', gap: 1, align: 'center', note: 'Role selector', children: [ { t: 'text', size: 'sm', label: 'Invite as:', w: 15 }, { t: 'button', label: 'Member ▾', variant: 'secondary' } ] },
                { t: 'row', gap: 1, wrap: true, frame: 'card', pad: 1, note: 'Email entry', children: [
                  { t: 'chip', label: 'dana@acme.com', removable: true },
                  { t: 'chip', label: 'li.wei@acme.com', removable: true },
                  { t: 'input', placeholder: 'name@acme.com', grow: true },
                ] },
                { t: 'button', label: 'Customize your invitation', variant: 'link' },
                { t: 'divider' },
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'row', note: 'Invite link', children: [ { t: 'button', label: 'Copy invite link', variant: 'link' } ] },
                  { t: 'row', note: 'Send button', children: [ { t: 'button', label: 'Send', variant: 'primary' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Role selector', 'Email entry', 'Invite link', 'Send button'],
        do: ['Let guests be scoped to channels and a time limit', 'Show link expiry and usage limits in link settings', 'Route member invites to admin approval when required'],
        dont: ['Offer an open invite link under enforced SSO', 'Default to guest access without saying so', 'Clear every address when one is invalid'],
        sourceUrl: 'https://slack.com/help/articles/201330256-Invite-new-members-to-your-workspace',
      },
      {
        id: 'linear-invite-members',
        source: 'linear',
        variation: 'Invite dialog',
        name: 'Invite from Members settings',
        summary: 'Linear: Settings › Members › Invite takes comma-separated emails, an "Invite as" role and teams to auto-join, then Send invites.',
        frame: 'desktop',
        layout: {
          t: 'row', children: [
            { t: 'stack', w: '220px', gap: 1, pad: 2, frame: 'panel', note: 'settings sidebar', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Administration', w: 60 },
              { t: 'text', size: 'sm', label: 'Members', w: 50 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Security', w: 50 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Billing', w: 50 },
            ] },
            { t: 'stack', grow: true, gap: 2, pad: 3, children: [
              { t: 'row', justify: 'between', children: [ { t: 'text', size: 'lg', label: 'Members', w: 20 }, { t: 'button', label: 'Invite', variant: 'primary' } ] },
              { t: 'table', cols: 4, rows: 6, header: ['Name', 'Email', 'Role', 'Joined'] },
            ] },
            { t: 'overlay', place: 'center', note: 'invite modal', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '460px', subject: true, children: [
                { t: 'text', size: 'lg', label: 'Invite to your workspace', w: 60 },
                { t: 'row', note: 'Email entry', children: [ { t: 'input', label: 'Email', multiline: true, placeholder: 'email@example.com, email2@example.com', grow: true } ] },
                { t: 'row', note: 'Role selector', children: [ { t: 'input', label: 'Invite as…', icon: 'chevron', placeholder: 'Member', grow: true } ] },
                { t: 'input', label: 'Add to teams', icon: 'chevron', placeholder: 'Engineering, Design' },
                { t: 'row', justify: 'end', note: 'Send button', children: [ { t: 'button', label: 'Send invites', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Email entry', 'Role selector', 'Send button'],
        do: ['Accept comma-separated lists of emails', 'Let invitees join chosen teams on arrival', 'Offer approved email domains to skip invites'],
        dont: ['Invite SAML users before the identity provider grants access', 'Let every user invite on paid plans by default', 'Hide which teams the invitee will join'],
        sourceUrl: 'https://linear.app/docs/invite-members',
      },
      {
        id: 'jira-space-invite-step',
        source: 'jira',
        variation: 'Onboarding step',
        name: 'Invite while the space is set up',
        summary: 'Jira: after creating a space with Rovo, a setup screen invites teammates or offers "I\'ll do this later" before opening the space.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 4, align: 'center', note: 'full-screen create-space flow', subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'space being set up in the background', children: [ { t: 'progress', value: 70 } ] },
            { t: 'text', size: 'xl', label: 'Invite your teammates', w: 40 },
            { t: 'text', size: 'sm', tone: 'muted', label: 'Your space Payments Platform is getting ready.', w: 50 },
            { t: 'stack', gap: 2, w: '440px', frame: 'card', pad: 3, children: [
              { t: 'row', wrap: true, gap: 1, frame: 'card', pad: 1, note: 'Email entry', children: [
                { t: 'chip', label: 'maria@northwind.com', removable: true },
                { t: 'input', placeholder: 'Enter names or emails', grow: true },
              ] },
              { t: 'row', note: 'Send button', children: [ { t: 'button', label: 'Next', variant: 'primary', w: '100%' } ] },
            ] },
            { t: 'button', label: 'I\'ll do this later', variant: 'link' },
          ],
        },
        anatomy: ['Email entry', 'Send button'],
        do: ['Use the waiting time for setup to invite people', 'Keep the skip link visible and neutral', 'Open the new space right after this step'],
        dont: ['Block the flow until someone is invited', 'Word the skip to make people feel guilty', 'Repeat the invite step after people skipped it'],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/create-a-new-project/',
      },
      {
        id: 'github-org-people',
        source: 'github',
        variation: 'Members admin page',
        name: 'Organization People',
        summary: 'GitHub: People page with Invite member; invites take username or email, a role and teams, and expire after seven days.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 2, pad: 2, children: [
            { t: 'stack', gap: 1, w: '220px', frame: 'panel', pad: 1, note: 'Organization permissions sidebar', children: [
              { t: 'text', size: 'sm', label: 'Members', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Outside collaborators', w: 80 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Pending collaborators', w: 80 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Invitations', w: 60 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Failed invitations', w: 70 },
            ] },
            { t: 'stack', gap: 2, grow: true, subject: true, children: [
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'input', placeholder: 'Find a member…', icon: 'search', grow: true },
                { t: 'button', label: 'Invite member', variant: 'primary' },
              ] },
              { t: 'stack', gap: 0, note: 'Members table', children: [
                { t: 'table', cols: 4, rows: 8, select: true, header: ['Member', 'Role', '2FA', 'Teams'] },
              ] },
              { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 1, note: 'Pending invites list', children: [
                { t: 'text', size: 'sm', label: 'Failed invitation · dev@contractor.io · expired', w: 60 },
                { t: 'button', label: 'Retry invitation', variant: 'secondary' },
                { t: 'button', label: 'Cancel invitation', variant: 'ghost' },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Invite member dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', children: [
                { t: 'row', note: 'Email entry', children: [ { t: 'input', placeholder: 'Search by username, full name, or email', icon: 'search', grow: true } ] },
                { t: 'stack', gap: 1, note: 'Role selector', children: [
                  { t: 'text', size: 'sm', label: 'Role in the organization', w: 60 },
                  { t: 'radio', on: true, label: 'Member' },
                  { t: 'radio', label: 'Owner' },
                ] },
                { t: 'row', note: 'Send button', children: [ { t: 'button', label: 'Send invitation', variant: 'primary', w: '100%' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Members table', 'Pending invites list', 'Email entry', 'Role selector', 'Send button'],
        do: ['List failed invitations with retry and cancel', 'Show two-factor status in the members list', 'Check a free licence exists before inviting'],
        dont: ['Let invites linger; expire them after a set time', 'Hide that invitees must enable required two-factor auth', 'Remove members without confirming seat and repository effects'],
        sourceUrl: 'https://docs.github.com/en/organizations/managing-membership-in-your-organization/inviting-users-to-join-your-organization',
      },
      {
        id: 'notion-members-settings',
        source: 'notion',
        variation: 'Members admin page',
        name: 'Settings › People',
        summary: 'Notion: Members and Guests tabs, Add members with a role picker, a secret invite link with an on/off toggle, and per-member billing.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'settings modal', subject: true, children: [
            { t: 'text', size: 'lg', label: 'People', w: 20 },
            { t: 'row', justify: 'between', align: 'center', frame: 'panel', pad: 1, note: 'Invite link', children: [
              { t: 'switch', on: true, label: 'Invite link' },
              { t: 'button', label: 'Copy link', variant: 'secondary' },
            ] },
            { t: 'tabs', items: ['Members', 'Guests', 'Groups'], active: 0, style: 'underline' },
            { t: 'row', justify: 'between', children: [
              { t: 'input', placeholder: 'Search', icon: 'search', w: '240px' },
              { t: 'row', note: 'Send button', children: [ { t: 'button', label: 'Add members', variant: 'primary' } ] },
            ] },
            { t: 'stack', gap: 0, note: 'Members table', children: [
              { t: 'table', cols: 4, rows: 6, header: ['User', 'Teamspaces', 'Groups', 'Role'] },
            ] },
            { t: 'row', note: 'Role selector', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Roles: Workspace owner · Membership admin · Member · Restricted member', w: 90 } ] },
            { t: 'row', gap: 1, align: 'center', frame: 'panel', pad: 1, note: 'Seat notice', children: [
              { t: 'text', size: 'xs', label: 'Paid plans charge per member; guests do not use a seat.', w: 85 },
            ] },
          ],
        },
        anatomy: ['Invite link', 'Members table', 'Role selector', 'Send button', 'Seat notice'],
        do: ['State that each new member adds a paid seat', 'Let admins turn the invite link off', 'Separate members and guests into their own tabs'],
        dont: ['Add people silently as paid members', 'Hide the difference between guests and members', 'Leave the invite link on after the rollout ends'],
        sourceUrl: 'https://www.notion.com/help/add-members-admins-guests-and-groups',
      },
    ],
  },

  // ───────────────────────────── login-sso ─────────────────────────────
  {
    slug: 'login-sso',
    name: 'Sign in and SSO',
    category: 'onboarding',
    level: 'screen',
    domains: ['saas', 'enterprise', 'dev-tools', 'consumer', 'public-services'],
    composedOf: ['form-layout', 'inline-validation'],
    aliases: ['login', 'sign in', 'single sign-on', 'SAML login', 'auth screen', 'passwordless'],
    names: [
      { source: 'carbon', name: 'Login', url: 'https://carbondesignsystem.com/patterns/login-pattern/' },
      { source: 'shadcn', name: 'Login blocks', url: 'https://ui.shadcn.com/blocks/login' },
    ],
    description: 'Where people prove who they are: email code, password, passkey or company SSO.',
    beginner: {
      what: 'The door into the app. You say who you are, usually by email, then prove it with a code, password or company login.',
      analogy: 'Like showing your staff badge at the front desk.',
      parts: [
        { name: 'Identifier field', what: 'An empty email field with a placeholder only.' },
        { name: 'Continue button', what: 'The main button that moves to the next step.' },
        { name: 'Provider buttons', what: 'Buttons like "Continue with Google" that vouch for you.' },
        { name: 'SSO entry', what: 'A route for people whose company manages sign-in.' },
        { name: 'Secret step', what: 'The proof step: code, password or passkey.' },
        { name: 'Help links', what: 'Links to create an account, get help or read terms.' },
      ],
    },
    variations: [
      { name: 'Email first', what: 'Ask only for the email, then choose code, passkey or SSO.', bestFor: 'Mixed personal and company accounts' },
      { name: 'Provider buttons first', what: 'A stack of sign-in methods as equal full-width buttons.', bestFor: 'Developer tools, social logins' },
      { name: 'SSO provider routing', what: 'The email domain decides which identity provider handles sign-in.', bestFor: 'Enterprise apps enforcing SSO' },
    ],
    useWhen: [
      'Protect any product that has accounts',
      'Let enterprise customers enforce their own identity provider',
      'Offer passwordless codes or passkeys to cut resets',
    ],
    avoidWhen: [
      'Avoid gating public content that needs no account',
      'Use a magic link for a single one-off action',
      'Avoid asking for a password from SSO-only domains',
    ],
    a11y: [
      'Set autocomplete to username, current-password or one-time-code',
      'Allow paste into password and code fields',
      'Show errors as text without revealing whether accounts exist',
      'Give provider buttons text labels, not logos alone',
    ],
    uiSdk: ['field', 'input', 'password-input', 'otp-input', 'button', 'label', 'separator'],
    related: ['invite-members', 'form-layout', 'inline-validation', 'otp-verification', 'two-factor-setup'],
    rules: ['input-font-size', 'one-primary-action', 'microcopy-clarity', 'error-prevention', 'recognition-over-recall', 'symmetry-order', 'aesthetic-usability', 'occams-razor'],
    variants: [
      {
        id: 'vercel-login-methods',
        source: 'vercel',
        variation: 'Provider buttons first',
        name: 'Log in to Vercel',
        summary: 'Vercel: equal full-width buttons for Email, Google, GitHub and ChatGPT, then SAML SSO and Passkey, with "Show other options".',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 4, align: 'center', subject: true, children: [
            { t: 'text', size: 'xl', label: 'Log in to Vercel', w: 30 },
            { t: 'stack', gap: 1, w: '320px', note: 'Provider buttons', children: [
              { t: 'button', label: 'Continue with Email', variant: 'secondary', w: '100%' },
              { t: 'button', label: 'Continue with Google', variant: 'secondary', w: '100%' },
              { t: 'button', label: 'Continue with GitHub', variant: 'secondary', w: '100%' },
              { t: 'button', label: 'Continue with ChatGPT', variant: 'secondary', w: '100%' },
            ] },
            { t: 'stack', gap: 1, w: '320px', note: 'SSO entry', children: [
              { t: 'button', label: 'Continue with SAML SSO', variant: 'ghost', w: '100%' },
              { t: 'button', label: 'Continue with Passkey', variant: 'ghost', w: '100%' },
              { t: 'button', label: 'Show other options', variant: 'link' },
            ] },
            { t: 'row', note: 'Help links', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Don\'t have an account? Sign Up', w: 100 } ] },
          ],
        },
        anatomy: ['Provider buttons', 'SSO entry', 'Help links'],
        do: ['Name each provider in text on its button', 'Keep SSO and passkey visible, not buried', 'Collapse rare methods under "Show other options"'],
        dont: ['Show a password field before a method is chosen', 'Make one provider look like the only option', 'Use provider logos without the provider name'],
        sourceUrl: 'https://vercel.com/login',
      },
      {
        id: 'slack-email-first',
        source: 'slack',
        variation: 'Email first',
        name: 'Sign in with email',
        summary: 'Slack: email field and Sign In With Email above Google, Microsoft and Apple; the next step offers passkey, emailed code or required SSO.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 4, pad: 4, justify: 'center', subject: true, children: [
            { t: 'stack', gap: 2, w: '380px', note: 'step 1', children: [
              { t: 'text', size: 'xl', label: 'Enter your email to sign in', w: 90 },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Or choose another way to sign in.', w: 70 },
              { t: 'row', note: 'Identifier field', children: [ { t: 'input', placeholder: 'Enter your email address', grow: true } ] },
              { t: 'row', note: 'Continue button', children: [ { t: 'button', label: 'Sign In With Email', variant: 'primary', w: '100%' } ] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'OR SIGN IN WITH', w: 40 },
              { t: 'row', gap: 1, note: 'Provider buttons', children: [
                { t: 'button', label: 'Google', variant: 'secondary' },
                { t: 'button', label: 'Microsoft', variant: 'secondary' },
                { t: 'button', label: 'Apple', variant: 'secondary' },
              ] },
              { t: 'row', note: 'Help links', children: [ { t: 'button', label: 'Having trouble? Try entering a workspace URL', variant: 'link' } ] },
            ] },
            { t: 'stack', gap: 2, w: '360px', frame: 'card', pad: 3, note: 'Secret step', children: [
              { t: 'text', size: 'lg', label: 'Check your email for a code', w: 80 },
              { t: 'row', gap: 1, justify: 'center', children: [ { t: 'input', placeholder: '–', w: '40px' }, { t: 'input', placeholder: '–', w: '40px' }, { t: 'input', placeholder: '–', w: '40px' }, { t: 'input', placeholder: '–', w: '40px' }, { t: 'input', placeholder: '–', w: '40px' }, { t: 'input', placeholder: '–', w: '40px' } ] },
              { t: 'row', note: 'SSO entry', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'If your org requires SSO, you go to its login page instead.', w: 90 } ] },
            ] },
          ],
        },
        anatomy: ['Identifier field', 'Continue button', 'Provider buttons', 'Help links', 'Secret step', 'SSO entry'],
        do: ['Use one email to reach every workspace', 'Offer a workspace URL route as a fallback', 'Accept a pasted six-digit code in one go'],
        dont: ['Expire codes before people can check their inbox', 'Ask for a password when SSO is required', 'Say "no account with that email"'],
        sourceUrl: 'https://slack.com/help/articles/212681477-Sign-in-to-Slack',
      },
      {
        id: 'notion-saml-routing',
        source: 'notion',
        variation: 'SSO provider routing',
        name: 'SAML SSO by email domain',
        summary: 'Notion: one SAML configuration sends people straight to it; several show a provider list marking the last used; none falls back to email code.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 4, pad: 4, justify: 'center', subject: true, children: [
            { t: 'stack', gap: 2, w: '340px', note: 'step 1: email', children: [
              { t: 'text', size: 'xl', label: 'Log in', w: 40 },
              { t: 'row', note: 'Identifier field', children: [ { t: 'input', label: 'Email', placeholder: 'Enter your email address…', grow: true } ] },
              { t: 'row', note: 'Continue button', children: [ { t: 'button', label: 'Continue', variant: 'primary', w: '100%' } ] },
              { t: 'row', gap: 1, note: 'Provider buttons', children: [
                { t: 'button', label: 'Continue with Google', variant: 'secondary' },
                { t: 'button', label: 'Continue with Apple', variant: 'secondary' },
              ] },
            ] },
            { t: 'stack', gap: 2, w: '340px', frame: 'card', pad: 3, note: 'SSO entry', children: [
              { t: 'text', size: 'lg', label: 'Choose how to sign in', w: 70 },
              { t: 'list', rows: 3, leading: 'icon', trailing: 'badge' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Shown when several configurations use your domain; last used is marked.', w: 95 },
            ] },
          ],
        },
        anatomy: ['Identifier field', 'Continue button', 'Provider buttons', 'SSO entry'],
        do: ['Skip the provider list when one configuration is required', 'Mark the provider the person used last', 'Keep an owner email bypass for identity provider outages'],
        dont: ['Let guests hit a SAML wall they cannot pass', 'Make people pick a provider for an unconfigured domain', 'Ask for a password from SSO-only domains'],
        sourceUrl: 'https://www.notion.com/help/saml-sso-configuration',
      },
      {
        id: 'shadcn-login-05',
        source: 'shadcn',
        variation: 'Email first',
        name: 'Email-only login block (login-05)',
        summary: 'shadcn/ui: a centred email-only form with Login, an "Or" divider, Apple and Google buttons, and terms text below.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, w: '360px', align: 'center', subject: true, children: [
            { t: 'text', size: 'sm', label: 'Acme Inc.', w: 30 },
            { t: 'text', size: 'lg', label: 'Welcome to Acme Inc.', w: 70 },
            { t: 'row', note: 'Help links', children: [ { t: 'text', size: 'xs', tone: 'muted', label: 'Don\'t have an account? Sign up', w: 100 } ] },
            { t: 'row', note: 'Identifier field', children: [ { t: 'input', label: 'Email', placeholder: 'm@example.com', grow: true } ] },
            { t: 'row', note: 'Continue button', children: [ { t: 'button', label: 'Login', variant: 'primary', w: '100%' } ] },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Or', w: 10 },
            { t: 'grid', cols: 2, gap: 1, note: 'Provider buttons', children: [
              { t: 'button', label: 'Continue with Apple', variant: 'secondary' },
              { t: 'button', label: 'Continue with Google', variant: 'secondary' },
            ] },
            { t: 'text', size: 'xs', tone: 'muted', label: 'By clicking continue, you agree to our Terms of Service and Privacy Policy.', w: 100 },
          ],
        },
        anatomy: ['Help links', 'Identifier field', 'Continue button', 'Provider buttons'],
        do: ['Ship placeholders only, never sample credentials', 'Put the sign-up link near the heading', 'Link terms and privacy under the buttons'],
        dont: ['Add a password field to an email-only flow', 'Clear the email after a failed attempt', 'Fill the email field with sample data'],
        sourceUrl: 'https://ui.shadcn.com/blocks/login',
      },
    ],
  },
  // ───────────────────────────── feature-announcement ─────────────────────────────
  {
    slug: 'feature-announcement',
    name: 'Feature announcement',
    category: 'onboarding',
    level: 'component',
    domains: ['saas', 'project-management', 'consumer', 'ai'],
    composedOf: [],
    aliases: ['what’s new', 'release notes popover', 'changelog', 'product update', 'new feature callout', 'news feed'],
    names: [
      { source: 'intercom', name: 'News', url: 'https://www.intercom.com/help/en/articles/6362251-news-explained' },
      { source: 'notion', name: 'What’s New', url: 'https://www.notion.com/releases' },
    ],
    description: 'Tells people about a change in the product, then gets out of the way.',
    beginner: {
      what: 'A small card or feed that tells you something in the app changed, why it helps, and where to read more.',
      analogy: 'Like a “new menu items” card on a café table.',
      parts: [
        { name: 'Preview image', what: 'A small picture or clip of the new thing.' },
        { name: 'Announcement title', what: 'A short headline naming the change.' },
        { name: 'Benefit list', what: 'Ticked lines saying what people gain.' },
        { name: 'Dismiss button', what: 'Closes the card so it doesn’t return.' },
        { name: 'Learn more button', what: 'Opens the full article or release note.' },
        { name: 'News item', what: 'One dated update in a list of updates.' },
        { name: 'Release date', what: 'When the update shipped.' },
      ],
    },
    variations: [
      { name: 'Anchored announcement', what: 'A small card pinned beside the changed feature, with two buttons.', bestFor: 'One change in a known spot' },
      { name: 'News feed', what: 'A dated, scrollable list of updates people can revisit anytime.', bestFor: 'Frequent releases, mixed audiences' },
    ],
    useWhen: [
      'Explain a change people will notice in a familiar screen',
      'Point to a new feature right where it lives',
      'Keep a history of updates people can browse later',
    ],
    avoidWhen: [
      'Skip it for fixes nobody will notice',
      'Avoid stacking several announcements on one screen',
      'Avoid interrupting a task people are midway through',
    ],
    a11y: [
      'Move focus to the card only when people open it',
      'Give the card a heading and a labelled close button',
      'Close with Escape and return focus to the trigger',
      'Describe the preview image or mark it decorative',
    ],
    uiSdk: ['popover', 'button', 'image', 'scroll-area', 'dialog'],
    related: ['tour-coachmarks', 'banner-alert', 'onboarding-checklist', 'notifications-inbox', 'empty-state'],
    rules: ['progressive-disclosure', 'user-control-freedom', 'von-restorff', 'microcopy-clarity', 'selective-attention'],
    variants: [
      {
        id: 'clickup-whats-new',
        source: 'clickup',
        variation: 'Anchored announcement',
        name: 'New task comments popover',
        summary: 'ClickUp: when task comments started working like Chat, a card beside Comments showed a preview, ticked benefits, and Got it and Learn more.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 30, size: 'xs', label: 'Northwind / Hiring / Senior designer', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Share' }, { t: 'button', variant: 'icon', label: '×' }] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'text', w: 60, size: 'xl', label: 'Maya Okafor – Senior designer' },
                { t: 'grid', cols: '1fr 2fr', gap: 1, children: [
                  { t: 'text', w: 60, size: 'xs', label: 'Status', tone: 'muted' }, { t: 'row', gap: 0, children: [{ t: 'badge', label: 'INTERVIEW', tone: 'accent' }] },
                  { t: 'text', w: 60, size: 'xs', label: 'Assignees', tone: 'muted' }, { t: 'avatar', size: 'sm' },
                ] },
                { t: 'text', lines: 4, size: 'sm' },
              ] },
              { t: 'stack', gap: 1, pad: 2, w: '34%', frame: 'panel', note: 'Comments panel', children: [
                { t: 'text', w: 30, size: 'sm', label: 'Comments' },
                { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
                { t: 'spacer', grow: true },
                { t: 'input', placeholder: 'Write a comment…' },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored to the left edge of the Comments panel', children: [
              { t: 'stack', gap: 2, pad: 2, w: '300px', frame: 'card', subject: true, children: [
                { t: 'stack', gap: 0, note: 'Preview image', children: [{ t: 'image', ratio: '16/9' }] },
                { t: 'row', gap: 0, note: 'Announcement title', children: [{ t: 'text', w: 100, size: 'md', label: 'Comments got a fresh look' }] },
                { t: 'text', w: 90, size: 'sm', label: 'Task comments now behave like chat messages.', tone: 'muted' },
                { t: 'stack', gap: 1, note: 'Benefit list', children: [
                  { t: 'text', w: 80, size: 'sm', label: '✓ Reply in threads' },
                  { t: 'text', w: 80, size: 'sm', label: '✓ Schedule a comment for later' },
                  { t: 'text', w: 80, size: 'sm', label: '✓ See what’s unread at a glance' },
                ] },
                { t: 'row', gap: 1, justify: 'end', children: [
                  { t: 'row', gap: 0, note: 'Dismiss button', children: [{ t: 'button', variant: 'ghost', label: 'Got it' }] },
                  { t: 'row', gap: 0, note: 'Learn more button', children: [{ t: 'button', variant: 'primary', label: 'Learn more' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Preview image', 'Announcement title', 'Benefit list', 'Dismiss button', 'Learn more button'],
        do: ['Anchor the card to the panel that changed', 'List two or three concrete gains with ticks', 'Show it once, then never again after dismissal'],
        dont: ['Block the task behind a modal for a small change', 'Write the benefits as marketing slogans', 'Hide where the old controls moved'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/44421277995415-Task-comments-now-work-like-Chat',
      },
      {
        id: 'intercom-news-feed',
        source: 'intercom',
        variation: 'News feed',
        name: 'News in the Messenger',
        summary: 'Intercom: News items live in a Messenger newsfeed targeted per audience; each item carries labels like product update, an image and a title.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 15, size: 'sm', label: 'Northwind' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'sm', label: 'Jobs' }, { t: 'text', w: 10, size: 'sm', label: 'Teams' }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 2, pad: 3, children: [{ t: 'text', w: 40, size: 'xl', label: 'Open roles' }, { t: 'list', rows: 6, leading: 'icon', trailing: 'chevron', lines: 2 }] },
            { t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'Messenger opened from the launcher', children: [
              { t: 'stack', gap: 2, pad: 2, w: '340px', frame: 'card', subject: true, children: [
                { t: 'text', w: 30, size: 'lg', label: 'News' },
                { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'News item', children: [
                  { t: 'stack', gap: 0, note: 'Preview image', children: [{ t: 'image', ratio: '16/9' }] },
                  { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Product update' }, { t: 'badge', label: 'New', tone: 'accent' }] },
                  { t: 'row', gap: 0, note: 'Announcement title', children: [{ t: 'text', w: 100, size: 'md', label: 'Save jobs and get alerts' }] },
                  { t: 'text', w: 90, size: 'sm', label: 'Bookmark roles and hear when similar ones open.', tone: 'muted' },
                ] },
                { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [
                  { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Event' }] },
                  { t: 'text', w: 90, size: 'md', label: 'Meet the design team, Jan 22' },
                ] },
                { t: 'tabs', items: ['Home', 'Messages', 'News'], active: 2, style: 'underline' },
              ] },
            ] },
          ],
        },
        anatomy: ['News item', 'Preview image', 'Announcement title'],
        do: ['Target each newsfeed to the audience it concerns', 'Label items by kind, such as update or event', 'Keep past items so people can revisit them'],
        dont: ['Badge silent items people don’t need to see', 'Rely on the feed when the launcher is hidden', 'Send every announcement to every audience'],
        sourceUrl: 'https://www.intercom.com/help/en/articles/6362251-news-explained',
      },
      {
        id: 'notion-whats-new',
        source: 'notion',
        variation: 'News feed',
        name: 'What’s New page',
        summary: 'Notion: What’s New lists releases newest first, each with a date, version tag, headline, video or image, and short sections with links.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', gap: 1, children: [{ t: 'text', w: 40, size: 'xl', label: 'What’s New' }, { t: 'text', w: 60, size: 'sm', label: 'Releases, improvements and fixes.', tone: 'muted' }] },
            { t: 'row', gap: 3, note: 'News item', children: [
              { t: 'stack', gap: 1, w: '160px', note: 'Release date', children: [{ t: 'text', w: 90, size: 'sm', label: 'December 16, 2026', tone: 'muted' }] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', gap: 0, note: 'Announcement title', children: [{ t: 'text', w: 100, size: 'lg', label: 'Now in beta: shared templates' }] },
                { t: 'stack', gap: 0, note: 'Preview image', children: [{ t: 'image', ratio: '16/9' }] },
                { t: 'text', lines: 2, size: 'sm' },
                { t: 'button', variant: 'link', label: 'Explore templates →' },
              ] },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 3, children: [
              { t: 'stack', gap: 1, w: '160px', children: [{ t: 'text', w: 90, size: 'sm', label: 'October 13, 2026', tone: 'muted' }, { t: 'badge', label: '3.8' }] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'text', w: 60, size: 'lg', label: 'Version 3.8: better search' },
                { t: 'text', lines: 3, size: 'sm' },
              ] },
            ] },
          ],
        },
        anatomy: ['Release date', 'Announcement title', 'Preview image', 'News item'],
        do: ['Date every release and keep newest first', 'Lead each entry with a short demo clip or image', 'Link each section to its help article'],
        dont: ['Bury breaking changes inside long entries', 'Drop older releases from the page', 'Use version numbers without plain-language titles'],
        sourceUrl: 'https://www.notion.com/releases',
      },
    ],
  },
]
