import { createServerFn } from '@tanstack/react-start'
import type { DesignRule, WireNode } from './types'

/*
 * Card thumbnails fetch their wireframes once they near the viewport, so index pages don't ship every layout in the
 * HTML. Data modules load inside the handlers, so the client build keeps only the RPC stubs.
 */

const data = () => import('#/data')

export type RuleExample = NonNullable<DesignRule['example']>

export const getThumbLayouts = createServerFn({ method: 'POST' })
  .validator((input: { patterns?: string[]; rules?: string[] }) => input)
  .handler(async ({ data: input }) => {
    const { patternsBySlug, rules } = await data()
    const patterns: Record<string, WireNode> = {}
    for (const slug of input.patterns ?? []) {
      const layout = patternsBySlug[slug]?.variants[0]?.layout
      if (layout) patterns[slug] = layout
    }
    const wanted = new Set(input.rules ?? [])
    const ruleExamples: Record<string, RuleExample> = {}
    for (const r of rules) if (wanted.has(r.slug) && r.example) ruleExamples[r.slug] = r.example
    return { patterns, rules: ruleExamples }
  })

/** The rules index without example layouts; `hasExample` lets a card keep its thumbnail slot until the layout loads. */
export const getRuleCards = createServerFn({ method: 'GET' }).handler(async () => {
  const { rules } = await data()
  return rules.map((r) => ({ slug: r.slug, title: r.title, category: r.category, principle: r.principle, checks: r.checks, hasExample: !!r.example }))
})
