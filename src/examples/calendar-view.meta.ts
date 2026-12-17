import { defineExamples } from './types'

export default defineExamples({
  slug: 'calendar-view',
  load: () => import('./calendar-view'),
  examples: [
    { id: 'month-grid', component: 'MonthGrid', title: 'Month grid', caption: 'A month of day boxes with event chips and “+N more”; picking a day lists it beside the grid.', uiSdk: ['calendar', 'segmented-control', 'button'], frame: 'desktop', subject: 'Day grid' },
    { id: 'week-time-grid', component: 'WeekTimeGrid', title: 'Week time grid', caption: 'Work days as columns and hours as rows; blocks are sized by duration and open details.', uiSdk: ['popover', 'segmented-control', 'tooltip'], frame: 'desktop', subject: 'Day grid' },
    { id: 'resource-planning-calendar', component: 'ResourcePlanningCalendar', title: 'Resource planning calendar', caption: 'People as rows and work days as columns, with bookings as bars and a capacity meter per person.', uiSdk: ['meter', 'tooltip', 'segmented-control'], frame: 'desktop', subject: 'Day grid' },
    { id: 'ant-calendar', component: 'AntCalendar', title: 'Full-panel calendar', caption: 'Pattern as seen in Ant Design: year and month selects with a Month / Year switch, and small event lists in each cell.', uiSdk: ['calendar', 'segmented-control'], frame: 'desktop', subject: 'Day grid' },
    { id: 'asana-calendar', component: 'AsanaCalendar', title: 'Task calendar', caption: 'Pattern as seen in Asana: multi-day tasks stretch across days, and a day opens its full task list.', uiSdk: ['calendar', 'dialog', 'checkbox'], frame: 'desktop', subject: 'Day grid' },
    { id: 'fiori-planning-calendar', component: 'FioriPlanningCalendar', title: 'Planning calendar', caption: 'Pattern as seen in SAP Fiori: people with a utilization bar, appointments in their rows, an Hours / Days switch and a legend.', uiSdk: ['meter', 'tooltip', 'segmented-control'], frame: 'desktop', subject: 'Day grid' },
  ],
})
