---
name: ui-simplicity
description: House rules for designing and reviewing UI in Design Lookup so it stays simple and visually consistent. Use before building or changing any screen, component, flow, onboarding or integration step, and before calling UI work done. Covers cutting steps, defaults over questions, one primary action, tokens and scales, shared controls, states, and running `npm run lint:design`.
---

# UI simplicity and consistency

The goal is to remove decisions: from the **user** (fewer steps, good defaults) and from the **builder** (tokens, shared components, fixed scales). When unsure, pick the option that is easier to change later.

## 1. Before building: shrink the job

1. Write the screen's one job in one sentence. If you can't, it's doing too much: split it or cut it.
2. Name the **first real result**, the moment the user gets value (for example "sees the wireframe for the pattern they searched"). Count the clicks to reach it, then reduce them.
3. Put every step, field and screen through these four questions, in order:
   - **Remove:** does the product work without it?
   - **Defer:** is it needed, but only later? Ask at the moment it matters.
   - **Merge:** can it share a screen with a neighbor?
   - **Automate:** can we detect or infer it (framework, locale, name, sensible default)?
4. Build the smallest working version first, with real content, the plain layout and the default state. Add variants and polish only on request or for a second real use.

## 2. Flows, onboarding and integrations

- Make defaults pre-selected so the main path is clicking "Continue". Offer "Skip for now" instead of required fields.
- Never show an empty first screen. Show sample content or one clear next step.
- Put one decision on each screen. Show "Step n of N" only when there are 3 or more steps.
- Make integrations one copy-paste: fill in the user's real values (slug, URL, endpoint), not `YOUR_KEY_HERE`. Prefer one command or one button to a list of manual steps.
- Verify automatically: show "Waiting for…" and flip it to success yourself, rather than asking the user to check.
- Errors should say what happened and the exact fix, with a link to do it.
- Remember progress, so a reload doesn't restart the flow.

## 3. Visual consistency rules

Use only what the system offers. The tokens live in `src/styles.css`.

| Area | Use | Never |
|---|---|---|
| Colour | Role utilities: `bg-paper`, `bg-surface`, `bg-muted`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `border-line-strong`, `text-accent`, `bg-accent-soft` | Hex, `rgb()`, Tailwind palette (`gray-500`), `black`/`white` |
| Spacing | 0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `p-3.5`, `mt-7`, `gap-[13px]` |
| Type | `text-xs` → `text-4xl`, two weights (regular, semibold) | New sizes per screen |
| Radius | `--radius`, `--radius-sm` | Ad-hoc `rounded-[…]` |
| Shadows | A shadow token defined in `:root` for light and dark | Inline `rgb(0 0 0 / …)` |
| Controls | Components in `src/components/ui/*` (ui-sdk underneath) | Raw `<button>`, `<input>`, `<select>` in routes |

Layout:
- Use the same page container width and side padding on every page.
- Spacing shows grouping: related items get 2–3 units between them, separate groups get 6–12. Use whitespace before borders, and borders before cards.
- Line things up on a shared left edge. Use the same order on similar pages (title → summary → main content → notes).

Behavior:
- One primary action per view. The same action keeps the same label, look and position everywhere.
- Use one verb per concept ("Copy", not sometimes "Copy" and sometimes "Duplicate").
- Use one empty state, one loading style and one error style, reused across screens.
- Style states through ui-sdk attributes (`[data-disabled]`, `[data-state=open]`), not your own booleans.

## 3b. Glanceable

People scan, they don't read. Agents read in full, and they get the full text in specs and Markdown.

- **Picture first.** Each item leads with a thumbnail, wireframe or icon, then the title.
- **One line per item.** A card is a picture, a title, at most one line of about 10 words, and one meta chip. Cut the second sentence.
- **Details on demand.** Long text lives on the detail page, behind a disclosure, or in the `.md` / JSON twin, not on the index or in results.
- **Short heroes.** The page title plus at most one short line. In the first viewport, no paragraph runs past 2 lines.
- **Full text for agents.** Every page links its Markdown/JSON twin (the "For agents" chip and `<link rel="alternate">`), so trimming the UI loses nothing.
- **Short data strings.** Variation `what` ≤ 14 words, part `what` ≤ 12, each do/don't item ≤ 12, rule `principle` ≤ 16. The linter warns past these caps (`data-length`).

## 3c. Visual quality

The full bar is in [`docs/visual-quality.md`](../../../docs/visual-quality.md). Read it before building or restyling a screen or example. These five rules matter most:

1. **The subject is the hero.** A preview frames the thing the pattern is about, filling at least 55% of the frame. Surrounding content is quiet context.
2. **Responsive by default.** Everything works from 320 to 1600px with no sideways scroll, and has 44px targets below 640px. Check 1440, 1024, 768 and 400.
3. **One scale.** Use the 4px grid and token steps, two weights, and tabular numbers for counts. Icons come from Hugeicons only, at a 1.5 stroke.
4. **Hierarchy in one second.** Show one dominant element, then the title, then muted metadata. Monospace is only for code, never for meta pills.
5. **Calm colour and motion.** Use neutral surfaces with one accent that means "current" or "attention". Use a border or a tonal fill, not both. Motion is 150–220ms, ease-out, transform and opacity only. Design dark mode; don't invert it.

## 4. Code that stays simple

- Start in one file. Extract a component when it's reused or the file is hard to read.
- Derive values instead of storing them in state.
- Give components a few named variants, not lots of style props.
- Use Tailwind utilities inline, and change `src/styles.css` only for tokens and true globals. That file is owned by Role 4 (see `PLAN.md`), so propose token changes there rather than editing it from another role.
- When something looks off, fix it by deleting a custom value in favor of an existing token, not by adding a new one.

## 5. Before calling it done

1. Run `npm run lint:design`. Fix all errors, and fix warnings or justify each one with `// design-lint-ignore <reason>`.
2. Run `npx tsc --noEmit` and `npm run build`.
3. Check by eye, in light **and** dark theme:
   - Can any element be removed without losing meaning?
   - Is there exactly one primary-looking action?
   - Does it work by keyboard only, at 400px wide, with empty content and with very long content?
   - Would a first-time user know what to do within 3 seconds?

## What the linter checks (and what it doesn't)

`scripts/lint-design.ts` enforces the mechanical rules:

| Rule | Severity |
|---|---|
| `no-raw-color` | error |
| `no-palette-color` | error |
| `no-undefined-token` (a `var(--x)` that nothing defines) | error |
| `no-arbitrary-value` | warn |
| `spacing-scale` | warn |
| `type-scale` | warn |
| `use-shared-control` | warn |
| `no-inline-svg` (use `Icon` / Hugeicons; wireframe renderers exempt) | warn |
| `no-mono-meta` (monospace outside code, kbd, pre) | warn |
| `motion` (`transition-all` / `transition: all`, `scale(0)`, durations over 220ms) | warn |
| `data-length` (word caps on short data strings in `src/data/patterns` and `src/data/rules`) | warn |

It can't judge step count, the number of primary actions, wording or hierarchy. Sections 1–2 and 5 of this skill cover those. When the system itself changes (a new spacing step or a new font size), update the config block at the top of the script in the same change.
