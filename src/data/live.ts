import type { Blueprint, Category, DesignRule, Pattern, SourceId } from '#/lib/types'
export { systems, products, sources, sourcesById, systemsById } from './sources'

/**
 * The full library as the Worker sees it: the same API as `#/data`, filled at runtime from the JSON assets
 * (`src/data/assets.ts`) instead of being bundled. Build scripts fill it from `#/data` with `setData`.
 * Exports are live bindings, so importers see the arrays once they load.
 */
export interface Dataset {
  patterns: Pattern[]
  rules: DesignRule[]
  blueprints: Blueprint[]
  /** `slug/variantId` of every variant whose card shows a wireframe (it has no live example) */
  wire: string[]
}

export let patterns: Pattern[] = []
export let patternsBySlug: Record<string, Pattern> = {}
export let rules: DesignRule[] = []
export let rulesBySlug: Record<string, DesignRule> = {}
export let blueprints: Blueprint[] = []
export let blueprintsBySlug: Record<string, Blueprint> = {}
let wire = new Set<string>()

export function setData(d: Dataset) {
  patterns = d.patterns
  patternsBySlug = Object.fromEntries(patterns.map((p) => [p.slug, p]))
  rules = d.rules
  rulesBySlug = Object.fromEntries(rules.map((r) => [r.slug, r]))
  blueprints = d.blueprints
  blueprintsBySlug = Object.fromEntries(blueprints.map((b) => [b.slug, b]))
  wire = new Set(d.wire)
}

/** Whether a card for this variant shows its wireframe, so its layout has to travel with it. */
export const needsWire = (patternSlug: string, variantId: string) => wire.has(`${patternSlug}/${variantId}`)

export const getPattern = (slug: string): Pattern | undefined => patternsBySlug[slug]
export const patternsByCategory = (category: Category) => patterns.filter((p) => p.category === category)
export const getRule = (slug: string): DesignRule | undefined => rulesBySlug[slug]
export const getBlueprint = (slug: string): Blueprint | undefined => blueprintsBySlug[slug]
export function variantsBySource(source: SourceId) {
  return patterns.flatMap((p) => p.variants.filter((v) => v.source === source).map((v) => ({ pattern: p, variant: v })))
}
