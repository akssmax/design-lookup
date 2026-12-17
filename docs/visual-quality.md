# Visual quality bar

Every screen and every live example must pass these rules. They sit on top of `.claude/skills/ui-simplicity/SKILL.md`, which covers flows, tokens and controls; this file covers what makes the result *look* good. The coordinator owns it; propose changes in PLAN.md.

## 1. The subject is the hero
- Each preview frames the thing the pattern is about. For side navigation that is the sidebar, not the issue table beside it.
- The subject is the clear focus of the frame. Surrounding content is quiet context: fewer columns, slightly muted. Frames span their full column; emphasise the subject by dimming the context, not by cropping to a narrow box. Narrow subjects (rails) stay at their real width.
- Main previews and full screen show the whole example at real proportions; there is no minimum share of the frame. Thumbnails and cards (index pages, Used in, search) are the exception: crop them so the subject fills at least half the thumbnail by area. Thin subjects (wider or taller than 4:1, e.g. rails, tab bars): the short side fills at least 25% of the card, cropped from the start edge so the first items show, zoom at most 2.5×. One-line subjects (breadcrumbs) and small components (a button, a badge): zoom up to 5× and centre, only as far as it takes to read clearly; legibility beats the 50% target.
- When a variation is about a change (collapse, expand, open), show both states side by side, or one state with a working toggle and a label saying which state is shown.

## 2. Containers and sizes
- Page content is at most 1240px wide, with 24px side gutters (16px below 640px). Running text is at most 68 characters a line.
- Preview frames have fixed shapes: desktop 16:10, phone 9:19.5, component sized to its content. The frames in one row share a height.
- Desktop examples are built at 1:1, about 1100×690, and scaled down to fit. Never scale below 0.6; below that, switch to the example's narrow layout using container queries. Text never cuts off mid-word.
- Controls that act on a preview sit in one toolbar row aligned to its edges, never floating alone in empty space.
- Nested radii: outer radius = inner radius + padding. A card's corners follow the frame's corners.

## 2b. Responsive by default
- Every page and every example works from 320px to 1600px with no sideways scroll. Use container queries in examples and fluid widths on pages; never a fixed pixel width without a narrow-screen rule.
- Examples adapt the way the real product does: sidebar → rail → drawer or tab bar, tables → stacked rows, multi-column → one column.
- Touch targets are at least 44px below 640px. Check 1440, 1024, 768 and 400 before calling anything done.

## 3. One scale for everything
- Spacing uses a 4px grid, the token steps only. Related items sit 8–12px apart, separate groups 24–48px.
- Type sizes: the Tailwind steps in `src/styles.css` (xs 12, sm 14, base 16, lg 18, xl 20, 2xl 24, 3xl 30, 4xl 36), plus 13 for dense UI in examples. Two weights (regular, semibold). Use tabular numbers for counts, money, dates and ids.
- Icons come from Hugeicons only, with a 1.5 stroke, at 16px in dense UI and 20px in touch UI. Centre them optically with their text.

## 4. Hierarchy you can see in one second
- One dominant element per view (the preview), then the title, then metadata. Metadata is smaller and muted, never monospace pills unless it is code.
- Labels sit next to what they label. No orphan words ("Live examples" floating beside a toggle).
- Everything lines up on a shared left edge, and columns end together.

## 5. Colour and depth
- Neutral surfaces, one accent. The accent means "current" or "needs attention", nothing else.
- Use 1px low-contrast borders or tonal fills, not both. Shadows come from the shadow token and only mark things that float (menus, dialogs, floating sidebars).
- Dark mode is designed, not inverted: deeper grounds, lower-contrast borders and softer accent fills. Check both themes every time.

## 5b. Each source looks like itself
- Every example uses its source's own tokens. A design system uses its published package. A product made by a company with a public design system uses that system, if its licence allows look-alike use: GitHub → Primer, Jira → Atlassian, Teams → Fluent, Gmail → Material, IBM → Carbon, Salesforce → SLDS, SAP → Fiori.
- Read each token package's LICENSE file, not only package.json. Field-of-use or brand clauses (e.g. Polaris: only for Shopify-integrated or visually distinct apps) rule it out.
- A product with no published tokens, or none we may use (Shopify, Linear, Slack, Notion, …), uses values taken from its public app, labelled as approximated with a date. No logos, wordmarks or artwork.
- Token licences are fine; brand assets are not. No logos, crowns, logotypes, brand fonts (GDS Transport, Segoe) or system icon sets (SLDS, Fluent): use Hugeicons and the app's own font. Audit: shared notes › licence-audit.md.
- Skins only map role variables. What agents copy (spec, code) is structure and layout with role names, never a system's values, so it can be rebuilt with any tokens.

## 6. Real, specific content
- Each example has its own world: Slack has channels and threads, VS Code has files and code, Shopify has orders. Never reuse one generic table across sources.
- Names, counts and dates are believable and consistent inside one example (a badge count of 12 matches 12 unread rows).
- Long labels truncate with an ellipsis and the full text stays available. Nothing overlaps.

## 7. States and motion
- Every interactive element has hover, focus-visible, active, selected and disabled states.
- Motion: 150–220ms, ease-out, transform and opacity only, never `transition: all`, never from `scale(0)`. Respect `prefers-reduced-motion`.
- Designed empty, loading and error states wherever data appears.

## 8. Before you call it done
- Look at it in light and dark, at 1440px, 1024px and 400px, keyboard only.
- Ask: is the subject obvious in one second? Is anything tiny, cramped, overlapping or floating alone? Does every example look like a shipped product?
