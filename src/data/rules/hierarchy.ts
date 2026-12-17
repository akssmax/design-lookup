import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const hierarchyRules: DesignRule[] = [
  {
    slug: 'visual-hierarchy',
    title: 'Visual hierarchy',
    category: 'hierarchy',
    principle: 'Make the most important thing on screen the most visually dominant.',
    rationale:
      'People scan before they read. Size, weight, contrast and position tell the eye where to land first. When everything is emphasized, nothing is, and people have to work out the priority themselves.',
    howToApply: [
      'Give one primary action the strongest visual treatment.',
      'Limit text to three emphasis levels: title, body, meta.',
      'Quieten secondary items instead of making the main one louder.',
      'Squint at the screen: the key element should still stand out.',
    ],
    pitfalls: [
      'Several filled primary buttons competing',
      'Using colour alone to signal importance',
      'Every heading bold and large, so none stand out',
    ],
    checks: [
      'At most one primary (filled) button per view or dialog',
      'Page title is the largest text on the page',
      'No more than 3 distinct text sizes inside a single card or panel',
      'Secondary metadata uses a lower-contrast text color than body text',
    ],
    example: ruleExamples['visual-hierarchy'],
    appliesTo: ['page-header', 'dashboard', 'modal-dialog', 'pricing-table', 'form-layout', 'filters', 'empty-state'],
    references: [
      { label: 'NN/g: Visual hierarchy in UX', url: 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/' },
      { label: 'Laws of UX', url: 'https://lawsofux.com' },
    ],
  },
  {
    slug: 'information-density',
    title: 'Information density',
    category: 'hierarchy',
    principle: 'Match how much a screen shows to how often and how expertly it is used.',
    rationale:
      'Occasional users need room and guidance; daily power users need to compare many items without scrolling. Every extra item competes for attention, but every hidden item costs a click or a scroll. The right density keeps scanning cost low for the people who actually use that screen, which is why tools like spreadsheets and issue trackers look so different from marketing pages.',
    howToApply: [
      'Decide whether the screen serves newcomers or daily power users.',
      'Use 32–40px rows and a density toggle for expert tools.',
      'Group with whitespace instead of deleting comparable data.',
      'Move rare details into a detail panel or hover card.',
    ],
    pitfalls: [
      'Roomy consumer spacing that fits only 8 table rows',
      'Showing every metric "because someone might want it"',
      'Heavy borders and many colours in dense layouts',
    ],
    checks: [
      'Data tables show at least 10 rows on a 1440×900 viewport without scrolling',
      'Compact mode keeps text at 13px or larger and row targets at least 32px tall',
      'A density setting (comfortable / compact) exists on screens built for daily heavy use',
      'Each dashboard shows no more than 6–8 primary metrics above the fold',
    ],
    example: ruleExamples['information-density'],
    appliesTo: ['data-table', 'list-view', 'dashboard', 'kanban-board', 'audit-log', 'master-detail', 'report-builder'],
    references: [
      { label: 'NN/g: Minimize cognitive load', url: 'https://www.nngroup.com/articles/minimize-cognitive-load/' },
      { label: 'NN/g: Data tables', url: 'https://www.nngroup.com/articles/data-tables/' },
    ],
  },
  {
    slug: 'progressive-disclosure',
    title: 'Progressive disclosure',
    category: 'hierarchy',
    principle: 'Show the options most people need first; reveal advanced ones on request.',
    rationale:
      'Working memory is small, so every visible option adds to the effort of deciding. Most people use a small share of the features most of the time. Hiding the rest behind a clear, predictable trigger keeps the common path fast, while experts still know where to find the depth.',
    howToApply: [
      'Split options into "most people" and "some people" groups.',
      'Label triggers clearly, like "Advanced options" or "More filters".',
      'Keep disclosure to two levels at most.',
      'Remember what each person expanded last time.',
    ],
    pitfalls: [
      'Hiding something people need on almost every visit',
      'Vague triggers like "More" with no hint inside',
      'Required fields buried in a collapsed section',
    ],
    checks: [
      'No required field is hidden inside a collapsed section by default',
      'Every disclosure trigger has a text label describing what it reveals',
      'Disclosure depth is at most 2 levels',
      'Expanders use aria-expanded and move focus sensibly when opened',
    ],
    example: ruleExamples['progressive-disclosure'],
    appliesTo: ['filters', 'settings-page', 'form-layout', 'stepper-wizard', 'custom-fields', 'report-builder', 'drawer', 'popover-menu'],
    references: [
      { label: 'NN/g: Progressive disclosure', url: 'https://www.nngroup.com/articles/progressive-disclosure/' },
      { label: 'Laws of UX: Hick’s law', url: 'https://lawsofux.com/hicks-law/' },
    ],
  },
]
