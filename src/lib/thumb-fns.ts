import { createServerFn } from '@tanstack/react-start'
import type { DesignRule, WireNode } from './types'

/*
 * Card thumbnails fetch their wireframes once they near the viewport, so index pages don't ship every layout in the
 * HTML. The layouts are a JSON asset built by src/lib/data-files.ts and read through src/data/assets.ts; modules load
 * inside the handlers, so the client build keeps only the RPC stubs.
 */

const read = async <T,>(name: string) => (await import('#/data/assets')).readData<T>(name)

export type RuleExample = NonNullable<DesignRule['example']>

export const getThumbLayouts = createServerFn({ method: 'POST' })
  .validator((input: { patterns?: string[]; rules?: string[] }) => input)
  .handler(async ({ data: input }) => {
    const all = await read<{ patterns: Record<string, WireNode>; rules: Record<string, RuleExample> }>('thumb-layouts')
    const pick = <T,>(from: Record<string, T> | undefined, keys: string[] = []) =>
      Object.fromEntries(keys.flatMap((k) => (from && Object.hasOwn(from, k) ? [[k, from[k]]] : []))) as Record<string, T>
    return { patterns: pick(all?.patterns, input.patterns), rules: pick(all?.rules, input.rules) }
  })

/** The rules index without example layouts; `hasExample` lets a card keep its thumbnail slot until the layout loads. */
export const getRuleCards = createServerFn({ method: 'GET' }).handler(
  async () =>
    (await read<(Pick<DesignRule, 'slug' | 'title' | 'category' | 'principle' | 'checks'> & { hasExample: boolean })[]>('rule-cards')) ?? [],
)
