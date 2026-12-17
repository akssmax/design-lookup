import { defineExamples } from './types'

const OPEN = ['Open', 'Closed']

export default defineExamples({
  slug: 'modal-dialog',
  load: () => import('./modal-dialog'),
  examples: [
    // Variations: neutral skin
    { id: 'form-dialog', component: 'FormDialog', title: 'Form dialog', caption: 'New project opens a short form over the list; Create project adds it and closes, Escape or Cancel changes nothing.', uiSdk: ['dialog', 'field', 'input', 'select', 'textarea'], frame: 'desktop', subject: 'Dialog', states: OPEN },
    { id: 'large-create-modal', component: 'LargeCreateModal', title: 'Large create modal', caption: 'C opens a wide issue form: title first, properties as chips; closing keeps a draft and Create more keeps it open.', uiSdk: ['dialog', 'select', 'switch'], frame: 'desktop', subject: 'Dialog', states: OPEN },
    { id: 'full-screen-dialog', component: 'FullScreenDialog', title: 'Full-screen dialog', caption: 'On a phone the new event takes the whole screen, with close on the left and Save in the top bar.', uiSdk: ['dialog', 'field', 'input', 'switch'], frame: 'mobile', states: OPEN },
    // Variants: system skins
    { id: 'carbon-form-modal', component: 'CarbonFormModal', title: 'Transactional modal', caption: 'Pattern as seen in Carbon: a label over the title, full-width fields and two full-bleed footer buttons.', uiSdk: ['dialog', 'field', 'input', 'select'], frame: 'desktop', subject: 'Dialog', states: OPEN },
    { id: 'atlassian-modal-dialog', component: 'AtlassianModalDialog', title: 'Modal dialog', caption: 'Pattern as seen in Atlassian: completing a sprint asks where open work goes; focus starts on the close button.', uiSdk: ['dialog', 'select'], frame: 'desktop', subject: 'Dialog', states: OPEN },
    { id: 'linear-create-issue', component: 'LinearCreateIssue', title: 'Create issue', caption: 'Pattern as seen in Linear: C opens New issue anywhere, Escape keeps a draft, and Create more stays open for the next one.', uiSdk: ['dialog', 'select', 'switch'], frame: 'desktop', subject: 'Dialog', states: OPEN },
    { id: 'material-full-screen-dialog', component: 'MaterialFullScreenDialog', title: 'Full-screen dialog', caption: 'Pattern as seen in Material 3: close and Save in the top bar; closing after an edit asks whether to discard.', uiSdk: ['dialog', 'alert-dialog', 'field', 'input', 'switch'], frame: 'mobile', states: OPEN },
    { id: 'shadcn-dialog', component: 'ShadcnDialog', title: 'Dialog with sticky footer', caption: 'Pattern as seen in shadcn/ui: title, one-line description and close; the form scrolls while the footer stays put.', uiSdk: ['dialog', 'field', 'input', 'textarea'], frame: 'component', subject: 'Dialog', states: OPEN },
  ],
})
