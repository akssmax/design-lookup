import { blueprints, patterns, rules } from '../src/data'
import { buildSlimIndex } from '../src/lib/slim'

/** Loaded at build time by the `slim-index` Vite plugin; the browser gets this, never the full data. */
export const index = buildSlimIndex(patterns, rules, blueprints)
