# Design Lookup — plan

A searchable library of common UI patterns and the design rules behind them. Search for a pattern ("filters", "empty state", "command palette") and see **layout options from design systems and real products** side by side. Each one is a structured wireframe that a human can browse and a coding agent can read.

Stack: TanStack Start (React 19) on Cloudflare Workers · Tailwind v4 · **ui-sdk** (`@ui-sdk/react`) for every interactive component. See `AGENTS.md`.
Inspiration: patttterns.com, component.gallery, Mobbin, toools.design (learn UI/UX). Research: `docs/research.md`.

## Decisions (confirmed with the user, 2026-12-17)
| Question | Decision |
|---|---|
| What a layout is made of | **Schematic wireframes** rendered from a JSON layout DSL (`WireNode`). No screenshots. |
| Sources | **Design systems + real products** (products are described as wireframes, never screenshotted), plus **design rules** that explain the rationale: hierarchy, Gestalt, UX laws, spacing, type, color, interaction, a11y, content, ethics. |
| Primary user | **Humans and agents equally**: a polished browsing UI, plus a JSON API, MCP, llms.txt and copy-as-spec. |
| Accounts | **None in v1.** A local Collect tray exports one brief for an agent. |
| Depth | **Enterprise-grade breakdown** (ClickUp, Jira, ERP, CRM class). Patterns carry `level` (component → pattern → screen → flow → architecture), `domains` and `composedOf`. **Blueprints** tear down whole product types into navigation model → screens → patterns. |
| Beginners | Every pattern explains itself in plain words (`beginner.what`, an analogy, a labelled parts glossary). The pattern page shows **What it is → Possible variations → How design systems and apps did it**. A visual **"What's this called?"** index at `/glossary` lets people find a component by picture when they don't know its name. |
| Claude's own design knowledge | Encoded as rules (`craft` category plus the others): type scale, 44px targets, 16px inputs, visible focus, no sideways scroll at 400px, responsive tables, designed empty states, realistic sample content, and avoiding generic "AI UI" tells. |

## Why this wins (from research)
Mobbin, Refero and Nicelydone already serve *screenshots* to agents over paid MCP. Nobody serves **patterns as structured data compared across systems**. Our angles:
1. A cross-source comparison of one pattern, in a single response.
2. Wireframes as data (JSON), which agents can turn into any stack.
3. A mapping from each pattern to ui-sdk building blocks.
4. Free and open: `llms.txt`, `.md` for every page, JSON API, MCP.
5. Rules with `checks`: assertions an agent can verify. This sets up a later "check my UI" tool.

## Product surface
- **Home `/`**: hero search (⌘K), with tabs for Patterns / Rules and filter chips by category and source kind (Systems / Products). Each result row shows the pattern name, a one-liner, and a strip of variant cards (wireframe plus a source tag). Matching rules appear in a side column.
- **Pattern `/patterns/:slug`**, read top to bottom:
  1. **What it is**: the plain explanation, an analogy, and an annotated wireframe whose labelled parts match the glossary.
  2. **Possible variations**: one card per archetype, saying what it is and what it suits best.
  3. **How others did it**: variants grouped by variation, with a source filter (All / Systems / Products, or one source). Each variant shows its wireframe, anatomy, do/don't, "Copy spec" and "Collect".
  4. **Why it works**: the linked rules, when to use or avoid, a11y notes.
  5. **Build it**: ui-sdk building blocks, `composedOf`, and related patterns.
- **Glossary `/glossary`**: "What's this called?": a grid of thumbnail wireframes, one per pattern, each with its plain name and aliases, filterable by level (component → architecture). Clicking a part highlights it.
- **Rules `/rules`, `/rules/:slug`**: principle, why it works, how to apply, pitfalls, a good/bad wireframe pair, agent checks, the patterns it applies to.
- **Blueprints `/blueprints`, `/blueprints/:slug`**: a product-type teardown with entities, navigation model, roles, then each screen as a wireframe with its patterns linked, states and enterprise notes, plus flows. "Copy blueprint for agent" exports the whole build plan.
- **Sources `/sources`, `/sources/:id`**: every variant from one design system or product.
- **Collect tray**: a drawer with pinned variants and "Copy brief for agent".
- **Agents**: `/api/search?q=`, `/api/patterns/:slug(.md)`, `/api/rules/:slug(.md)`, `/api/sources`, `/llms.txt`, `/llms-full.txt`, `/mcp` (tools `search_patterns`, `get_pattern`, `compare_pattern`, `get_rule`, `get_blueprint`, `list_sources`, `check_ui_against_rules`), plus the in-page ui-sdk agent bridge and WebMCP.

