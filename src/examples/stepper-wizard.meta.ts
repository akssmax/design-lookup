import { defineExamples } from './types'

export default defineExamples({
  slug: 'stepper-wizard',
  load: () => import('./stepper-wizard'),
  examples: [
    { id: 'horizontal-stepper', component: 'HorizontalStepper', title: 'Horizontal stepper', caption: 'Four short steps across the top of a new-project flow; finished steps are clickable and the last one reviews every answer.', uiSdk: ['field', 'input', 'radio', 'select', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'vertical-stepper', component: 'VerticalStepper', title: 'Vertical stepper', caption: 'A side column of steps with short descriptions; the optional import step can be skipped.', uiSdk: ['field', 'input', 'radio', 'select', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'one-question-per-page', component: 'OneQuestionPerPage', title: 'One question per page', caption: 'One question at a time with a thin progress bar, a Back link and Continue, ending on a summary.', uiSdk: ['radio', 'progress', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'section-by-section-walkthrough', component: 'SectionBySectionWalkthrough', title: 'Section-by-section walkthrough', caption: 'Finished sections of a purchase order fold into one-line summaries with Edit; a review ends the page.', uiSdk: ['field', 'input', 'select', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'ant-steps', component: 'AntSteps', title: 'Steps with error status', caption: 'Pattern as seen in Ant Design: numbered steps with descriptions, an error on the failed step, and a vertical layout in narrow frames.', uiSdk: ['field', 'input', 'select', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'atlassian-progress-tracker', component: 'AtlassianProgressTracker', title: 'Progress tracker', caption: 'Pattern as seen in Atlassian: a dotted track of one-word steps; visited steps are links and unvisited ones fade.', uiSdk: ['radio', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'carbon-progress-indicator', component: 'CarbonProgressIndicator', title: 'Vertical progress indicator', caption: 'Pattern as seen in Carbon: verb-and-noun steps with an invalid step flagged in the indicator and an optional one labelled.', uiSdk: ['field', 'input', 'radio', 'select', 'button'], frame: 'desktop', subject: 'Step indicator' },
    { id: 'govuk-question-pages', component: 'GovukQuestionPages', title: 'Question pages', caption: 'Pattern as seen in GOV.UK: the question is the page heading, with a Back link and Continue, then a check-answers page.', uiSdk: ['field', 'input', 'radio', 'button'], frame: 'mobile' },
    { id: 'fiori-wizard', component: 'FioriWizard', title: 'Wizard floorplan', caption: 'Pattern as seen in SAP Fiori: sections appear one below another under a numbered progress bar; Review opens a read-only summary with Edit.', uiSdk: ['field', 'input', 'select', 'progress', 'button'], frame: 'desktop', subject: 'Step indicator' },
  ],
})
