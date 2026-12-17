import { createServerFn } from '@tanstack/react-start'
import type { Category, Pattern, PatternLevel, PatternVariant, SourceKind, WireNode } from './types'
import { slimPattern, slimVariant, type SlimVariant } from './slim'

/*
 * Full records stay on the server: each page's loader fetches only what it shows. Data modules are imported inside the
 * handlers, so the client build (which keeps only the RPC stubs) never bundles them.
 */

const data = () => import('#/data')

/** A card shows a variant's wireframe only when no live example exists for it, so only then does its layout travel. */
async function needsWireframe() {
  const { variantExampleKey, examplesForPattern } = await import('#/examples/registry')
  return (p: Pattern, v: PatternVariant) => v.example === null || (!variantExampleKey(p, v) && !examplesForPattern(p.slug)[0])
}

async function cardVariant(p: Pattern, v: PatternVariant) {
  const need = await needsWireframe()
  return slimVariant(v, need(p, v))
}

export const getPatternPage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { getPattern } = await data()
    const { patternToMarkdown, variantToMarkdown } = await import('./agent-spec')
    const pattern = getPattern(slug)
    if (!pattern) return null
    return {
      pattern,
      spec: patternToMarkdown(pattern),
      specs: Object.fromEntries(pattern.variants.map((v) => [v.id, variantToMarkdown(pattern, v)])) as Record<string, string>,
    }
  })

export const getRulePage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { getRule, getPattern } = await data()
    const { ruleToMarkdown } = await import('./agent-spec')
    const rule = getRule(slug)
    if (!rule) return null
    const used = await Promise.all(
      rule.appliesTo
        .map((s) => getPattern(s))
        .filter((p): p is Pattern => !!p)
        .map(async (p) => ({ ...slimPattern(p, []), variants: [await cardVariant(p, p.variants[0])] })),
    )
    return { rule, spec: ruleToMarkdown(rule), used }
  })

export const getBlueprintPage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { getBlueprint } = await data()
    const { blueprintToMarkdown } = await import('./agent-spec')
    const bp = getBlueprint(slug)
    return bp ? { bp, spec: blueprintToMarkdown(bp) } : null
  })

export const getSourceItems = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const { variantsBySource } = await data()
    return Promise.all(variantsBySource(id).map(async ({ pattern, variant }) => ({ pattern: slimPattern(pattern, []), variant: await cardVariant(pattern, variant) })))
  })

/** Each category's cover: the pattern with the most layouts, with its first variant's wireframe when it has no live example. */
export const getCategoryCovers = createServerFn({ method: 'GET' }).handler(async () => {
  const { patterns } = await data()
  const need = await needsWireframe()
  const covers: Record<string, string> = {}
  const thumbs: Record<string, WireNode> = {}
  for (const p of patterns) {
    const cur = covers[p.category] && patterns.find((x) => x.slug === covers[p.category])
    if (!cur || p.variants.length > cur.variants.length) covers[p.category] = p.slug
  }
  for (const slug of Object.values(covers)) {
    const p = patterns.find((x) => x.slug === slug)!
    if (need(p, p.variants[0])) thumbs[slug] = p.variants[0].layout
  }
  return { covers, thumbs }
})

/** First-variant layouts for the pattern cards that have no live example, keyed by pattern slug; all patterns, or just `slugs`. */
export const getPatternThumbs = createServerFn({ method: 'GET' })
  .validator((slugs?: string[]) => slugs)
  .handler(async ({ data: slugs }) => {
    const { patterns } = await data()
    const need = await needsWireframe()
    return Object.fromEntries(
      patterns.filter((p) => (!slugs || slugs.includes(p.slug)) && need(p, p.variants[0])).map((p) => [p.slug, p.variants[0].layout]),
    ) as Record<string, WireNode>
  })

export const getRulesIndex = createServerFn({ method: 'GET' }).handler(async () => {
  const { rules } = await data()
  return rules.map((r) => ({ slug: r.slug, title: r.title, category: r.category, principle: r.principle, checks: r.checks, example: r.example }))
})

export const getBlueprintsIndex = createServerFn({ method: 'GET' }).handler(async () => {
  const { blueprints } = await data()
  return blueprints.map((b) => ({
    slug: b.slug,
    name: b.name,
    domain: b.domain,
    description: b.description,
    examples: b.examples,
    entities: b.entities,
    screens: b.screens.map((s, i) => ({ name: s.name, ...(i === 0 ? { layout: s.layout } : {}) })),
  }))
})

export interface SearchInput {
  q: string
  cat?: Category
  kind?: SourceKind
  level?: PatternLevel
  source?: string
  limit?: number
}

export const searchLibrary = createServerFn({ method: 'GET' })
  .validator((input: SearchInput) => input)
  .handler(async ({ data: input }) => {
    const { searchAll } = await import('./search')
    const r = searchAll(input.q, { category: input.cat, sourceKind: input.kind, source: input.source, limit: input.limit })
    const hits = input.level ? r.patterns.filter((h) => h.pattern.level === input.level) : r.patterns
    const need = await needsWireframe()
    return {
      patterns: hits.map((h) => ({
        pattern: slimPattern(h.pattern, []),
        variants: h.variants.map((v): SlimVariant => slimVariant(v, need(h.pattern, v))),
        matchedName: h.matchedName,
      })),
      rules: r.rules.map((x) => ({ rule: { slug: x.rule.slug, title: x.rule.title, category: x.rule.category, principle: x.rule.principle, example: x.rule.example } })),
    }
  })

async function resolveKeys(keys: string[]) {
  const { getPattern } = await data()
  const { parseCollectKey } = await import('./collect')
  return keys.flatMap((key) => {
    const { patternSlug, variantId } = parseCollectKey(key)
    const pattern = getPattern(patternSlug)
    const variant = pattern?.variants.find((v) => v.id === variantId || v.idAliases?.includes(variantId))
    return pattern && variant ? [{ key, pattern, variant }] : []
  })
}

/** What the Collect tray lists: each collected layout with its wireframe. */
export const getCollected = createServerFn({ method: 'POST' })
  .validator((keys: string[]) => keys)
  .handler(async ({ data: keys }) =>
    (await resolveKeys(keys)).map(({ key, pattern, variant }) => ({ key, pattern: { slug: pattern.slug, name: pattern.name }, variant: slimVariant(variant, true) })),
  )

/** The collected layouts as one Markdown brief for an agent. */
export const getBrief = createServerFn({ method: 'POST' })
  .validator((keys: string[]) => keys)
  .handler(async ({ data: keys }) => {
    const { briefToMarkdown } = await import('./agent-spec')
    return briefToMarkdown(await resolveKeys(keys))
  })
