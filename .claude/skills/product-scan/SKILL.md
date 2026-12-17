---
name: product-scan
description: Review one real product (for example ClickUp, Linear or Notion) in the built-in browser and add its UI patterns, components and AI features to Design Lookup as pattern variants and live examples. Use when the user says "scan <product>", "add <product>'s patterns", "review this app", or names the next product in the product-by-product rollout. Covers safe read-only browsing, measuring the product's look, writing the notes file, mapping screens to pattern slugs, building the examples and reviewing them.
---

# Product scan: one product → patterns in our app

We go **product by product**. For each product: look at it live, write notes, map every screen to a pattern, add the data, build live examples, review them. ClickUp was the first; its notes are the worked example (`product-clickup.md` in the shared notes folder; ask the coordinator for the path if you don't have it).

Follow the steps **in order**. Don't skip the review. When unsure, do less and write down what you skipped.

## 0. Hard rules (read every time)

1. **Read-only.** You are a visitor in the user's signed-in account. Never create, edit, delete, send, invite, publish, join, upgrade, or change a setting. Opening a menu, popover, dialog or tab and closing it is fine. Never press a "Save", "Create", "Publish", "Join", "Got it", "Don't show again", "Try now" or "Connect" button.
2. **Privacy.** The user's workspace holds real names, emails, phone numbers, task names, amounts and chats. **None of it goes into our app or the notes.** Write structure only ("a row with name, role tag, due date"). All example content is made up: Northwind, Acme, names from `PEOPLE` in `_kit.tsx`.
3. **No brand assets.** No logos, mascots, wordmarks, brand illustrations, brand fonts, or the product's own icon set. Icons: Hugeicons only (`@hugeicons/react` + `@hugeicons/core-free-icons`).
4. **Own words.** Never copy help-centre text, marketing copy or UI microcopy longer than a short label.
5. **Tokens.** Only copy design-system token *values* if the licence allows look-alike use (see `docs/visual-quality.md` §5b). For products without a public token package, values you *measure* from the public app are fine as an "approximated, measured <date>" skin.
6. **Owned files.** Stay inside the files your role owns (`PLAN.md`). Never overwrite another builder's file. Before writing a `.meta.ts`, run `ls src/examples/<name>.meta.ts`: if it exists and isn't yours, pick a new file name.

## 1. Open the product

1. Use the built-in browser (`mcp__Claude_Browser__*`). If `tabs_context` says the pane is hidden, call `mcp__ccd_view__show_pane` with `pane: "preview"` first, or screenshots time out.
2. `resize_window` to 1440×900 for desktop screens. The size resets when the pane changes width: **take a new screenshot before every coordinate click.**
3. Prefer clicking by `ref` (from `find`) over coordinates. Use `get_page_text` / `read_page` to read structure when a popover blocks scrolling.
4. Gotchas seen so far:
   - `Escape` may close the whole task or page, not just a popover. Click an empty area instead when unsure.
   - Announcement popovers ("X has a new look") block scrolling. Don't press their buttons (rule 1); read the page with `javascript_tool` instead.
   - Some pages are paywalled. Record the paywall as a pattern (`upgrade-prompt`) and move on.

## 2. Measure the look (once per product)

Run these in `javascript_tool` on any main screen.

**Common values:**
```js
const cs=e=>getComputedStyle(e),els=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>40&&r.height>16&&r.top<900});
const bg={},sz={},col={},rad={};for(const e of els.slice(0,3000)){const s=cs(e),r=e.getBoundingClientRect();if(s.backgroundColor!=='rgba(0, 0, 0, 0)')bg[s.backgroundColor]=(bg[s.backgroundColor]||0)+r.width*r.height;if([...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())){sz[s.fontSize+'/'+s.fontWeight]=(sz[s.fontSize+'/'+s.fontWeight]||0)+1;col[s.color]=(col[s.color]||0)+1}if(s.borderRadius!=='0px')rad[s.borderRadius]=(rad[s.borderRadius]||0)+1}
const top=(o,n=8)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);({font:cs(document.body).fontFamily,bg:top(bg,10),sizes:top(sz),colors:top(col),radii:top(rad)})
```

**Token variables**, if the app exposes them. Change the prefix: ClickUp uses `--cu-`; try `--color-`, `--ds-`, `--theme-` and so on.
```js
const names=new Set();for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch{continue}for(const r of rs){if(r.style)for(const p of r.style)if(p.startsWith('--cu-'))names.add(p)}}
const s=getComputedStyle(document.body),o={};for(const n of names){const v=s.getPropertyValue(n).trim();if(v&&/background|content|border|radius|font|shadow|elevation|size|status/.test(n))o[n]=v.slice(0,90)}Object.entries(o).slice(0,150)
```

Write down font stack and size scale; text colours (primary, secondary, tertiary); surfaces (page, shell, card, hover); border; accent (use the product's **default** theme colour, not the user's custom one); status colours; radius; shadows; frame (for example "white content card on a grey shell"); and the nav rail colour.

## 3. Tour every screen

Visit each item below and **screenshot it**. Open its menus and close them again. Note structure, sizes and states, not content.

- **Shell:** nav rail or sidebar (and its hover flyouts and "More" menu), top bar, workspace switcher, search / ⌘K, the global "create" button, notifications, the user menu.
- **Location header:** breadcrumb, title chips, view tabs, "+ add view", right-side actions (Share, Automate, AI).
- **Every view type** with real content: list (grouped), table, board, calendar, Gantt/timeline, dashboard, form, doc, whiteboard, gallery, workload, plus any others the product has.
- **Row-level:** hover actions, right-click menu, selection checkbox → bulk bar, inline add row, column header menu, "+ column".
- **Record:** side panel, full page, pop-up modal; property list; status picker; fields; subtasks; checklist; relations; attachments; activity / comments composer.
- **Toolbars and panels:** filter builder, sort, group-by, view settings panel, share dialog, automations panel, templates.
- **Creation:** the create dialog (open it, don't save), view picker, template gallery.
- **Hubs:** home / my work, inbox, docs / forms / whiteboards lists, goals, timesheets, settings (each section), labs / beta, customize / theme dialog, upgrade wall.
- **AI:** AI home, assistant panel or split view, agents / gallery, inline AI prompts in records and editors, "Ask AI" in search and filters, AI in the bulk bar, credits / usage.
- **Empty and first-run states, announcements and promos.**
- **Narrow width:** `resize_window` to 375×812 for 2–3 key screens if the product has a responsive web app.

Say in a few words what you're doing every few tool calls; the user follows along.

## 4. Write the notes file

Create `product-<name>.md` in the shared notes folder. Use exactly this shape:

```md
# <Product>: measured from the live app (<date>)
Privacy: structure only, made-up content. No logo / mascot.

## Look (for skins/<name>.css: "measured from the public app, <date>, not an official token set")
- Font: … sizes: … weights: …
- Surfaces: … Text: … Border: … Accent (default theme): … Status: …
- Radius: … Elevation: … Frame: … Rail: …

## Screens
| <Product> screen | Our pattern(s) | Structure to recreate |
|---|---|---|
| <what it is, short> | <slug>, <slug> | <parts, layout, states: one line> |

## AI elements
| <Product> AI surface | Our pattern | Structure |
|---|---|---|
```

One row per distinct screen or component. Aim for 40–60 rows for a big product. Add later passes as new sections ("Pass 2", "Pass 3") rather than rewriting.

## 5. Map rows to pattern slugs

1. List the existing slugs: `ls src/data/patterns/` and `grep -h "slug:" src/data/patterns/*.ts`.
2. For each row, pick an existing slug, and the variation group inside it that matches. Only propose a **new pattern** when nothing fits. New slugs need the coordinator's OK and an entry in `PLAN.md`.
3. Don't make two variants from the same product for the same screen in the same group. If a later pass finds a better version, merge it: keep one id, and put the dropped id in `idAliases: ['old-id']` so old links still work.
4. Variant ids: `<product>-<short-kebab>` (for example `clickup-share-list`). **Freeze the ids** (write them in `role1-<product>-ids.md`) before anyone builds.
5. Each variant has: `source`, `variation`, `name`, a one-sentence `summary` in our words, `frame`, `layout` (WireNode), `anatomy` (the exact part names), `do`/`dont`, and `sourceUrl` (the product's **public help page** for that feature, checked to load; never a workspace URL).
6. Run the validator and `npx tsc --noEmit; echo $?` (exit code must be 0).

## 6. Build live examples

Read `src/examples/AUTHORING.md` first. It has the rules: ui-sdk, tokens only, frames, `data-part`, overlays inside the frame, keyboard, and light/dark.

- **Build the product chrome first, then reuse it everywhere.** Before any example, one builder makes `src/examples/components/<product>.tsx` from the measured tokens: frame/shell, content card, nav rail, top bar, location header, views bar, status pill, priority, task list, board. Every example of that product **must** use these instead of hand-rolled versions. This is what makes the UI match the product's tokens. (ClickUp: `components/clickup.tsx` with `CuFrame`, `CuCard`, `CuRail`, `CuTopBar`, `CuLocationHeader`, `CuViewsBar`, `CuStatusPill`. Builders that skipped it produced generic-looking screens and had to redo them.)
- **ui-sdk base first.** The product skin must also set ui-sdk's own tokens (`--ui-primary`, `--ui-primary-foreground`, `--ui-font-size`, `--ui-radius`, and `--ui-spacing` if needed). Then ui-sdk parts (buttons, avatars, inputs, menus) look like the product without per-example overrides. Don't restyle the ui-sdk base look in wrappers; follow https://ui-sdk.dev/docs/react/components and `node_modules/@ui-sdk/react/docs/components/<name>.md`.
- **Alignment.** Icon buttons and chevrons are square, and the hover box is the button box. Avatars use one size per row, with initials scaled to the box and centred; an empty-assignee icon takes the same box. In lists, the group pill, column header and row icon share one left edge, and cells line up with their headers.
- **Finish with the product page.** Open `/sources/<product>` and check every card there reads as the product. Older variants of that product that fall back to another product's example need rebuilding too.
- **Token fidelity checklist** (check every example): the product's shell colour behind a content card; the rail in its real colour; real font sizes and weights (ClickUp: 12px/500 UI); real radii (ClickUp: 6 controls, 8 cards); primary buttons in the accent; status pills in the product's status colours; popover shadows from the elevation scale.
- **Files:** `src/examples/<product>-<slug>.meta.ts` (new, top level) plus `src/examples/<slug>/<product>-*.tsx`. Never edit another product's or role's meta file.
- **Skin:** wrap the example root in `data-skin="<product>"` and import `../skins/<product>.css`. The skin only maps role variables (`--paper`, `--surface`, `--ink`, `--line`, `--accent`, …), never hard-coded colours in components.
- **Meta:** `id` must equal the frozen variant id. Also set `title`, `caption` ("Pattern as seen in <Product>: …"), `uiSdk`, `frame`, `subject` (a data-part name), and `states` when the screen has states.
- **States:** the state switcher changes the `state` prop without remounting. If you seed `useState` from it, wrap the content in `key={state}`.
- **Gotcha:** `className="hidden @md:inline-flex"` on `Btn` / `IconBtn` / `Chip` doesn't hide them, because their base `inline-flex` wins. Wrap them in `<span className="hidden @md:contents">` instead.
- **Desktop frames** must fill the 440px height with realistic density. No big empty bottom half.
- **Checks:** `npx tsc --noEmit; echo $?` and `npm run lint:design; echo $?` must both be 0. Judge by exit code, never by empty output. (macOS has no `timeout` command.)

## 7. Review each example (don't skip)

Open every example on the shared dev server: `http://[::1]:3004/patterns/<slug>?mode=ui&ex=<id>`. Scroll it into view with:
```js
document.querySelector('[data-skin="<product>"]')?.scrollIntoView({block:'center'})
```

For each one, check:
0. **Uses the product's tokens.** Run this on the example. Font sizes, backgrounds and radii must match §2:
   ```js
   const root=document.querySelector('[data-skin="<product>"]'),sz={},bg={},rad={};for(const e of root.querySelectorAll('*')){const s=getComputedStyle(e);if([...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim()))sz[s.fontSize+'/'+s.fontWeight]=(sz[s.fontSize+'/'+s.fontWeight]||0)+1;if(s.backgroundColor!=='rgba(0, 0, 0, 0)')bg[s.backgroundColor]=(bg[s.backgroundColor]||0)+1;if(s.borderRadius!=='0px')rad[s.borderRadius]=(rad[s.borderRadius]||0)+1}const t=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,6);JSON.stringify({sizes:t(sz),bg:t(bg),rad:t(rad)})
   ```
   Then grep the file for the chrome components (`grep -c "CuFrame\|CuRail" <file>`). Zero means it was hand-rolled: send it back.
1. **Matches the product.** Put it next to your screenshot of the real screen. Same regions, order, density, control types and states? Note what is missing (an icon, a toolbar row, a colour wash, a rail colour).
2. **Every state** in the state switcher renders and differs.
3. **Parts mode:** every anatomy name is labelled.
4. **Full screen:** nothing is hidden under the bottom control pill, and nothing scrolls sideways.
5. **Light and dark**, and **Phone** width (no horizontal scroll; sidebars collapse).
6. **Fills the frame**: no large empty area.
7. **Content is made up**: no real names, no logo.
8. **The thumbnail** on `/patterns` crops to the subject.

Write findings as a short list per example: **id → problem → fix**. Send each one to the file's owner. Re-check after they fix it.

## 8. Report to the user

Keep it short and picture-first:
- What was added: counts, and links to the examples grouped by area.
- What you checked yourself, and what only the builders checked.
- Open problems, and what's next.
- Ask which product comes next, and remind the user to sign in to it in the browser pane.

## Simple-model checklist

Copy this list into your plan and tick each item off:
- [ ] Rules in §0 read
- [ ] Look measured (§2)
- [ ] Every screen group in §3 visited
- [ ] `product-<name>.md` written (§4)
- [ ] Slugs mapped, ids frozen, validator and tsc exit 0 (§5)
- [ ] Skin plus examples built, tsc and lint exit 0 (§6)
- [ ] Every example reviewed against the 8 checks (§7)
- [ ] Fixes sent and re-checked
- [ ] Short report to the user (§8)
