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
    titles: ['ENG-2143 Retry webhook deliveries on 5xx', 'ENG-2138 Move rate limits to edge config', 'ENG-2121 SAML metadata refresh job', 'ENG-2119 Dark mode contrast on charts', 'ENG-2107 Flaky e2e: invite flow', 'ENG-2098 Upgrade Postgres to 16', 'ENG-2090 OAuth scopes copy', 'ENG-2085 Billing page 500 on empty plan'],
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