## Design direction
- Calm and editorial; the wireframes are the hero and the page chrome stays quiet.
- Paper `#F7F6F2`, ink `#16161A`, hairline `#E4E2DB`, a single accent "signal" `#FF5B1F` (focus, active state, the primary button inside wireframes). Dark mode via `data-theme="dark"`. Tokens live in `src/styles.css` (`--paper --surface --ink --ink-2 --ink-3 --line --accent --wf-*`).
- Inter for the UI, JetBrains Mono for tags and code. Hero type 56/60 with -0.03em tracking.
- Wireframes use 2–3 grey steps and 1px hairlines; text is drawn as grey bars; no shadows.

## Roles and file ownership (one session per role; stay inside your files)
| Role | Owns |
|---|---|
| **1. Patterns content** | `src/data/patterns/*`, `src/data/sources.ts` |
| **2. Design rules content** | `src/data/rules/*` |
| **3. Wireframes & detail pages** | `src/components/wireframe/*`, `src/lib/agent-spec.ts`, `src/routes/patterns.$slug.tsx`, `src/routes/rules.$slug.tsx`, `src/routes/blueprints.$slug.tsx`, `src/components/detail/*` |
| **4. Shell, search UI & design** | `src/styles.css`, `src/routes/__root.tsx`, `src/components/{Header,Footer,ThemeToggle}.tsx`, `src/components/ui/*`, `src/components/collect/*`, `src/lib/collect.ts`, `src/routes/index.tsx`, `src/routes/rules.index.tsx`, `src/routes/blueprints.index.tsx`, `src/routes/glossary.tsx`, `src/routes/sources*.tsx`, removing the `about` demo route |
| **6. Blueprints content** | `src/data/blueprints/*` |
| **7. Live examples** | `src/examples/**` (ui-sdk React examples + registry), and the `example` keys in pattern data (coordinate with Role 1) |
| **5. Agent platform** | `src/lib/search.ts`, `src/routes/api/*`, `src/routes/llms*.ts`, `src/routes/mcp.ts`, `src/components/agent/*`, `wrangler.jsonc`, `README.md` |

Shared (coordinator only): `src/lib/types.ts`, `src/data/index.ts`, `PLAN.md`, `AGENTS.md`.
Stable interfaces you can rely on now: `<Wireframe node size frame />`, `searchPatterns / searchAll`, `variantToMarkdown / patternToMarkdown / ruleToMarkdown / briefToMarkdown`, `useCollect()`, `<AgentBridge />`.

## Contract changes
(append here: date, role, change)
- 2026-12-17, Role 1 (applied by coordinator; Role 3 updates registry + Thumb): **opt out of borrowed examples**. Allow `PatternVariant.example?: string | null`; `null` means "don't fall back to the variation's live example", so the card shows the wireframe UI mode. In `variantExampleKey` (src/examples/registry.ts): `if (variant.example === null) return undefined` first. Needed for 3 variants whose borrowed generic example doesn't match the product: vercel-usage-dashboard, asana-timeline, jira-permission-scheme. The exact form is being agreed with Role 3.
- 2026-12-17, Role 1 (request; type APPLIED by coordinator 2026-12-17): **variant id aliases**. Add optional `PatternVariant.idAliases?: string[]` (old ids that now point at this variant). Explorer, CollectTray and any id lookup should also match `x.idAliases?.includes(ex)`, so old links keep working. Needed now for 3 merged ClickUp duplicates: clickup-bulk-toolbar → clickup-floating-bulk-bar, clickup-gantt → clickup-gantt-split, clickup-grouped-list → clickup-list-populated (listed in role1-clickup-ids.md). Until then a dropped id opens the group's first variant.
- 2026-12-17, coordinator: **live examples**. Added optional `PatternVariant.example` and `variations[].example` (keys into `src/examples`) and a `LiveExample` type. Pages show the live ui-sdk React example when one exists; otherwise they show the wireframe. Wireframes stay as agent data.
- 2026-12-17, coordinator: added `@hugeicons/react` + `@hugeicons/core-free-icons` as the one icon library (see AGENTS.md › Icons).
- 2026-12-17, coordinator (Role 1 request): `overlay` gains corner `place` values, `scrim?: boolean` (default true) and `size?: 'sheet' | 'floating'` for toasts, popovers, coach marks and non-modal sheets. Role 3 renders them.
- 2026-12-17, coordinator: added optional `Pattern.names` (per-source component name + docs URL), shown as "Also called" and fed to search and the agent spec.
- 2026-12-17, coordinator: added optional `match?: string` to the `text` WireNode (Role 1 request). Role 3 renders the matched substring emphasised; agent-spec prints it as **bold**.
- 2026-12-17, coordinator: added `heuristics` to `RuleCategory` (NN/g 10 heuristics); expanded the Gestalt and Laws of UX rule lists.
- 2026-12-17, Role 1 (request): add optional `match?: string` to the `text` WireNode — a substring of `label` to draw emphasised (search hit highlighting). Until then, patterns draw matches as a `row` of `text` runs with the matched words at `tone: 'accent'`. Role 3 renders it.
- 2026-12-17, Role 4 (request, QA R4-12): add optional `subject?: true` to container WireNodes (stack/row/grid/overlay/box), marking the node a pattern is about. Role 3 renders it as `data-subject` on that node's element; Role 1 marks one subject per variant layout. Card thumbnails (`src/components/ui/Thumb.tsx`, `useSubjectCrop`) then zoom so the subject fills ≥ 50% of the card (visual-quality §1). Thumbnails are unchanged until markers exist.

