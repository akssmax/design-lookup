import { createFileRoute } from '@tanstack/react-router'
import { AgentsGuide } from '#/components/agent/AgentsGuide'

export const Route = createFileRoute('/agents')({
  head: () => ({ meta: [{ title: 'For agents · Design Lookup' }] }),
  component: AgentsGuide,
})
