import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const typographyRules: DesignRule[] = [
  {
    slug: 'type-scale',
    title: 'Type scale',
    category: 'typography',
    principle: 'Use a few clearly stepped text sizes: body at 16–17px, nothing below 13px.',
    rationale:
      'A fixed scale makes the difference between a heading and body text obvious at a glance; sizes that are only 1–2px apart look like mistakes rather than hierarchy. Body text around 16px is comfortable to read at normal screen distance and is the browser default for a reason. Text under 13px becomes hard to read for many people, especially on dense, low-contrast UI.',
    howToApply: [
      'Define 5–7 sizes with roughly 1.15–1.33 ratios between steps.',
      'Set body text to 16–17px with 1.4–1.6 line height.',
      'Use 13–14px only for metadata and dense tables.',
      'Separate levels with weight and colour, not only size.',
    ],
    pitfalls: [
      'Ten or more font sizes in one product',
      '11–12px labels and table text',
      'Headings barely bigger than body text',
    ],
    checks: [
      'Body text is 16–17px (1–1.0625rem)',
      'No text renders smaller than 13px at any breakpoint',
      'The product uses at most 7 distinct font sizes',
      'Body line height is between 1.4 and 1.6',
      'Text can be resized to 200% without loss of content (sizes in rem)',
    ],
    example: ruleExamples['type-scale'],
    appliesTo: ['page-header', 'dashboard', 'data-table', 'settings-page', 'form-layout', 'pricing-table'],
    references: [
      { label: 'Material 3: Type scale tokens', url: 'https://m3.material.io/styles/typography/type-scale-tokens' },
      { label: 'WCAG 2.2: Resize text (1.4.4)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html' },
    ],
  },
  {
    slug: 'line-length',
    title: 'Line length',
    category: 'typography',
    principle: 'Keep body text lines under about 70 characters.',
    rationale:
      'When lines are too long, the eye has to travel far back to the left and often lands on the wrong line, which slows reading and tires people out. Very short lines break the rhythm with too many jumps. Around 45–75 characters per line is a long-standing typographic sweet spot; WCAG suggests no more than 80.',
    howToApply: [
      'Cap paragraph width at 65–70ch.',
      'Use extra width for side content, not longer lines.',
      'Give dialogs and help panels a maximum text width.',
      'Raise line height slightly as lines get longer.',
    ],
    pitfalls: [
      'Full-width paragraphs on a 1920px screen',
      'Applying the limit to tables or code, where it does not belong',
      'Centred multi-line paragraphs, which make each line start at a different place',
    ],
    checks: [
      'Paragraph containers have a max-width of 75ch or less',
      'Body text lines contain no more than 80 characters at any viewport width',
      'Multi-line paragraphs are start-aligned, not centred or justified',
    ],
    example: ruleExamples['line-length'],
    appliesTo: ['empty-state', 'modal-dialog', 'error-page', 'settings-page', 'ai-assistant-panel', 'comments-mentions'],
    references: [
      { label: 'Butterick: Line length', url: 'https://practicaltypography.com/line-length.html' },
      { label: 'WCAG 2.2: Visual presentation (1.4.8)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html' },
    ],
  },
  {
    slug: 'input-font-size',
    title: 'Inputs at 16px',
    category: 'typography',
    principle: 'Set form field text to at least 16px so phones don’t zoom on tap.',
    rationale:
      'Mobile Safari zooms the page when a focused input has text smaller than 16px, which shifts the layout and leaves people pinching to zoom back out. Setting 16px stops that without disabling zoom, which would hurt people who need it. 16px is also simply easier to read while typing.',
    howToApply: [
      'Use 16px text in inputs, selects and textareas on mobile.',
      'Never disable zoom in the viewport meta tag.',
      'Keep placeholder and value text the same size.',
      'Make touch inputs at least 44px tall.',
    ],
    pitfalls: [
      '14px inputs in a compact mobile form',
      'Disabling pinch-zoom to hide the problem',
      'Scaling tricks that render text smaller than 16px',
    ],
    checks: [
      'Inputs, selects and textareas compute to 16px+ below 768px viewport width',
      'The viewport meta tag does not include user-scalable=no or maximum-scale below 5',
      'Touch-layout text inputs are at least 44px tall',
    ],
    example: ruleExamples['input-font-size'],
    appliesTo: ['form-layout', 'search', 'login-sso', 'checkout', 'ai-prompt-input', 'inline-edit', 'comments-mentions'],
    references: [
      { label: 'MDN: Viewport meta tag', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag' },
      { label: 'WCAG 2.2: Resize text (1.4.4)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html' },
    ],
  },
]
