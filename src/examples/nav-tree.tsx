import { useState } from 'react'
import type { ReactNode } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'
import { I, IconBtn, cx } from './_kit'
import { CodePane, NavTree, REPO, findLabel } from './_nav'
import type { TreeNode } from './_nav'

const PARTS = { rowPart: 'Tree item', selectedPart: 'Selected item', part: 'Nested tree' } as const

/** Variation: File tree. Folders and files with change markers, beside an editor. */
export function FileTree() {
  const [file, setFile] = useState('src/checkout/CouponField.tsx')
  return (
    <div className="flex h-full min-h-0">
      <aside aria-label="Explorer" className="flex w-60 shrink-0 flex-col border-e border-line bg-paper">
        <div className="flex h-9 shrink-0 items-center justify-between px-3 text-xs font-semibold text-ink-2">
          storefront
          <span className="flex">
            <IconBtn size="sm" label="New file" icon="plus" />
            <IconBtn size="sm" label="Collapse folders" icon="minus" />
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-auto px-1">
          <NavTree items={REPO} current={file} onCurrent={setFile} label="Files" dense guides {...PARTS} />
        </div>
      </aside>
      <CodePane file={file} />
    </div>
  )
}

const PAGES: TreeNode[] = [
  { value: 'eng', label: 'Engineering', icon: 'layers', children: [
    { value: 'eng/handbook', label: 'Handbook', icon: 'doc', children: [
      { value: 'eng/handbook/oncall', label: 'On-call guide', icon: 'doc' },
      { value: 'eng/handbook/reviews', label: 'Code review norms', icon: 'doc' },
      { value: 'eng/handbook/releases', label: 'Release checklist', icon: 'doc' },
    ] },
    { value: 'eng/rfcs', label: 'RFCs', icon: 'table', trail: 14 },
    { value: 'eng/postmortems', label: 'Postmortems', icon: 'table', trail: 6 },
  ] },
  { value: 'design', label: 'Design', icon: 'layers', children: [
    { value: 'design/crit', label: 'Design crit notes', icon: 'doc' },
    { value: 'design/system', label: 'Design system', icon: 'grid' },
  ] },
]

/** Variation: Page tree. Nested pages in sidebar sections, with add and more actions on hover. */
export function PageTree() {
  const [current, setCurrent] = useState('eng/handbook/oncall')
  return (
    <div className="flex h-full min-h-0">
      <nav aria-label="Pages" className="flex w-64 shrink-0 flex-col gap-0.5 overflow-y-auto border-e border-line bg-paper p-2">
        <SectionHead title="Teamspaces" />
        <NavTree items={PAGES} current={current} onCurrent={setCurrent} label="Teamspaces" hoverActions guides {...PARTS} />
        <SectionHead title="Private" />
        <NavTree items={[{ value: 'p/weekly', label: 'Weekly plan', icon: 'doc' }, { value: 'p/reading', label: 'Reading list', icon: 'bookmark' }]} current={current} onCurrent={setCurrent} label="Private pages" hoverActions {...PARTS} />
      </nav>
      <article className="min-w-0 flex-1 overflow-auto px-6 py-6 text-sm leading-relaxed text-ink-2">
        <p className="mb-1 text-xs text-ink-3">Engineering / Handbook</p>
        <h2 className="mb-2 text-xl font-semibold text-ink">{findLabel(PAGES, current) || 'Weekly plan'}</h2>
        <p>Who is on call, how to hand over, and what to do in the first fifteen minutes of an incident. Hover a page in the tree to add a sub-page or open its menu.</p>
        <h3 className="mb-1 mt-5 text-sm font-semibold text-ink">First fifteen minutes</h3>
        <ol className="list-decimal space-y-1 ps-5">
          <li>Acknowledge the page and post in #incidents.</li>
          <li>Check the status dashboard for the affected region.</li>
          <li>Roll back the last deploy if it went out in the past hour.</li>
          <li>Write a one-line update every 30 minutes until resolved.</li>
        </ol>
        <h3 className="mb-1 mt-5 text-sm font-semibold text-ink">Handover</h3>
        <p>Hand over at 10:00 on Mondays. Leave open alerts, muted checks and anything odd in the on-call doc for the next person.</p>
      </article>
    </div>
  )
}

