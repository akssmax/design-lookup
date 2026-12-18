/**
 * Row data for the data-table and filters examples. Written for these examples; names, companies and numbers are made up.
 * Each set is built from short lists so it stays small and stable between renders.
 */
export type Row = { id: string } & Record<string, string | number>

const at = <T,>(list: readonly T[], i: number, step = 1) => list[(i * step) % list.length]
const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const day = (d: number) => {
  const m = ['Jan', 'Feb', 'Mar', 'Apr']
  return `${m[Math.floor(d / 28) % 4]} ${(d % 28) + 1}`
}

const FIRST = ['Amara', 'Bea', 'Callum', 'Dina', 'Elio', 'Farah', 'Gus', 'Hana', 'Ivo', 'Juno', 'Kai', 'Lena', 'Milo', 'Nia', 'Oren', 'Priya', 'Quinn', 'Rafa', 'Suki', 'Tomas', 'Uma', 'Vik', 'Wren', 'Yara']
const LAST = ['Okafor', 'Lindqvist', 'Moreau', 'Haddad', 'Silva', 'Nakamura', 'Brennan', 'Kowalski', 'Achebe', 'Ferreira', 'Novak', 'Osei', 'Park', 'Rossi', 'Varga']
const person = (i: number) => `${at(FIRST, i, 7)} ${at(LAST, i, 4)}`
const CITY = ['Lisbon, PT', 'Austin, US', 'Leeds, UK', 'Osaka, JP', 'Lagos, NG', 'Toronto, CA', 'Lyon, FR', 'Kraków, PL', 'Perth, AU']

/** Store customers (index table). */
export const customers: Row[] = Array.from({ length: 46 }, (_, i) => {
  const name = person(i)
  return {
    id: `c${i}`,
    name,
    email: `${name.split(' ')[0].toLowerCase()}.${name.split(' ')[1].toLowerCase()}@mail.test`,
    location: at(CITY, i, 5),
    orders: ((i * 7) % 23) + 1,
    spent: money(((i * 7) % 23 + 1) * 38.5 + (i % 5) * 11),
    subscribed: i % 3 ? 'Subscribed' : 'Not subscribed',
  }
})

/** Shop orders (a store admin's orders index). */
const PAY = ['Paid', 'Paid', 'Payment pending', 'Paid', 'Refunded', 'Paid', 'Partially paid']
const FUL = ['Unfulfilled', 'Fulfilled', 'Fulfilled', 'Unfulfilled', 'Fulfilled', 'In progress', 'On hold']
const CHANNEL = ['Online Store', 'Point of Sale', 'Online Store', 'Shop app']
export const orders: Row[] = Array.from({ length: 38 }, (_, i) => ({
  id: `o${i}`,
  order: `#${1042 - i}`,
  date: `${day(110 - i * 2)} at ${8 + (i % 10)}:${String((i * 13) % 60).padStart(2, '0')} am`,
  customer: person(i + 3),
  channel: at(CHANNEL, i, 3),
  total: money(18 + ((i * 37) % 260) + 0.95),
  payment: at(PAY, i, 3),
  fulfillment: at(FUL, i, 2),
  items: `${(i % 4) + 1} item${i % 4 ? 's' : ''}`,
  delivery: i % 4 === 1 ? 'Local delivery' : 'Standard',
}))

/** Virtual servers (Carbon-style data table). */
const ZONE = ['us-south-1', 'us-south-2', 'eu-de-1', 'eu-gb-2', 'jp-tok-1']
const VM_STATUS = ['Running', 'Running', 'Stopped', 'Running', 'Starting', 'Running', 'Failed']
const SIZE = [
  ['2 vCPU', '8 GB'],
  ['4 vCPU', '16 GB'],
  ['8 vCPU', '32 GB'],
  ['16 vCPU', '64 GB'],
] as const
const ROLE = ['api', 'web', 'worker', 'db', 'cache', 'queue', 'search']
export const servers: Row[] = Array.from({ length: 34 }, (_, i) => ({
  id: `s${i}`,
  name: `${at(ROLE, i)}-${at(['prod', 'stage', 'prod', 'dev'], i, 3)}-${String(i + 1).padStart(2, '0')}`,
  status: at(VM_STATUS, i, 3),
  zone: at(ZONE, i, 2),
  cpu: at(SIZE, i, 3)[0],
  memory: at(SIZE, i, 3)[1],
  ip: `10.240.${(i * 3) % 64}.${(i * 29) % 250 + 4}`,
  image: at(['Ubuntu 24.04', 'Debian 12', 'Rocky Linux 9', 'Ubuntu 22.04'], i, 3),
  created: day(40 + i),
}))

