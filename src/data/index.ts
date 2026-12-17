import type { Blueprint, Category, DesignRule, Pattern, SourceId } from '#/lib/types'
import { allPatterns } from './patterns'
import { allRules } from './rules'
import { allBlueprints } from './blueprints'
export { systems, products, sources, sourcesById, systemsById } from './sources'

export const patterns: Pattern[] = allPatterns

export const patternsBySlug: Record<string, Pattern> = Object.fromEntries(patterns.map((p) => [p.slug, p]))

export function getPattern(slug: string): Pattern | undefined {
  return patternsBySlug[slug]
}

export function patternsByCategory(category: Category): Pattern[] {
  return patterns.filter((p) => p.category === category)
}

export const rules: DesignRule[] = allRules
export const rulesBySlug: Record<string, DesignRule> = Object.fromEntries(rules.map((r) => [r.slug, r]))
export function getRule(slug: string): DesignRule | undefined {
  return rulesBySlug[slug]
}

export function variantsBySource(source: SourceId) {
  return patterns.flatMap((p) => p.variants.filter((v) => v.source === source).map((v) => ({ pattern: p, variant: v })))
}

export const blueprints: Blueprint[] = allBlueprints
export const blueprintsBySlug: Record<string, Blueprint> = Object.fromEntries(blueprints.map((b) => [b.slug, b]))
export function getBlueprint(slug: string): Blueprint | undefined {
  return blueprintsBySlug[slug]
}
