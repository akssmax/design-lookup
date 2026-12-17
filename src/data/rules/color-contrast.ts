import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const colorContrastRules: DesignRule[] = [
  {
    slug: 'contrast-ratio',
    title: 'Contrast ratio',
    category: 'color-contrast',
    principle: 'Text and key UI parts must contrast clearly with their background.',
    rationale:
      'Low contrast is one of the most common accessibility failures, and it hurts everyone in bright sunlight, on cheap screens or with ageing eyes, not only people with low vision. WCAG sets minimums: 4.5:1 for normal text, 3:1 for large text (24px, or 19px bold) and for the edges of controls and meaningful icons. Pale grey placeholder-style text is the usual offender.',
    howToApply: [
      'Check every text and background pair, in every state and theme.',
      'Aim well above 4.5:1 for body text.',
      'Give borders, checkboxes and focus rings 3:1 contrast.',
      'Ship colour tokens with tested contrast pairs.',
    ],
    pitfalls: [
      'Pale grey placeholder text used as the label',
      'Input borders so faint empty fields disappear',
      'Mid-grey text on dark grey in dark mode',
    ],
    checks: [
      'Normal text (under 24px, or 19px bold) has at least 4.5:1 contrast',
      'Large text has a contrast ratio of at least 3:1',
      'Input borders, focus indicators and meaningful icons have at least 3:1 against adjacent colours',
      'Contrast requirements hold in both light and dark themes',
    ],
    example: ruleExamples['contrast-ratio'],
    appliesTo: ['form-layout', 'status-badge', 'data-table', 'login-sso', 'pricing-table', 'tooltip', 'toast'],
    references: [
      { label: 'WCAG 2.2: Contrast (minimum) 1.4.3', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
      { label: 'WCAG 2.2: Non-text contrast 1.4.11', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html' },
    ],
  },
  {
    slug: 'color-not-only',
    title: 'Never use colour alone',
    category: 'color-contrast',
    principle: 'Anything shown with colour must also be shown with text, icon or shape.',
    rationale:
      'About 1 in 12 men and 1 in 200 women have some form of colour vision deficiency, and red/green is the most commonly confused pair. Colour also vanishes in greyscale printing, high-contrast modes and some screen readers. Pairing colour with a second cue makes the meaning reach everyone.',
    howToApply: [
      'Give status badges a text label.',
      'Mark errors with an icon and message, not just red.',
      'Underline links inside body text.',
      'Label chart series directly or vary marker shapes.',
    ],
    pitfalls: [
      'Red/green dots as the only status indicator',
      'Required fields marked only by a red label',
      'Chart legends that rely on telling similar hues apart',
    ],
    checks: [
      'Every status indicator includes a text label or accessible name',
      'Invalid fields show an error message and icon, not just a border colour change',
      'Links in paragraphs are underlined, or 3:1 against text with a non-colour hover cue',
      'Chart series can be told apart in greyscale',
    ],
    example: ruleExamples['color-not-only'],
    appliesTo: ['status-badge', 'inline-validation', 'dashboard', 'data-table', 'calendar-view', 'timeline-gantt', 'presence'],
    references: [
      { label: 'WCAG 2.2: Use of color (1.4.1)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' },
    ],
  },
]
