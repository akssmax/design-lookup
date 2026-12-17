import type { ComponentType } from 'react'
import type { LiveExample } from '#/lib/types'

export type ExampleDef<M> = Omit<LiveExample, 'key'> & {
  /** "<id>" part of the key "<pattern-slug>/<id>": a kebab variation name or a variant id */
  id: string
  /** named export of the pattern's example file */
  component: keyof M & string
  /** `data-part` name of the thing the pattern is about; card thumbnails zoom onto it */
  subject?: string
  /** horizontal band of the subject, as fractions of the 1100px native width, so the preview can crop to it */
  focus?: { x: number; w: number }
  /** named states the component accepts through its `state` prop, first is the default */
  states?: string[]
}

export interface ExampleGroup<M = Record<string, ComponentType>> {
  slug: string
  load: () => Promise<M>
  examples: ExampleDef<M>[]
}

/** Typed helper for `<slug>.meta.ts` files: `component` must be an export of the loaded module. */
export function defineExamples<M extends Record<string, unknown>>(group: ExampleGroup<M>): ExampleGroup<M> {
  return group
}

export const toKebab = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
