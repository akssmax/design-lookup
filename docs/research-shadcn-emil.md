# Research: shadcn/ui quality rules and Emil Kowalski's skills

Checked 2026-12-17 against `shadcn-ui/ui@main` (130.8k stars, MIT) and `emilkowalski/skills@main` (66.0k stars, 4.0k forks, MIT, last push 2026-12-16). All findings below are summarised in our own words. "Verified" means I read the source file. "Unverified" means I didn't.

## 1. What shadcn/ui actually enforces

**There is no `shadcn lint` or design-lint command.** The CLI commands are `init, add, apply, build, diff, docs, eject, info, mcp, migrate, preset, search, view` and `registry add|build|mcp|validate` ([packages/shadcn/src/commands](https://github.com/shadcn-ui/ui/tree/main/packages/shadcn/src/commands)). The "rules" live in three places.

| Layer | What it checks | Source |
|---|---|---|
| `shadcn registry validate` | Structural checks only. The root file must be named `registry.json` and must define `name` and `homepage`. It must have `items` or `include`, includes may not form cycles or nest too deep, and include paths must be local, relative and not escape the folder. Item names must be unique, and every listed file must exist inside the registry folder. It also checks the zod schema and that values are strings. Exits with code 1 on failure. | [validate.ts](https://github.com/shadcn-ui/ui/blob/main/packages/registry/src/registry/validate.ts) (verified) |
| JSON schemas | `registry-item.json` requires `name` and `type`. `type` is one of `registry:ui`, `registry:block`, `registry:component`, `registry:hook`, `registry:lib`, `registry:page`, `registry:file`, `registry:style`, `registry:base`, `registry:theme`, `registry:font` or `registry:item`. Optional fields include `cssVars`, `css`, `tailwind`, `registryDependencies`, `docs`, `categories`, `envVars` and `font`. | [ui.shadcn.com/schema/registry-item.json](https://ui.shadcn.com/schema/registry-item.json) (verified) |
| Repo lint | Uses ESLint, not Biome. The root `.eslintrc.json` extends `next/core-web-vitals`, `turbo`, `prettier` and `plugin:tailwindcss/recommended`. It sets `tailwindcss/classnames-order: error` and treats `cn` and `cva` as class callees. `apps/v4` uses flat config with `typescript-eslint` and enforces `consistent-type-imports` (inline). CI runs `lint`, `format:check`, `typecheck`, an exports check and a registry build. | [.eslintrc.json](https://github.com/shadcn-ui/ui/blob/main/.eslintrc.json), [code-check.yml](https://github.com/shadcn-ui/ui/blob/main/.github/workflows/code-check.yml) (verified) |
| MCP `get_audit_checklist` | A short checklist an agent runs after generating code: named vs default imports, dependencies installed, lint and TypeScript clean, `next/image` remote patterns, and Playwright if available. | [mcp/index.ts](https://github.com/shadcn-ui/ui/blob/main/packages/shadcn/src/mcp/index.ts) (verified) |
| **Agent skill `skills/shadcn`** | **The real "design lint".** It lists "Critical Rules" with incorrect/correct pairs in `rules/styling.md`, `forms.md`, `composition.md`, `icons.md`, `chat.md`, `base-vs-radix.md` and **`ui-sdk.md`**, and ships `evals/evals.json`. Install with `npx skills add shadcn/ui`. | [skills/shadcn](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn), [docs/skills](https://ui.shadcn.com/docs/skills) (verified) |

**Component source conventions** (verified in `apps/v4/registry/bases/*/ui/button.tsx`):
- `"use client"` at the top.
- Variants are built with `cva`, with `defaultVariants`.
- Classes are merged with `cn()`, which now comes from the standalone `cn` package ([changelog 2026-09](https://ui.shadcn.com/docs/changelog/2026-09-cn)).
- The root element carries `data-slot="button"` plus `data-variant` and `data-size`.
- Utility classes are namespaced as `cn-button-variant-*`.
- There are three bases: `radix`, `base` and `aria`. A `ui-sdk` base also exists.

**Skill rules worth mirroring** (paraphrased):
- **Styling:**
  - Use semantic tokens, never raw palette colours or manual `dark:` overrides.
  - Use `className` for layout only.
  - Use `gap-*` instead of `space-x/y-*`, `size-*` when width and height are equal, and the `truncate` shorthand.
  - Use `cn()` for conditional classes.
  - Don't set `z-index` by hand on overlays.
- **Forms:**
  - Use `FieldGroup`/`Field`.
  - Put validation state in `data-invalid` on the field and `aria-invalid` on the control.
  - Use `FieldSet` + `FieldLegend` for radio and checkbox groups.
  - Use `ToggleGroup` for 2–7 options.
- **Composition:**
  - Items go inside their Group, and `TabsTrigger` inside `TabsList`.
  - Dialog, Sheet and Drawer always have a Title, which may be visually hidden.
  - Avatar always has a fallback.
  - Use the full Card parts.
  - Use `Button` + `Spinner` + `disabled`, not an `isLoading` prop.
  - Use `Alert`, `Empty`, `Skeleton`, `Separator` and `Badge` instead of custom divs.
- **Icons:**
  - Use `data-icon="inline-start|end"` and no size classes inside components.
  - Pass icons as components, not strings.
- **Docs:** since 2026-04, every component page has a **Composition tree** (for example `Card → CardHeader → CardTitle…`), because agents nest parts more reliably when they can see it ([changelog](https://ui.shadcn.com/docs/changelog/2026-04-component-composition)).
- **Design-system verify step** (`design-system.md`):
  - The page loads at `scrollY === 0`.
  - No horizontal overflow at 375px and 1280px.
  - No console errors.
  - Toggle dark mode once.
  - `showcase-coverage.mjs` lists components no showcase imports.

Unverified: whether `evals.json` is run in CI, and how `ui.shadcn.com/llms.txt` maps to the skill (the file exists at `apps/v4/public/llms.txt`).

## 2. emilkowalski/skills

There are 22 skills ([skills.sh](https://skills.sh/emilkowalski/skills) shows **4.7M total installs**). Install with `npx skills add emilkowalski/skills` or as a Claude Code plugin (`/emil:*`). Install counts below are from skills.sh on 2026-12-17.

| Skill | Installs | Teaches |
|---|---|---|
| emil-design-eng | 525K | The core skill: whether and how to animate, plus component polish. |
| review-animations | 373K | A strict motion review against a standards sheet. Flagging is the default. |
| apple-design | 369K | Fluid, physical motion, materials and type, adapted for the web. |
| animation-vocabulary | 345K | A glossary that maps a vague description to the exact effect name. |
| improve-animations | 336K | A codebase-wide motion audit that produces plans for other agents. |
| find-animation-opportunities | 316K | Where motion helps and where it doesn't. Read-only. |
| animate | 289K | Builds a motion in decision order: purpose → tool → properties → curve → interruption → exit. |
| pick-ui-library | 288K | A curated library list for toasts, drawers, command menus and similar. |
| prototype | 276K | Several variants behind a live switcher. |
| ask-sonner | 237K | How to use Sonner toasts. |
| animate-expo | 235K | The same bar for React Native. |
| write-swift | 214K | Modern Swift. Off-topic for us. |
| mobile-native | 192K | Mobile web fixes: hover on touch, `100vh`, input zoom, safe areas, tap highlight. |
| break-ui | 171K | Stress tests with worst-case data: long names, 0 items, huge counts, RTL, emoji. |
| animation-performance | 144K | Keeping motion off layout and paint, `will-change`, main-thread load. |
| remove-animations | 94K | Removes motion on keyboard actions, high-frequency surfaces and decoration. |
| choreograph | 82K | Stagger and sequencing for groups of elements. |
| gestures | 72K | Drag, swipe and sheets that track the finger 1:1 and carry velocity. |
| learn-taste | 62K | Turns a session's design corrections into rules in `DESIGN.md`. |
| ask-emil | 52K | A router that picks the right skill. |
| fix-layout-shift | 17K | Finds and fixes CLS on load and after interaction. |
| interrupt-ui | 3K (new) | Interrupts every animation halfway and fixes jumps. |

**Key rules** (summarised from `review-animations/STANDARDS.md`, `emil-design-eng`, `interrupt-ui` and `ui-cheatsheet.md`):
- **Frequency decides.** Never animate keyboard-triggered or 100+/day actions. Reduce motion on hover and list navigation. Use standard motion for modals and toasts. Save delight for rare moments.
- **Easing.**
  - Use ease-out for enter and exit, ease-in-out for movement on screen, `ease` for hover and colour, and linear for constant motion.
  - **Never use ease-in in UI.**
  - Prefer strong custom curves to the CSS keywords.
- **Duration.**
  - Press: 100–160ms.
  - Tooltips: 125–200ms.
  - Dropdowns: 150–250ms.
  - Modals and drawers: 200–500ms.
  - Other UI stays under 300ms.
  - Exit is faster than enter.
- **Physicality.**
  - Never animate from `scale(0)`. Start at 0.9–0.97 with opacity 0.
  - Popovers scale from the trigger (`transform-origin`). Modals stay centred.
  - Use `scale(0.97)` on `:active`.
- **Interruptibility.**
  - Prefer CSS transitions, which retarget, to keyframes, which restart.
  - Animate from the current value.
  - State changes on the click, not when the animation ends.
  - Never block or queue input while an animation plays.
  - A closing overlay gets `pointer-events: none` at once.
  - Escape works mid-animation and focus goes back to the trigger.
- **Springs** for gestures and drag: keep bounce low (0.1–0.3) and keep the release velocity.
- **Gestures.**
  - Dismiss on a flick based on velocity, not only on distance.
  - Damp movement past an edge instead of hitting a hard stop.
  - Capture the pointer while dragging.
  - Ignore extra touch points.
- **Reduced motion** means gentler motion, not none. Keep opacity and colour changes and drop movement. Gate hover motion behind `(hover: hover) and (pointer: fine)`.
- **Performance.**
  - Animate only `transform` and `opacity`. `clip-path` is an exception.
  - Never use `transition: all`.
  - Keep `blur()` under 20px.
- **Stagger** of 30–80ms, uneven, that never blocks input.
- **Sonner-style component craft.**
  - Good defaults matter more than options.
  - Handle edge cases invisibly: pause timers when the tab is hidden, fill hover gaps between stacked items.
  - Motion should match the component's personality.
- **UI details.**
  - Use `tabular-nums` for changing numbers.
  - Limit text to about 65ch.
  - Pluralise with `Intl.PluralRules`.
  - Switch to an absolute date after about a week.
  - Give avatars `flex-shrink: 0`.

## 3. How Design Lookup could use them

### 3a. New `DesignRule` entries (to be written in our own words)

| slug | category | sample `checks` |
|---|---|---|
| `motion-frequency` | interaction | "No enter/exit animation on actions triggered by a keyboard shortcut or command palette" |
| `easing-direction` | craft | "Enter/exit transitions use an ease-out curve; no `ease-in` on UI elements" |
| `motion-duration-budget` | craft | "Non-overlay UI transitions ≤ 300ms; modal/drawer ≤ 500ms; exit ≤ enter" |
| `origin-aware-popovers` | craft | "Popover/menu `transform-origin` points at its trigger; dialogs scale from center" |
| `no-scale-from-zero` | craft | "No entry animation starts at `scale(0)`" |
| `interruptible-motion` | interaction | "Toggling an overlay 5× in 1s ends in the last state with no jump; triggers never disabled during animation" |
| `reduced-motion` | accessibility | "Under `prefers-reduced-motion: reduce`, no translate/scale motion remains; opacity fades allowed" |
| `hover-on-touch` | accessibility | "Hover-only effects gated by `(hover: hover) and (pointer: fine)`" |
| `press-feedback` | craft | "Every pressable element has a visible `:active` state within 160ms" |
| `composited-properties` | craft | "No `transition: all`; animated properties are `transform`/`opacity` (or clip-path)" |
| `gesture-velocity` | interaction | "Swipe-to-dismiss accepts a fast flick below the distance threshold" |
| `worst-case-content` | craft | "Layout survives a 60-char name, 0 items, 10,000+ count and an unbroken email" |
| `stable-numbers` | typography | "Changing numerals use `tabular-nums`" |
| `semantic-tokens` | color-contrast | "No raw palette classes (`bg-blue-500`) or manual `dark:` colour overrides in components" |
| `overlay-has-title` | accessibility | "Every dialog/sheet/drawer exposes an accessible title (may be visually hidden)" |
| `field-validation-state` | accessibility | "Invalid fields set `aria-invalid` on the control and an error description" |

Link them through `Pattern.rules`. For example: `dialog` → origin, interruptible, reduced-motion, overlay-has-title. `toast` → interruptible, duration, gesture-velocity. `drawer`/`sheet` → gesture-velocity. `command-palette` → motion-frequency.

### 3b. "Component details" panel and Motion notes (type proposal only; not applied)

```ts
/** proposal: optional, additive; nothing else in types.ts changes */
export interface MotionSpec {
  trigger: 'pointer' | 'keyboard' | 'gesture' | 'system'
  frequency: 'constant' | 'frequent' | 'occasional' | 'rare'
  enter?: { property: string[]; durationMs: [number, number]; easing: 'ease-out' | 'ease-in-out' | 'ease' | 'linear' | 'spring' }
  exit?: { durationMs: [number, number]; easing: string }
  origin?: 'trigger' | 'center' | 'edge'
  interruptible: boolean
  reducedMotion: string // what remains, e.g. "opacity fade only"
}

export interface ComponentDetails {
  states: string[]          // "default","hover","active","focus-visible","disabled","loading","invalid","open"
  variants?: string[]       // "default","outline","ghost","destructive"
  sizes?: string[]          // "xs","sm","default","lg","icon"
  composition?: string      // tree, e.g. "Dialog > DialogContent > DialogHeader > DialogTitle"
  keyboard: { keys: string; does: string }[]
  aria: string[]            // "role=dialog", "aria-modal=true", "aria-labelledby → title"
  dataAttributes?: string[] // "data-slot","data-state","data-invalid"
  tokens?: string[]         // semantic token roles used: "background","popover","ring"
  motion?: MotionSpec
  stressCases?: string[]    // break-ui style worst cases
}

// Pattern gains:  details?: ComponentDetails   (most useful at level 'component')
// DesignRule could gain:  check kinds for the MCP tool
export interface RuleCheck { text: string; kind: 'static' | 'runtime' | 'visual'; selector?: string }
```

Static checks (grep-able) suit `check_ui_against_rules` well:
- `transition: all`
- `ease-in`
- `scale(0)`
- `space-y-`
- raw palette colours
- missing `prefers-reduced-motion`

Runtime checks (interrupt, toggle 5×, 375px overflow, `scrollY === 0`) can go in an agent spec as "verify steps".

### 3c. "Code conventions" section in the copy-as-spec Markdown

When a reader picks the `shadcn` source or a ui-sdk build, add a short checklist of shadcn's conventions in our own words:
- `data-slot` on every part.
- `cva` variants with defaults.
- `cn()` merging.
- `gap` instead of `space-*`.
- Semantic tokens.
- Items inside their Group.
- The overlay title rule.
- `data-invalid` + `aria-invalid`.
- `data-icon`.

These fit the project's ui-sdk styling, which uses `data-slot` and state attributes. shadcn's own `rules/ui-sdk.md` confirms the overlap.

### 3d. Other ideas
- **Composition trees** per component variant, modelled on shadcn's docs change. They are cheap to author, and agents benefit from them most.
- **Stress cases** (from break-ui) per pattern, as a `stressCases` list in the spec.
- Link out to the matching Emil skill per pattern, for example "for drawers see `gestures`" and "for toasts see `interrupt-ui`". Use the URL only.

## 4. Licence notes
- Both repos are **MIT**. Code and text may be reused with the copyright notice kept. Even so, **AGENTS.md requires our own words**: paraphrase the rules, cite the URL in `DesignRule.references`, and don't paste skill files, CSS recipes or doc text.
- Numeric thresholds (durations, curves, stagger) are facts or conventions and are fine to state. Attribute them, for example "after Emil Kowalski's animation standards".
- Don't reuse brand names as product claims, or the shadcn and Sonner logos and artwork.
