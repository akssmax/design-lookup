import type { Example } from './wire'
import { visualExamples } from './examples-visual'
import { uxLawExamples } from './examples-ux-laws'
import { behaviourExamples } from './examples-behaviour'

/** Every rule's good/bad pair, keyed by rule slug. */
export const ruleExamples: Record<string, Example> = { ...visualExamples, ...uxLawExamples, ...behaviourExamples }
