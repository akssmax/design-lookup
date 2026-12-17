import { createFileRoute } from '@tanstack/react-router'
import { patternsIndexMarkdown, origin, preflight, text } from './-shared'

export const Route = createFileRoute('/api/patterns.md')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(patternsIndexMarkdown(origin(request))),
    },
  },
})
