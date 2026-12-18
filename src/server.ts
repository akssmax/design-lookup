import { createServerEntry, createStartHandler, defaultStreamHandler } from '@tanstack/react-start/server'
import { ensureData, ensureSlim } from '#/data/assets'

const handler = createStartHandler(defaultStreamHandler)

// The agent API, MCP and llms routes read the whole library through #/data/live
const FULL = /^\/(api\/|mcp\b|llms)/

/** The default entry, after loading the data the request reads synchronously (see src/data/assets.ts). */
export default createServerEntry({
  async fetch(request, opts) {
    await ensureSlim()
    if (FULL.test(new URL(request.url).pathname)) await ensureData('full')
    return handler(request, opts)
  },
})
