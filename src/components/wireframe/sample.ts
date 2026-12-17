/* Plausible, neutral sample content for the UI view of a wireframe. Deterministic, so server and client agree. */

const PEOPLE = ['Ada Okafor', 'Ben Hughes', 'Chen Wei', 'Dana Lee', 'Elif Kaya', 'Femi Adeyemi', 'Grace Kim', 'Hugo Martin']
const ORGS = ['Northwind', 'Globex', 'Initech', 'Acme Corp', 'Umbrella', 'Stark & Co', 'Wayne Ltd', 'Hooli']
const STATUS = ['Active', 'Pending', 'Paid', 'Overdue', 'Draft', 'Active', 'In review', 'Done']
const DATES = ['Mar 4', 'Mar 2', 'Feb 28', 'Feb 21', 'Feb 14', 'Feb 9', 'Jan 30', 'Jan 22']
const MONEY = ['$1,240.00', '$89.50', '$12,400', '$560.00', '$2,075.10', '$318.00', '$44.99', '$7,900']
const TITLES = ['Quarterly planning', 'Design review', 'Invoice No. 1042', 'Onboarding checklist', 'Release notes 4.2', 'Vendor contract', 'Bug: login loop', 'Team offsite']
const META = ['Updated 2h ago', 'Assigned to Dana', 'Due Friday', '3 comments', 'Shared with you', 'Edited yesterday', 'Waiting on review', 'Created Mar 1']
const WORDS = ['Standard', 'Annual', 'Monthly', 'EU', 'US', 'Priority', 'Internal', 'Retail']

const pick = (list: string[], i: number) => list[((i % list.length) + list.length) % list.length]

