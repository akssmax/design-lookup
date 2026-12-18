import { createServerFn } from '@tanstack/react-start'
import type { Blueprint, Category, DesignRule, Pattern, PatternLevel, SourceKind, WireNode } from './types'
import { slimPattern, slimVariant, type SlimPattern, type SlimVariant } from './slim'

/*
 * Full records stay on the server: each page's loader fetches only what it shows. Page data is built at build time
 * (src/lib/data-files.ts) and read here as JSON assets (src/data/assets.ts); modules load inside the handlers, so the
 * client build keeps only the RPC stubs.
 */

const assets = () => import('#/data/assets')
const read = async <T,>(name: string) => (await assets()).readData<T>(name)

export const getPatternPage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(({ data: slug }) => read<{ pattern: Pattern; spec: string; specs: Record<string, string> }>(`patterns/${slug}`))

export const getRulePage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(({ data: slug }) => read<{ rule: DesignRule; spec: string; used: SlimPattern[] }>(`rules/${slug}`))

export const getBlueprintPage = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(({ data: slug }) => read<{ bp: Blueprint; spec: string }>(`blueprints/${slug}`))

export const getSourceItems = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => (await read<{ pattern: SlimPattern; variant: SlimVariant }[]>(`sources/${id}`)) ?? [])

/** Each category's cover: the pattern with the most layouts, with its first variant's wireframe when it has no live example. */
export const getCategoryCovers = createServerFn({ method: 'GET' }).handler(
  async () => (await read<{ covers: Record<string, string>; thumbs: Record<string, WireNode> }>('covers')) ?? { covers: {}, thumbs: {} },
)

type BlueprintCard = Pick<Blueprint, 'slug' | 'name' | 'domain' | 'description' | 'examples' | 'entities'> & {
  screens: { name: string; layout?: WireNode }[]
}

export const getBlueprintsIndex = createServerFn({ method: 'GET' }).handler(async () => (await read<BlueprintCard[]>('blueprints-index')) ?? [])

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
    await (await assets()).ensureData('search')
    const { needsWire } = await import('#/data/live')
    const { searchAll } = await import('./search')
    const r = searchAll(input.q, { category: input.cat, sourceKind: input.kind, source: input.source, limit: input.limit })
    const hits = input.level ? r.patterns.filter((h) => h.pattern.level === input.level) : r.patterns
    return {
      patterns: hits.map((h) => ({
        pattern: slimPattern(h.pattern, []),
        variants: h.variants.map((v): SlimVariant => slimVariant(v, needsWire(h.pattern.slug, v.id))),
        matchedName: h.matchedName,
      })),
      rules: r.rules.map((x) => ({ rule: { slug: x.rule.slug, title: x.rule.title, category: x.rule.category, principle: x.rule.principle, example: x.rule.example } })),
    }
  })

/** Each collected key's pattern and variant, read from that pattern's own file. */
async function resolveKeys(keys: string[]) {
  const { parseCollectKey } = await import('./collect')
  const found = await Promise.all(
    keys.map(async (key) => {
      const { patternSlug, variantId } = parseCollectKey(key)
      const pattern = (await read<{ pattern: Pattern }>(`patterns/${patternSlug}`))?.pattern
      const variant = pattern?.variants.find((v) => v.id === variantId || v.idAliases?.includes(variantId))
      return pattern && variant ? [{ key, pattern, variant }] : []
    }),
  )
  return found.flat()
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
    // the brief names related patterns and rules, which it reads through #/data/live
    await (await assets()).ensureData('search')
    const { briefToMarkdown } = await import('./agent-spec')
    return briefToMarkdown(await resolveKeys(keys))
  })
