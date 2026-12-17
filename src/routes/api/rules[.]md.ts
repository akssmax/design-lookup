import { createFileRoute } from '@tanstack/react-router'
import { rulesIndexMarkdown, origin, preflight, text } from './-shared'

export const Route = createFileRoute('/api/rules.md')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(rulesIndexMarkdown(origin(request))),
    },
  },
})
