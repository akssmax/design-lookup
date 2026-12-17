import type { Blueprint, DesignRule, Pattern, PatternVariant, WireNode } from './types'

/** What a list, a link or search needs from a variant. `layout` only travels when a card has no live example to show. */
export type SlimVariant = Pick<PatternVariant, 'id' | 'source' | 'variation' | 'name' | 'frame' | 'example' | 'idAliases'> & { layout?: WireNode }

export type SlimPattern = Pick<Pattern, 'slug' | 'name' | 'category' | 'level' | 'aliases' | 'names' | 'description'> & {
  beginner: Pick<Pattern['beginner'], 'what' | 'parts'>
  variations: Pick<Pattern['variations'][number], 'name' | 'example'>[]
  variants: SlimVariant[]
}

export type SlimRule = Pick<DesignRule, 'slug' | 'title' | 'category' | 'principle' | 'appliesTo'>
export type SlimBlueprint = Pick<Blueprint, 'slug' | 'name' | 'domain' | 'description' | 'examples'>

export interface SlimIndex {
  patterns: SlimPattern[]
  rules: SlimRule[]
  blueprints: SlimBlueprint[]
  /** layouts per source id */
  sourceCounts: Record<string, number>
}

export function slimVariant(v: PatternVariant, withLayout = false): SlimVariant {
  return {
    id: v.id,
    source: v.source,
    variation: v.variation,
    name: v.name,
    frame: v.frame,
    ...(v.example !== undefined ? { example: v.example } : {}),
    ...(v.idAliases?.length ? { idAliases: v.idAliases } : {}),
    ...(withLayout ? { layout: v.layout } : {}),
  }
}

export function slimPattern(p: Pattern, variants: SlimVariant[] = p.variants.map((v) => slimVariant(v))): SlimPattern {
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    level: p.level,
    aliases: p.aliases,
    ...(p.names?.length ? { names: p.names } : {}),
    description: p.description,
    beginner: { what: p.beginner.what, parts: p.beginner.parts },
    variations: p.variations.map((x) => (x.example ? { name: x.name, example: x.example } : { name: x.name })),
    variants,
  }
}

/** A card's first variant with the wireframe the loader sent for it. */
export function withThumb(p: SlimPattern, layout?: WireNode): SlimPattern {
  return layout ? { ...p, variants: [{ ...p.variants[0], layout }, ...p.variants.slice(1)] } : p
}

export function buildSlimIndex(patterns: Pattern[], rules: DesignRule[], blueprints: Blueprint[]): SlimIndex {
  const sourceCounts: Record<string, number> = {}
  for (const p of patterns) for (const v of p.variants) sourceCounts[v.source] = (sourceCounts[v.source] ?? 0) + 1
  return {
    patterns: patterns.map((p) => slimPattern(p)),
    rules: rules.map((r) => ({ slug: r.slug, title: r.title, category: r.category, principle: r.principle, appliesTo: r.appliesTo })),
    blueprints: blueprints.map((b) => ({ slug: b.slug, name: b.name, domain: b.domain, description: b.description, examples: b.examples })),
    sourceCounts,
  }
}
