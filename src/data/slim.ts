import index from 'virtual:slim-index'
import type { SlimBlueprint, SlimPattern, SlimRule } from '#/lib/slim'

/** The browser's copy of the library: names, links and search words only. Full records come from route loaders. */
export const patterns: SlimPattern[] = index.patterns
export const patternsBySlug: Record<string, SlimPattern> = Object.fromEntries(patterns.map((p) => [p.slug, p]))
export const rules: SlimRule[] = index.rules
export const rulesBySlug: Record<string, SlimRule> = Object.fromEntries(rules.map((r) => [r.slug, r]))
export const blueprints: SlimBlueprint[] = index.blueprints
export const blueprintsBySlug: Record<string, SlimBlueprint> = Object.fromEntries(blueprints.map((b) => [b.slug, b]))
export const sourceCount = (id: string) => index.sourceCounts[id] ?? 0
