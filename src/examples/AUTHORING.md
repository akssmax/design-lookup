# Writing live examples

Live examples are real, interactive React components built with ui-sdk. They show each pattern's variations and the "as seen in" variants on pattern pages. Role 7 owns `src/examples/**`.

## Files

- `src/examples/<pattern-slug>.tsx` holds one named export per example. It has no default export.
- `src/examples/<pattern-slug>.meta.ts` registers them with `defineExamples({ slug, load: () => import('./<slug>'), examples: [...] })`. The `component` field is type-checked against the module's exports. `index.ts` picks up every `*.meta.ts` file automatically, and each pattern loads lazily as its own chunk.
- Keys are `<slug>/<id>`:
  - For a variation, the id is the kebab-case variation name: `"Drawer / sheet"` becomes `drawer-sheet`, and `"Role × permission grid"` becomes `role-permission-grid`. Use `toKebab()` in `types.ts`; the id must match exactly.
  - For a variant-specific example, the id is the variant `id` from the data, for example `polaris-index-filters`.
  - A variant with no example of its own falls back to its variation's example. So write a variant example only when its structure differs in a way worth seeing; don't alias one example to another.
- Shared helpers:
  - `_kit.tsx` has icons (`I`), `Btn`/`btn()`, `IconBtn`, `Tip`, `Badge`, `Dot`, `Kbd`, `Ava`/`AvaStack`, `Spark`, `Card`, `Glyph`, `PEOPLE`, `ISSUES`, `STATUS`, `PriorityIcon` and the `INLINE` overlay presets.
  - `_shell.tsx` has `NavLink`, `NavHeading`, `OrgMark`, `IssueRows`, `ContentPane` and `useActive`.
  - Don't edit either file. If you need a helper, keep it in your own file.
- Use `status-badge.tsx` and `side-navigation.tsx` as reference examples.

## Rules

1. **ui-sdk for every interactive part**: Menu, Select, Combobox, Tabs, Dialog, AlertDialog, Popover, Tooltip, Checkbox, Switch, Radio, SegmentedControl, Toggle, Toolbar, Tree, Collapsible, Accordion, Calendar, DatePicker, Slider, Progress, Meter, Toast, Pagination, Field/Input/Textarea, FileInput, TokenInput, Command, Autocomplete, OTPInput. Import from each entry, e.g. `@ui-sdk/react/select`. Read `node_modules/@ui-sdk/react/docs/components/<name>.md` before using a component (Composition and API). Use no raw `<button>`, `<input>`, `<select>` or `<textarea>`: use `Btn`, ui-sdk `Button`, or `Input`. Links are `<a href="#" onClick={prevent}>`.
2. **Tokens only.** Use the colour utilities `bg-paper bg-surface bg-muted bg-ink bg-accent bg-accent-soft text-ink text-ink-2 text-ink-3 text-paper text-(--accent-ink) border-line border-line-strong`, plus `bg-(--scrim)` and `shadow-(--shadow-pop)`. Never use hex, `rgb()`, palette classes (`gray-500`), or `black`/`white`. Spacing steps: 0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24. Text sizes: `text-xs` through `text-4xl`. Radius: `rounded-(--radius)` or `rounded-(--radius-sm)`, plus `rounded-full`. Base styling of ui-sdk parts comes from `web.css`, themed by our tokens; add Tailwind classes on top. State styling goes through attributes: `data-active:`, `data-selected:`, `data-checked:`, `data-open:`, `data-highlighted:`, `data-disabled:`. For a current nav link, set `aria-current="page"` and `data-active=""` and style it with `data-active:`.
3. **Meaning never relies on colour alone.** We have one accent and greys, so a status needs an icon, a shape or a word. Accent means attention or current; ink fill means done or strong; muted means neutral.
4. **Realistic content.** Use real-sounding names (`PEOPLE`), counts, dates (December 2026), money and states. Never use lorem ipsum or "Item 1".
5. **Product variants are look-alikes of structure, not brands.** Use no logos, brand colours or fonts, no copied artwork, and no product names inside the UI. Caption them "Pattern as seen in Linear: …" in the meta. Workspace names are fictional (Northwind, Acme).
6. **Anatomy.** Put `data-part="<exact name>"` on the elements matching the pattern's `beginner.parts[].name` (for variation examples) or the variant's `anatomy` entries (for variant examples). Names are exact, case included. Put it on every repeated instance. When one element is also a second part, add `data-part-also="<name>"`. Aim to cover every listed part that the example shows.
7. **Frames.** `meta.frame` is one of:
   - `component`: centred, padded, min-height 224. The example sets its own width, e.g. `w-full max-w-md`.
   - `desktop`: full width × 440px high. The example root is `h-full` and must fill the frame, with no big empty areas. Shells need realistic density: a 28–36px row height, `text-sm`/`text-xs`. Use container queries (`@sm: @md: @lg: @xl:`) so it still works at 320px: hide sidebars and secondary columns as the frame narrows. Never scroll sideways. Inner areas scroll with `min-h-0 overflow-auto`.
   - `mobile`: max 360 × 600. Use 44px touch targets.
8. **Overlays inside the frame.** Dialog, AlertDialog and drawer-like panels use `inline` on the content and `modal="trap-focus"` on the root, with the `INLINE.backdrop` and `INLINE.center|right|left|bottom` class presets. The example root must be `relative h-full`. Popover, Menu, Select and Tooltip use the top layer as normal. For dialog-centric patterns, show the page behind with the trigger, and open the dialog by default (`defaultOpen`) only when the dialog itself is the subject of the example. Toasts: render a `ToastRegion` with its own `createToaster()` instance per example, and position the region inside the frame (read `toast.md`).
9. **Keyboard.** Everything must be reachable by Tab and work with Enter, Space and the arrow keys as ui-sdk provides. Icon-only buttons get `aria-label` (`IconBtn` does this).
10. **Light and dark.** Tokens handle both. Check both modes in the preview.
11. **Skins map ui-sdk's tokens.** A skin file (`skins/<system>.css`) sets the `--ui-*` tokens so every `data-slot` part's base look (button, input, menu, avatar, switch) matches the system, and examples don't restyle it piece by piece. At least: `--ui-primary: var(--accent)`, `--ui-primary-foreground: var(--accent-ink)`, `--ui-font-size` (the system's control text, measured), `--ui-radius: var(--radius-sm)`, `--ui-ring`, and `--ui-spacing` only if the density needs it. Avatars take their tones from `--ava-{0..4}-{bg,ink}` (each pair 4.5:1). Use the kit's sizes rather than re-sizing parts: `Ava size="xs|sm|md|lg"` (with `AvaEmpty` for an unset slot), and `IconBtn size="xs|sm|md"`, which is always square (xs in dense rows).
12. **Small and plain code.** Keep state local with `useState`. Derive values instead of storing them. Comments are rare.

## Check your work

- `npx tsc --noEmit 2>&1 | grep src/examples/<your files>` must be empty. Ignore other roles' errors.
- `node /private/tmp/claude-501/s/706048115860/scratchpad/lint-examples.ts 2>&1 | grep <your file>` must show no errors. Fix warnings, or justify each one with a `// design-lint-ignore <reason>` on the same line or the line above.
- Preview: http://localhost:3007/?p=<slug> (add `&theme=dark&w=360` and so on), or `?k=<key>` for one example. Restart is not needed; Vite hot-reloads. A brand-new `.meta.ts` may need a page reload.
