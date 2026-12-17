import type { PatternLevel } from '#/lib/types'

export const LEVELS: { value: PatternLevel; label: string; what: string }[] = [
  { value: 'component', label: 'Component', what: 'A single control, like a button or a badge.' },
  { value: 'pattern', label: 'Group', what: 'A few controls that work together, like filters.' },
  { value: 'screen', label: 'Screen', what: 'A whole page, like settings or a dashboard.' },
  { value: 'flow', label: 'Flow', what: 'Steps across screens, like checkout or sign-up.' },
  { value: 'architecture', label: 'Architecture', what: 'How a whole app is organised, like an app shell.' },
]
export const LEVEL_VALUES = LEVELS.map((l) => l.value)
