/**
 * SHARED CONTRACT — every workstream builds against these types.
 * Do not change shapes without updating all consumers.
 */

/** Well-known design systems. Products use free-form kebab ids (e.g. "linear"). */
export type SystemId =
  | 'material'
  | 'carbon'
  | 'atlassian'
  | 'primer'
  | 'fluent'
  | 'spectrum'
  | 'govuk'
  | 'apple'
  | 'ant'
  | 'shadcn'
  | 'geist'

/** id of a Source: a SystemId or a product id like "linear", "stripe" */
export type SourceId = string
export type SourceKind = 'system' | 'product'

/** Where a layout variant comes from: a design system or a real product. */
export interface Source {
  id: SourceId
  kind: SourceKind
  name: string // "Material 3", "Linear"
  org: string // "Google"
  url: string // docs home or product site
  /** hue used only for the small source tag dot */
  color: string
  blurb: string
}
/** @deprecated use Source */
export type DesignSystem = Source

export type Category =
  | 'navigation'
  | 'search-filter'
  | 'data-display'
  | 'forms-input'
  | 'feedback'
  | 'overlays'
  | 'onboarding'
  | 'layout'
  | 'commerce'
  | 'social'
  | 'ai'

export type Gap = 0 | 1 | 2 | 3 | 4
export type Tone = 'default' | 'muted' | 'accent' | 'inverse'

/**
 * Wireframe layout DSL. Rendered by <Wireframe />.
 * Containers: stack (vertical), row (horizontal), grid, overlay (modal scrim with centered/edge child).
 * `w`/`h` are CSS sizes ("40%", "120px", "1fr" for grid); `grow` = flex:1.
 * `frame`: card = bordered rounded box, panel = filled surface, bar = top/bottom bar strip, none.
 */
export type WireNode =
  | {
      t: 'stack' | 'row'
      children: WireNode[]
      gap?: Gap
      pad?: Gap
      align?: 'start' | 'center' | 'end' | 'stretch'
      justify?: 'start' | 'center' | 'end' | 'between'
      grow?: boolean
      w?: string
      h?: string
      frame?: 'card' | 'panel' | 'bar' | 'none'
      tone?: Tone
      wrap?: boolean
      note?: string // annotation shown on hover / in spec, e.g. "sticky header"
      /** the part the pattern is about; card thumbnails crop to it. One per layout. */
      subject?: true
    }
  | { t: 'grid'; cols: number | string; children: WireNode[]; gap?: Gap; pad?: Gap; grow?: boolean; note?: string; subject?: true }
  | {
      t: 'overlay'
      children: WireNode[]
      /** edge or corner the layer attaches to */
      place?: 'center' | 'right' | 'bottom' | 'left' | 'top' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'bottom-center'
      /** dark backdrop behind the layer; default true. false = non-modal (toast, popover, coach mark, non-modal sheet) */
      scrim?: boolean
      /** sheet = full edge length (drawer); floating = sized to content with a margin from the edge (toast, popover); default sheet for edges, floating for corners */
      size?: 'sheet' | 'floating'
      note?: string
      subject?: true
    }
  | { t: 'text'; w?: number /* 10..100 % */; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; label?: string; lines?: number; tone?: Tone; /** substring of label to emphasise, e.g. a search match */ match?: string }
  | { t: 'button'; label?: string; variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'link'; w?: string }
  | { t: 'input'; label?: string; placeholder?: string; icon?: 'search' | 'calendar' | 'chevron'; grow?: boolean; w?: string; multiline?: boolean }
  | { t: 'image'; ratio?: string /* "16/9" */; h?: string; w?: string }
  | { t: 'avatar'; size?: 'sm' | 'md' | 'lg' }
  | { t: 'icon'; size?: 'sm' | 'md' }
  | { t: 'chip'; label?: string; active?: boolean; removable?: boolean }
  | { t: 'badge'; label?: string; tone?: Tone }
  | { t: 'checkbox' | 'radio' | 'switch'; on?: boolean; label?: string }
  | { t: 'tabs'; items: string[]; active?: number; style?: 'underline' | 'pill' }
  | { t: 'divider'; vertical?: boolean }
  | { t: 'spacer'; grow?: boolean; h?: string }
  | { t: 'progress'; value?: number /* 0..100 */ }
  | { t: 'table'; cols: number; rows: number; header?: string[]; select?: boolean }
  | { t: 'list'; rows: number; leading?: 'avatar' | 'icon' | 'checkbox' | 'none'; trailing?: 'chevron' | 'badge' | 'button' | 'none'; lines?: 1 | 2 }

