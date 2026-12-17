import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'
import type { LiveExample, Pattern, PatternVariant } from '#/lib/types'
import { toKebab } from './types'
import type { ExampleGroup } from './types'

export interface LiveExampleEntry extends LiveExample {
  pattern: string
  id: string
  /** `data-part` name the card thumbnail zooms onto */
  subject?: string
  /** horizontal band of the 1100px canvas to crop to when there is no subject part */
  focus?: { x: number; w: number }
  /** lazily loaded: each pattern's examples are one chunk, fetched on first render */
  Component: LazyExoticComponent<ComponentType>
}

const groups = import.meta.glob<{ default: ExampleGroup<Record<string, unknown>> }>('./*.meta.ts', { eager: true })

function build(): Record<string, LiveExampleEntry> {
  const out: Record<string, LiveExampleEntry> = {}
  for (const mod of Object.values(groups)) {
    const g = mod.default
    let loaded: Promise<Record<string, unknown>> | undefined
    const load = () => (loaded ??= g.load())
    for (const def of g.examples) {
      const key = `${g.slug}/${def.id}`
      const { component, ...meta } = def
      out[key] = {
        ...meta,
        key,
        pattern: g.slug,
        Component: lazy(() => load().then((m) => ({ default: m[component] as ComponentType }))),
      }
    }
  }
  return out
}

/** Every live example, keyed "<pattern-slug>/<id>". */
export const liveExamples: Record<string, LiveExampleEntry> = build()

export function getLiveExample(key: string | undefined | null): LiveExampleEntry | undefined {
  return key ? liveExamples[key] : undefined
}

/** Key for a variation archetype: its `example`, else "<slug>/<kebab name>" when that exists. */
export function variationExampleKey(pattern: Pick<Pattern, 'slug'> & { variations: Pick<Pattern['variations'][number], 'name' | 'example'>[] }, variationName: string): string | undefined {
  const v = pattern.variations.find((x) => x.name === variationName)
  if (v?.example && liveExamples[v.example]) return v.example
  const guess = `${pattern.slug}/${toKebab(variationName)}`
  return liveExamples[guess] ? guess : undefined
}

/** Key for a variant: its own `example`, then "<slug>/<variant-id>", then its variation's example. */
export function variantExampleKey(pattern: Parameters<typeof variationExampleKey>[0], variant: Pick<PatternVariant, 'id' | 'example' | 'variation'>): string | undefined {
  if (variant.example === null) return undefined
  if (variant.example && liveExamples[variant.example]) return variant.example
  const own = `${pattern.slug}/${variant.id}`
  if (liveExamples[own]) return own
  return variationExampleKey(pattern, variant.variation)
}

export function examplesForPattern(slug: string): LiveExampleEntry[] {
  return Object.values(liveExamples).filter((e) => e.pattern === slug)
}

