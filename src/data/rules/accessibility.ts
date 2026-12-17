import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const accessibilityRules: DesignRule[] = [
  {
    slug: 'focus-visible',
    title: 'Visible focus',
    category: 'accessibility',
    principle: 'The keyboard-focused element must always be clearly marked.',
    rationale:
      'Keyboard users rely on the focus indicator the way mouse users rely on the cursor; remove it and they are navigating blind. Many designs remove the browser outline because it looks untidy on mouse click. The :focus-visible selector solves this by showing the ring for keyboard focus only, so there is no reason to hide it.',
    howToApply: [
      'Style :focus-visible with a 2px+ outline and 2px offset.',
      'Never remove outlines without a replacement.',
      'Stop sticky headers and overflow from hiding focus.',
      'Move focus into dialogs and back to the trigger.',
    ],
    pitfalls: [
      'outline: none in a CSS reset',
      'Focus styles that only change colour slightly',
      'Focused elements hidden under a sticky header or footer',
    ],
    checks: [
      'Every focusable element shows a visible indicator on keyboard focus (:focus-visible)',
      'Focus indicators are at least 2px thick with 3:1 contrast against adjacent colours',
      'No CSS rule sets outline: none or outline: 0 on :focus without a replacement style',
      'A focused element is never fully hidden behind sticky headers, footers or overlays',
    ],
    example: ruleExamples['focus-visible'],
    appliesTo: ['form-layout', 'side-navigation', 'tabs', 'data-table', 'modal-dialog', 'command-palette', 'popover-menu', 'keyboard-shortcuts'],
    references: [
      { label: 'WCAG 2.2: Focus visible (2.4.7)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html' },
      { label: 'WCAG 2.2: Focus not obscured (2.4.11)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html' },
      { label: 'MDN: :focus-visible', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible' },
    ],
  },
  {
    slug: 'target-size',
    title: 'Touch target size',
    category: 'accessibility',
    principle: 'Make tappable things at least 44×44px, or space small ones well apart.',
    rationale:
      'A fingertip covers roughly 1cm of screen, far more than a 16px icon. Small, crowded targets cause mis-taps for everyone and real barriers for people with tremors or limited dexterity. WCAG 2.2 sets 24×24px as the minimum (AA) and 44×44px as the enhanced level, which also matches Apple’s guidance; Material uses 48dp.',
    howToApply: [
      'Pad small icons to 44×44px hit areas on touch.',
      'Keep at least 8px between adjacent targets.',
      'Make whole rows and labels clickable.',
      'Allow 24–32px targets only in dense desktop tables.',
    ],
    pitfalls: [
      '16px icon buttons with no padding',
      'Inline text links packed tightly in mobile lists',
      'Close buttons squeezed into corners',
    ],
    checks: [
      'Interactive targets on touch layouts are at least 44×44px',
      'No target is under 24×24px unless spaced so 24px circles don’t overlap',
      'Adjacent tap targets have at least 8px between them',
      'Checkbox and radio inputs are clickable via their labels',
    ],
    example: ruleExamples['target-size'],
    appliesTo: ['top-navigation', 'side-navigation', 'list-view', 'data-table', 'toast', 'modal-dialog', 'kanban-card', 'avatar-group'],
    references: [
      { label: 'WCAG 2.2: Target size (minimum) 2.5.8', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
      { label: 'WCAG 2.2: Target size (enhanced) 2.5.5', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html' },
      { label: 'Apple HIG: Accessibility', url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility' },
    ],
  },
]
