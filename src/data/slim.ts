import initial from 'virtual:slim-index'
import type { SlimBlueprint, SlimIndex, SlimPattern, SlimRule } from '#/lib/slim'

/**
 * The browser's copy of the library: names, links and search words only. Full records come from route loaders.
 * In the browser the index is bundled; in the Worker it starts empty and the server entry fills it from a JSON asset
 * with `setSlim` before rendering, so it stays out of the Worker bundle. Exports are live bindings.
 */
export let patterns: SlimPattern[] = []
export let patternsBySlug: Record<string, SlimPattern> = {}
export let rules: SlimRule[] = []
export let rulesBySlug: Record<string, SlimRule> = {}
export let blueprints: SlimBlueprint[] = []
export let blueprintsBySlug: Record<string, SlimBlueprint> = {}
let counts: Record<string, number> = {}

export function setSlim(index: SlimIndex) {
  patterns = index.patterns
  patternsBySlug = Object.fromEntries(patterns.map((p) => [p.slug, p]))
  rules = index.rules
  rulesBySlug = Object.fromEntries(rules.map((r) => [r.slug, r]))
  blueprints = index.blueprints
  blueprintsBySlug = Object.fromEntries(blueprints.map((b) => [b.slug, b]))
  counts = index.sourceCounts
}

export const slimLoaded = () => patterns.length > 0
export const sourceCount = (id: string) => counts[id] ?? 0

setSlim(initial)
