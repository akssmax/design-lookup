import type { Pattern } from '#/lib/types'
import { navigationPatterns } from './navigation'
import { searchFilterPatterns } from './search-filter'
import { dataDisplayPatterns } from './data-display'
import { dataDisplayReportPatterns } from './data-display-reports'
import { formsInputPatterns } from './forms-input'
import { formsEnterprisePatterns } from './forms-enterprise'
import { feedbackPatterns } from './feedback'
import { overlaysPatterns } from './overlays'
import { onboardingPatterns } from './onboarding'
import { layoutPatterns } from './layout'
import { commercePatterns } from './commerce'
import { socialPatterns } from './social'
import { aiPatterns } from './ai'
import { navigationMorePatterns } from './navigation-more'
import { recordsPatterns } from './records'
import { formsMorePatterns } from './forms-more'
import { feedbackHelpPatterns } from './feedback-help'
import { settingsAccountsPatterns } from './settings-accounts'
import { aiMorePatterns } from './ai-more'
import { workspaceToolsPatterns } from './workspace-tools'

/** Owned by the Patterns content role: one import per category file. */
export const allPatterns: Pattern[] = [
  ...navigationPatterns,
  ...navigationMorePatterns,
  ...searchFilterPatterns,
  ...dataDisplayPatterns,
  ...dataDisplayReportPatterns,
  ...recordsPatterns,
  ...formsInputPatterns,
  ...formsEnterprisePatterns,
  ...formsMorePatterns,
  ...feedbackPatterns,
  ...overlaysPatterns,
  ...feedbackHelpPatterns,
  ...onboardingPatterns,
  ...layoutPatterns,
  ...commercePatterns,
  ...settingsAccountsPatterns,
  ...socialPatterns,
  ...aiPatterns,
  ...aiMorePatterns,
  ...workspaceToolsPatterns,
]