/** Suppliers (Ant-style dense grid with fixed columns). */
const COUNTRY = ['Portugal', 'Vietnam', 'Mexico', 'Poland', 'Kenya', 'Turkey', 'India', 'Canada']
const CATEGORY = ['Packaging', 'Textiles', 'Electronics', 'Furniture', 'Food', 'Ceramics']
const TERMS = ['Net 30', 'Net 45', 'Net 60', 'Prepaid']
const COMPANY_A = ['North', 'Blue', 'Iron', 'Silver', 'Green', 'Bright', 'Stone', 'Cedar', 'Harbor', 'Oak']
const COMPANY_B = ['Pack', 'Loom', 'Works', 'Craft', 'Supply', 'Trade', 'Goods', 'Mills']
export const suppliers: Row[] = Array.from({ length: 52 }, (_, i) => ({
  id: `p${i}`,
  company: `${at(COMPANY_A, i, 3)}${at(COMPANY_B, i, 5).toLowerCase()} ${at(['Ltd', 'Co.', 'S.A.', 'GmbH'], i)}`,
  contact: person(i + 9),
  country: at(COUNTRY, i, 3),
  category: at(CATEGORY, i, 5),
  rating: (3 + ((i * 7) % 20) / 10).toFixed(1),
  orders: ((i * 11) % 90) + 4,
  spend: money(((i * 11) % 90 + 4) * 412),
  terms: at(TERMS, i, 3),
  since: 2014 + (i % 11),
  lead: `${(i % 6) * 7 + 7} days`,
}))

/** Opportunities (Salesforce-style list view). */
const STAGE = ['Prospecting', 'Qualification', 'Needs Analysis', 'Proposal', 'Negotiation', 'Closed Won']
const ACCOUNT = [
  'Halcyon Freight', 'Northwind Clinics', 'Brightline Energy', 'Copperleaf Foods', 'Meridian Labs', 'Atlas Rail',
  'Juniper Schools', 'Kestrel Air', 'Solace Hotels', 'Tidewater Ports', 'Granite Bank', 'Lumen Media',
]
const DEAL = ['Renewal', 'Expansion', 'New seats', 'Pilot', 'Services', 'Upgrade']
export const opportunities: Row[] = Array.from({ length: 48 }, (_, i) => ({
  id: `y${i}`,
  name: `${ACCOUNT[i % 12]} – ${DEAL[(i + Math.floor(i / 12)) % 6]}`,
  account: ACCOUNT[i % 12],
  stage: at(STAGE, i, 5),
  close: `${(i % 9) + 3}/${((i * 3) % 27) + 1}/2027`,
  amount: money((((i * 37) % 90) + 10) * 1000),
  owner: at(['mokafor', 'jlind', 'cmoreau', 'dhadd'], i),
}))

/** Product roadmap (Airtable-style grid). */
const RM_STATUS = ['In progress', 'Planned', 'Shipped', 'In progress', 'Planned', 'Planned']
export const roadmap: Row[] = [
  'Bulk export to CSV', 'Saved filters', 'SSO with Okta', 'Mobile offline mode', 'Usage-based billing', 'Audit log search',
  'Dark mode', 'Webhooks retry', 'Custom fields', 'Team permissions', 'Public API v2', 'Inline comments', 'Slack alerts', 'Data residency (EU)',
  'Two-factor recovery codes', 'Recurring tasks', 'Calendar sync', 'Guest access', 'Field-level history', 'Bulk edit',
  'Import from spreadsheets', 'Scheduled reports', 'Dashboard sharing', 'Keyboard shortcuts panel', 'Approval flows', 'Time tracking',
  'SCIM provisioning', 'Read-only links', 'Attachment previews', 'Email to task', 'Template gallery', 'Workload view',
  'Dependency arrows', 'Formula fields', 'Archive search', 'Custom roles', 'IP allow list', 'Retention policies',
  'Desktop notifications', 'Right-to-left layout', 'Accessibility audit fixes', 'Status page', 'Usage analytics', 'Billing alerts',
].map((feature, i) => ({
  id: `r${i}`,
  feature,
  status: at(RM_STATUS, i, 5),
  priority: at(['High', 'Medium', 'Low', 'High', 'Medium'], i, 2),
  owner: at(FIRST, i, 5),
  quarter: at(['Q1 2027', 'Q2 2027', 'Q3 2027', 'Q4 2027'], i, 3),
  effort: ((i * 5) % 13) + 2,
}))

/** Invoices (Stripe-style list). */
const INV_STATUS = ['Paid', 'Open', 'Paid', 'Past due', 'Draft', 'Paid', 'Open', 'Void', 'Uncollectible']
export const invoices: Row[] = Array.from({ length: 64 }, (_, i) => {
  const name = person(i + 5)
  return {
    id: `i${i}`,
    amount: money(((i * 53) % 900) + 49),
    status: at(INV_STATUS, i, 4),
    number: `7F2C1A0${String(i + 12).padStart(2, '0')}-00${(i % 3) + 1}`,
    email: `${name.split(' ')[0].toLowerCase()}@${at(['acme', 'parcel', 'lumen', 'tidal'], i).toLowerCase()}.test`,
    due: day(100 + i),
    created: day(70 + i),
  }
})

