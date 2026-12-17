import type { Blueprint } from '#/lib/types'
import { workManagement } from './work-management'
import { issueTracker } from './issue-tracker'
import { crm } from './crm'
import { erpProcurement } from './erp-procurement'
import { analyticsDashboard } from './analytics-dashboard'
import { helpdesk } from './helpdesk'

/** Owned by the Blueprints role: one file per blueprint. */
export const allBlueprints: Blueprint[] = [workManagement, issueTracker, crm, erpProcurement, analyticsDashboard, helpdesk]
