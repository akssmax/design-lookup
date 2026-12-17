import { defineExamples } from './types'

export default defineExamples({
  slug: 'agent-gallery',
  load: () => import('./agent-gallery/salesforce-agent-templates'),
  examples: [
    {
      id: 'salesforce-agent-templates',
      component: 'SalesforceAgentTemplates',
      title: 'New agent in the agent builder',
      caption:
        'Pattern as seen in Salesforce Agentforce: New Agent on the Agents tab starts from a template card; the template pre-fills removable subagents, and a preview with sample data comes before Activate.',
      uiSdk: ['button', 'field', 'input', 'textarea'],
      frame: 'desktop',
      subject: 'Template card',
    },
  ],
})
