import { createFileRoute } from '@tanstack/react-router'
import { json, preflight, sourcesPayload } from './-shared'

export const Route = createFileRoute('/api/sources')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: () => {
        const sources = sourcesPayload()
        return json({ count: sources.length, sources })
      },
    },
  },
})