## Canonical slugs (so roles can cross-link before content exists)
Roles may add more slugs, but must create every slug listed here. Cross-links to unknown slugs should render gracefully (hidden or plain text).

**Patterns (Role 1)**
- navigation: `app-shell`, `side-navigation`, `top-navigation`, `workspace-switcher`, `breadcrumbs`, `tabs`, `command-palette`, `view-switcher`, `keyboard-shortcuts`
- search-filter: `search`, `search-results`, `filters`, `sort`, `saved-views`
- data-display: `data-table`, `bulk-actions`, `list-view`, `kanban-board`, `kanban-card`, `calendar-view`, `timeline-gantt`, `master-detail`, `dashboard`, `report-builder`, `audit-log`, `status-badge`, `avatar-group`
- forms-input: `form-layout`, `inline-validation`, `inline-edit`, `date-range-picker`, `file-upload`, `assignee-picker`, `custom-fields`, `permissions-matrix`, `approval-workflow`, `csv-import`
- feedback: `toast`, `empty-state`, `skeleton-loading`, `error-page`, `progress-indicator`, `notifications-inbox`
- overlays: `modal-dialog`, `confirm-destructive`, `drawer`, `popover-menu`, `tooltip`
- onboarding: `onboarding-checklist`, `stepper-wizard`, `invite-members`, `login-sso`
- layout: `settings-page`, `page-header`
- commerce: `pricing-table`, `billing-plan`, `checkout`
- social: `comments-mentions`, `activity-feed`, `presence`
- ai: `ai-assistant-panel`, `ai-prompt-input`
- added round 2 (Role 1):
  - navigation: `pagination`, `infinite-scroll`, `mega-menu`, `navigation-rail`, `bottom-tab-bar`, `product-switcher`, `nav-tree`, `team-switcher`, `account-menu`
  - data-display: `record-page`, `property-panel`, `timeline-activity`, `tree-table`, `pivot-table`, `charts-widget`, `kpi-card`
  - forms-input: `split-button`, `rich-text-editor`, `mentions-autocomplete`, `tag-input`, `color-picker`, `segmented-control`, `slider-range`, `otp-verification`, `address-form`
  - search-filter: `search-autocomplete`
  - feedback: `banner-alert`, `inline-alert`, `loading-button`, `upload-progress`, `help-center-panel`
  - onboarding: `tour-coachmarks`
  - layout (settings & accounts): `api-keys`, `integrations-marketplace`, `webhooks`, `two-factor-setup`
  - ai: `ai-suggestions-inline`, `ai-generated-content-review`, `chat-history-sidebar`
- added ClickUp product pass (Role 1, 2026-12-17):
  - layout: `minimized-tray`
  - ai: `agent-gallery`
- added ClickUp pass 2 (Role 1, 2026-12-17):
  - navigation: `view-picker`
  - layout: `view-options-panel`, `theme-picker`, `document-editor`, `canvas-editor`, `beta-features`
  - data-display: `resource-hub`, `timesheet`
  - commerce: `upgrade-prompt`
- added ClickUp pass 3 (Role 1, 2026-12-17):
  - forms-input: `form-builder`
  - overlays: `share-dialog`
  - layout: `automation-builder`
  - onboarding: `feature-announcement`
  - data-display: `task-checklist`

