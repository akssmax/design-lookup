import { createFileRoute } from '@tanstack/react-router'
import { blueprints, blueprintSummary, json, origin, preflight } from './-shared'

export const Route = createFileRoute('/api/blueprints/')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => {
        const base = origin(request)
        return json({ count: blueprints.length, blueprints: blueprints.map((b) => blueprintSummary(b, base)) })
      },
    },
  },
})
