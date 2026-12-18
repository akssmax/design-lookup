import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

/**
 * The library's data as static JSON, so none of it is bundled into the Worker (which has a size limit).
 * - The client build emits every file from `scripts/data-assets.ts` as `/data/<name>.json`; the Worker reads them
 *   through the ASSETS binding (`src/data/assets.ts`). In dev, a middleware serves the same files, and the dev
 *   ASSETS binding reaches it.
 * - `virtual:slim-index` (names, links and search words) is bundled into the browser. On the server it is empty: the
 *   server entry fills it from `/data/slim.json`.
 */
function dataAssets(): Plugin {
  const ID = 'virtual:slim-index'
  const RESOLVED = '\0' + ID
  const entry = fileURLToPath(new URL('./scripts/data-assets.ts', import.meta.url))
  const watched = ['./src/data/', './src/lib/', './src/examples/'].map((d) => fileURLToPath(new URL(d, import.meta.url)))
  let files: Promise<Record<string, unknown>> | undefined
  const load = () =>
    (files ??= runnerImport<typeof import('./scripts/data-assets')>(entry, { configFile: false, logLevel: 'silent', resolve: { tsconfigPaths: true } }).then(
      ({ module }) => module.files(),
    ))
  return {
    name: 'data-assets',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    async load(id) {
      if (id !== RESOLVED) return
      if (this.environment.name !== 'client') return 'export default { patterns: [], rules: [], blueprints: [], sourceCounts: {} }'
      return `export default JSON.parse(${JSON.stringify(JSON.stringify((await load()).slim))})`
    },
    async generateBundle() {
      if (this.environment.name !== 'client') return
      for (const [name, value] of Object.entries(await load())) this.emitFile({ type: 'asset', fileName: `data/${name}.json`, source: JSON.stringify(value) })
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url?.match(/^\/data\/([\w/-]+)\.json(?:\?|$)/)?.[1]
        if (!name) return next()
        load().then((all) => {
          if (!(name in all)) {
            res.statusCode = 404
            return res.end()
          }
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify(all[name]))
        }, next)
      })
    },
    hotUpdate({ file, server }) {
      if (this.environment.name !== 'client' || !watched.some((d) => file.startsWith(d))) return
      files = undefined
      const mod = server.environments.client.moduleGraph.getModuleById(RESOLVED)
      if (mod) server.environments.client.moduleGraph.invalidateModule(mod)
    },
  }
}

/**
 * Live examples render only in the browser. On the server every example loader in `src/examples/*.meta.ts` resolves to
 * a stub holding only the module's path (`{ __source }`), so no example component code is bundled into the Worker (it would push it past the size limit).
 * The registry's metadata (titles, frames, parts) still loads on the server; the views show a placeholder until hydration.
 */
function clientOnlyExamples(): Plugin {
  const META = /\/src\/examples\/[^/]+\.meta\.ts$/
  return {
    name: 'client-only-examples',
    enforce: 'pre',
    applyToEnvironment: (env) => env.name !== 'client',
    transform(code, id) {
      if (!META.test(id.split('?')[0])) return
      // the module path stays readable (`__source`), so the code API can find an example's file without importing it
      return { code: code.replace(/\bimport\(\s*((['"])[^'"]+\2)\s*\)/g, 'Promise.resolve({ __source: $1 })'), map: null }
    },
  }
}

/**
 * Example source text for the code API (`src/routes/api/-code.ts`). The client build writes it as static assets,
 * `/example-src/<group>.json` (path → text); the Worker reads it through the ASSETS binding, so the text is not
 * bundled into the Worker. `virtual:example-sources` lists the paths (as "/src/examples/…") for both environments.
 */
/** "data-table/rows.ts" and "data-table.tsx" → "data-table"; keep in step with `groupOf` in src/routes/api/-code.ts */
const exampleSourceGroup = (file: string) => file.split('/')[0].replace(/\.(tsx?|css)$/, '')

function exampleSources(): Plugin {
  const ID = 'virtual:example-sources'
  const RESOLVED = '\0' + ID
  const root = fileURLToPath(new URL('./src/examples/', import.meta.url))
  const list = () =>
    globSync('**/*.{ts,tsx,css}', { cwd: root })
      .filter((f) => !f.endsWith('.meta.ts') && !f.startsWith('_preview/'))
      .sort()
  return {
    name: 'example-sources',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id === RESOLVED) return `export default ${JSON.stringify(list().map((f) => `/src/examples/${f}`))}`
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      // one JSON per group (a pattern's file and folder, _kit, components, skins…): a code request then makes a few
      // asset fetches, not one per file, and stays under the Worker's subrequest limit
      const groups = new Map<string, Record<string, string>>()
      for (const f of list()) {
        const g = exampleSourceGroup(f)
        ;(groups.get(g) ?? groups.set(g, {}).get(g)!)[`/src/examples/${f}`] = readFileSync(root + f, 'utf8')
      }
      for (const [g, files] of groups) this.emitFile({ type: 'asset', fileName: `example-src/${g}.json`, source: JSON.stringify(files) })
    },
  }
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    dataAssets(),
    clientOnlyExamples(),
    exampleSources(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
