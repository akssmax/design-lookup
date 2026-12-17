import { createFileRoute } from '@tanstack/react-router'
import { llmsIndex, origin, preflight, text } from './api/-shared'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(llmsIndex(origin(request)), 'plain'),
    },
  },
})
