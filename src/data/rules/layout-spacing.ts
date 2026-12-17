import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const layoutSpacingRules: DesignRule[] = [
  {
    slug: 'spacing-scale',
    title: 'Use a spacing scale',
    category: 'layout-spacing',
    principle: 'Pick every gap and padding from a small fixed set of values.',
    rationale:
      'A scale (for example 4, 8, 12, 16, 24, 32, 48, 64) makes differences in spacing intentional and easy to see, which is what makes grouping work. Random values like 13px and 17px create tiny inconsistencies that people sense as sloppiness even if they cannot name them. A scale also speeds up decisions for designers and gives coding agents a fixed vocabulary of tokens.',
    howToApply: [
      'Base the scale on 4px or 8px steps.',
      'Use small steps inside components, large between sections.',
      'Expose the scale as tokens and use only tokens.',
      'Choose the larger step around groups when unsure.',
    ],
    pitfalls: [
      'One-off values like 13px added for one screen',
      'Too many close steps, like 10, 12, 14, 16',
      'The same gap everywhere, flattening grouping',
    ],
    checks: [
      'Every margin, padding and gap value is a multiple of 4px',
      'All spacing in code comes from spacing tokens, not raw numbers',
      'Gaps between page sections are at least 2× the gaps within sections',
    ],
    example: ruleExamples['spacing-scale'],
    appliesTo: ['form-layout', 'settings-page', 'dashboard', 'page-header', 'kanban-card'],
    references: [
      { label: 'Carbon: Spacing', url: 'https://carbondesignsystem.com/elements/spacing/overview/' },
      { label: 'Laws of UX: Law of proximity', url: 'https://lawsofux.com/law-of-proximity/' },
    ],
  },
  {
    slug: 'alignment-grid',
    title: 'Align to a grid',
    category: 'layout-spacing',
    principle: 'Line elements up along a few shared edges so the page reads as one.',
    rationale:
      'The eye traces invisible lines between edges. When text, inputs and cards share the same left edge, the page feels calm and is faster to scan, because the eye returns to the same place on each line. Near-misses of a few pixels look like mistakes and add noise.',
    howToApply: [
      'Use a column grid with consistent gutters.',
      'Give each region one strong left edge.',
      'Right-align numbers in tables; left-align text.',
      'Align icons to text consistently within a component.',
    ],
    pitfalls: [
      'Centred body text in long forms or tables',
      'Headings and content starting at slightly different x positions',
      'Mixing left- and right-aligned labels within one form',
    ],
    checks: [
      'Within a section, headings, body text and inputs share a single left edge',
      'Numeric table columns are right-aligned',
      'Body paragraphs longer than two lines are left-aligned (start-aligned), not centred',
    ],
    example: ruleExamples['alignment-grid'],
    appliesTo: ['form-layout', 'data-table', 'dashboard', 'page-header', 'settings-page', 'app-shell'],
    references: [
      { label: 'Carbon: 2x grid', url: 'https://carbondesignsystem.com/elements/2x-grid/overview/' },
      { label: 'NN/g: Data tables', url: 'https://www.nngroup.com/articles/data-tables/' },
    ],
  },
  {
    slug: 'responsive-tables',
    title: 'Tables that work on phones',
    category: 'layout-spacing',
    principle: 'On phones, turn wide tables into stacked cards instead of squeezing columns.',
    rationale:
      'A ten-column table on a 390px phone either shrinks to unreadable text or forces sideways scrolling, where people lose track of which row they are on. Stacking each row as a small card with label–value pairs keeps the data readable and the row identity clear. Keeping the most important column first means people can still scan.',
    howToApply: [
      'Render rows as cards below about 640px wide.',
      'Offer a Columns control to pick visible fields.',
      'Freeze the first column when a table must scroll sideways.',
      'Put row actions in a menu inside each card.',
    ],
    pitfalls: [
      'Shrinking font size to make columns fit',
      'Letting the whole page scroll sideways because of one table',
      'Stacked cards that repeat every column, making each card a screen tall',
    ],
    checks: [
      'At 400px viewport width, tables render without page-level horizontal scroll',
      'Table text stays 13px or larger at every breakpoint',
      'Horizontally scrolling tables scroll in their own container with a sticky first column',
      'Each stacked card shows the row’s primary identifier as its title',
    ],
    example: ruleExamples['responsive-tables'],
    appliesTo: ['data-table', 'list-view', 'audit-log', 'permissions-matrix', 'pricing-table', 'bulk-actions'],
    references: [
      { label: 'CSS-Tricks: Responsive data tables', url: 'https://css-tricks.com/responsive-data-tables/' },
      { label: 'WCAG 2.2: Reflow (1.4.10)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html' },
    ],
  },
  {
    slug: 'no-horizontal-scroll',
    title: 'No sideways scrolling',
    category: 'layout-spacing',
    principle: 'Pages never scroll sideways on narrow screens; content reflows to fit.',
    rationale:
      'People expect pages to scroll in one direction. Sideways overflow on a phone hides content off the edge, makes the page wobble when scrolling, and breaks zoom for people with low vision. WCAG reflow asks content to work at 320 CSS pixels wide (the equivalent of 1280px at 400% zoom) without two-dimensional scrolling.',
    howToApply: [
      'Test every page at 400px and 320px wide.',
      'Wrap long words and URLs; cap media at 100% width.',
      'Set min-width: 0 on flex and grid children with text.',
      'Collapse toolbars into overflow menus on small screens.',
    ],
    pitfalls: [
      'Fixed pixel widths on containers (width: 1200px)',
      'Long unbroken strings such as IDs and URLs pushing the layout out',
      'Toolbars with many buttons that never collapse',
    ],
    checks: [
      'At 400px viewport width, document.documentElement.scrollWidth equals clientWidth',
      'At 320px wide, nothing is cut off or scrolls sideways, except tables, maps, code',
      'No element has a fixed width larger than 320px without a max-width: 100% guard',
      'Images and videos have max-width: 100%',
    ],
    example: ruleExamples['no-horizontal-scroll'],
    appliesTo: ['app-shell', 'page-header', 'data-table', 'filters', 'top-navigation', 'bulk-actions'],
    references: [
      { label: 'WCAG 2.2: Reflow (1.4.10)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html' },
      { label: 'MDN: overflow-wrap', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap' },
    ],
  },
]
