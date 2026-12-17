import { createFileRoute } from '@tanstack/react-router'
import { llmsFull, origin, preflight, text } from './api/-shared'

export const Route = createFileRoute('/llms-full.txt')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(llmsFull(origin(request)), 'plain'),
    },
  },
})
