import { blueprints, patterns, rules } from '../src/data'
import { examplesForPattern, variantExampleKey } from '../src/examples/registry'
import { dataFiles } from '../src/lib/data-files'

/**
 * Loaded at build time (and in dev) by the `data-assets` Vite plugin: the JSON files under /data/ that the Worker
 * reads through its ASSETS binding. `slim` is also bundled into the browser as `virtual:slim-index`.
 */
export function files() {
  return dataFiles({ patterns, rules, blueprints }, (p, v) => v.example === null || (!variantExampleKey(p, v) && !examplesForPattern(p.slug)[0]))
}