export interface PatternVariant {
  id: string // unique within pattern, e.g. "polaris-index-filters"
  source: SourceId
  /** the variation archetype this is an example of, shared across sources so the UI can group them:
   *  e.g. for filters: "Top filter bar", "Side panel", "Drawer / sheet", "Inline column filters" */
  variation: string
  name: string // "Index filters"
  summary: string // one sentence: what's distinctive about this take
  /** viewport the wireframe represents */
  frame: 'desktop' | 'mobile' | 'component'
  layout: WireNode
  anatomy: string[] // ordered parts, e.g. ["Search field", "Filter pills", "Saved views tabs"]
  do: string[]
  dont: string[]
  sourceUrl: string // design system docs page, or the product page where the pattern can be seen
  /** key into the live examples registry (`src/examples`), e.g. "status-badge/polaris-badge". Falls back to the variation's example, then the wireframe. `null` = never borrow another example; show the wireframe's UI mode instead. */
  example?: string | null
  /** old ids that were merged into this one; `?ex=<old id>` and collected items still resolve here */
  idAliases?: string[]
}

/** Granularity, from a single control up to how a whole app is organised. */
export type PatternLevel = 'component' | 'pattern' | 'screen' | 'flow' | 'architecture'

/** Product domains a pattern is common in. Enterprise depth matters: ClickUp, Jira, SAP and Salesforce-class tools. */
export type Domain =
  | 'saas'
  | 'enterprise'
  | 'erp'
  | 'crm'
  | 'project-management'
  | 'dev-tools'
  | 'analytics'
  | 'commerce'
  | 'consumer'
  | 'ai'
  | 'public-services'

export interface Pattern {
  slug: string // "filters"
  name: string // "Filters"
  category: Category
  level: PatternLevel
  domains: Domain[]
  /** smaller patterns this one is built from, e.g. "board-view" → ["view-switcher","filters","kanban-card","quick-add"] */
  composedOf: string[]
  aliases: string[] // search synonyms: "faceted search", "refine"
  /** what each design system calls this component, e.g. { source: 'carbon', name: 'UI shell left panel' }. Same thing, different names. */
  names?: { source: SourceId; name: string; url?: string }[]
  description: string // one-liner
  /** For absolute beginners: what it is, in plain words, with no jargon. */
  beginner: {
    what: string // "A set of controls that hide items you don't want to see, so the list gets shorter."
    analogy?: string // "Like the size and colour checkboxes in an online clothes shop."
    /** every labelled part of the pattern, in plain words; names match `anatomy` entries */
    parts: { name: string; what: string }[]
  }
  /** the possible variations (archetypes), each explained once; variants reference these by name */
  variations: { name: string; what: string; bestFor: string; /** live example key for this archetype, e.g. "status-badge/subtle-pill" */ example?: string }[]
  useWhen: string[]
  avoidWhen: string[]
  a11y: string[]
  /** ui-sdk React components (from @ui-sdk/react/*) an agent should compose to build this */
  uiSdk: string[] // e.g. ["combobox", "checkbox", "popover"]
  related: string[] // pattern slugs
  rules: string[] // DesignRule slugs that explain the rationale behind this pattern
  variants: PatternVariant[]
}

export type RuleCategory =
  | 'hierarchy'
  | 'gestalt'
  | 'ux-laws'
  | 'heuristics'
  | 'layout-spacing'
  | 'typography'
  | 'color-contrast'
  | 'interaction'
  | 'accessibility'
  | 'content'
  | 'ethics'
  | 'craft'

