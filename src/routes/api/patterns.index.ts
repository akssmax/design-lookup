import { createFileRoute } from '@tanstack/react-router'
import { json, origin, patterns, patternSummary, preflight } from './-shared'

export const Route = createFileRoute('/api/patterns/')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => {
        const base = origin(request)
        return json({ count: patterns.length, patterns: patterns.map((p) => patternSummary(p, base)) })
      },
    },
  },
})
