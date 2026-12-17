import { defineExamples } from './types'

export default defineExamples({
  slug: 'permissions-matrix',
  load: () => import('./permissions-matrix/clickup-custom-roles'),
  examples: [
    {
      id: 'clickup-custom-roles',
      component: 'ClickupCustomRoles',
      title: 'Custom role permissions',
      caption:
        'Pattern as seen in ClickUp: one column per role and one row per permission under headings, with search; a custom role starts from Admin, Member or Guest and marks what it still inherits.',
      uiSdk: ['switch', 'menu', 'input'],
      frame: 'desktop',
      subject: 'Role columns',
    },
  ],
})