/**
 * A design rule / principle that explains WHY a layout works.
 * Written in our own words; `checks` are concrete assertions an agent can verify against a UI.
 */
export interface DesignRule {
  slug: string // "visual-hierarchy", "hicks-law"
  title: string
  category: RuleCategory
  principle: string // one-sentence statement
  rationale: string // 2–4 sentences: why it works (perception, cognition, research)
  howToApply: string[]
  pitfalls: string[]
  /** agent-checkable assertions, e.g. "At most one primary button per view" */
  checks: string[]
  /** optional good vs. bad wireframe pair illustrating the rule */
  example?: { good: WireNode; bad: WireNode; caption: string }
  appliesTo: string[] // pattern slugs
  references: { label: string; url: string }[]
}

export interface SearchHit {
  pattern: Pattern
  score: number
  /** variants matching optional source filters, in display order */
  variants: PatternVariant[]
}

export interface RuleHit {
  rule: DesignRule
  score: number
}

export interface SearchOptions {
  category?: Category
  source?: SourceId
  sourceKind?: SourceKind
  limit?: number
}

export interface SearchResults {
  patterns: SearchHit[]
  rules: RuleHit[]
}

export const CATEGORY_LABELS: Record<Category, string> = {
  navigation: 'Navigation',
  'search-filter': 'Search & filter',
  'data-display': 'Data display',
  'forms-input': 'Forms & input',
  feedback: 'Feedback',
  overlays: 'Overlays',
  onboarding: 'Onboarding',
  layout: 'Layout',
  commerce: 'Commerce',
  social: 'Social',
  ai: 'AI',
}

export const RULE_CATEGORY_LABELS: Record<RuleCategory, string> = {
  hierarchy: 'Visual hierarchy',
  gestalt: 'Gestalt',
  'ux-laws': 'Laws of UX',
  heuristics: 'Usability heuristics (NN/g)',
  'layout-spacing': 'Layout & spacing',
  typography: 'Typography',
  'color-contrast': 'Color & contrast',
  interaction: 'Interaction & feedback',
  accessibility: 'Accessibility',
  content: 'Content & copy',
  ethics: 'Ethics & dark patterns',
  craft: 'Craft & polish',
}

/**
 * A blueprint is a teardown of a whole kind of product ("ClickUp-style work management", "ERP purchasing",
 * "CRM pipeline"). It breaks the product into navigation model → screens → patterns, so an agent can plan a
 * complex app before building it.
 */
export interface BlueprintScreen {
  id: string // "task-list"
  name: string // "Task list view"
  purpose: string
  layout: WireNode // desktop wireframe of the whole screen
  patterns: string[] // pattern slugs used on this screen, in visual order
  states: string[] // e.g. ["empty", "loading", "bulk-selected", "no permission"]
  notes: string[] // enterprise considerations: density, permissions, scale, keyboard
}

export interface Blueprint {
  slug: string // "work-management"
  name: string // "Work management (ClickUp / Asana class)"
  domain: Domain
  description: string
  examples: string[] // product names this blueprint resembles, e.g. ["ClickUp", "Asana", "Monday"]
  /** core objects and how they relate, e.g. "Workspace → Space → Folder → List → Task → Subtask" */
  entities: string[]
  navigationModel: string // short description of the IA: sidebars, hierarchy, global search, switchers
  roles: string[] // user roles / permission levels
  screens: BlueprintScreen[]
  flows: { name: string; steps: string[]; patterns: string[] }[]
  rules: string[] // design rule slugs most relevant to this product type
}

/** A live, interactive React example built with ui-sdk. Registered in `src/examples/index.ts`. */
export interface LiveExample {
  key: string // "<pattern-slug>/<example-id>"
  title: string
  /** what this example demonstrates, one sentence */
  caption: string
  /** names of ui-sdk components used, e.g. ["tabs", "input", "checkbox"] */
  uiSdk: string[]
  /** preferred preview box */
  frame: 'component' | 'desktop' | 'mobile'
}
