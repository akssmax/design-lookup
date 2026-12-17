import { createFileRoute } from '@tanstack/react-router'
import { json, origin, preflight, rules, ruleSummary } from './-shared'

export const Route = createFileRoute('/api/rules/')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => {
        const base = origin(request)
        return json({ count: rules.length, rules: rules.map((r) => ruleSummary(r, base)) })
      },
    },
  },
})
