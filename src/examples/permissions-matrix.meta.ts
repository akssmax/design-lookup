import { defineExamples } from './types'

export default defineExamples({
  slug: 'permissions-matrix',
  load: () => import('./permissions-matrix'),
  examples: [
    { id: 'permission-table', component: 'PermissionTable', title: 'Permission table', caption: 'Permissions as rows and a column per role; the custom role marks what it inherits, and a save bar appears after a change.', uiSdk: ['checkbox', 'input', 'button'], frame: 'desktop' },
    { id: 'member-role-list', component: 'MemberRoleList', title: 'Member role list', caption: 'Invite with a role on one row; every member has one role select, with pending invitations listed apart.', uiSdk: ['field', 'input', 'select', 'button'], frame: 'desktop', subject: 'Member list' },
    { id: 'share-dialog', component: 'ShareDialog', title: 'Share dialog', caption: 'Invite people with a role, see who has access and why, and set who the link reaches.', uiSdk: ['dialog', 'field', 'input', 'select', 'button'], frame: 'desktop', subject: 'Member list' },
    { id: 'layered-permission-sets', component: 'LayeredPermissionSets', title: 'Layered permission sets', caption: 'A base profile plus switchable permission sets; the grid shows the sum and where each right comes from.', uiSdk: ['switch', 'button'], frame: 'desktop', subject: 'Resource scope' },
    { id: 'github-repo-roles', component: 'GithubRepoRoles', title: 'Repository roles', caption: 'Pattern as seen in GitHub: the organisation base role sits above a list of teams and people, each with one role from Read to Admin.', uiSdk: ['select', 'button'], frame: 'desktop', subject: 'Member list' },
  ],
})