**Rules (Role 2)**
- hierarchy: `visual-hierarchy`, `information-density`, `progressive-disclosure`
- gestalt (the full set): `proximity`, `similarity`, `common-region`, `figure-ground`, `closure`, `continuity`, `pragnanz`, `uniform-connectedness`, `common-fate`, `symmetry-order`, `focal-point`
- ux-laws (the full Laws of UX set): `aesthetic-usability`, `choice-overload`, `chunking`, `cognitive-load`, `doherty-threshold`, `fitts-law`, `flow`, `goal-gradient`, `hicks-law`, `jakobs-law`, `mental-model`, `millers-law`, `occams-razor`, `paradox-active-user`, `pareto-principle`, `parkinsons-law`, `peak-end`, `postels-law`, `selective-attention`, `serial-position`, `teslers-law`, `von-restorff`, `working-memory`, `zeigarnik-effect` (the Gestalt laws listed on Laws of UX live under gestalt)
- heuristics (NN/g's 10 usability heuristics, Jakob Nielsen): `feedback-and-system-status` (#1 visibility of system status), `match-real-world`, `user-control-freedom`, `consistency` (consistency & standards), `error-prevention`, `recognition-over-recall`, `flexibility-efficiency`, `aesthetic-minimalist`, `error-recovery`, `help-documentation`
- layout-spacing: `spacing-scale`, `alignment-grid`, `responsive-tables`, `no-horizontal-scroll`
- typography: `type-scale`, `line-length`, `input-font-size`
- color-contrast: `contrast-ratio`, `color-not-only`
- interaction: `undo-over-confirm`, `optimistic-ui`, `skeletons-over-spinners`, `defaults-matter`, `keyboard-first`
- accessibility: `focus-visible`, `target-size`
- content: `microcopy-clarity`, `empty-state-design`, `realistic-sample-content`
- ethics: `confirmshaming`, `roach-motel`, `forced-continuity`
- craft: `generic-ai-ui-tells`, `one-primary-action`, `designed-empty-first-run`, `tools-open-mid-use`

**Blueprints (Role 6)**: `work-management` (ClickUp/Asana class), `issue-tracker` (Jira/Linear class), `crm` (Salesforce/HubSpot class), `erp-procurement` (SAP/NetSuite class), `analytics-dashboard` (Mixpanel/Amplitude class), `helpdesk` (Zendesk/Intercom class)

## Dev ports (one dev server per role)
Role 3 → `npx vite dev --port 3003`, Role 4 → `--port 3004`, Role 5 → `--port 3005`. Don't run `npm run build` (it writes the shared `dist/`); the coordinator runs the final build.

## Reference pattern
- 2026-12-17: the user approved `/patterns/side-navigation` as the reference. Every pattern now follows it: one ui-sdk component per pattern in `src/examples/components/`, a skin per design system from its published tokens, real content per source, the subject framed as the hero, responsive 320–1600, UI · Wireframe · Parts, full screen.
- Rollout order (2 patterns at a time): filters, data-table, search-results, status-badge, modal-dialog, command-palette, app-shell, tabs, empty-state, toast, form-layout, settings, then the rest.

## Queue (started 2026-12-17 after the side-navigation approval)
Agreed with the user 2026-12-17. Side-navigation is the reference pattern; nothing below starts until it is approved.
1. **Compare view** (Role 3): pick two or three sources of one pattern and see them side by side, same scale, parts lined up, differences called out. URL `?compare=a,b`.
2. **Width preview** (Role 3, with Role 7): Desktop / Tablet / Phone switch on the preview; examples adapt through container queries (sidebar → rail → drawer or tab bar).
3. **Copyable code** (Role 7, with Role 5): "Build it" gives the real ui-sdk source of the current example, plus the skin; `get_pattern` / MCP and `.md` return it for agents.
Housekeeping alongside: screenshot regression tests and an automated accessibility audit per pattern (Role 8); a credits and licences page for shadcn code and published tokens (Role 4). Deploying to Cloudflare waits for the user's go-ahead.

## Running sessions without running out of memory (16 GB machine)
- One shared dev server: Role 4's on :3004. Role 7 may keep its example harness on :3007. Everyone else stops their own server and uses :3004.
- Run `npx tsc --noEmit` once before reporting, not after every edit, and never two at once in one session. Lint the same way.
- At most 2 subagents at a time per session.
- Critical path first: Role 7 (sidebar examples) → Role 3 (sidebar page). Other sessions finish their current item, then wait.
- Sessions with nothing left are archived.
