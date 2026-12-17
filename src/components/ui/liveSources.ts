import { sources } from '#/data/sources'
import { sourceCount } from '#/data/slim'
import type { Source } from '#/lib/types'

export const hasLayouts = (s: Source) => sourceCount(s.id) > 0
export const liveSources = sources.filter(hasLayouts)