/** Cell text, guessed from the column header when there is one. */
export function sampleCell(header: string | undefined, row: number, col: number, domain?: string): string {
  const h = (header ?? '').toLowerCase()
  const p = pool(domain)
  if (/^(issues|tasks|tickets|deals|requests|items|members|projects|open)$/.test(h)) return String(2 + ((row * 13 + col * 7) % 140))
  if (/^(event|event name|property)$/.test(h)) return pick(EVENTS, row)
  if (/^cohort$/.test(h)) return pick(['Mar 3 – Mar 9', 'Feb 24 – Mar 2', 'Feb 17 – Feb 23', 'Feb 10 – Feb 16', 'Feb 3 – Feb 9', 'Jan 27 – Feb 2'], row)
  if (/^[wdm]\d+$/.test(h)) return `${Math.max(3, 100 - Number(h.slice(1)) * 11 - row * 3)}%`
  if (/description|summary of|what it/.test(h)) return domain === 'erp' ? pick(['Laptop 14" (i7, 32 GB)', 'USB-C dock', '27" monitor', 'Headset'], row) : domain === 'analytics' ? pick(EVENT_NOTES, row) : pick(['Used in onboarding emails', 'Synced nightly from billing', 'Set by the owner', 'Shown on the record page', 'Required for invoices'], row)
  if (/volume|30-day|events|sessions|views/.test(h)) return (1200 + ((row * 7919 + col * 104729) % 48000)).toLocaleString('en-US')
  if (/^(key|id|issue key)$/.test(h)) return domain === 'dev-tools' ? `ENG-${2143 - row * 5}` : `#${1040 + row * 7}`
  if (/applies|condition|criteria|rule/.test(h)) return pick(['Priority is Urgent', 'Priority is High', 'Any new ticket', 'Priority is Low', 'Org tag is VIP'], row)
  if (/status|state|stage/.test(h) && domain && DOMAIN_STATUS[domain]) return pick(DOMAIN_STATUS[domain], row)
  if (/^line$|^line no|^pos/.test(h)) return String((row + 1) * 10)
  if (/^unit$|uom/.test(h)) return pick(['pcs', 'pcs', 'box', 'licence', 'pcs', 'hr'], row)
  if (/material|sku|part/.test(h)) return pick(['MAT-2210 Laptop 14"', 'MAT-0381 USB-C dock', 'MAT-1172 27" monitor', 'MAT-0904 Headset', 'MAT-0457 Keyboard'], row)
  if (/^received|delivered|qty received/.test(h)) return pick(['12 of 12', '10 of 12', '24 of 24', '0 of 6', '12 of 12'], row)
  if (/^net|gross|tax$|vat/.test(h)) return pick(['€15,462.18', '€1,806.72', '€537.82', '€10,907.56', '€349.16'], row)
  if (/delivery|ship date|eta|arrival/.test(h)) return pick(['Mar 12', 'Mar 14', 'Mar 9', 'Mar 21', 'Apr 2'], row)
  if (/reason/.test(h)) return pick(['Damaged in transit', 'Wrong item', 'Short shipment', 'Arrived late', 'Quality check failed'], row)
  if (/^match|3-way|three-way/.test(h)) return pick(['Matched', 'Price variance +€12', 'Matched', 'Qty variance −2', 'Matched'], row)
  if (/csat|satisfaction|rating/.test(h)) return pick(['Good', 'Good', 'Bad', 'Good', 'Not rated'], row)
  if (/policy/.test(h)) return pick(['Urgent tickets', 'High priority', 'Normal', 'Low priority', 'VIP customers'], row)
  if (/first reply|first response/.test(h)) return pick(['1h', '4h', '8h', '24h', '30m'], row)
  if (/resolution|resolve/.test(h)) return pick(['8h', '24h', '3d', '5d', '4h'], row)
  if (/^order$|^rank$|^#$/.test(h)) return String(row + 1)
  if (/labels?$|tags?$/.test(h)) return pick(['Bug', 'Frontend', 'Billing', 'Performance', 'Docs', 'Security'], row + col)
  if (/^category$/.test(h)) return pick(['To do', 'In progress', 'In progress', 'Done', 'To do', 'Done'], row)
  if (/used by/.test(h)) return `${1 + ((row * 5) % 12)} projects`
  if (/^priority$/.test(h)) return pick(['High', 'Medium', 'Urgent', 'Low', 'Medium', 'High'], row)
  if (/pts|points|estimate|story/.test(h)) return pick(['3', '5', '1', '8', '2', '3'], row)
  if (/capabilit|permission$|action$/.test(h)) return pick(['Create projects', 'Invite members', 'Edit workflows', 'Manage billing', 'Export data', 'Delete spaces', 'View reports', 'Manage integrations'], row)
  if (/^(admin|owner|member|editor|viewer|guest|commenter)s?$/.test(h)) {
    const level = ['owner', 'admin', 'editor', 'member', 'commenter', 'viewer', 'guest'].indexOf(h.replace(/s$/, ''))
    return row < 7 - level ? '✓' : '—'
  }
  if (/\brep\b|sales rep|agent|account owner|^owner$/.test(h)) return pick(PEOPLE, row + col)
  if (/quota|closed|commit|best case|won|arr|pipeline|forecast|bookings/.test(h)) return pick(['$420,000', '$310,500', '$268,000', '$512,750', '$198,400', '$377,200', '$240,000', '$455,900'], row + col)
  if (/adj\.?|adjust|variance|delta/.test(h)) return pick(['+$12,000', '−$8,500', '$0', '+$4,250', '−$15,000', '+$2,000'], row)
  if (/api name|field name/.test(h)) return pick(['account_name', 'industry__c', 'annual_revenue', 'owner_id', 'lifecycle_stage__c', 'close_date', 'lead_source', 'employees'], row)
  if (/^label$|^field$|field label/.test(h)) return pick(['Account name', 'Industry', 'Annual revenue', 'Owner', 'Lifecycle stage', 'Close date', 'Lead source', 'Employees'], row)
  if (/^type$|field type|data type/.test(h)) return pick(['Text', 'Picklist', 'Currency', 'Lookup (User)', 'Picklist', 'Date', 'Picklist', 'Number'], row)
  if (/required|enabled|active|visible|public|billable|verified/.test(h)) return row % 3 === 1 ? 'No' : 'Yes'
  if (/used in|layouts|usage/.test(h)) return `${1 + ((row * 3) % 5)} layouts`
  if (/plan|tier|edition/.test(h)) return pick(['Pro', 'Business', 'Free', 'Enterprise', 'Pro', 'Business'], row)
  if (/role|permission|access/.test(h)) return pick(['Admin', 'Member', 'Viewer', 'Editor', 'Member', 'Guest'], row)
  if (/lifecycle/.test(h)) return pick(['Lead', 'MQL', 'SQL', 'Opportunity', 'Customer', 'Lead', 'Customer', 'Evangelist'], row)
  if (/score/.test(h)) return String(12 + ((row * 37 + col * 11) % 88))
  if (/country|region|market|geo/.test(h)) return pick(['United States', 'Germany', 'United Kingdom', 'France', 'India', 'Brazil', 'Japan', 'Canada'], row)
  if (/segment|cohort|platform|device/.test(h)) return pick(['All users', 'Web', 'iOS', 'Android', 'EU', 'US'], row)
  if (/^step|step \d|overall|conversion|rate|share|change|%/.test(h)) return `${(Math.max(4, 96 - row * 11 - col * 9) + ((row + col) % 10) / 10).toFixed(1)}%`
  if (/^(week|day|month) ?\d+/.test(h)) return `${Math.max(3, 100 - Number(/\d+/.exec(h)?.[0] ?? 0) * 9 - row * 4)}%`
  if (/avg|average|per day|daily|events|users|sessions|views|count/.test(h) && !/account/.test(h)) return (1200 + ((row * 7919 + col * 104729) % 48000)).toLocaleString('en-US')
  if (/column in file|source column|csv column|file column/.test(h)) return pick(['Full name', 'Email', 'Company', 'Deal value', 'Owner', 'Created', 'Status', 'Due date'], row)
  if (/sample value|example value|preview/.test(h)) return pick(['Maya Chen', 'maya@northwind.com', 'Northwind', '€12,400', 'Jonas Weber', '2024-03-04', 'Open', '2024-04-30'], row)
  if (/maps to|map to|target field|field$/.test(h)) return pick(['Name', 'Email', 'Company', 'Amount', 'Assignee', 'Created date', 'Status', 'Due date'], row)
  if (p && /subject|ticket|title|summary|issue|task|deal|opportunit|report|metric|dashboard/.test(h) && !/id|#|no\b/.test(h)) return pick(p.titles, row)
  if (domain === 'saas' && /sla|due|response/.test(h)) return pick(['42m', '3h', '1h 10m', 'Breached', '6h', '25m', '2d', '15m'], row)
  if (domain === 'saas' && /channel|via|source/.test(h)) return pick(['Email', 'Chat', 'Web form', 'Phone', 'Email', 'Chat'], row)
  if (domain === 'saas' && /priority/.test(h)) return pick(['High', 'Normal', 'Urgent', 'Low', 'Normal'], row)
  if (domain === 'crm' && /stage/.test(h)) return pick(['Qualified', 'Demo', 'Proposal', 'Negotiation', 'Closed won'], row)
  if (domain === 'dev-tools' && /priority/.test(h)) return pick(['Urgent', 'High', 'Medium', 'Low', 'No priority'], row)
  if (/cost cent|cost center|gl |account code/.test(h)) return pick(['IT-OPEX', 'MKT-0420', 'OPS-1100', 'FIN-2000', 'HR-0310', 'RND-7700', 'IT-CAPEX', 'SAL-0150'], row)
  if (/^(document|doc|reference|ref|po|pr|requisition)\b|doc(ument)? ?(no|#|id)/.test(h)) return `PR-${10042 + row * 7}`
  if (/waiting|age|aging|days|sla/.test(h)) return `${1 + ((row * 3) % 9)}d`
  if (/requester|approver|buyer|submitted by|assigned|reviewer|manager/.test(h)) return pick(PEOPLE, row + col)
  if (/supplier|vendor/.test(h)) return pick(['Dell Technologies', 'Staples', 'Lyreco', 'CDW', 'Würth', 'Bechtle', 'Office Depot', 'Siemens'], row)
  if (/^item|line item|description/.test(h)) return pick(['Laptop 14" (i7, 32 GB)', 'USB-C dock', '27" monitor', 'Headset', 'Keyboard + mouse', 'Laptop bag'], row)
  if (/^(qty|quantity)$/.test(h)) return String([12, 12, 24, 6, 12, 8][row % 6])
  if (/amount|total|price|cost|value|balance/.test(h) && !/\$/.test(h)) return pick(['€18,400.00', '€2,150.00', '€640.00', '€12,980.00', '€415.50', '€7,300.00', '€1,099.00', '€29,750.00'], row + col)
  if (/name|owner|assignee|customer|user|member|author|contact|person|who/.test(h)) return pick(PEOPLE, row + col)
  if (/company|account|org|vendor|client|team/.test(h)) return pick(ORGS, row)
  if (/status|state|stage/.test(h)) return pick(STATUS, row)
  if (/date|updated|created|due|time|when|modified|last/.test(h)) return pick(DATES, row)
  if (/amount|total|price|revenue|cost|value|mrr|balance|\$/.test(h)) return pick(MONEY, row)
  if (/email/.test(h)) return `${pick(PEOPLE, row).split(' ')[0].toLowerCase()}@${pick(ORGS, row).toLowerCase().replace(/[^a-z]/g, '')}.com`
  if (/^#|id|key|number|no\b/.test(h)) return `#${1040 + row * 7}`
  if (/qty|count|items|seats|orders|issues/.test(h)) return String(3 + ((row * 7 + col * 3) % 40))
  if (/title|subject|task|issue|summary|item|product|file|document|page/.test(h)) return pick(TITLES, row)
  if (h) return pick(WORDS, row + col)
  return col === 0 ? pick(p?.titles ?? TITLES, row) : col === 1 ? pick(PEOPLE, row) : col === 2 ? pick(STATUS, row) : pick(DATES, row + col)
}

/** Titles, meta lines and sentences in the words of one product domain, so a helpdesk reads like a helpdesk. */
interface Pool {
  titles: string[]
  meta: (i: number) => string
  sentences: string[]
}
const POOLS: Record<string, Pool> = {
  saas: {
    titles: ['Refund not received', "Can't log in after password reset", 'Invoice shows the wrong VAT', 'CSV export times out', 'How do I add a teammate?', 'Card declined at checkout', 'Webhook stopped firing', 'Change the billing email'],
    meta: (i) => `${pick(PEOPLE, i + 3)} · ${pick(['SLA 42m', 'SLA 3h', 'Waiting on customer', 'SLA breached 5m', 'SLA 1h 10m', 'Replied 2h ago'], i)}`,
    sentences: [
      "Hi, I was charged twice for March and the refund still hasn't arrived.",
      'Thanks for the quick reply. The reset link works now, but 2FA keeps failing.',
      'I have refunded the duplicate charge; it should reach your card in 3–5 days.',
      'Could you send the invoice number so I can correct the VAT rate?',
    ],
  },
  crm: {
    titles: ['Globex renewal', 'Initech data platform', 'Acme expansion', 'Umbrella pilot', 'Hooli analytics seats', 'Stark logistics', 'Wayne security add-on', 'Soylent EU rollout'],
    meta: (i) => `${pick(['Proposal', 'Demo', 'Negotiation', 'Qualified'], i)} · ${pick(['$48k', '$210k', '$95k', '$162k', '$140k', '$75k'], i)} · ${pick(['Close Oct 2', 'Last touch 3d ago', 'Next step: legal', 'Close Q4'], i + 1)}`,
    sentences: [
      'Call with Priya went well: they want security review docs before Friday.',
      'Sent the revised quote with a two-year term and 8% discount.',
      'Champion moved teams; need a new sponsor in finance.',
      'Procurement asked for the DPA and SOC 2 report.',
    ],
  },
  erp: {
    titles: ['PR-10042 · Laptops for new hires', 'PO-4471 · Office chairs', 'INV-2290 · Würth fasteners', 'GR-118 · Monitors received', 'PR-10049 · Trade show booth', 'PO-4480 · Cloud credits', 'INV-2301 · Lyreco supplies', 'PR-10056 · Lab equipment'],
    meta: (i) => `${pick(['€18,400.00', '€2,150.00', '€640.00', '€12,980.00', '€7,300.00'], i)} · ${pick(['Step 2 of 3', 'Waiting 3d', '3-way match: 2 of 3', 'Approved', 'Needs finance'], i)}`,
    sentences: [
      'Budget IT-OPEX has 28% left after this request.',
      'Quantity received is 10 of 12; two units are back-ordered.',
      'Invoice price is €12 higher than the PO line; tolerance is €10.',
      'Requests over €10k need a second approval from finance.',
    ],
  },
  'dev-tools': {
    titles: ['Retry webhook deliveries on 5xx', 'Move rate limits to edge config', 'SAML metadata refresh job', 'Dark mode contrast on charts', 'Flaky e2e: invite flow', 'Upgrade Postgres to 16', 'OAuth scopes copy', 'Billing page 500 on empty plan'],
    meta: (i) => `${pick(['In Progress', 'Todo', 'In Review', 'Backlog', 'Done'], i)} · ${pick(PEOPLE, i + 1)} · ${pick(['3 pts', '1 pt', '5 pts', '2 pts'], i)}`,
    sentences: [
      'Repro: invite a member with an existing SSO identity, then reload.',
      'Rolled out behind the edge-limits flag to 10% of workspaces.',
      'Root cause is a missing index on events.created_at.',
      'Moved to next cycle; blocked on the SDK release.',
    ],
  },
  'project-management': {
    titles: ['Q3 launch plan', 'Homepage redesign', 'Vendor onboarding', 'Hiring: backend engineer', 'Customer research round 2', 'Pricing page copy', 'Security questionnaire', 'Offsite logistics'],
    meta: (i) => `${pick(['Due Fri', 'Due Oct 12', 'Overdue 2d', 'Due tomorrow', 'No due date'], i)} · ${pick(['4/7 subtasks', 'Assigned to Dana', 'In review', '2 comments', 'Blocked'], i)}`,
    sentences: [
      'Design is signed off; engineering starts Monday.',
      'Waiting on legal for the vendor contract before we kick off.',
      'Moved the launch a week to fit the pricing change.',
      'Interviews are booked for Tuesday and Thursday.',
    ],
  },
  analytics: {
    titles: ['Weekly active users', 'Signup conversion', 'Revenue by plan', 'Churn by cohort', 'Onboarding funnel', 'Trial to paid', 'Feature adoption: exports', 'Support volume by channel'],
    meta: (i) => `${pick(['Last 30 days', 'Updated 5m ago', 'Shared with Growth', 'Owner: Chen Wei', 'Weekly, Mondays'], i)}`,
    sentences: [
      'Conversion dipped 1.2 points after the pricing change on the 14th.',
      'Mobile signups now account for 38% of new trials.',
      'Cohorts from the EU campaign retain 6% better at week 4.',
      'Exports doubled since the scheduled reports launch.',
    ],
  },
}
const pool = (domain?: string) => (domain ? POOLS[domain] : undefined)

export const sampleTitle = (row: number, domain?: string) => pick(pool(domain)?.titles ?? TITLES, row)
export const sampleMeta = (row: number, domain?: string) => pool(domain)?.meta(row) ?? pick(META, row)
export const sampleBadge = (row: number) => String(1 + ((row * 5) % 12))

const EVENTS = ['Signed up', 'Created project', 'Invited teammate', 'Viewed dashboard', 'Exported CSV', 'Upgraded plan', 'Connected Slack', 'Logged in']
const EVENT_NOTES = ['Fired when signup completes', 'A project is created from any template', 'An invite email is sent', 'Any dashboard page is opened', 'A CSV export finishes', 'Plan changes to a paid tier', 'Slack OAuth succeeds', 'Any successful sign-in']
const ACTIVITY: Record<string, string[]> = {
  crm: ['Call with Priya Shah · 24 min', 'Email: revised quote sent', 'Meeting: security review', 'Note: champion moved teams', 'Task: send the DPA', 'Stage changed to Proposal'],
  saas: ['Maria replied by email', 'Status changed to Pending', 'Assigned to Billing', 'Internal note added', 'SLA warning: 30 min left', 'Ticket created via web form'],
  'dev-tools': ['Chen Wei moved this to In Review', 'Pull request 4821 linked', 'Priority set to High', 'Dana Lee commented', 'Added to Cycle 24', 'Issue created'],
  'project-management': ['Dana Lee completed "Draft brief"', 'Due date moved to Oct 12', 'Ben Hughes commented', 'Attachment added: q3-plan.xlsx', 'Status changed to In progress', 'Task created'],
  erp: ['Approved by Ben Hughes (step 1)', 'Sent to finance for step 2', 'Budget check passed', 'Comment: please split by cost centre', 'Requisition submitted', 'Draft saved'],
}
const DOMAIN_STATUS: Record<string, string[]> = {
  saas: ['Open', 'Pending', 'New', 'On hold', 'Solved', 'Open', 'Pending', 'Solved'],
  'dev-tools': ['In Progress', 'Todo', 'In Review', 'Backlog', 'Done', 'Todo', 'In Progress', 'Canceled'],
  crm: ['Open', 'Won', 'Open', 'Lost', 'Open', 'Won'],
  erp: ['Approved', 'Pending', 'Ordered', 'Rejected', 'Draft', 'Received', 'Approved', 'Pending'],
  'project-management': ['In progress', 'To do', 'Done', 'Blocked', 'In review', 'To do', 'In progress', 'Done'],
  analytics: ['Live', 'Verified', 'Live', 'Deprecated', 'Unverified', 'Live'],
}
const EVENT_TIMES = ['Today 09:42', 'Today 09:15', 'Yesterday 18:03', 'Yesterday 11:20', 'Mar 2 16:48', 'Mar 1 10:02', 'Feb 28 14:31', 'Feb 27 08:55']
/** Rows of a list, picked by what the list is about (its neighbour's label or search placeholder). */
export function sampleListRow(row: number, context: string | undefined, domain?: string): { title: string; meta: string } {
  const c = (context ?? '').toLowerCase()
  if (/deal|opportunit|pipeline/.test(c)) return { title: pick(POOLS.crm.titles, row), meta: POOLS.crm.meta(row) }
  if (/ticket|conversation|request/.test(c) && domain === 'saas') return { title: pick(POOLS.saas.titles, row), meta: POOLS.saas.meta(row) }
  if (/event|activity|history|\blogs?\b|audit|timeline|stream|upcoming/.test(c)) {
    const acts = ACTIVITY[domain ?? ''] ?? EVENTS
    return { title: pick(acts, row), meta: pick(EVENT_TIMES, row) }
  }
  if (/comment|message|conversation|thread|repl/.test(c)) return { title: pick(pool(domain)?.sentences ?? SENTENCES, row), meta: `${pick(PEOPLE, row + 2)} · ${pick(['2m ago', '1h ago', 'Yesterday', 'Mar 2'], row)}` }
  if (/people|member|user|contact|customer|agent|assignee|team/.test(c)) return { title: pick(PEOPLE, row), meta: pick(['Admin', 'Member', 'Owner', 'Guest', 'Member'], row) }
  if (/file|attachment|document/.test(c)) return { title: pick(['contract-v3.pdf', 'q3-plan.xlsx', 'screenshot.png', 'invoice-2290.pdf', 'brief.docx'], row), meta: pick(['2.4 MB', '310 KB', '1.1 MB', '88 KB', '640 KB'], row) }
  return { title: sampleTitle(row, domain), meta: sampleMeta(row, domain) }
}

const SENTENCES = [
  'Review the changes before the next release goes out to customers.',
  'Invite your team to collaborate and keep everyone on the same page.',
  'Payments settle within two business days after the invoice is approved.',
  'Choose how often you want to hear about activity in this workspace.',
]
export const samplePerson = (i: number) => pick(PEOPLE, i)
/** A sentence, or a short paragraph for multi-line text. */
export const sampleSentence = (i: number, lines = 1, domain?: string) =>
  Array.from({ length: Math.min(3, Math.max(1, Math.ceil(lines / 2))) }, (_, k) => pick(pool(domain)?.sentences ?? SENTENCES, i + k)).join(' ')
export const sampleTag = (i: number) => pick(['Design', 'Bug', 'Docs', 'Q2', 'Internal', 'Urgent', 'Billing', 'API'], i)
