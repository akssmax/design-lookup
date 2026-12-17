import type { Pattern } from '#/lib/types'

/** Enterprise forms & input: custom fields, permissions, approvals, CSV import. */
export const formsEnterprisePatterns: Pattern[] = [
  // ───────────────────────────────── custom-fields ─────────────────────────────────
  {
    slug: 'custom-fields',
    name: 'Custom fields',
    category: 'forms-input',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'crm', 'project-management', 'erp'],
    composedOf: ['form-layout', 'popover-menu', 'inline-edit', 'settings-page'],
    aliases: ['custom properties', 'field configuration', 'object manager', 'add column', 'field types', 'custom attributes'],
    names: [
      { source: 'clickup', name: 'Custom Fields', url: 'https://help.clickup.com/hc/en-us/articles/6303481086487-Create-Custom-Fields' },
      { source: 'jira', name: 'Custom fields', url: 'https://support.atlassian.com/jira-cloud-administration/docs/create-a-custom-field' },
      { source: 'hubspot', name: 'Custom properties', url: 'https://knowledge.hubspot.com/properties/create-and-edit-properties' },
      { source: 'notion', name: 'Database properties', url: 'https://www.notion.com/help/database-properties' },
      { source: 'airtable', name: 'Fields', url: 'https://support.airtable.com/articles/6540330000-airtable-field-actions' },
    ],
    description: 'Let teams add their own typed fields to records and choose where they apply.',
    beginner: {
      what: 'A way for a team to add its own boxes to every record, like a "Budget" number, without a developer.',
      analogy: 'Like adding a typed column to a shared spreadsheet.',
      parts: [
        { name: 'Field list', what: 'Every extra field that exists, with its kind and where used.' },
        { name: 'Field type picker', what: 'A menu of field kinds: text, number, date, drop-down, person and more.' },
        { name: 'Field name and description', what: 'The label people see, plus short help on what to enter.' },
        { name: 'Field options', what: 'Settings for the chosen kind, like drop-down choices or currency.' },
        { name: 'Required toggle', what: 'A switch that makes people fill the field before saving.' },
        { name: 'Default value', what: 'What a new record holds until someone changes it.' },
        { name: 'Location scope', what: 'Where the field applies: a list, project, workspace or record type.' },
      ],
    },
    variations: [
      {
        name: 'Inline type picker',
        what: 'A + in the table header opens field types; configure in a small panel.',
        bestFor: 'Members adding fields mid-work',
      },
      {
        name: 'Admin field catalog',
        what: 'A settings table lists all fields; creating one runs a short wizard.',
        bestFor: 'Governed CRMs and ERPs',
      },
      {
        name: 'Context and layout config',
        what: 'One global field; contexts set options, defaults and scope per project.',
        bestFor: 'Large multi-project instances',
      },
    ],
    useWhen: [
      'Teams track attributes the built-in schema cannot predict',
      'Departments share one record type but need different data',
      'Reports and filters must work on the new data',
    ],
    avoidWhen: [
      'Nearly every customer needs it; make it built-in',
      'A one-off note where a comment is enough',
      'No admin owns the schema and fields will sprawl',
    ],
    a11y: [
      'Type picker is a listbox with arrow keys, type-ahead and text names',
      'Required fields say "Required" in text and set aria-required',
      'Help text is linked to inputs with aria-describedby',
      'Deleting a field with data opens an alert dialog focused on Cancel',
    ],
    uiSdk: ['popover', 'listbox', 'command', 'input', 'select', 'switch', 'dialog', 'drawer', 'token-input'],
    related: ['form-layout', 'inline-edit', 'data-table', 'settings-page', 'filters', 'report-builder'],
    rules: ['progressive-disclosure', 'defaults-matter', 'recognition-over-recall', 'error-prevention', 'consistency', 'cognitive-load'],
    variants: [
      {
        id: 'clickup-custom-fields',
        source: 'clickup',
        variation: 'Inline type picker',
        name: 'Fields section in a task',
        summary: 'ClickUp: inside a task, the Fields section lists custom values; its + opens Create a field, scoped On this List, then a type search.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Marketing / Website refresh' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Ask', variant: 'ghost' },
              { t: 'button', label: '✕', variant: 'icon' },
            ] },
            { t: 'text', size: 'xl', w: 50, label: 'Update pricing page' },
            { t: 'grid', cols: '120px 1fr', gap: 1, children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Status' }, { t: 'badge', label: 'IN PROGRESS', tone: 'accent' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Assignees' }, { t: 'avatar', size: 'sm' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Dates' }, { t: 'text', size: 'xs', label: 'Oct 2 → Oct 14' },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Field list', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', size: 'sm', w: 20, label: '▾ Fields' },
                { t: 'spacer', grow: true },
                { t: 'button', label: '+', variant: 'icon' },
              ] },
              { t: 'grid', cols: '160px 1fr', gap: 1, children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Budget' }, { t: 'text', size: 'xs', label: '$4,800' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Region' }, { t: 'chip', label: 'EMEA' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Launch channel' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Empty' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Legal sign-off' }, { t: 'checkbox', on: false },
              ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'menu anchored to + in the Fields header', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '280px', children: [
                { t: 'row', gap: 1, align: 'center', note: 'Location scope', children: [
                  { t: 'text', size: 'sm', w: 50, label: 'Create a field' },
                  { t: 'text', size: 'xs', tone: 'muted', w: 40, label: '› On this List' },
                ] },
                { t: 'stack', gap: 1, note: 'Field type picker', children: [
                  { t: 'input', placeholder: 'Search field types', icon: 'search' },
                  { t: 'text', size: 'sm', w: 60, label: 'Dropdown' },
                  { t: 'text', size: 'sm', w: 60, label: 'Text' },
                  { t: 'text', size: 'sm', w: 60, label: 'Date' },
                  { t: 'text', size: 'sm', w: 60, label: 'Money' },
                  { t: 'text', size: 'sm', w: 60, label: 'People' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Field list', 'Field type picker', 'Location scope'],
        do: [
          'Keep custom fields in a collapsible section below core properties',
          'Show unset fields as a muted "Empty" so gaps stay visible',
          'Say which location gets a new field before creating it',
        ],
        dont: [
          'Mix custom fields into the built-in property list',
          'Delete dropdown options without warning; they cannot be restored',
          'Create a per-task field when a List-wide one fits',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6303481086487-Create-Custom-Fields',
      },
      {
        id: 'notion-database-properties',
        source: 'notion',
        variation: 'Inline type picker',
        name: 'Database properties',
        summary: 'Notion: + after the last column adds a property; an Edit properties panel searches and edits all, with visibility per view.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'text', size: 'xl', w: 40, label: 'Content calendar' },
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'tabs', items: ['Table', 'Board', 'Calendar'], active: 0, style: 'underline' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Filter', variant: 'ghost' },
              { t: 'button', label: 'Sort', variant: 'ghost' },
              { t: 'button', label: '•••', variant: 'icon' },
              { t: 'button', label: 'New', variant: 'primary' },
            ] },
            { t: 'stack', gap: 0, note: 'Field list', children: [
              { t: 'table', cols: 6, rows: 10, header: ['Name', 'Status', 'Owner', 'Publish date', 'Channel', '+'] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Edit properties menu, anchored to the ••• settings button', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '320px', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'button', label: '‹', variant: 'icon' }, { t: 'text', size: 'sm', w: 50, label: 'New property' } ] },
                { t: 'stack', gap: 1, note: 'Field name and description', children: [
                  { t: 'input', placeholder: 'Campaign' },
                ] },
                { t: 'stack', gap: 1, note: 'Field type picker', children: [
                  { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Type' },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Text' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Number' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Select' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Multi-select' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Status' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Date' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Person' } ] },
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Relation' } ] },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 1, align: 'center', note: 'Property visibility', children: [ { t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 60, label: 'Property visibility' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Field list', 'Field name and description', 'Field type picker', 'Property visibility'],
        do: [
          'Offer + after the last column and Insert left or right',
          'Let each view hide a property without deleting it',
          'Add search to the properties panel once the list gets long',
        ],
        dont: [
          'Make hiding in one view hide the property everywhere',
          'Place Delete beside Hide without explaining the difference',
          'Force people into a separate settings page to add one property',
        ],
        sourceUrl: 'https://www.notion.com/help/database-properties',
      },
      {
        id: 'airtable-create-field',
        source: 'airtable',
        variation: 'Inline type picker',
        name: 'Create field popover',
        summary: 'Airtable: + at the far right of the field headers opens one popover for name, type, settings and description, then Create field.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'tabs', items: ['Accounts', 'Contacts', 'Renewals', '+ Add or import'], active: 2 },
            ] },
            { t: 'row', pad: 1, gap: 2, align: 'center', children: [
              { t: 'button', label: 'Grid view', variant: 'ghost' },
              { t: 'button', label: 'Hide fields', variant: 'ghost' },
              { t: 'button', label: 'Filter', variant: 'ghost' },
              { t: 'button', label: 'Group', variant: 'ghost' },
              { t: 'button', label: 'Sort', variant: 'ghost' },
              { t: 'button', label: 'Color', variant: 'ghost' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share view', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 0, note: 'Field list', children: [
              { t: 'table', cols: 6, rows: 14, select: true, header: ['Account', 'Owner', 'ARR', 'Stage', 'Renewal date', '+'] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Popover anchored to the + at the far right of the field headers', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '340px', subject: true, children: [
                { t: 'stack', gap: 1, note: 'Field name and description', children: [
                  { t: 'input', placeholder: 'Field name (optional)' },
                ] },
                { t: 'input', label: 'Field type picker', placeholder: 'Date', icon: 'chevron' },
                { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Holds a calendar date, typed or picked' },
                { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'Field options', children: [
                  { t: 'input', label: 'Date format', placeholder: 'Local (12/17/2026)', icon: 'chevron' },
                  { t: 'switch', label: 'Include time' },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'button', label: '+ Add description', variant: 'link' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Cancel', variant: 'ghost' },
                  { t: 'button', label: 'Create field', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Field list', 'Field name and description', 'Field type picker', 'Field options'],
        do: [
          'Explain the chosen type in one line under the picker',
          'Swap the settings when the type changes, showing only relevant ones',
          'Offer Insert left and Insert right on each field header',
        ],
        dont: [
          'Open a full page just to add a column',
          'Make the description mandatory; keep it one click away',
          'Reset the typed name when someone changes the type',
        ],
        sourceUrl: 'https://support.airtable.com/articles/6540330000-airtable-field-actions',
      },
      {
        id: 'salesforce-new-custom-field',
        source: 'salesforce',
        variation: 'Admin field catalog',
        name: 'New Custom Field wizard',
        summary: 'Salesforce: Object Manager › Fields & Relationships › New runs a wizard: data type, details, field-level security, then page layouts.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 10, label: 'Setup' },
              { t: 'tabs', items: ['Home', 'Object Manager'], active: 1 },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Search Setup', icon: 'search', w: '24%' },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'Object Manager sidebar for Opportunity', children: [
                { t: 'text', size: 'sm', w: 60, label: 'Details' },
                { t: 'text', size: 'sm', w: 80, label: 'Fields & Relationships' },
                { t: 'text', size: 'sm', w: 60, label: 'Page Layouts' },
                { t: 'text', size: 'sm', w: 80, label: 'Lightning Record Pages' },
                { t: 'text', size: 'sm', w: 60, label: 'Record Types' },
                { t: 'text', size: 'sm', w: 70, label: 'Validation Rules' },
                { t: 'text', size: 'sm', w: 60, label: 'Object Access' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
                { t: 'text', size: 'lg', w: 50, label: 'Opportunity – New Custom Field' },
                { t: 'row', gap: 2, wrap: true, note: 'Wizard steps', children: [
                  { t: 'chip', label: '1. Choose the field type' },
                  { t: 'chip', label: '2. Enter the details' },
                  { t: 'chip', label: '3. Establish field-level security', active: true },
                  { t: 'chip', label: '4. Add to page layouts' },
                ] },
                { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'Field name and description', children: [
                  { t: 'text', size: 'sm', w: 70, label: 'Field Label: Competitors Involved' },
                  { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'Data Type: Picklist (Multi-Select) · Field Name: Competitors_Involved__c' },
                  { t: 'row', gap: 1, note: 'Required toggle', children: [ { t: 'checkbox', label: 'Required: always require a value to save a record' } ] },
                ] },
                { t: 'stack', gap: 1, note: 'Field-level security', children: [
                  { t: 'table', cols: 3, rows: 7, header: ['Field-Level Security for Profile', 'Visible', 'Read-Only'] },
                ] },
                { t: 'row', gap: 2, justify: 'end', frame: 'bar', pad: 2, children: [
                  { t: 'button', label: 'Previous', variant: 'secondary' },
                  { t: 'button', label: 'Next', variant: 'primary' },
                  { t: 'button', label: 'Cancel', variant: 'ghost' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Wizard steps', 'Field name and description', 'Required toggle', 'Field-level security'],
        do: [
          'Ask who can see and edit the field while creating it',
          'Generate the API name from the label, but allow edits',
          'Let admins untick layouts when a field suits one record type',
        ],
        dont: [
          'Make new fields visible to every profile by default',
          'Add the field to every layout without asking',
          'Hide the Required option away from the details step',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/projects/create-an-opportunity-record-type-for-npsp/create-new-fields-and-page-layouts',
      },
      {
        id: 'hubspot-properties',
        source: 'hubspot',
        variation: 'Admin field catalog',
        name: 'Properties settings',
        summary: 'HubSpot: Settings › Properties lists fields per object; Create property needs a label and type, with Edit more options for rules and access.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Settings sidebar', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Data Management' },
              { t: 'text', size: 'sm', w: 50, label: 'Properties' },
              { t: 'text', size: 'sm', w: 50, label: 'Objects' },
              { t: 'text', size: 'sm', w: 60, label: 'Data Quality' },
              { t: 'text', size: 'sm', w: 60, label: 'Integrations' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'text', size: 'lg', w: 30, label: 'Properties' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Create property', variant: 'primary' },
              ] },
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'input', label: 'Select an object', placeholder: 'Contact properties', icon: 'chevron', w: '30%' },
                { t: 'input', placeholder: 'Search properties', icon: 'search', w: '30%' },
                { t: 'button', label: 'All groups', variant: 'secondary' },
              ] },
              { t: 'stack', gap: 0, note: 'Field list', children: [
                { t: 'table', cols: 4, rows: 12, header: ['Name', 'Group', 'Field type', 'Created by'] },
              ] },
            ] },
            { t: 'overlay', place: 'right', note: 'Create property right panel (modal)', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '360px', subject: true, children: [
                { t: 'text', size: 'md', w: 50, label: 'Create property' },
                { t: 'input', label: 'Field name and description', placeholder: 'Customer tier' },
                { t: 'input', label: 'Field type picker', placeholder: 'Dropdown select', icon: 'chevron' },
                { t: 'button', label: 'Edit more options', variant: 'link' },
                { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Details · Field type · Documentation · Rules · Sensitive Data · Manage access · Preview' },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Create property', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Field list', 'Field name and description', 'Field type picker', 'Edit more options'],
        do: [
          'Let the quick path need only a label and a field type',
          'Scope the list to one object at a time',
          'Offer a preview of how the field behaves on a record',
        ],
        dont: [
          'Force every admin through all advanced tabs',
          'Mix archived properties into the main list',
          'Let two properties share one label on the same object',
        ],
        sourceUrl: 'https://knowledge.hubspot.com/properties/create-and-edit-properties',
      },
      {
        id: 'jira-field-contexts',
        source: 'jira',
        variation: 'Context and layout config',
        name: 'Field contexts and field schemes',
        summary: 'Jira: field contexts give one field different options and defaults per space and work type; field schemes decide where it is required.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 15, label: 'Settings' },
              { t: 'tabs', items: ['System', 'Work items', 'Spaces', 'Apps'], active: 1 },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Work items settings sidebar', children: [
                { t: 'text', size: 'sm', w: 50, label: 'Work types' },
                { t: 'text', size: 'sm', w: 50, label: 'Workflows' },
                { t: 'text', size: 'sm', w: 40, label: 'Fields' },
                { t: 'text', size: 'sm', w: 60, label: 'Field schemes' },
                { t: 'text', size: 'sm', w: 70, label: 'Permission schemes' },
                { t: 'text', size: 'sm', w: 50, label: 'Priorities' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Fields / Region' },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'text', size: 'lg', w: 50, label: 'Contexts and default value' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Add new context', variant: 'primary' },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Context card', children: [
                  { t: 'text', size: 'sm', w: 60, label: 'Default Configuration Scheme for Region' },
                  { t: 'row', gap: 2, note: 'Location scope', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Work types and spaces' }, { t: 'text', size: 'xs', w: 50, label: 'Global context (all work items)' } ] },
                  { t: 'row', gap: 2, note: 'Default value', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Default value' }, { t: 'text', size: 'xs', w: 20, label: 'None' } ] },
                  { t: 'row', gap: 2, note: 'Field options', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Options' }, { t: 'chip', label: 'EMEA' }, { t: 'chip', label: 'APAC' }, { t: 'chip', label: 'Americas' } ] },
                  { t: 'row', gap: 2, children: [ { t: 'button', label: 'Edit context', variant: 'link' }, { t: 'button', label: 'Edit options', variant: 'link' }, { t: 'button', label: 'Edit default value', variant: 'link' } ] },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Context card', children: [
                  { t: 'text', size: 'sm', w: 50, label: 'Finance spaces' },
                  { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Work types and spaces' }, { t: 'text', size: 'xs', w: 50, label: 'Invoice, Expense · FIN, PROC' } ] },
                  { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Default value' }, { t: 'text', size: 'xs', w: 20, label: 'EMEA' } ] },
                  { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Options' }, { t: 'chip', label: 'EMEA' }, { t: 'chip', label: 'UK & Ireland' }, { t: 'chip', label: 'DACH' } ] },
                  { t: 'row', gap: 2, children: [ { t: 'button', label: 'Edit context', variant: 'link' }, { t: 'button', label: 'Edit options', variant: 'link' }, { t: 'button', label: 'Edit default value', variant: 'link' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Context card', 'Location scope', 'Default value', 'Field options'],
        do: [
          'Use contexts for team-specific options instead of new fields',
          'Show each context\'s spaces and work types on its card',
          'Keep where-and-required apart from which-values',
        ],
        dont: [
          'Create a near-identical field for one team\'s options',
          'Let two contexts overlap without saying which one wins',
          'Hide the global context below scoped ones',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-cloud-administration/docs/what-are-field-contexts',
      },
    ],
  },

  // ───────────────────────────────── permissions-matrix ─────────────────────────────────
  {
    slug: 'permissions-matrix',
    name: 'Permissions matrix',
    category: 'forms-input',
    level: 'screen',
    domains: ['enterprise', 'saas', 'erp', 'crm', 'dev-tools'],
    composedOf: ['data-table', 'settings-page', 'assignee-picker', 'modal-dialog', 'confirm-destructive'],
    aliases: ['roles and permissions', 'access control', 'RBAC', 'permission scheme', 'sharing settings', 'user roles'],
    names: [
      { source: 'salesforce', name: 'Permission sets', url: 'https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_objects' },
      { source: 'jira', name: 'Permission schemes', url: 'https://support.atlassian.com/jira-cloud-administration/docs/grant-or-revoke-permissions-in-a-scheme/' },
      { source: 'clickup', name: 'Custom Role Permissions', url: 'https://help.clickup.com/hc/en-us/articles/6309195687959-Manage-Custom-Role-permissions' },
      { source: 'github', name: 'Repository roles', url: 'https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization' },
      { source: 'vercel', name: 'Role-based access control', url: 'https://vercel.com/docs/rbac/managing-team-members' },
    ],
    description: 'Decide who can do what: permission tables, member roles, sharing and layered sets.',
    beginner: {
      what: 'A screen that controls what each person or group may see and change, often as a grid of ticks.',
      analogy: 'Like an office key chart: who gets which keys.',
      parts: [
        { name: 'Role columns', what: 'Named groups like Admin or Viewer, shown across the top.' },
        { name: 'Permission rows', what: 'Allowed actions, like "Delete projects", grouped by area.' },
        { name: 'Permission checkbox', what: 'A tick where a role meets an action; ticked means allowed.' },
        { name: 'Inherited indicator', what: 'Shows access that comes from a parent team, folder or organisation.' },
        { name: 'Resource scope', what: 'What the rules cover: company, project, folder or file.' },
        { name: 'Member list', what: 'The people and teams with access, each with a role.' },
        { name: 'Save bar', what: 'Save and Cancel, so a batch of changes applies together.' },
      ],
    },
    variations: [
      {
        name: 'Permission table',
        what: 'Permissions as rows, with role columns or a "granted to" list.',
        bestFor: 'Admins defining custom roles',
      },
      {
        name: 'Member role list',
        what: 'People and teams listed, each with a role select.',
        bestFor: 'Small fixed role sets',
      },
      {
        name: 'Share dialog',
        what: 'Per-item dialog: invite with a role, see access, set link reach.',
        bestFor: 'Ad hoc sharing by end users',
      },
      {
        name: 'Layered permission sets',
        what: 'A base profile plus stackable sets; access is their sum.',
        bestFor: 'Least-privilege CRM and ERP orgs',
      },
    ],
    useWhen: [
      'More than two roles exist, or admins need custom roles',
      'Access must be auditable: who granted what, when',
      'Rights cascade from organisation to team to project',
    ],
    avoidWhen: [
      'Only owner and member exist; a role select suffices',
      'End users share one document; use a share dialog',
      'Non-admins would face hundreds of fine-grained permissions',
    ],
    a11y: [
      'Use a real table with role column headers and permission row headers',
      'Arrow keys move between cells; Space toggles; focus stays visible',
      'Locked or inherited cells are disabled with a text reason',
      'Never use colour alone for granted, denied or inherited',
    ],
    uiSdk: ['checkbox', 'select', 'combobox', 'tooltip', 'dialog', 'alert-dialog', 'toast', 'tabs', 'switch'],
    related: ['settings-page', 'invite-members', 'audit-log', 'data-table', 'confirm-destructive', 'assignee-picker'],
    rules: ['information-density', 'color-not-only', 'error-prevention', 'feedback-and-system-status', 'alignment-grid', 'proximity'],
    variants: [
      {
        id: 'clickup-custom-roles',
        source: 'clickup',
        variation: 'Permission table',
        name: 'Custom Role Permissions table',
        summary: 'ClickUp: Role Permissions shows a column per role with a toggle per permission; new roles inherit from Admin, Member or Guest.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'All settings sidebar', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Acme Workspace' },
              { t: 'text', size: 'sm', w: 50, label: 'Settings' },
              { t: 'text', size: 'sm', w: 40, label: 'People' },
              { t: 'text', size: 'sm', w: 40, label: 'Teams' },
              { t: 'text', size: 'sm', w: 80, label: 'Security & Permissions' },
              { t: 'text', size: 'sm', w: 50, label: 'ClickApps' },
              { t: 'text', size: 'sm', w: 50, label: 'Audit Logs' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', w: 40, label: 'Security & Permissions' },
              { t: 'tabs', items: ['Advanced', 'Role Permissions'], active: 1 },
              { t: 'text', size: 'sm', w: 40, label: 'Custom Role Permissions' },
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'input', placeholder: 'Search permissions', icon: 'search', w: '34%' },
                { t: 'spacer', grow: true },
                { t: 'button', label: '+ Create workspace role', variant: 'primary' },
              ] },
              { t: 'grid', cols: '2fr 1fr 1fr 1fr 1fr', gap: 1, note: 'Role columns', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Permission' },
                { t: 'text', size: 'xs', w: 60, label: 'Admin' },
                { t: 'text', size: 'xs', w: 60, label: 'Member' },
                { t: 'text', size: 'xs', w: 60, label: 'Guest' },
                { t: 'text', size: 'xs', w: 80, label: 'Ops Lead •••' },
              ] },
              { t: 'grid', cols: '2fr 1fr 1fr 1fr 1fr', gap: 1, note: 'Permission rows', children: [
                { t: 'text', size: 'sm', w: 70, label: 'Manage Users' },
                { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'Manage Teams' },
                { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'Edit Statuses' },
                { t: 'switch', on: true }, { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'Manage Tags' },
                { t: 'switch', on: true }, { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false },
                { t: 'text', size: 'sm', w: 70, label: 'Manage Custom Fields' },
                { t: 'switch', on: true }, { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'Custom Roles' },
                { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: false },
                { t: 'text', size: 'sm', w: 70, label: 'Create Spaces' },
                { t: 'switch', on: true }, { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'Delete Items' },
                { t: 'switch', on: true }, { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false },
                { t: 'text', size: 'sm', w: 70, label: 'Exporting' },
                { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: true },
                { t: 'text', size: 'sm', w: 70, label: 'View Audit Logs' },
                { t: 'switch', on: true }, { t: 'switch', on: false }, { t: 'switch', on: false }, { t: 'switch', on: false },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Create workspace role dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '380px', children: [
                { t: 'text', size: 'md', w: 60, label: 'Create workspace role' },
                { t: 'input', label: 'Role name', placeholder: 'Ops Lead' },
                { t: 'stack', gap: 1, note: 'Inherited indicator', children: [
                  { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Inherit permissions from' },
                  { t: 'radio', label: 'Admin' },
                  { t: 'radio', label: 'Member', on: true },
                  { t: 'radio', label: 'Guest' },
                ] },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Create', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Role columns', 'Permission rows', 'Inherited indicator'],
        do: [
          'Start each new role from Admin, Member or Guest',
          'Group permissions under headings and add a search box',
          'Ask where people go when their role is deleted',
        ],
        dont: [
          'Show toggle state by colour alone',
          'Hide rename, duplicate and delete away from the role header',
          'Let anyone but owners and custom admins edit roles',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309195687959-Manage-Custom-Role-permissions',
      },
      {
        id: 'jira-permission-scheme', example: null,
        source: 'jira',
        variation: 'Permission table',
        name: 'Permission scheme',
        summary: 'Jira: a permission scheme lists each permission and who holds it; many spaces share one scheme, so edits apply to all.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 15, label: 'Settings' },
              { t: 'tabs', items: ['System', 'Work items', 'Spaces', 'Apps'], active: 1 },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'row', gap: 2, align: 'center', note: 'Resource scope', children: [
                { t: 'text', size: 'lg', w: 40, label: 'Engineering permission scheme' },
                { t: 'badge', label: 'Used by 14 spaces' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Actions', variant: 'secondary' },
              ] },
              { t: 'text', size: 'sm', tone: 'muted', w: 80, label: 'Changes apply to every space that uses this scheme.' },
              { t: 'text', size: 'sm', w: 30, label: 'Space permissions' },
              { t: 'stack', gap: 1, note: 'Permission rows', children: [
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Administer Spaces' }, { t: 'chip', label: 'Space role: Administrators' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Browse Spaces' }, { t: 'chip', label: 'Group: eng-all' }, { t: 'chip', label: 'Application access: Jira' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
              ] },
              { t: 'text', size: 'sm', w: 30, label: 'Work item permissions' },
              { t: 'stack', gap: 1, children: [
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Create Work Items' }, { t: 'chip', label: 'Space role: Members' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Edit Work Items' }, { t: 'chip', label: 'Space role: Members' }, { t: 'chip', label: 'Reporter' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Delete Work Items' }, { t: 'chip', label: 'Space role: Administrators' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 25, label: 'Assignable User' }, { t: 'chip', label: 'Space role: Members' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Update', variant: 'link' } ] },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Update dialog for one permission', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', children: [
                { t: 'text', size: 'md', w: 60, label: 'Edit Work Items' },
                { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Granted to' },
                { t: 'stack', gap: 1, note: 'Grantee types', children: [
                  { t: 'radio', label: 'Space role', on: true },
                  { t: 'radio', label: 'Application access' },
                  { t: 'radio', label: 'Group' },
                  { t: 'radio', label: 'Any logged in user' },
                  { t: 'radio', label: 'Current assignee' },
                  { t: 'radio', label: 'Reporter' },
                  { t: 'radio', label: 'Single user' },
                ] },
                { t: 'input', placeholder: 'Members', icon: 'chevron' },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Update', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Resource scope', 'Permission rows', 'Grantee types'],
        do: [
          'Show how many spaces share the scheme next to its name',
          'Allow roles, groups, single users and reporter-style grantees',
          'Grant to roles rather than named people',
        ],
        dont: [
          'Edit a shared scheme when only one space needs it',
          'Grant broad rights to any logged-in user without a warning',
          'Bury the grantee list behind a second click per permission',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-cloud-administration/docs/grant-or-revoke-permissions-in-a-scheme/',
      },
      {
        id: 'github-repo-roles',
        source: 'github',
        variation: 'Member role list',
        name: 'Collaborators and teams',
        summary: 'GitHub: a repository lists people and teams with one role each, Read to Admin, above an organisation-wide base role.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, frame: 'bar', note: 'Resource scope', children: [
              { t: 'text', size: 'md', w: 30, label: 'acme-corp / billing-service' },
              { t: 'tabs', items: ['Code', 'Issues', 'Pull requests', 'Actions', 'Security', 'Settings'], active: 5 },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '22%', note: 'Settings sidebar', children: [
                { t: 'text', size: 'sm', w: 40, label: 'General' },
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Access' },
                { t: 'text', size: 'sm', w: 80, label: 'Collaborators and teams' },
                { t: 'text', size: 'sm', w: 50, label: 'Moderation options' },
                { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Code and automation' },
                { t: 'text', size: 'sm', w: 40, label: 'Branches' },
                { t: 'text', size: 'sm', w: 30, label: 'Rules' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
                { t: 'row', gap: 2, frame: 'card', pad: 2, align: 'center', note: 'Inherited indicator', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 40, label: 'Base role' }, { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'All 214 members of acme-corp can read this repository' } ] },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'text', size: 'md', w: 30, label: 'Manage access' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Add people', variant: 'secondary' },
                  { t: 'button', label: 'Add teams', variant: 'secondary' },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'checkbox' },
                  { t: 'input', placeholder: 'Find people or a team…', icon: 'search', grow: true },
                  { t: 'button', label: 'Role: All', variant: 'ghost' },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Member list', children: [
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox' }, { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 40, label: 'payments-core' }, { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Team · 9 members' } ] }, { t: 'spacer', grow: true }, { t: 'button', label: 'Role: Maintain ▾', variant: 'secondary' }, { t: 'button', label: '×', variant: 'icon' } ] },
                  { t: 'divider' },
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox' }, { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 40, label: 'sre-oncall' }, { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Team · 6 members' } ] }, { t: 'spacer', grow: true }, { t: 'button', label: 'Role: Write ▾', variant: 'secondary' }, { t: 'button', label: '×', variant: 'icon' } ] },
                  { t: 'divider' },
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox' }, { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 40, label: 'mira-okafor' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Outside collaborator' } ] }, { t: 'spacer', grow: true }, { t: 'button', label: 'Role: Triage ▾', variant: 'secondary' }, { t: 'button', label: '×', variant: 'icon' } ] },
                  { t: 'divider' },
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'checkbox' }, { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [ { t: 'text', size: 'sm', w: 40, label: 'dkim' }, { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Member' } ] }, { t: 'spacer', grow: true }, { t: 'button', label: 'Role: Admin ▾', variant: 'secondary' }, { t: 'button', label: '×', variant: 'icon' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Resource scope', 'Inherited indicator', 'Member list'],
        do: [
          'Order roles from least to most access, one line each',
          'Show the organisation base role above the member list',
          'Prefer adding teams over individual people',
        ],
        dont: [
          'Hide that someone already has access through the organisation',
          'Grant Admin to unblock one task; Maintain usually suffices',
          'Mix outside collaborators with members without a label',
        ],
        sourceUrl: 'https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization',
      },
      {
        id: 'vercel-team-members',
        source: 'vercel',
        variation: 'Member role list',
        name: 'Team members and roles',
        summary: 'Vercel: Settings › Members invites by email with a team role, Manage Role changes it later, and only Contributors get project roles.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Team settings sidebar', children: [
              { t: 'text', size: 'sm', w: 40, label: 'General' },
              { t: 'text', size: 'sm', w: 40, label: 'Billing' },
              { t: 'text', size: 'sm', w: 40, label: 'Members' },
              { t: 'text', size: 'sm', w: 80, label: 'Pending Invitations' },
              { t: 'text', size: 'sm', w: 50, label: 'Security & Privacy' },
              { t: 'text', size: 'sm', w: 50, label: 'Access Groups' },
            ] },
            { t: 'stack', gap: 3, pad: 3, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', w: 30, label: 'Members' },
              { t: 'stack', gap: 2, frame: 'card', pad: 3, note: 'Invite row', children: [
                { t: 'text', size: 'sm', w: 50, label: 'Invite new members' },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'input', placeholder: 'jane@northwind.dev', grow: true },
                  { t: 'input', placeholder: 'Developer', icon: 'chevron', w: '22%' },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'button', label: 'Add more', variant: 'ghost' },
                  { t: 'button', label: 'Assign Project Roles', variant: 'ghost' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Invite', variant: 'primary' },
                ] },
              ] },
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'input', placeholder: 'Search…', icon: 'search', w: '40%' }, { t: 'button', label: 'All roles', variant: 'secondary' } ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Member list', children: [
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'sm', w: 30, label: 'Priya Raman' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'priya@northwind.dev' } ] }, { t: 'text', size: 'sm', w: 15, label: 'Owner' }, { t: 'button', label: 'Manage Role', variant: 'secondary' }, { t: 'button', label: '…', variant: 'icon' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'sm', w: 30, label: 'Tomás Ortega' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'tomas@northwind.dev' } ] }, { t: 'text', size: 'sm', w: 15, label: 'Developer' }, { t: 'button', label: 'Manage Role', variant: 'secondary' }, { t: 'button', label: '…', variant: 'icon' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'sm', w: 30, label: 'Ana Silva' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'ana@agency.io' } ] }, { t: 'text', size: 'sm', w: 15, label: 'Contributor' }, { t: 'badge', label: '2 projects' }, { t: 'button', label: 'Manage Role', variant: 'secondary' }, { t: 'button', label: '…', variant: 'icon' } ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'sm', w: 30, label: 'Lee Chen' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'lee@northwind.dev' } ] }, { t: 'text', size: 'sm', w: 15, label: 'Billing' }, { t: 'button', label: 'Manage Role', variant: 'secondary' }, { t: 'button', label: '…', variant: 'icon' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite row', 'Member list', 'Manage Role'],
        do: [
          'Pick the role in the same row as the email',
          'List pending invitations separately, with their expiry',
          'Reveal project roles only for the role that needs them',
        ],
        dont: [
          'Let the last Owner demote themselves',
          'Show project-role pickers on every invite',
          'Remove a member without a confirmation step',
        ],
        sourceUrl: 'https://vercel.com/docs/rbac/managing-team-members',
      },
      {
        id: 'figma-share-modal',
        source: 'figma',
        variation: 'Share dialog',
        name: 'Share modal',
        summary: 'Figma: the Share modal pairs an invite field with can view or can edit, an audience setting, folder access and Copy link.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'sm', w: 30, label: 'Checkout redesign / Flows v3' },
              { t: 'spacer', grow: true },
              { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' },
              { t: 'button', label: 'Share', variant: 'primary' },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Layers panel', children: [ { t: 'list', rows: 10, leading: 'icon', trailing: 'none' } ] },
              { t: 'grid', cols: 3, gap: 3, pad: 4, grow: true, note: 'Canvas with frames', children: [
                { t: 'image', ratio: '9/16' }, { t: 'image', ratio: '9/16' }, { t: 'image', ratio: '9/16' },
              ] },
              { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Properties panel', children: [ { t: 'list', rows: 8, leading: 'none', trailing: 'none' } ] },
            ] },
            { t: 'overlay', place: 'center', note: 'Share modal', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '460px', subject: true, children: [
                { t: 'text', size: 'md', w: 40, label: 'Share this file' },
                { t: 'row', gap: 2, align: 'center', note: 'Invite field', children: [
                  { t: 'input', placeholder: 'Add emails or user groups', grow: true },
                  { t: 'input', placeholder: 'can edit', icon: 'chevron', w: '24%' },
                  { t: 'button', label: 'Send invite', variant: 'primary' },
                ] },
                { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 2, note: 'Audience access', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'stack', gap: 0, grow: true, children: [ { t: 'text', size: 'sm', w: 60, label: 'Only invited people' }, { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'Who has access · What they can do' } ] },
                  { t: 'text', size: 'sm', w: 15, label: 'can view' },
                ] },
                { t: 'row', gap: 2, align: 'center', note: 'Inherited indicator', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'text', size: 'sm', w: 60, label: 'People in Checkout redesign folder' },
                  { t: 'spacer', grow: true },
                  { t: 'text', size: 'sm', w: 15, label: 'can edit' },
                ] },
                { t: 'stack', gap: 1, note: 'Member list', children: [
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Dana Whitfield (you)' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', w: 10, label: 'owner' } ] },
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'Kenji Mori' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', w: 15, label: 'can edit ▾' } ] },
                  { t: 'row', gap: 2, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 40, label: 'legal-review@acme.com' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', w: 15, label: 'can view ▾' } ] },
                ] },
                { t: 'divider' },
                { t: 'row', gap: 2, align: 'center', children: [
                  { t: 'button', label: 'Copy link to Dev Mode', variant: 'ghost' },
                  { t: 'button', label: 'Get embed code', variant: 'ghost' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Copy link', variant: 'secondary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Invite field', 'Audience access', 'Inherited indicator', 'Member list', 'Copy link'],
        do: [
          'Set who has access separately from what they can do',
          'Show folder access apart from direct invites',
          'Explain a missing Anyone option when an admin disabled it',
        ],
        dont: [
          'Default new files to anyone-with-link can edit',
          'Merge inherited and direct members into one list',
          'Hide link settings behind the invite field',
        ],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360040531773-Share-files-and-prototypes',
      },
      {
        id: 'salesforce-permission-sets',
        source: 'salesforce',
        variation: 'Layered permission sets',
        name: 'Permission set object settings',
        summary: 'Salesforce: users get one profile plus stackable permission sets and groups; object settings tick Read through Modify All, with field access below.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 10, label: 'Setup' },
              { t: 'tabs', items: ['Home', 'Object Manager'], active: 0 },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Quick Find', icon: 'search', w: '22%' },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Permission Sets › Deal Desk Access › Object Settings' },
              { t: 'row', gap: 2, align: 'center', note: 'Resource scope', children: [
                { t: 'text', size: 'lg', w: 30, label: 'Contracts' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'View Summary', variant: 'secondary' },
                { t: 'button', label: 'Manage Assignments', variant: 'secondary' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Permission rows', children: [
                { t: 'text', size: 'sm', w: 30, label: 'Object Permissions' },
                { t: 'grid', cols: 6, gap: 1, note: 'Permission checkbox', children: [
                  { t: 'checkbox', label: 'Read', on: true },
                  { t: 'checkbox', label: 'Create', on: true },
                  { t: 'checkbox', label: 'Edit', on: true },
                  { t: 'checkbox', label: 'Delete', on: false },
                  { t: 'checkbox', label: 'View All Records', on: false },
                  { t: 'checkbox', label: 'Modify All Records', on: false },
                ] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Field permissions', children: [
                { t: 'text', size: 'sm', w: 30, label: 'Field Permissions' },
                { t: 'table', cols: 3, rows: 8, header: ['Field Name', 'Read Access', 'Edit Access'] },
              ] },
              { t: 'row', gap: 2, frame: 'panel', pad: 2, align: 'center', note: 'Inherited indicator', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', size: 'sm', w: 80, label: 'Included in groups: Deal Desk, Account Executives, Renewals' },
              ] },
            ] },
            { t: 'row', frame: 'bar', pad: 2, gap: 2, justify: 'end', note: 'Save bar', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Editing: Contracts object settings' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Cancel', variant: 'secondary' },
              { t: 'button', label: 'Save', variant: 'primary' },
            ] },
          ],
        },
        anatomy: ['Resource scope', 'Permission rows', 'Permission checkbox', 'Field permissions', 'Inherited indicator', 'Save bar'],
        do: [
          'Keep profiles minimal; grant access through permission sets',
          'Bundle sets into groups that match a job',
          'Offer a summary of which set grants each right',
        ],
        dont: [
          'Grant View All or Modify All lightly; they bypass sharing',
          'Clone many near-identical profiles for small differences',
          'Remove access from a set but forget the profile',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_objects',
      },
    ],
  },

  // ───────────────────────────────── approval-workflow ─────────────────────────────────
  {
    slug: 'approval-workflow',
    name: 'Approval workflow',
    category: 'forms-input',
    level: 'flow',
    domains: ['enterprise', 'erp', 'crm', 'dev-tools', 'saas', 'public-services'],
    composedOf: ['master-detail', 'status-badge', 'comments-mentions', 'activity-feed', 'notifications-inbox', 'modal-dialog'],
    aliases: ['approval process', 'sign-off', 'approval routing', 'review and approve', 'workflow transitions', 'approval inbox'],
    names: [
      { source: 'salesforce', name: 'Approval processes', url: 'https://trailhead.salesforce.com/content/learn/modules/lex_implementation_chatter/lex_implementation_chatter_approvals' },
      { source: 'fiori', name: 'My Inbox', url: 'https://help.sap.com/docs/SAP_FIORI/d2c296c4f32d4f2a9e3752f58d5ef222/ca39ef400efe4820826a108153a30b38.html' },
      { source: 'netsuite', name: 'Approval Routing', url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2396564.html' },
      { source: 'asana', name: 'Approvals', url: 'https://help.asana.com/s/article/approvals' },
      { source: 'github', name: 'Pull request reviews', url: 'https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request' },
    ],
    description: 'Route a request through approvers who approve, reject or delegate, with visible status.',
    beginner: {
      what: 'A way to get a "yes" from the right people before something happens, step by step, visible to all.',
      analogy: 'Like an expense form needing your manager\'s signature.',
      parts: [
        { name: 'Request summary', what: 'The key facts of what is being approved: amount, requester, reason, attachments.' },
        { name: 'Approval chain', what: 'The ordered list of approvers or steps, and which ones are done.' },
        { name: 'Status timeline', what: 'A dated history: submitted, approved by, rejected by, comments.' },
        { name: 'Approve / reject actions', what: 'The buttons the current approver uses to decide.' },
        { name: 'Comment field', what: 'A box to explain the decision; often required when rejecting.' },
        { name: 'Delegation', what: 'Handing the decision to someone else, for example while away.' },
        { name: 'SLA indicator', what: 'A due date or timer showing waiting time and lateness.' },
      ],
    },
    variations: [
      {
        name: 'Approver inbox',
        what: 'One list of everything awaiting me, with a detail pane to decide.',
        bestFor: 'High-volume approvers',
      },
      {
        name: 'Record approval panel',
        what: 'Status, actions and history sit on the record itself.',
        bestFor: 'ERP and CRM records',
      },
      {
        name: 'Workflow transitions',
        what: 'Approval is a status; moving past it needs an approver.',
        bestFor: 'Issue and service trackers',
      },
      {
        name: 'Review gate',
        what: 'Reviewers approve or request changes; merge stays blocked until rules pass.',
        bestFor: 'Code and content releases',
      },
    ],
    useWhen: [
      'An action has money, legal or security impact',
      'Policy picks approvers by amount, department or risk',
      'Auditors need a record of who approved what',
    ],
    avoidWhen: [
      'Low-risk actions where undo or a notification is enough',
      'Approvals that are always rubber-stamped',
      'The only approver is also the requester',
    ],
    a11y: [
      'Show each step\'s status in text, not colour dots alone',
      'Reject opens a dialog that focuses a required comment',
      'Announce outcomes in a live region and focus the next item',
      'Inbox supports arrow keys and listed shortcuts',
    ],
    uiSdk: ['timeline', 'button', 'textarea', 'dialog', 'alert-dialog', 'combobox', 'toast', 'listbox', 'menu'],
    related: ['notifications-inbox', 'audit-log', 'master-detail', 'status-badge', 'comments-mentions', 'activity-feed'],
    rules: ['feedback-and-system-status', 'one-primary-action', 'visual-hierarchy', 'microcopy-clarity', 'keyboard-first', 'error-prevention'],
    variants: [
      {
        id: 'fiori-my-inbox',
        source: 'fiori',
        variation: 'Approver inbox',
        name: 'My Inbox',
        summary: 'SAP Fiori: My Inbox lists workflow tasks from many apps beside a detail view, with Approve, Reject, Claim, Forward and Suspend.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', frame: 'bar', tone: 'inverse', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 20, label: 'My Inbox' },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Search', icon: 'search', w: '22%' },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '34%', frame: 'panel', note: 'Task list', children: [
                { t: 'row', gap: 1, align: 'center', children: [ { t: 'text', size: 'sm', w: 40, label: 'Tasks (27)' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Sort', variant: 'icon' }, { t: 'button', label: 'Filter', variant: 'icon' } ] },
                { t: 'stack', gap: 0, frame: 'card', pad: 1, children: [ { t: 'text', size: 'sm', w: 80, label: 'Approve Purchase Order 4500018732' }, { t: 'row', gap: 1, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Nordwind Metals · 48,210 EUR' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'High', tone: 'accent' } ] }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Due 19.12.2026' } ] },
                { t: 'stack', gap: 0, pad: 1, children: [ { t: 'text', size: 'sm', w: 70, label: 'Approve Leave Request – K. Mori' }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: '23.12–02.01 · Medium' } ] },
                { t: 'divider' },
                { t: 'stack', gap: 0, pad: 1, children: [ { t: 'text', size: 'sm', w: 70, label: 'Approve Supplier Invoice 5105600442' }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Aquila Freight · 3,940 EUR' } ] },
                { t: 'divider' },
                { t: 'stack', gap: 0, pad: 1, children: [ { t: 'text', size: 'sm', w: 70, label: 'Approve Travel Expense – Lisbon' }, { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'P. Raman · 1,120 EUR' } ] },
                { t: 'divider' },
                { t: 'stack', gap: 0, pad: 1, children: [ { t: 'text', size: 'sm', w: 70, label: 'Release Contract 4600001207' }, { t: 'text', size: 'xs', tone: 'accent', w: 50, label: 'Overdue by 2 days' } ] },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'stack', gap: 1, note: 'Request summary', children: [
                  { t: 'text', size: 'lg', w: 70, label: 'Approve Purchase Order 4500018732' },
                  { t: 'row', gap: 3, children: [
                    { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Created by J. Weber' },
                    { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Priority: High' },
                    { t: 'text', size: 'xs', w: 20, label: 'Due 19.12.2026' },
                  ] },
                ] },
                { t: 'tabs', items: ['Description', 'Comments (2)', 'Attachments (1)', 'Objects'], active: 0 },
                { t: 'grid', cols: 3, gap: 2, children: [
                  { t: 'text', size: 'sm', w: 80, label: 'Supplier: Nordwind Metals GmbH' },
                  { t: 'text', size: 'sm', w: 80, label: 'Net value: 48,210.00 EUR' },
                  { t: 'text', size: 'sm', w: 80, label: 'Plant: 1010 Hamburg' },
                ] },
                { t: 'table', cols: 4, rows: 5, header: ['Item', 'Material', 'Quantity', 'Net price'] },
              ] },
            ] },
            { t: 'row', frame: 'bar', pad: 2, gap: 2, justify: 'end', note: 'Approve / reject actions', children: [
              { t: 'button', label: 'Approve', variant: 'primary' },
              { t: 'button', label: 'Reject', variant: 'secondary' },
              { t: 'row', gap: 1, note: 'Delegation', children: [
                { t: 'button', label: 'Claim', variant: 'ghost' },
                { t: 'button', label: 'Forward', variant: 'ghost' },
                { t: 'button', label: 'Suspend', variant: 'ghost' },
              ] },
              { t: 'button', label: 'Show Log', variant: 'ghost' },
              { t: 'button', label: '•••', variant: 'icon' },
            ] },
          ],
        },
        anatomy: ['Task list', 'Request summary', 'Approve / reject actions', 'Delegation'],
        do: [
          'Give approve and reject distinct emphasis and a comment option',
          'Show priority and due date on every list item',
          'Let people forward a task with a note',
        ],
        dont: [
          'Send approvers to the source app for routine decisions',
          'Keep a forwarded task in the sender\'s list',
          'Give housekeeping actions the same weight as decisions',
        ],
        sourceUrl: 'https://help.sap.com/docs/SAP_FIORI/d2c296c4f32d4f2a9e3752f58d5ef222/ca39ef400efe4820826a108153a30b38.html',
      },
      {
        id: 'netsuite-po-approval',
        source: 'netsuite',
        variation: 'Record approval panel',
        name: 'Purchase order approval',
        summary: 'NetSuite: a workflow-routed purchase order shows Pending Approval, a Next Approver field, and Approve and Reject buttons for that approver.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'sm', w: 15, label: 'Transactions' },
              { t: 'text', size: 'sm', w: 15, label: 'Lists' },
              { t: 'text', size: 'sm', w: 15, label: 'Reports' },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Search', icon: 'search', w: '22%' },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'row', gap: 2, align: 'center', note: 'Request summary', children: [
                { t: 'text', size: 'lg', w: 30, label: 'Purchase Order' },
                { t: 'text', size: 'md', w: 15, label: 'PO1043' },
                { t: 'badge', label: 'Pending Approval', tone: 'accent' },
              ] },
              { t: 'row', gap: 2, note: 'Approve / reject actions', children: [
                { t: 'button', label: 'Approve', variant: 'primary' },
                { t: 'button', label: 'Reject', variant: 'secondary' },
                { t: 'button', label: 'Edit', variant: 'secondary' },
                { t: 'button', label: 'Back', variant: 'ghost' },
                { t: 'button', label: 'Actions ▾', variant: 'ghost' },
              ] },
              { t: 'text', size: 'sm', w: 30, label: 'Primary Information' },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Vendor' }, { t: 'text', size: 'sm', w: 70, label: 'Aquila Office Supply' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Date' }, { t: 'text', size: 'sm', w: 40, label: '12/15/2026' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Total' }, { t: 'text', size: 'sm', w: 40, label: '$18,450.00' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Employee' }, { t: 'text', size: 'sm', w: 60, label: 'Marco Bianchi' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Department' }, { t: 'text', size: 'sm', w: 60, label: 'Facilities' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Subsidiary' }, { t: 'text', size: 'sm', w: 60, label: 'Acme US' } ] },
              ] },
              { t: 'row', gap: 4, frame: 'panel', pad: 2, note: 'Approval chain', children: [
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Approval Status' }, { t: 'text', size: 'sm', w: 60, label: 'Pending Approval' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Next Approver' }, { t: 'text', size: 'sm', w: 60, label: 'Grace Liu (Supervisor)' } ] },
                { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Purchase Limit' }, { t: 'text', size: 'sm', w: 60, label: '$10,000.00' } ] },
              ] },
              { t: 'tabs', items: ['Items', 'Shipping', 'Billing', 'Communication', 'System Information'], active: 0 },
              { t: 'table', cols: 5, rows: 5, header: ['Item', 'Quantity', 'Rate', 'Amount', 'Department'] },
            ] },
          ],
        },
        anatomy: ['Request summary', 'Approve / reject actions', 'Approval chain'],
        do: [
          'Show approval status and next approver as record fields',
          'Route by clear rules such as purchase limit and supervisor',
          'Give approvers a queue, not only emails',
        ],
        dont: [
          'Show Approve and Reject to people who are not approving',
          'Let edits after approval pass without re-approval',
          'Hide who approved inside a separate report',
        ],
        sourceUrl: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2396564.html',
      },
      {
        id: 'salesforce-approval-process',
        source: 'salesforce',
        variation: 'Record approval panel',
        name: 'Approval process on a record',
        summary: 'Salesforce: an approval process adds Submit for Approval and an Approval History list to the record, and can post requests to Chatter.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'button', label: '⋮⋮⋮', variant: 'icon' },
              { t: 'text', size: 'sm', w: 10, label: 'Sales' },
              { t: 'tabs', items: ['Home', 'Opportunities', 'Accounts', 'Contacts', 'Reports'], active: 2 },
            ] },
            { t: 'row', frame: 'card', pad: 2, gap: 2, align: 'center', note: 'Request summary', children: [
              { t: 'icon', size: 'md' },
              { t: 'stack', gap: 0, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Account' }, { t: 'text', size: 'lg', w: 40, label: 'Northwind Traders' } ] },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Submit for Approval', variant: 'primary' },
              { t: 'button', label: 'Edit', variant: 'secondary' },
              { t: 'button', label: '▾', variant: 'icon' },
            ] },
            { t: 'row', gap: 2, pad: 2, children: [
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'tabs', items: ['Related', 'Details', 'News'], active: 0 },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Status timeline', children: [
                  { t: 'text', size: 'sm', w: 40, label: 'Approval History (3)' },
                  { t: 'table', cols: 5, rows: 3, header: ['Step Name', 'Date', 'Status', 'Assigned To', 'Comments'] },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [ { t: 'text', size: 'sm', w: 30, label: 'Contacts (4)' }, { t: 'list', rows: 3, leading: 'avatar', trailing: 'none' } ] },
              ] },
              { t: 'stack', gap: 2, w: '38%', frame: 'card', pad: 2, note: 'Chatter feed with the approval post', children: [
                { t: 'tabs', items: ['Chatter', 'Activity'], active: 0 },
                { t: 'stack', gap: 1, frame: 'panel', pad: 2, children: [
                  { t: 'row', gap: 1, align: 'center', children: [ { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Priya Raman requested approval' } ] },
                  { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'Account Number NT-2291 · Owner: Priya Raman' },
                  { t: 'row', gap: 2, note: 'Approve / reject actions', children: [ { t: 'button', label: 'Approve', variant: 'primary' }, { t: 'button', label: 'Reject', variant: 'secondary' } ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Request summary', 'Status timeline', 'Approve / reject actions'],
        do: [
          'Put submit and history on the record page itself',
          'Say whether first response or all approvers decide',
          'Let approvers act from the feed, email or record',
        ],
        dont: [
          'Leave the approval history off the layout',
          'Let ineligible records be submitted and fail later',
          'Make the submitter guess who the approver is',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/lex_implementation_chatter/lex_implementation_chatter_approvals',
      },
      {
        id: 'jsm-request-approval',
        source: 'jira',
        variation: 'Workflow transitions',
        name: 'Service request approval',
        summary: 'Jira Service Management: an approval step on a status shows approvers a "This requires your approval" panel; deciding moves the request on.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Service space sidebar', children: [
              { t: 'text', size: 'sm', w: 60, label: 'IT Service Desk' },
              { t: 'text', size: 'sm', w: 40, label: 'Queues' },
              { t: 'text', size: 'sm', w: 60, label: 'All open' },
              { t: 'text', size: 'sm', w: 70, label: 'Waiting for approval' },
              { t: 'text', size: 'sm', w: 60, label: 'Assigned to me' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'ITSD-4821' },
              { t: 'text', size: 'lg', w: 70, label: 'New laptop: MacBook Pro 14" for design team' },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Approval panel', children: [
                { t: 'text', size: 'sm', w: 50, label: 'This requires your approval' },
                { t: 'text', size: 'xs', tone: 'muted', w: 70, label: '1 of 2 approvals needed · Raj Patel approved' },
                { t: 'row', gap: 2, note: 'Approve / reject actions', children: [ { t: 'button', label: 'Approve', variant: 'primary' }, { t: 'button', label: 'Decline', variant: 'secondary' } ] },
              ] },
              { t: 'stack', gap: 1, note: 'Request summary', children: [
                { t: 'text', size: 'sm', w: 30, label: 'Description' },
                { t: 'text', size: 'sm', lines: 3, label: 'Replacement for a 2019 laptop that no longer gets updates. Cost centre 4410, budget approved in Q4 plan.' },
              ] },
              { t: 'tabs', items: ['All', 'Comments', 'History', 'Approvals'], active: 1 },
              { t: 'input', placeholder: 'Add internal note / Reply to customer', multiline: true },
              { t: 'list', rows: 2, leading: 'avatar', trailing: 'none', lines: 2 },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '30%', note: 'Details panel', children: [
              { t: 'button', label: 'Waiting for approval ▾', variant: 'secondary' },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Approvers' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' } ] },
                { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Request type' }, { t: 'text', size: 'xs', w: 40, label: 'Request new hardware' } ] },
                { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Reporter' }, { t: 'text', size: 'xs', w: 40, label: 'Elena Novak' } ] },
                { t: 'row', gap: 2, note: 'SLA indicator', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Time to resolution' }, { t: 'badge', label: '6h left', tone: 'accent' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Approval panel', 'Approve / reject actions', 'Request summary', 'Details panel', 'SLA indicator'],
        do: [
          'Tie approval to one status and transition automatically',
          'Show how many approvals remain and who approved',
          'Let approvers decide from email or chat too',
        ],
        dont: [
          'Show Approve and Decline to non-approvers',
          'Let requests wait in approval with no time indicator',
          'Hide the approval panel below the activity feed',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-service-management-cloud/docs/approve-or-decline-a-request-from-the-new-issue-view/',
      },
      {
        id: 'github-pr-review',
        source: 'github',
        variation: 'Review gate',
        name: 'Pull request review',
        summary: 'GitHub: Review changes collects a summary and Comment, Approve or Request changes; merging is blocked only when a rule requires reviews.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, frame: 'bar', children: [
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'lg', w: 50, label: 'Add retry with backoff to webhook sender #4821' }, { t: 'badge', label: 'Open', tone: 'accent' } ] },
              { t: 'tabs', items: ['Conversation', 'Commits 6', 'Checks 12', 'Files changed 9'], active: 3 },
            ] },
            { t: 'row', gap: 2, pad: 2, align: 'center', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: '9 files · +214 −38' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Review changes ▾', variant: 'primary' },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'File tree', children: [ { t: 'list', rows: 9, leading: 'icon', trailing: 'none' } ] },
              { t: 'stack', gap: 2, pad: 2, grow: true, note: 'Request summary', children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [ { t: 'text', size: 'sm', w: 50, label: 'src/webhooks/sender.ts' }, { t: 'text', size: 'xs', lines: 6, tone: 'muted', label: 'diff lines' } ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [ { t: 'text', size: 'sm', w: 50, label: 'src/webhooks/backoff.ts' }, { t: 'text', size: 'xs', lines: 5, tone: 'muted', label: 'diff lines' } ] },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'Review box opened from Review changes', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '380px', subject: true, children: [
                { t: 'text', size: 'sm', w: 40, label: 'Finish your review' },
                { t: 'stack', gap: 0, note: 'Comment field', children: [ { t: 'input', placeholder: 'Leave a comment', multiline: true } ] },
                { t: 'stack', gap: 1, note: 'Approve / reject actions', children: [
                  { t: 'radio', label: 'Comment' },
                  { t: 'radio', label: 'Approve', on: true },
                  { t: 'radio', label: 'Request changes' },
                ] },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Submit review', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Request summary', 'Comment field', 'Approve / reject actions'],
        do: [
          'Batch line comments into one review with one decision',
          'Keep comment-only feedback as a separate choice',
          'Say on the merge box which rules still block',
        ],
        dont: [
          'Let authors approve their own pull request',
          'Imply Request changes blocks merging when no rule enforces it',
          'Submit each line comment as its own notification',
        ],
        sourceUrl: 'https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request',
      },
      {
        id: 'asana-approval-tasks',
        source: 'asana',
        variation: 'Record approval panel',
        name: 'Approval tasks',
        summary: 'Asana: any task can be an approval; the approver picks Approve, Request changes or Reject, shown green, orange or red.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 30, label: 'Spring campaign assets' },
              { t: 'tabs', items: ['Overview', 'List', 'Board', 'Timeline', 'Files'], active: 1 },
            ] },
            { t: 'stack', gap: 1, pad: 2, note: 'Status timeline', children: [
              { t: 'table', cols: 4, rows: 2, header: ['Task name', 'Assignee', 'Due date', 'Approval'] },
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'badge', label: 'Approved', tone: 'accent' }, { t: 'text', size: 'sm', w: 40, label: 'Hero banner – final copy' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', w: 15, label: 'Dec 12' } ] },
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'badge', label: 'Changes requested', tone: 'accent' }, { t: 'text', size: 'sm', w: 40, label: 'Email header 600×200' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', w: 15, label: 'Dec 15' } ] },
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'badge', label: 'Rejected', tone: 'accent' }, { t: 'text', size: 'sm', w: 40, label: 'Billboard concept B' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', w: 15, label: 'Dec 15' } ] },
              { t: 'row', gap: 2, align: 'center', children: [ { t: 'badge', label: 'Pending' }, { t: 'text', size: 'sm', w: 40, label: 'Social cut-downs (5)' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', w: 15, label: 'Dec 18' } ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'Task details pane', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '400px', subject: true, children: [
                { t: 'row', gap: 2, note: 'Approve / reject actions', children: [
                  { t: 'button', label: 'Approve', variant: 'primary' },
                  { t: 'button', label: 'Request changes', variant: 'secondary' },
                  { t: 'button', label: 'Reject', variant: 'secondary' },
                ] },
                { t: 'stack', gap: 1, note: 'Request summary', children: [
                  { t: 'text', size: 'lg', w: 70, label: 'Social cut-downs (5)' },
                  { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Approver' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', w: 30, label: 'Hannah Cole' } ] },
                  { t: 'row', gap: 2, children: [ { t: 'text', size: 'xs', tone: 'muted', w: 20, label: 'Due date' }, { t: 'text', size: 'xs', w: 30, label: 'Dec 18' } ] },
                  { t: 'grid', cols: 3, gap: 1, children: [ { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' } ] },
                ] },
                { t: 'divider' },
                { t: 'list', rows: 2, leading: 'avatar', trailing: 'none', lines: 2 },
                { t: 'input', label: 'Comment field', placeholder: 'Explain what to change…', multiline: true },
              ] },
            ] },
          ],
        },
        anatomy: ['Status timeline', 'Request summary', 'Approve / reject actions', 'Comment field'],
        do: [
          'Offer Request changes between approve and reject',
          'Pair each decision with a comment',
          'Use a rule to route changes back to the requester',
        ],
        dont: [
          'Rely on the coloured mark without a text label',
          'Close the task on Request changes with nobody assigned',
          'Hide the decision buttons below the description',
        ],
        sourceUrl: 'https://help.asana.com/s/article/approvals',
      },
    ],
  },

  // ───────────────────────────────── csv-import ─────────────────────────────────
  {
    slug: 'csv-import',
    name: 'CSV import',
    category: 'forms-input',
    level: 'flow',
    domains: ['saas', 'enterprise', 'crm', 'erp', 'commerce', 'project-management'],
    composedOf: ['file-upload', 'stepper-wizard', 'data-table', 'inline-validation', 'progress-indicator', 'toast'],
    aliases: ['data import', 'bulk upload', 'import wizard', 'spreadsheet import', 'column mapping', 'migrate data'],
    names: [
      { source: 'hubspot', name: 'Import', url: 'https://knowledge.hubspot.com/import-and-export/import-objects' },
      { source: 'salesforce', name: 'Data Import Wizard', url: 'https://trailhead.salesforce.com/content/learn/projects/import-and-export-with-data-management-tools/use-the-data-import-wizard' },
      { source: 'jira', name: 'External System Import (CSV)', url: 'https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file' },
      { source: 'linear', name: 'Import assistants', url: 'https://linear.app/docs/import-issues' },
      { source: 'airtable', name: 'Import data', url: 'https://support.airtable.com/articles/9412806945-importing-third-party-data-into-airtable' },
    ],
    description: 'Load many records from a spreadsheet: upload, map columns, fix errors, then import.',
    beginner: {
      what: 'A guided way to load a spreadsheet of rows at once: match columns to fields, fix problems, then add.',
      analogy: 'Like labelling moving boxes by room before unpacking.',
      parts: [
        { name: 'Upload step', what: 'Where you choose the file and the kind of records.' },
        { name: 'Column mapping', what: 'Each file column paired with the field it fills, or skip.' },
        { name: 'Validation report', what: 'How many rows are fine and how many have problems.' },
        { name: 'Error fix table', what: 'Problem rows with bad cells marked, fixable in place.' },
        { name: 'Import options', what: 'Create new only, update existing, and the matching column.' },
        { name: 'Confirm summary', what: 'A last check: how many records will be created, updated or skipped.' },
        { name: 'Progress and result', what: 'Progress while running, then a report of failed rows.' },
      ],
    },
    variations: [
      {
        name: 'Multi-step wizard',
        what: 'Separate steps for object, options, upload, mapping, review and start, with a step indicator.',
        bestFor: 'CRMs and ERPs with dedupe rules',
      },
      {
        name: 'Single-page mapper',
        what: 'One screen previews the data with a field choice per column.',
        bestFor: 'Flexible databases and small files',
      },
      {
        name: 'Modal quick import',
        what: 'A small dialog with a file, one or two options and review.',
        bestFor: 'Fixed-template catalog imports',
      },
      {
        name: 'Tool-to-tool importer',
        what: 'Connects to the old tool, fetches data, then maps users.',
        bestFor: 'Switching tools at scale',
      },
    ],
    useWhen: [
      'People move hundreds of records from spreadsheets or tools',
      'Batches are regularly exported from another system',
      'Setting up catalogs, contacts, vendors, users or tasks',
    ],
    avoidWhen: [
      'A live sync or API would keep data fresh',
      'Only a handful of records; a form is faster',
      'Deeply nested data a flat file cannot express',
    ],
    a11y: [
      'The drop zone is also a keyboard-reachable file button',
      'Each mapping row pairs a column header with a labelled select',
      'Errors name the row and column in text, not only red fill',
      'Progress uses a progressbar role and a live region for results',
    ],
    uiSdk: ['file-input', 'select', 'combobox', 'progress', 'checkbox', 'radio', 'dialog', 'toast', 'tabs'],
    related: ['file-upload', 'stepper-wizard', 'data-table', 'inline-validation', 'progress-indicator', 'notifications-inbox'],
    rules: ['error-prevention', 'feedback-and-system-status', 'progressive-disclosure', 'microcopy-clarity', 'defaults-matter', 'recognition-over-recall', 'peak-end'],
    variants: [
      {
        id: 'hubspot-import',
        source: 'hubspot',
        variation: 'Multi-step wizard',
        name: 'Advanced import with mapping',
        summary: 'HubSpot: an import chooses create, update or both per object, maps each column to a property, and fixes errored values before finishing.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 20, label: 'Import' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, note: 'Wizard steps', children: [
                { t: 'chip', label: 'Objects' }, { t: 'chip', label: 'Files' }, { t: 'chip', label: 'Upload' }, { t: 'chip', label: 'Map', active: true }, { t: 'chip', label: 'Details' },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'text', size: 'lg', w: 50, label: 'Map columns in your file' },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, align: 'center', note: 'Validation report', children: [ { t: 'text', size: 'xs', tone: 'muted', w: 40, label: '1,284 rows' }, { t: 'button', label: '3 errors', variant: 'secondary' } ] },
              ] },
              { t: 'row', gap: 2, frame: 'panel', pad: 2, align: 'center', note: 'Import options', children: [
                { t: 'text', size: 'sm', w: 30, label: 'Choose how to import' },
                { t: 'input', placeholder: 'Create and update', icon: 'chevron', w: '30%' },
                { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Email is used as the unique identifier' },
              ] },
              { t: 'grid', cols: 4, gap: 1, note: 'Column mapping', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Column from file' },
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Preview' },
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Import As' },
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'HubSpot Property' },
                { t: 'text', size: 'sm', w: 50, label: 'Email' }, { t: 'text', size: 'xs', w: 70, label: 'li.wei@orbit.io' }, { t: 'input', placeholder: 'Contact property', icon: 'chevron' }, { t: 'input', placeholder: 'Email', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 50, label: 'First' }, { t: 'text', size: 'xs', w: 70, label: 'Li' }, { t: 'input', placeholder: 'Contact property', icon: 'chevron' }, { t: 'input', placeholder: 'First name', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 50, label: 'Company' }, { t: 'text', size: 'xs', w: 70, label: 'Orbit Labs' }, { t: 'input', placeholder: 'Company property', icon: 'chevron' }, { t: 'input', placeholder: 'Company name', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 50, label: 'Tier' }, { t: 'text', size: 'xs', w: 70, label: 'Gold' }, { t: 'input', placeholder: 'Contact property', icon: 'chevron' }, { t: 'input', placeholder: 'Customer tier', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 50, label: 'Notes 2' }, { t: 'text', size: 'xs', w: 70, label: '—' }, { t: 'input', placeholder: "Don't import column", icon: 'chevron' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Skipped' },
              ] },
              { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Back', variant: 'secondary' }, { t: 'button', label: 'Next', variant: 'primary' } ] },
            ] },
            { t: 'overlay', place: 'right', note: 'Error fix table', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '340px', note: 'Right panel opened from the errors button', children: [
                { t: 'text', size: 'md', w: 60, label: 'Edit errored values' },
                { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'Column "Lifecycle stage" · 3 values do not match an option' },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 30, label: 'Prospect' }, { t: 'input', placeholder: 'Lead', icon: 'chevron', grow: true } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 30, label: 'Cust.' }, { t: 'input', placeholder: 'Customer', icon: 'chevron', grow: true } ] },
                { t: 'row', gap: 2, align: 'center', children: [ { t: 'text', size: 'sm', w: 30, label: 'MQL ' }, { t: 'input', placeholder: 'Marketing qualified lead', icon: 'chevron', grow: true } ] },
                { t: 'button', label: 'Done', variant: 'primary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Wizard steps', 'Import options', 'Column mapping', 'Validation report', 'Error fix table'],
        do: [
          'Ask create, update or both before mapping',
          'Show a sample value beside every mapped column',
          'Let people fix bad values during mapping',
        ],
        dont: [
          'Allow updates without a unique identifier mapped',
          'Drop unmapped columns silently; mark them Don\'t import',
          'Hide the error count until after the import',
        ],
        sourceUrl: 'https://knowledge.hubspot.com/import-and-export/import-objects',
      },
      {
        id: 'salesforce-data-import-wizard',
        source: 'salesforce',
        variation: 'Multi-step wizard',
        name: 'Data Import Wizard',
        summary: 'Salesforce: the Data Import Wizard asks data type, add or update with a match field, and file location, then maps fields and runs a job.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'text', size: 'md', w: 30, label: 'Data Import Wizard' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, note: 'Wizard steps', children: [ { t: 'chip', label: 'Choose data', active: true }, { t: 'chip', label: 'Edit mapping' }, { t: 'chip', label: 'Start import' } ] },
            ] },
            { t: 'grid', cols: 3, gap: 3, pad: 3, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Upload step', children: [
                { t: 'text', size: 'sm', w: 80, label: 'What kind of data are you importing?' },
                { t: 'tabs', items: ['Standard Objects', 'Custom Objects'], active: 0, style: 'pill' },
                { t: 'text', size: 'sm', w: 60, label: 'Accounts and Contacts' },
                { t: 'text', size: 'sm', w: 30, label: 'Leads', tone: 'accent' },
                { t: 'text', size: 'sm', w: 40, label: 'Solutions' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Import options', children: [
                { t: 'text', size: 'sm', w: 80, label: 'What do you want to do?' },
                { t: 'radio', label: 'Add new records', on: true },
                { t: 'radio', label: 'Update existing records' },
                { t: 'radio', label: 'Add new and update existing records' },
                { t: 'input', label: 'Match Lead by', placeholder: 'Email', icon: 'chevron' },
                { t: 'input', label: 'Assign New Leads to this Source', placeholder: 'Trade Show', icon: 'chevron' },
                { t: 'checkbox', label: 'Trigger workflow rules and processes for new and updated records' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Where is your data located?', children: [
                { t: 'text', size: 'sm', w: 80, label: 'Where is your data located?' },
                { t: 'radio', label: 'CSV', on: true },
                { t: 'radio', label: 'Outlook CSV' },
                { t: 'radio', label: 'Gmail CSV' },
                { t: 'button', label: 'Choose File', variant: 'secondary' },
                { t: 'text', size: 'xs', tone: 'muted', w: 70, label: 'expo-leads-dec.csv · 1,284 rows' },
                { t: 'input', label: 'Character Code', placeholder: 'ISO-8859-1 (General US & Western European)', icon: 'chevron' },
              ] },
            ] },
            { t: 'stack', gap: 1, pad: 3, note: 'Column mapping', children: [
              { t: 'table', cols: 4, rows: 4, header: ['Edit', 'Mapped Salesforce Object', 'CSV Header', 'Example'] },
            ] },
            { t: 'row', frame: 'bar', pad: 2, gap: 2, justify: 'end', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Next', variant: 'primary' } ] },
          ],
        },
        anatomy: ['Wizard steps', 'Upload step', 'Import options', 'Column mapping'],
        do: [
          'Ask add, update or both and require a match field',
          'Ask whether imported rows should trigger automations',
          'Hand off to a job page and an email',
        ],
        dont: [
          'Reveal object limits only after the upload',
          'Map only by exact header text; offer manual mapping',
          'Keep people waiting in the wizard during the load',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/projects/import-and-export-with-data-management-tools/use-the-data-import-wizard',
      },
      {
        id: 'jira-csv-importer',
        source: 'jira',
        variation: 'Multi-step wizard',
        name: 'External system CSV import',
        summary: 'Jira: the CSV importer runs Setup, Map spaces, Map fields and Map values, then Begin Import with a detailed log.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 3, w: '22%', frame: 'panel', note: 'Wizard steps', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'CSV import' },
              { t: 'text', size: 'sm', w: 50, label: '1 Setup' },
              { t: 'text', size: 'sm', w: 50, label: '2 Map spaces' },
              { t: 'text', size: 'sm', w: 50, label: '3 Map fields', tone: 'accent' },
              { t: 'text', size: 'sm', w: 50, label: '4 Map values' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', size: 'lg', w: 40, label: 'Map fields' },
              { t: 'text', size: 'sm', tone: 'muted', w: 90, label: 'Tick each CSV field to import and pick the Jira field it fills. One field must hold the Summary.' },
              { t: 'grid', cols: '1fr 2fr 1fr', gap: 1, note: 'Column mapping', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'CSV field' },
                { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Jira field' },
                { t: 'text', size: 'xs', tone: 'muted', w: 80, label: 'Map field value' },
                { t: 'checkbox', label: 'Title', on: true }, { t: 'input', placeholder: 'Summary', icon: 'chevron' }, { t: 'checkbox' },
                { t: 'checkbox', label: 'Type', on: true }, { t: 'input', placeholder: 'Work type', icon: 'chevron' }, { t: 'checkbox', on: true },
                { t: 'checkbox', label: 'State', on: true }, { t: 'input', placeholder: 'Status', icon: 'chevron' }, { t: 'checkbox', on: true },
                { t: 'checkbox', label: 'Owner', on: true }, { t: 'input', placeholder: 'Assignee', icon: 'chevron' }, { t: 'checkbox' },
                { t: 'checkbox', label: 'Severity', on: true }, { t: 'input', placeholder: 'Priority', icon: 'chevron' }, { t: 'checkbox', on: true },
                { t: 'checkbox', label: 'Sprint goal' }, { t: 'input', placeholder: 'Select a field', icon: 'chevron' }, { t: 'checkbox' },
              ] },
              { t: 'row', gap: 2, frame: 'panel', pad: 2, align: 'center', note: 'Progress and result', children: [
                { t: 'text', size: 'sm', w: 50, label: 'Last run: 1,912 of 1,920 work items created' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Download a detailed log', variant: 'link' },
                { t: 'button', label: 'Save the configuration', variant: 'link' },
              ] },
              { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Back', variant: 'secondary' }, { t: 'button', label: 'Next', variant: 'primary' } ] },
            ] },
          ],
        },
        anatomy: ['Wizard steps', 'Column mapping', 'Progress and result'],
        do: [
          'Map values as well as columns',
          'Offer to save the mapping as a reusable configuration',
          'End with a downloadable log of created and failed items',
        ],
        dont: [
          'Require every column; let people untick extras',
          'Start before the Summary field is mapped',
          'Discard the mapping when the import finishes',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file',
      },
      {
        id: 'airtable-csv-import',
        source: 'airtable',
        variation: 'Single-page mapper',
        name: 'Import data into a table',
        summary: 'Airtable: Import data › CSV file uploads, picks the target table, then Adjust your import with field-type and header toggles.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children: [
              { t: 'tabs', items: ['Vendors ▾', 'Purchase orders', 'Invoices', '+ Add or import'], active: 0 },
            ] },
            { t: 'table', cols: 6, rows: 12, select: true, header: ['Vendor', 'Category', 'Contact', 'Country', 'Payment terms', 'Status'] },
            { t: 'overlay', place: 'center', note: 'Import your file dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '620px', subject: true, children: [
                { t: 'text', size: 'md', w: 50, label: 'Import your file' },
                { t: 'row', gap: 2, align: 'center', note: 'Upload step', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'text', size: 'sm', w: 40, label: 'vendors-2026.csv · 842 rows' },
                  { t: 'spacer', grow: true },
                  { t: 'input', label: 'Import into', placeholder: 'Vendors', icon: 'chevron', w: '34%' },
                ] },
                { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'Import options', children: [
                  { t: 'text', size: 'sm', w: 40, label: 'Adjust your import' },
                  { t: 'row', gap: 4, children: [ { t: 'switch', label: 'Auto-select field types', on: true }, { t: 'switch', label: 'Use the first row as headers', on: true } ] },
                ] },
                { t: 'grid', cols: '24px 2fr 1fr 2fr', gap: 1, note: 'Column mapping', children: [
                  { t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 60, label: 'Vendor name' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Single line text' }, { t: 'text', size: 'xs', w: 70, label: 'Harbor Metals Ltd' },
                  { t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 60, label: 'Category' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Single select' }, { t: 'text', size: 'xs', w: 70, label: 'Raw materials' },
                  { t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 60, label: 'Contact email' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Email' }, { t: 'text', size: 'xs', w: 70, label: 'ap@harbormetals.co.uk' },
                  { t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 60, label: 'Payment terms' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Single select' }, { t: 'text', size: 'xs', w: 70, label: 'Net 30' },
                  { t: 'checkbox', on: false }, { t: 'text', size: 'sm', w: 60, label: 'Legacy ID' }, { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Number' }, { t: 'text', size: 'xs', w: 70, label: '100482' },
                ] },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Back', variant: 'ghost' }, { t: 'button', label: 'Import', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Upload step', 'Import options', 'Column mapping'],
        do: [
          'Let people untick unwanted columns beside a sample value',
          'Guess field types, but let people switch guessing off',
          'Start the import from the destination table',
        ],
        dont: [
          'Assume the first row is a header without saying so',
          'Hide each column\'s guessed type',
          'Create a new table when people chose an existing one',
        ],
        sourceUrl: 'https://support.airtable.com/articles/9412806945-importing-third-party-data-into-airtable',
      },
      {
        id: 'linear-import-assistant',
        source: 'linear',
        variation: 'Tool-to-tool importer',
        name: 'Import assistant',
        summary: 'Linear: admins import from Jira, GitHub, Asana or Shortcut through Setup, Review, Choose what to import, Map users and Confirm.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'Workspace settings sidebar', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 50, label: 'Administration' },
              { t: 'text', size: 'sm', w: 50, label: 'Workspace' },
              { t: 'text', size: 'sm', w: 40, label: 'Teams' },
              { t: 'text', size: 'sm', w: 40, label: 'Members' },
              { t: 'text', size: 'sm', w: 50, label: 'Security' },
              { t: 'text', size: 'sm', w: 60, label: 'Import / Export' },
              { t: 'text', size: 'sm', w: 40, label: 'Billing' },
            ] },
            { t: 'stack', gap: 2, pad: 4, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', w: 40, label: 'Import from Jira' },
              { t: 'row', gap: 1, note: 'Wizard steps', children: [
                { t: 'chip', label: 'Setup' }, { t: 'chip', label: 'Review' }, { t: 'chip', label: 'Choose what to import' }, { t: 'chip', label: 'Map users', active: true }, { t: 'chip', label: 'Confirm' },
              ] },
              { t: 'text', size: 'sm', tone: 'muted', w: 80, label: 'Choose how each Jira user should appear in Linear.' },
              { t: 'grid', cols: '2fr 2fr', gap: 1, note: 'Column mapping', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Jira user' },
                { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Linear user' },
                { t: 'text', size: 'sm', w: 60, label: 'Sofia Marin · 312 issues' }, { t: 'input', placeholder: 'Map to: sofia@acme.dev', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 60, label: 'Dev Patel · 208 issues' }, { t: 'input', placeholder: 'Map to: dev@acme.dev', icon: 'chevron' },
                { t: 'text', size: 'sm', w: 60, label: 'jira-bot · 1,044 issues' }, { t: 'input', placeholder: "Don't import", icon: 'chevron' },
                { t: 'text', size: 'sm', w: 60, label: 'Olu Ade (contractor)' }, { t: 'input', placeholder: 'Create user from email', icon: 'chevron' },
              ] },
              { t: 'row', gap: 2, frame: 'panel', pad: 2, align: 'center', note: 'Confirm summary', children: [
                { t: 'text', size: 'sm', w: 80, label: 'Next: 1,486 issues, 22 projects and 41 labels into team Platform' },
              ] },
              { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Back', variant: 'ghost' }, { t: 'button', label: 'Continue', variant: 'primary' } ] },
            ] },
          ],
        },
        anatomy: ['Wizard steps', 'Column mapping', 'Confirm summary'],
        do: [
          'Show what was fetched before anything is written',
          'Let each user be skipped, created or matched',
          'Offer a way to delete a whole import',
        ],
        dont: [
          'Import every stale item by default',
          'Duplicate items on a second run; skip existing ones',
          'Let non-admins start a workspace-wide import',
        ],
        sourceUrl: 'https://linear.app/docs/import-issues',
      },
      {
        id: 'shopify-product-import',
        source: 'shopify',
        variation: 'Modal quick import',
        name: 'Import products by CSV',
        summary: 'Shopify Admin: Import on Products opens a dialog to add a CSV, set publishing and overwrite options, review, then Import products.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel', note: 'Admin sidebar', children: [
              { t: 'text', size: 'sm', w: 40, label: 'Home' },
              { t: 'text', size: 'sm', w: 40, label: 'Orders' },
              { t: 'text', size: 'sm', w: 40, label: 'Products' },
              { t: 'text', size: 'sm', w: 40, label: 'Customers' },
              { t: 'text', size: 'sm', w: 40, label: 'Analytics' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'text', size: 'lg', w: 30, label: 'Products' },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Export', variant: 'secondary' },
                { t: 'button', label: 'Import', variant: 'secondary' },
                { t: 'button', label: 'Add product', variant: 'primary' },
              ] },
              { t: 'tabs', items: ['All', 'Active', 'Draft', 'Archived'], active: 0 },
              { t: 'table', cols: 6, rows: 10, select: true, header: ['Product', 'Status', 'Inventory', 'Sales channels', 'Category', 'Vendor'] },
            ] },
            { t: 'overlay', place: 'center', note: 'Import products by CSV dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '520px', subject: true, children: [
                { t: 'text', size: 'md', w: 60, label: 'Import products by CSV' },
                { t: 'stack', gap: 1, frame: 'panel', pad: 3, align: 'center', note: 'Upload step', children: [
                  { t: 'button', label: 'Add file', variant: 'secondary' },
                  { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'spring-collection.csv · 214 KB' },
                ] },
                { t: 'stack', gap: 1, note: 'Import options', children: [
                  { t: 'checkbox', label: 'Publish new products to all sales channels', on: true },
                  { t: 'checkbox', label: 'Overwrite products with matching handles', on: false },
                ] },
                { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Imports cannot be cancelled once started. Export a backup first.' },
                { t: 'row', gap: 2, justify: 'end', children: [ { t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Upload and continue', variant: 'primary' } ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Upload step', 'Import options'],
        do: [
          'Keep a fixed-template import to one short dialog',
          'Make overwriting an explicit opt-in tied to the handle',
          'Show counts in a review step before importing',
        ],
        dont: [
          'Start an import without warning it cannot be cancelled',
          'Publish imported items everywhere without saying so',
          'Bury the sample template link outside the dialog',
        ],
        sourceUrl: 'https://help.shopify.com/en/manual/products/import-export/import-products',
      },
    ],
  },
]
