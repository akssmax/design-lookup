# Agent notes — Design Lookup

Read `PLAN.md` first (product, decisions, file ownership) and `src/lib/types.ts` (shared data contract).

## Stack
- TanStack Start (React 19) on Cloudflare Workers (`@cloudflare/vite-plugin`, `wrangler.jsonc`). Import alias: `#/*` → `src/*`.
- Tailwind CSS v4 (global stylesheet `src/styles.css`).
- ui-sdk (`@ui-sdk/react`, `@ui-sdk/core`) for every interactive component — unstyled, style via `data-slot` / state attributes.
- Commands: `npm run dev` (port 3000), `npm run build`, `npx tsc --noEmit`, `npm run lint:design`, `npm run deploy`.

## ui-sdk
Before using ui-sdk, follow the ui-sdk skill if it's installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## Icons
- Use Hugeicons only: `import { HugeiconsIcon } from '@hugeicons/react'` with icons from `@hugeicons/core-free-icons` (free set, MIT). Default `size={16}` and `strokeWidth={1.5}`; colour comes from `currentColor`. Don't hand-draw SVG icons or add another icon set.

## Rules
- Content is written in our own words. Never copy design-system docs text, screenshots, logos or brand artwork. Wireframes are drawn from the `WireNode` DSL only.
- Stay inside the files your role owns (see PLAN.md). If you need a contract change, make it minimal and note it in PLAN.md under "Contract changes".
- Keep `npm run build` and `npx tsc --noEmit` passing before you finish. Judge a check by its exit code (`; echo $?`), never by empty output. macOS has no `timeout` command, so `timeout … npx tsc` silently runs nothing.

## UI simplicity and consistency
- Before building or changing any screen, component or flow, follow the `ui-simplicity` skill (`.claude/skills/ui-simplicity/SKILL.md`): cut steps, defaults over questions, one primary action, tokens and scales only, shared controls from `src/components/ui/`.
- Run `npm run lint:design` before you finish. Fix its errors in your own files; fix warnings or justify each with `// design-lint-ignore <reason>`. Findings in another role's files: note them, don't edit.
