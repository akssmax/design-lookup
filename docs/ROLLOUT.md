# Real-UI rollout: one pattern at a time

Goal: every pattern shows real ui-sdk UI, styled with its source's own tokens, everywhere it appears: the pattern page, full screen, compare, **and every card thumbnail**. Wireframes stay as a mode and as agent data.

**Done** means it matches the side-navigation reference:
- one shared component in `src/examples/components/`
- each source in its own skin
- real content for each source
- states, data-parts, responsive from 320 to 1600, wire skin works
- card thumbnail shows the UI
- QA passed
- user has seen it

Status on 2026-12-17: 101 patterns.
- **6 done:** side-navigation, nav-tree, filters, data-table, search-results, status-badge.
- **42 old:** they have live examples, but built before the reference, one file each with no shared component, so they need an upgrade.
- **53 have no UI yet:** wireframe only.

Card thumbnails on /patterns, home and search still draw wireframes for **every** pattern, even the done ones. That is step 0.

Pace: 2 patterns at a time (memory rule). The user reviews each pair before the next starts.

## Product by product (user, 2026-12-17): runs before the pairs below
Scan each signed-in product live and read-only, then add its variants to every matching pattern, with made-up content. Notes for each product are in the shared notes folder as `product-<name>.md`.
- [ ] ClickUp: scanned, covering 20 patterns plus 2 new ones (minimized-tray, agent-gallery) and the AI surfaces. With Role 1 (data) and Role 7 (UI).
- [ ] Next product: the user picks.

## Step 0: cards show real UI
- [ ] Card thumbnails render the pattern's first live example: static, inert, lazy (only when scrolled into view), cropped to the subject `data-part`. Wireframe when no example exists. Owners: Role 4 (Thumb), Role 7 (subject part in meta). Role 7 part done 2026-12-17: `subject` on 171 of 349 examples (29 patterns). The other 178 are whole-page or full-width examples (tables, shells, error pages, side-nav with `focus`) and show whole by design. Open (Role 4): menus that start open render in the browser's top layer and escape the card.
- [ ] The same in Used-in strips, search results and source pages.

## Step 1: building blocks other patterns reuse
| # | Pair | Status |
|---|---|---|
| 1 | modal-dialog + confirm-destructive (Dialog) | built (Role 7): 17 examples, keys in notes for Role 1; awaiting user review |
| 2 | tabs + segmented-control | old |
| 3 | toast + banner-alert (+ inline-alert) | toast no UI, others old |
| 4 | command-palette + search-autocomplete (Command / Combobox) | palette no UI, autocomplete old |
| 5 | drawer + popover-menu (+ tooltip) | old |
| 6 | form-layout + inline-validation (Field) | old |
| 7 | empty-state + error-page | old |
| 8 | breadcrumbs + pagination | breadcrumbs old, pagination no UI |

## Step 2: navigation and app frame (reuse SideNav)
| # | Pair | Status |
|---|---|---|
| 9 | app-shell + top-navigation | old |
| 10 | bottom-tab-bar + navigation-rail | old |
| 11 | workspace-switcher + team-switcher | no UI |
| 12 | account-menu + product-switcher | no UI |
| 13 | page-header + view-switcher | no UI |
| 14 | mega-menu + keyboard-shortcuts | no UI |
| 15 | infinite-scroll + saved-views | no UI |

## Step 3: data display (reuse DataTable / StatusBadge)
| # | Pair | Status |
|---|---|---|
| 16 | list-view + bulk-actions | no UI |
| 17 | kanban-board + kanban-card | no UI |
| 18 | master-detail + record-page | no UI |
| 19 | property-panel + avatar-group | no UI |
| 20 | dashboard + kpi-card (+ charts-widget) | dashboard no UI, others old |
| 21 | sort + tree-table | old |
| 22 | pivot-table + report-builder | pivot old, report no UI |
| 23 | calendar-view + timeline-gantt | old |
| 24 | audit-log + timeline-activity | old |

## Step 4: forms and input
| # | Pair | Status |
|---|---|---|
| 25 | date-range-picker + inline-edit | no UI |
| 26 | file-upload + upload-progress | upload-progress old |
| 27 | assignee-picker + tag-input | no UI |
| 28 | mentions-autocomplete + rich-text-editor | no UI |
| 29 | split-button + loading-button | old |
| 30 | slider-range + color-picker | no UI |
| 31 | otp-verification + address-form | no UI |
| 32 | custom-fields + permissions-matrix | permissions old |
| 33 | approval-workflow + csv-import | no UI |

## Step 5: feedback and onboarding
| # | Pair | Status |
|---|---|---|
| 34 | skeleton-loading + progress-indicator | old |
| 35 | notifications-inbox + help-center-panel | help old |
| 36 | tour-coachmarks + onboarding-checklist | old |
| 37 | stepper-wizard + invite-members | stepper old |
| 38 | login-sso + two-factor-setup | no UI |

## Step 6: settings, commerce, social, AI
| # | Pair | Status |
|---|---|---|
| 39 | settings-page + api-keys | no UI |
| 40 | webhooks + integrations-marketplace | no UI |
| 41 | pricing-table + billing-plan | old |
| 42 | checkout + search | checkout no UI, search old |
| 43 | comments-mentions + activity-feed | no UI |
| 44 | presence + chat-history-sidebar | chat old |
| 45 | ai-assistant-panel + ai-prompt-input | panel old |
| 46 | ai-suggestions-inline + ai-generated-content-review | suggestions old |

## Per-pair checklist (Role 7 leads)
1. Role 1 freezes ids and checks content against the real product.
2. Role 7 builds the shared component, skins and examples. It reads every token licence first.
3. Role 1 syncs keys and layouts.
4. Role 3 checks it on the page; Role 4 checks the thumbnail.
5. Role 8 does QA.
6. The coordinator shows the user, then starts the next pair.
