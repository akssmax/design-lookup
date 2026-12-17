import { sources, variantsBySource } from '#/data'
import type { Source } from '#/lib/types'

export const hasLayouts = (s: Source) => variantsBySource(s.id).length > 0
export const liveSources = sources.filter(hasLayouts)