/** Catalogue products (filters examples). */
const P_CAT = ['Lighting', 'Seating', 'Tables', 'Storage', 'Textiles']
const P_BRAND = ['Fenn', 'Holm', 'Oaktree', 'Lune', 'Vardo']
const P_NAME: Record<string, string[]> = {
  Lighting: ['Arc floor lamp', 'Pebble table lamp', 'Halo pendant', 'Reed wall light'],
  Seating: ['Lounge chair', 'Ash dining chair', 'Bench, oak', 'Bar stool'],
  Tables: ['Round side table', 'Desk, walnut', 'Coffee table', 'Nesting tables'],
  Storage: ['Wall shelf', 'Sideboard', 'Bookcase', 'Coat rack'],
  Textiles: ['Wool throw', 'Linen cushion', 'Jute rug', 'Cotton curtain'],
}
export const products: Row[] = Array.from({ length: 40 }, (_, i) => {
  // Category cycles every row; the other attributes move with the round (k) so they don't lock to category.
  const category = at(P_CAT, i)
  const k = Math.floor(i / P_CAT.length)
  const s = (k * 3 + i) % 7
  return {
    id: `g${i}`,
    name: at(P_NAME[category], k),
    category,
    brand: at(P_BRAND, k + i * 2),
    price: 29 + ((i * 47) % 600),
    stock: s === 0 ? 'Out of stock' : s < 3 ? 'Low stock' : 'In stock',
    rating: (3.5 + ((i * 3) % 15) / 10).toFixed(1),
    colour: at(['Natural', 'Black', 'White', 'Green', 'Rust'], k * 3 + i),
  }
})

/** Issues (Linear-style filters). */
export const issues: Row[] = [
  'Export stalls on large workspaces', 'Webhook retries skip 429s', 'Invite email lands in spam', 'Search ignores archived projects',
  'Cycle burn-up chart is off by a day', 'Keyboard shortcut clash on Windows', 'Attachments over 25 MB fail', 'SAML login loops on Safari',
  'Sort by priority puts Urgent last', 'Timezone wrong in due dates', 'Rate limit message is unclear', 'Mobile sidebar does not close',
  'Duplicate labels after import', 'Slack unfurl shows old title',
].map((title, i) => ({
  id: `ENG-${412 - i * 3}`,
  key: `ENG-${412 - i * 3}`,
  title,
  status: at(['In Progress', 'Todo', 'Backlog', 'In Review', 'Todo', 'Done'], i, 5),
  priority: at(['Urgent', 'High', 'Medium', 'Low', 'No priority'], i, 3),
  assignee: at(FIRST, i, 5),
  label: at(['Bug', 'Bug', 'Improvement', 'Feature'], i, 3),
  project: at(['Platform', 'Billing', 'Mobile'], i, 2),
}))

/** Tasks (spreadsheet grid and condition builder results). */
const TASK = [
  'Draft launch post', 'Review contract', 'Update pricing page', 'QA checkout flow', 'Plan offsite', 'Refresh onboarding emails',
  'Audit vendor list', 'Fix broken links', 'Book venue', 'Write release notes', 'Renew SSL certificate', 'Interview designers',
  'Clean up CRM duplicates', 'Prepare board deck', 'Translate help center', 'Order team laptops',
]
export const tasks: Row[] = Array.from({ length: 48 }, (_, i) => ({
  id: `t${i}`,
  task: `${TASK[i % 16]}${i >= 16 ? ` (${i >= 32 ? 'Q3' : 'Q2'})` : ''}`,
  status: at(['To do', 'In progress', 'Done', 'Blocked'], i, 3),
  owner: at(FIRST, i, 5),
  tags: at(['Marketing', 'Legal', 'Web', 'Ops', 'Marketing, Web'], i, 2),
  due: day(105 + (i % 20)),
  estimate: ((i * 3) % 8) + 1,
}))

/** Places to stay (mobile filter chips). */
export const stays: Row[] = Array.from({ length: 22 }, (_, i) => ({
  id: `h${i}`,
  name: `${at(['Harbour', 'Old Town', 'Garden', 'Riverside', 'Hilltop', 'Station'], i, 5)} ${at(['Loft', 'Rooms', 'Guesthouse', 'Apartment', 'Hotel'], i, 3)}`,
  area: at(['Alfama', 'Baixa', 'Belém', 'Graça', 'Chiado'], i, 2),
  price: 70 + ((i * 29) % 180),
  rating: (3.9 + ((i * 7) % 11) / 10).toFixed(1),
  cancel: i % 3 !== 1 ? 'Free cancellation' : 'Non-refundable',
  type: at(['Hotel', 'Apartment', 'Guesthouse'], i, 2),
  pets: i % 4 === 0 ? 'Pets allowed' : '',
}))

/* The table engine (TanStack Table) lives in components/useExampleTable.ts; these names stay for older imports. */
export { compare, downloadCsv, useExampleTable as useTable } from '../components/useExampleTable'
export type { Filters, Sort, Table, TableOptions } from '../components/useExampleTable'
