import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const ethicsRules: DesignRule[] = [
  {
    slug: 'confirmshaming',
    title: 'No confirmshaming',
    category: 'ethics',
    principle: 'Let people decline in neutral words, without guilt-tripping them into yes.',
    rationale:
      'Confirmshaming is a dark pattern where the decline option is worded to make people feel stupid or selfish ("No thanks, I prefer paying full price"). It may lift sign-ups briefly, but it trades long-term trust for short-term numbers and makes the brand feel manipulative. Regulators increasingly treat manipulative choice design as unfair practice.',
    howToApply: [
      'Word both options neutrally: "Subscribe" and "No thanks".',
      'Keep the decline option readable and obvious.',
      'State the benefit in the body, not the decline button.',
    ],
    pitfalls: [
      'Decline links like "No, I don’t care about my security"',
      'Sad-face illustrations or guilt copy on cancel screens',
      'Decline options in tiny low-contrast text',
    ],
    checks: [
      'Decline and cancel options use neutral wording (no "I don’t want…", "I prefer to…" self-insults)',
      'Decline options meet the same 4.5:1 contrast as other text',
      'Decline options are buttons or links of at least 24×24px, not hidden in fine print',
    ],
    example: ruleExamples['confirmshaming'],
    appliesTo: ['modal-dialog', 'billing-plan', 'pricing-table', 'onboarding-checklist', 'checkout'],
    references: [
      { label: 'Deceptive Design: Confirmshaming', url: 'https://www.deceptive.design/types/confirmshaming' },
      { label: 'Deceptive Design: Types of deceptive patterns', url: 'https://www.deceptive.design/types' },
    ],
  },
  {
    slug: 'roach-motel',
    title: 'Easy in, easy out (no roach motel)',
    category: 'ethics',
    principle: 'Leaving, cancelling or deleting an account should be as easy as joining.',
    rationale:
      'A "roach motel" (now often called obstruction or hard-to-cancel) makes signing up one click but leaving a maze of calls, chats and hidden settings. People do not forget this; it drives complaints, chargebacks and churn to competitors who are easier to leave. Several regulations, including click-to-cancel rules in some regions and GDPR erasure rights, now push for symmetry.',
    howToApply: [
      'Put Cancel and Delete account in obvious settings locations.',
      'Allow online cancellation for online sign-ups.',
      'Offer at most one skippable retention step.',
      'Email a cancellation confirmation with the end date.',
    ],
    pitfalls: [
      'Cancel buried under "Help → Contact us"',
      'Multiple retention screens before the real cancel button',
      'Account deletion only possible via email to support',
    ],
    checks: [
      'Cancel and delete-account actions are reachable within 3 clicks from account settings',
      'Cancellation can be completed online without contacting support',
      'Cancellation shows at most one retention offer, with a clear way to continue',
      'Users receive a confirmation of cancellation that includes the end date',
    ],
    example: ruleExamples['roach-motel'],
    appliesTo: ['billing-plan', 'settings-page', 'pricing-table', 'checkout'],
    references: [
      { label: 'Deceptive Design: Obstruction', url: 'https://www.deceptive.design/types/obstruction' },
      { label: 'Deceptive Design: Hard to cancel', url: 'https://www.deceptive.design/types/hard-to-cancel' },
    ],
  },
  {
    slug: 'forced-continuity',
    title: 'No forced continuity',
    category: 'ethics',
    principle: 'Say clearly when a free trial becomes paid, and remind people before charging.',
    rationale:
      'Forced continuity quietly converts a free trial into recurring charges, betting that people forget to cancel. It produces surprise charges, refund requests and lasting distrust. Being explicit about the date and price, and sending a reminder, keeps conversions honest and protects the business from chargebacks and regulators.',
    howToApply: [
      'Show price and first charge date beside the start button.',
      'Email a reminder days before the trial ends.',
      'Show the trial end date in billing settings.',
      'Skip the card requirement for short trials where possible.',
    ],
    pitfalls: [
      'Charge date and price only in the terms of service',
      'Trial-to-paid with no reminder',
      'A higher renewal price that is never mentioned at sign-up',
    ],
    checks: [
      'Trial sign-up shows post-trial price and first charge date beside the button',
      'A reminder email is sent at least 3 days before the first charge',
      'The trial end date is visible in billing settings',
    ],
    example: ruleExamples['forced-continuity'],
    appliesTo: ['checkout', 'billing-plan', 'pricing-table', 'login-sso'],
    references: [
      { label: 'Deceptive Design: Hidden subscription', url: 'https://www.deceptive.design/types/hidden-subscription' },
      { label: 'Deceptive Design: Types of deceptive patterns', url: 'https://www.deceptive.design/types' },
    ],
  },
]
