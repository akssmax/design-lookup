import { PLAYGROUNDS } from './playgrounds'
import { MORE_PLAYGROUNDS } from './more'

const ALL = { ...PLAYGROUNDS, ...MORE_PLAYGROUNDS }

export function hasPlayground(slug: string): boolean {
  return slug in ALL
}

/** A hands-on version of a rule: drag the sliders, watch the UI follow or break the rule. Null when the rule has none yet. */
export function RulePlayground({ slug }: { slug: string }) {
  const Playground = ALL[slug]
  return Playground ? <Playground /> : null
}
