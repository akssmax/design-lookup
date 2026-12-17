import type { Blueprint } from '#/lib/types'
import { aside, badge, btn, bulkBar, chartCard, chip, field, kpi, row, shell, stack, toast, txt } from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Contoso Group · DE01',
  primary: ['My work', 'Requisitions', 'Purchase orders', 'Receiving', 'Invoices', 'Suppliers', 'Catalog', 'Analytics'],
  active,
  footer: ['Setup'],
})

export const erpProcurement: Blueprint = {
  slug: 'erp-procurement',
  name: 'ERP procurement (SAP / NetSuite class)',
  domain: 'erp',
  description:
    'Request, approve, order, receive and pay, with every document audited. — employees request goods or services, approvers sign off by policy, buyers turn requests into purchase orders with suppliers, warehouses receive the goods, and accounts payable matches invoices to orders and receipts before paying. It is document-heavy, rule-heavy and audited; screens are dense forms and tables where correctness, approvals and traceability matter more than delight.',
  examples: [
    'SAP S/4HANA',
    'Oracle NetSuite',
    'Oracle Fusion Procurement',
    'Microsoft Dynamics 365 Finance & SCM',
    'Coupa',
    'Workday Procurement',
  ],
  entities: [
    'Company → Legal entity (subsidiary) → Plant / location → Cost centre / department',
    'Purchase requisition → lines (item or free text, qty, unit, price, GL account, cost centre, delivery date)',
    'Approval chain — policy (amount, category, cost centre) → steps → approvers / delegates',
    'Purchase order → lines → schedule lines; PO revisions (change orders) with versions',
    'Supplier → sites, contacts, bank details (sensitive), certifications, risk rating; supplier contract → price list',
    'Catalog item / material master → unit of measure, preferred supplier, price',
    'Goods receipt → received lines (partial, rejected, returned) → stock movement',
    'Supplier invoice → lines → 3-way match (PO ↔ receipt ↔ invoice) → tolerance exceptions → payment run',
    'Budget → commitments (open POs) → actuals; currency and exchange rate; tax codes',
    'Document flow — every document links to its predecessors and successors; change log on every field',
  ],
  navigationModel:
    'Sidebar follows procure-to-pay; each document has a worklist and an object page. — Role-based launchpad. The sidebar lists the documents of the procure-to-pay chain in order (Requisitions → Purchase orders → Receiving → Invoices) plus Suppliers, Catalog and Analytics, and starts with "My work": a personal queue of approvals and tasks. A company / legal-entity switcher sits at the top because almost everything is scoped to one entity. Each document type has a worklist (table with saved variants of filters) and an object page (header facts, sectioned body with line items, document flow, attachments and change history). Global search finds documents by number or supplier. Approvals also arrive by email and mobile and deep-link to the same object page.',
  roles: [
    'Requester (any employee): create requisitions, track status, confirm receipt of services',
    'Approver (line manager, budget owner, finance) — approve, reject, return for changes, delegate while away',
    'Buyer / procurement specialist — source, convert requisitions to POs, manage suppliers and contracts',
    'Receiving clerk: post goods receipts and returns',
    'Accounts payable clerk: enter and match invoices, resolve exceptions, release for payment',
    'Procurement admin: approval policies, categories, catalogs, tolerances; auditor: read-only with full history',
    'Segregation of duties — one person cannot both create a supplier and approve its payments',
  ],
  screens: [
    {
      id: 'my-work',
      name: 'My work (approvals inbox)',
      purpose:
        'Documents waiting for me, approvable from the queue. — A personal queue of documents waiting for me, with enough context to approve most of them without opening each one.',
      layout: shell({
        overlay: toast('3 approved · 1 needs a comment', 'View'),
        sidebar: nav(0),
        header: {
          title: 'My work',
          tabs: ['To approve (12)', 'My requests', 'Delegated', 'History'],
          actions: [btn('Set delegate', 'ghost')],
        },
        content: stack([
          {
            t: 'table',
            cols: 6,
            rows: 8,
            select: true,
            header: ['Document', 'Requester', 'Supplier', 'Amount', 'Cost centre', 'Waiting'],
          },
          bulkBar('4 selected', ['Approve', 'Reject', 'Forward']),
        ]),
        aside: aside(
          [
            txt(60, 'md', 'PR-10042 · Laptops for new hires'),
            row([badge('Step 2 of 3', 'accent'), txt(30, 'xs', '€18,400.00')]),
            {
              t: 'table',
              cols: 4,
              rows: 3,
              header: ['Item', 'Qty', 'Price', 'Total'],
            },
            row([txt(40, 'xs', 'Budget IT-OPEX: 72% used after this'), { t: 'progress', value: 72 }]),
            txt(40, 'xs', 'Policy: > €10k needs finance'),
            {
              t: 'input',
              placeholder: 'Comment (required to reject)',
              multiline: true,
            },
            row([btn('Reject', 'secondary'), btn('Return', 'ghost'), { t: 'spacer', grow: true }, btn('Approve', 'primary')]),
          ],
          'Approval preview',
          '380px',
        ),
      }),
      patterns: [
        'toast',
        'tabs',
        'data-table',
        'bulk-actions',
        'master-detail',
        'approval-workflow',
        'progress-indicator',
        'notifications-inbox',
      ],
      states: [
        'Nothing to approve',
        'Document changed since it was assigned (re-review banner)',
        'Approver is also requester (blocked by policy)',
        'Bulk approve with mixed results (summary of failures)',
        'Approval via email link expired',
      ],
      notes: [
        "Show why it's here and who's next — Show why it reached me (policy step) and what happens after (next approver).",
        'Rejection requires a reason; return-for-changes keeps the thread.',
        'Delegation with date range; all actions logged with acting-on-behalf-of.',
        'Mobile-friendly approval card for executives.',
      ],
    },
    {
      id: 'requisition-form',
      name: 'Create requisition',
      purpose:
        'Request goods or services — shop from the catalog or describe a free-text need, with coding defaults so non-experts get it right.',
      layout: shell({
        overlay: toast('Draft saved'),
        sidebar: nav(1),
        header: {
          crumbs: ['Requisitions'],
          title: 'New requisition',
          actions: [btn('Save draft', 'ghost'), btn('Submit for approval', 'primary')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 3,
            gap: 3,
            children: [
              field('Title', 'Laptops for new hires'),
              field('Need by', 'Nov 3', 'calendar'),
              field('Deliver to', 'Berlin office', 'chevron'),
              field('Cost centre', 'IT-OPEX (default)', 'chevron'),
              field('Category', 'IT hardware', 'chevron'),
              field('Currency', 'EUR', 'chevron'),
            ],
          },
          row([
            txt(20, 'sm', 'Lines'),
            { t: 'spacer', grow: true },
            btn('Add from catalog', 'secondary'),
            btn('+ Free-text line', 'ghost'),
          ]),
          {
            t: 'table',
            cols: 7,
            rows: 4,
            header: ['Item', 'Supplier', 'Qty', 'Unit', 'Unit price', 'GL account', 'Total'],
          },
          row([{ t: 'spacer', grow: true }, txt(25, 'md', 'Total €18,400.00')]),
          { t: 'input', label: 'Justification', multiline: true },
          { t: 'input', label: 'Attachments', placeholder: 'Drop quotes here' },
        ]),
        aside: aside(
          [
            txt(50, 'sm', 'Approval preview'),
            { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            txt(60, 'xs', 'Based on amount and category'),
          ],
          'Who will approve',
          '260px',
        ),
      }),
      patterns: ['form-layout', 'inline-validation', 'data-table', 'inline-edit', 'file-upload', 'approval-workflow', 'toast'],
      states: [
        'Draft autosaved',
        'Missing coding (GL/cost centre) with inline errors',
        'Over budget (warning, may need extra approval)',
        'Preferred supplier/contract exists (suggest switching)',
        'Submitted (read-only with status)',
      ],
      notes: [
        "Defaults from the requester's profile (cost centre, ship-to) reduce errors.",
        'Line grid supports keyboard entry and paste from a spreadsheet.',
        'Show the approval chain before submit, so there are no surprises.',
        'Amounts shown with currency and two decimals; totals recalc live.',
      ],
    },
    {
      id: 'po-worklist',
      name: 'Purchase orders worklist',
      purpose: 'Buyers manage all POs — open, partially received, awaiting invoice, with saved filter variants and mass changes.',
      layout: shell({
        sidebar: nav(2),
        header: {
          title: 'Purchase orders',
          tabs: ['Open', 'Awaiting receipt', 'Awaiting invoice', 'Closed', 'All'],
          actions: [btn('Variant: My plant ▾', 'ghost'), btn('Export', 'ghost'), btn('+ PO', 'primary')],
          toolbar: [
            field('Supplier', 'Any', 'search'),
            field('Plant', 'DE01', 'chevron'),
            field('Created', 'Last 90 days', 'calendar'),
            btn('Go', 'secondary'),
            btn('Adapt filters', 'link'),
          ],
        },
        content: stack([
          {
            t: 'table',
            cols: 8,
            rows: 12,
            select: true,
            header: ['PO', 'Supplier', 'Buyer', 'Plant', 'Net value', 'Received %', 'Invoiced %', 'Status'],
          },
          bulkBar('8 selected', ['Send to supplier', 'Change buyer', 'Close', 'Print']),
        ]),
      }),
      patterns: ['tabs', 'saved-views', 'filters', 'data-table', 'status-badge', 'bulk-actions', 'progress-indicator'],
      states: [
        'No results for variant',
        'Large result (server paging, "showing 200 of 14,320")',
        'Export queued',
        'Row locked by another user editing',
      ],
      notes: [
        'Filter bar with explicit "Go" because queries are expensive.',
        'Column personalisation saved per variant; numeric columns right-aligned.',
        'Density compact by default for power users.',
      ],
    },
    {
      id: 'po-object',
      name: 'Purchase order object page',
      purpose:
        'One PO with header facts, line items, delivery schedule, document flow (requisition → PO → receipts → invoices) and full change history.',
      layout: shell({
        sidebar: nav(2),
        header: {
          crumbs: ['Purchase orders'],
          title: 'PO 4500018231 · Dell Technologies',
          actions: [btn('Edit', 'secondary'), btn('…', 'icon'), btn('Send to supplier', 'primary')],
          toolbar: [
            badge('Approved', 'accent'),
            txt(15, 'xs', 'Net €18,400.00'),
            txt(15, 'xs', 'Received 50%'),
            txt(15, 'xs', 'Invoiced 0%'),
            txt(15, 'xs', 'Version 2'),
          ],
          tabs: ['Items', 'Delivery', 'Document flow', 'Attachments', 'Changes'],
        },
        content: stack([
          {
            t: 'table',
            cols: 7,
            rows: 4,
            header: ['Line', 'Material', 'Qty', 'Received', 'Unit price', 'Net', 'Delivery'],
          },
          txt(25, 'sm', 'Document flow'),
          row(
            [
              badge('PR-10042'),
              txt(4, 'xs', '→'),
              badge('PO 4500018231', 'accent'),
              txt(4, 'xs', '→'),
              badge('GR 5000771'),
              txt(4, 'xs', '→'),
              badge('Invoice pending', 'muted'),
            ],
            { note: 'Each node links to its document' },
          ),
        ]),
      }),
      patterns: ['page-header', 'breadcrumbs', 'status-badge', 'tabs', 'data-table', 'audit-log', 'file-upload'],
      states: [
        'Change order after approval (re-approval if value increases beyond tolerance)',
        'Supplier acknowledged / not acknowledged',
        'Blocked supplier (cannot send)',
        'Locked while being edited by another user',
      ],
      notes: [
        'Versions with diff between revisions.',
        'Change log shows old/new value, user, time, transaction — required for audit.',
        'Print/PDF output matches the legal document.',
      ],
    },
    {
      id: 'goods-receipt',
      name: 'Goods receipt',
      purpose: 'Warehouse or requester confirms what arrived against a PO, including partial and rejected quantities.',
      layout: shell({
        sidebar: nav(3),
        header: {
          crumbs: ['Receiving'],
          title: 'Receive against PO 4500018231',
          actions: [btn('Post receipt', 'primary')],
        },
        content: stack([
          row([
            field('Delivery note', 'DN-88213'),
            field('Received on', 'Today', 'calendar'),
            field('Storage location', 'Main WH', 'chevron'),
          ]),
          {
            t: 'table',
            cols: 6,
            rows: 4,
            select: true,
            header: ['Line', 'Item', 'Open qty', 'Received qty', 'Rejected qty', 'Reason'],
          },
          row([{ t: 'checkbox', on: true, label: 'Notify requester' }]),
        ]),
      }),
      patterns: ['form-layout', 'data-table', 'inline-edit', 'inline-validation', 'toast'],
      states: [
        'Over-delivery beyond tolerance (blocked with reason)',
        'Partial receipt (PO stays open)',
        'Scanner input mode',
        'Posted (reversal only through a return document)',
      ],
      notes: [
        'Posting is irreversible — corrections are new documents, so confirm with a clear summary.',
        'Barcode scanning and big touch targets for warehouse tablets.',
      ],
    },
    {
      id: 'invoice-matching',
      name: 'Invoice matching (3-way)',
      purpose:
        'Match invoice to PO and receipt, then release. — Accounts payable compares invoice lines to PO and receipt, resolves price and quantity differences, and releases for payment.',
      layout: shell({
        sidebar: nav(4),
        header: {
          crumbs: ['Invoices', 'Exceptions'],
          title: 'INV-77310 · Dell Technologies',
          actions: [btn('Hold', 'ghost'), btn('Reject', 'secondary'), btn('Release for payment', 'primary')],
        },
        content: row(
          [
            stack([txt(30, 'sm', 'Invoice (scanned)'), { t: 'image', h: '420px' }], {
              w: '38%',
              frame: 'card',
              pad: 2,
              note: 'Original document with extracted fields highlighted',
            }),
            stack(
              [
                {
                  t: 'table',
                  cols: 6,
                  rows: 4,
                  header: ['Line', 'PO qty / price', 'Received', 'Invoiced qty / price', 'Variance', 'Match'],
                },
                row([badge('Price variance +2.1%', 'accent'), txt(40, 'xs', 'Tolerance 1% · needs buyer approval')]),
                field('Resolution', 'Request credit note', 'chevron'),
                { t: 'input', placeholder: 'Note to buyer', multiline: true },
              ],
              { grow: true },
            ),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['master-detail', 'data-table', 'status-badge', 'approval-workflow', 'form-layout', 'comments-mentions'],
      states: [
        'Fully matched (auto-released)',
        'Missing receipt (waiting, reminder to requester)',
        'Duplicate invoice suspected',
        'Supplier bank details changed recently (fraud warning)',
      ],
      notes: [
        'Variances shown as numbers and icons, not colour alone.',
        'Extraction confidence per field; humans confirm low-confidence values.',
        'Segregation of duties enforced at release.',
      ],
    },
    {
      id: 'suppliers',
      name: 'Supplier master',
      purpose: 'Manage suppliers: onboarding, sites, contacts, bank details, compliance documents and performance.',
      layout: shell({
        sidebar: nav(5),
        header: {
          crumbs: ['Suppliers'],
          title: 'Dell Technologies',
          tabs: ['Overview', 'Sites', 'Bank', 'Compliance', 'Performance', 'Changes'],
          actions: [btn('Block', 'ghost'), btn('Edit', 'secondary')],
        },
        content: row(
          [
            stack(
              [
                field('Tax ID', '•••• 4821'),
                field('Payment terms', 'Net 30', 'chevron'),
                field('Risk rating', 'Low', 'chevron'),
                field('Preferred for', 'IT hardware'),
              ],
              { w: '40%', frame: 'card', pad: 3 },
            ),
            stack([chartCard('On-time delivery', '140px'), chartCard('Spend last 12 months', '140px')], { grow: true }),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['page-header', 'tabs', 'form-layout', 'dashboard', 'audit-log', 'approval-workflow'],
      states: ['Pending onboarding approval', 'Certificate expiring', 'Bank change awaiting dual approval', 'Blocked supplier'],
      notes: [
        'Bank changes need dual approval — Bank details masked, change requires a second approver and triggers a call-back check.',
        'Every master-data change is logged.',
      ],
    },
    {
      id: 'spend-analytics',
      name: 'Spend analytics',
      purpose: 'Where money goes by category, supplier and cost centre; contract compliance and savings.',
      layout: shell({
        sidebar: nav(7),
        header: {
          title: 'Spend analytics',
          actions: [btn('FY 2026', 'ghost'), btn('Export', 'ghost')],
          toolbar: [chip('Entity: DE01', true), chip('Category'), chip('Supplier')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('Total spend'), kpi('Under contract'), kpi('Maverick spend'), kpi('Savings')],
          },
          {
            t: 'grid',
            cols: 2,
            gap: 3,
            children: [chartCard('Spend by category'), chartCard('Top suppliers')],
          },
        ]),
      }),
      patterns: ['dashboard', 'filters', 'date-range-picker', 'data-table'],
      states: ['Data refreshed nightly (timestamp)', 'Multi-currency converted at period rate'],
      notes: ['Drill from any figure to the documents behind it.'],
    },
  ],
  flows: [
    {
      name: 'Approve a purchase order',
      steps: [
        'Approver gets a notification and opens My work.',
        'Preview lines, budget and policy in place — Preview shows lines, budget impact, policy step and history without leaving the queue.',
        'Approve, reject with a reason, or return for changes; or delegate.',
        'Next approver is notified; requester sees progress; every action is logged.',
      ],
      patterns: ['notifications-inbox', 'master-detail', 'approval-workflow', 'toast', 'audit-log'],
    },
    {
      name: 'Request to purchase order',
      steps: [
        'Requester builds a requisition from the catalog with default coding.',
        'Approval chain completes.',
        'Buyer converts approved lines into POs grouped by supplier.',
        'PO is sent to the supplier, who acknowledges.',
      ],
      patterns: ['form-layout', 'data-table', 'approval-workflow', 'bulk-actions', 'status-badge'],
    },
    {
      name: 'Receive and match an invoice',
      steps: [
        'Receiving clerk posts a goods receipt.',
        'Invoice arrives and is scanned; fields are extracted.',
        'System runs 3-way match; within tolerance it auto-releases.',
        'Exceptions go to AP with a variance explanation and resolution options.',
      ],
      patterns: ['form-layout', 'data-table', 'master-detail', 'approval-workflow'],
    },
    {
      name: 'Onboard a new supplier',
      steps: [
        'Buyer invites the supplier to a portal form.',
        'Supplier enters company, tax and bank details and uploads certificates.',
        'Compliance and finance approve in sequence.',
        'Supplier becomes active; bank details locked behind dual approval.',
      ],
      patterns: ['stepper-wizard', 'form-layout', 'file-upload', 'approval-workflow', 'audit-log'],
    },
  ],
  rules: [
    'error-prevention',
    'information-density',
    'alignment-grid',
    'defaults-matter',
    'microcopy-clarity',
    'feedback-and-system-status',
    'color-not-only',
    'responsive-tables',
    'progressive-disclosure',
    'consistency',
    'one-primary-action',
  ],
}
