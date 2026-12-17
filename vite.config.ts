import { fileURLToPath } from 'node:url'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

/**
 * `virtual:slim-index`: names, links and search words for every pattern, rule and blueprint, built from the full data
 * at build time. The browser imports this instead of `#/data`, which stays on the server.
 */
function slimIndex(): Plugin {
  const ID = 'virtual:slim-index'
  const RESOLVED = '\0' + ID
  const entry = fileURLToPath(new URL('./scripts/slim-index.ts', import.meta.url))
  const dataDir = fileURLToPath(new URL('./src/data/', import.meta.url))
  let code: Promise<string> | undefined
  const build = async () => {
    const { module } = await runnerImport<typeof import('./scripts/slim-index')>(entry, { configFile: false, logLevel: 'silent', resolve: { tsconfigPaths: true } })
    return `export default JSON.parse(${JSON.stringify(JSON.stringify(module.index))})`
  }
  return {
    name: 'slim-index',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id === RESOLVED) return (code ??= build())
    },
    hotUpdate({ file, server }) {
      if (!file.startsWith(dataDir) || this.environment.name !== 'client') return
      code = undefined
      for (const env of Object.values(server.environments)) {
        const mod = env.moduleGraph.getModuleById(RESOLVED)
        if (mod) env.moduleGraph.invalidateModule(mod)
      }
    },
  }
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    slimIndex(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