function SectionHead({ title }: { title: string }) {
  return <div className="flex h-7 items-center px-2 pt-2 text-xs font-medium text-ink-3">{title}</div>
}

/** Variation: Tree component. A reusable tree with set row sizes, icons, selection and keyboard rules. */
export function TreeComponent({ counts = false }: { counts?: boolean }) {
  const [size, setSize] = useState<'md' | 'sm'>('md')
  const [current, setCurrent] = useState('regions/eu/fra')
  const items: TreeNode[] = [
    { value: 'regions', label: 'Regions', icon: 'globe', children: [
      { value: 'regions/eu', label: 'Europe', icon: 'folder', trail: counts ? 3 : undefined, children: [
        { value: 'regions/eu/fra', label: 'Frankfurt', icon: 'box', trail: counts ? 12 : undefined },
        { value: 'regions/eu/dub', label: 'Dublin', icon: 'box', trail: counts ? 8 : undefined },
        { value: 'regions/eu/ams', label: 'Amsterdam', icon: 'box', trail: counts ? 5 : undefined },
      ] },
      { value: 'regions/us', label: 'North America', icon: 'folder', trail: counts ? 2 : undefined, children: [
        { value: 'regions/us/iad', label: 'Virginia', icon: 'box', trail: counts ? 21 : undefined },
        { value: 'regions/us/sfo', label: 'San Francisco', icon: 'box', trail: counts ? 9 : undefined },
      ] },
    ] },
    { value: 'shared', label: 'Shared resources', icon: 'folder', children: [{ value: 'shared/dns', label: 'DNS zones', icon: 'globe' }] },
  ]
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SegmentedControl value={size} onValueChange={(v) => v && setSize(v as 'md' | 'sm')} aria-label="Row size" className="self-start">
        <SegmentedControlIndicator />
        <SegmentedControlItem value="md">Default 32</SegmentedControlItem>
        <SegmentedControlItem value="sm">Compact 24</SegmentedControlItem>
      </SegmentedControl>
      <div className="rounded-(--radius) border border-line bg-surface p-1">
        <NavTree items={items} current={current} onCurrent={setCurrent} label="Infrastructure" dense={size === 'sm'} guides hoverActions={counts} {...PARTS} />
      </div>
      <p className="text-xs text-ink-3">↑ ↓ move · → open · ← close · Enter select · type to jump</p>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

function Pane({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="border-b border-line">
      <CollapsibleTrigger className="flex h-7 w-full items-center px-2 text-xs font-semibold text-ink-2 hover:bg-muted">{title}</CollapsibleTrigger>
      <CollapsiblePanel className="pb-1">{children}</CollapsiblePanel>
    </Collapsible>
  )
}

/** Pattern as seen in VS Code: the file tree sits between Open Editors, Outline and Timeline panes. */
export function VscodeExplorerTree() {
  const [file, setFile] = useState('src/checkout/CouponField.tsx')
  return (
    <div className="flex h-full min-h-0">
      <aside aria-label="Explorer" className="flex w-64 shrink-0 flex-col overflow-y-auto border-e border-line bg-paper">
        <div className="flex h-8 shrink-0 items-center px-3 text-xs font-semibold text-ink-3">Explorer</div>
        <Pane title="Open editors">
          {['CouponField.tsx', 'totals.ts'].map((f) => (
            <div key={f} className="flex h-6 items-center gap-2 px-5 text-sm text-ink-2">
              <I name="code" size={14} className="text-ink-3" />
              {f}
            </div>
          ))}
        </Pane>
        <Pane title="storefront">
          <div className="px-1">
            <NavTree items={REPO} current={file} onCurrent={setFile} label="Files" dense guides hoverActions {...PARTS} />
          </div>
        </Pane>
        <Pane title="Outline" defaultOpen={false}>
          <p className="px-5 text-xs text-ink-3">applyCoupon</p>
        </Pane>
        <Pane title="Timeline" defaultOpen={false}>
          <p className="px-5 text-xs text-ink-3">Saved 2 minutes ago</p>
        </Pane>
      </aside>
      <CodePane file={file} />
    </div>
  )
}

type Lazy = { value: string; label: string; status?: 'Added' | 'Modified' }

/** Pattern as seen in Primer: the tree opens to the current file, shows Added/Modified, and loads folders on demand. */
export function PrimerTreeView() {
  const [current, setCurrent] = useState('src/checkout/CouponField.tsx')
  const [loaded, setLoaded] = useState<Record<string, Lazy[]>>({})
  const fixed: Record<string, Lazy[]> = {
    src: [
      { value: 'src/checkout', label: 'checkout' },
      { value: 'src/components', label: 'components' },
    ],
    'src/checkout': [
      { value: 'src/checkout/CouponField.tsx', label: 'CouponField.tsx', status: 'Modified' },
      { value: 'src/checkout/GiftCard.tsx', label: 'GiftCard.tsx', status: 'Added' },
      { value: 'src/checkout/totals.ts', label: 'totals.ts' },
    ],
  }
  const lazyFolders: Record<string, Lazy[]> = {
    'src/components': [
      { value: 'src/components/Button.tsx', label: 'Button.tsx' },
      { value: 'src/components/Dialog.tsx', label: 'Dialog.tsx', status: 'Modified' },
    ],
    docs: [{ value: 'docs/coupons.md', label: 'coupons.md', status: 'Added' }],
  }
  const kids = (v: string) => fixed[v] ?? loaded[v]
  const isFolder = (v: string) => v in fixed || v in lazyFolders
  const render = (nodes: Lazy[]): ReactNode =>
    nodes.map((n) => {
      const folder = isFolder(n.value)
      const children = kids(n.value)
      return (
        <TreeItem key={n.value} value={n.value} label={n.label} branch={folder || undefined} data-part="Tree item">
          {/* design-lint-ignore indent follows --tree-level, set by ui-sdk Tree */}
          <TreeItemLabel data-part={n.value === current ? 'Selected item' : undefined} className="group flex h-8 items-center gap-1.5 rounded-(--radius-sm) pe-2 ps-[calc((var(--tree-level)-1)*1rem+0.25rem)] text-sm text-ink-2 hover:bg-muted data-current:bg-muted data-current:font-semibold data-current:text-ink">
            {folder ? (
              <TreeItemIndicator data-part="Expand toggle" className="grid size-4 place-items-center text-ink-3">
                <I name="chevronDown" size={12} />
              </TreeItemIndicator>
            ) : (
              <span data-part="Indent guide" className="size-4 shrink-0" />
            )}
            <span data-part="Leading icon" className="inline-flex text-ink-3">
              <I name={folder ? 'folder' : 'file'} size={15} />
            </span>
            <span className="min-w-0 flex-1 truncate">{n.label}</span>
            <span className="hidden text-xs text-ink-3 group-data-loading:inline">Loading…</span>
            {n.status && (
              <span data-part="Trailing status" className="inline-flex items-center gap-1 text-xs text-ink-3">
                <I name={n.status === 'Added' ? 'plus' : 'circleDot'} size={12} />
                <span className="sr-only">{n.status}</span>
              </span>
            )}
          </TreeItemLabel>
          {folder && children && <TreeGroup>{render(children)}</TreeGroup>}
        </TreeItem>
      )
    })
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="rounded-(--radius) border border-line bg-surface p-1">
        <Tree
          aria-label="Files"
          current={current}
          defaultExpanded={['src', 'src/checkout']}
          onAction={setCurrent}
          expandOnPress={false}
          data-part="Nested tree"
          className="flex flex-col gap-px"
          loadChildren={(value, { signal }) =>
            new Promise<void>((resolve, reject) => {
              const t = setTimeout(() => {
                setLoaded((l) => ({ ...l, [value]: lazyFolders[value] ?? [] }))
                resolve()
              }, 700)
              signal.addEventListener('abort', () => (clearTimeout(t), reject(signal.reason)))
            })
          }
        >
          {render([{ value: 'src', label: 'src' }, { value: 'docs', label: 'docs' }, { value: 'package.json', label: 'package.json' }])}
        </Tree>
      </div>
      <p className="text-xs text-ink-3">“components” and “docs” load when first opened.</p>
    </div>
  )
}

/** Pattern as seen in Fluent 2: rows carry count badges and hover actions in a navigation tree. */
export function FluentTree() {
  return <TreeComponent counts />
}

export const _unused = cx
