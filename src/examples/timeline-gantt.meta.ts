import { defineExamples } from './types'

export default defineExamples({
  slug: 'timeline-gantt',
  load: () => import('./timeline-gantt'),
  examples: [
    { id: 'roadmap-timeline', component: 'RoadmapTimeline', title: 'Roadmap timeline', caption: 'Projects as rounded bars over months or quarters, with progress, target flags, milestones and a today line.', uiSdk: ['segmented-control', 'popover'], frame: 'desktop' },
    { id: 'full-gantt-chart', component: 'FullGanttChart', title: 'Full Gantt chart', caption: 'A collapsible task list joined to bars with progress, finish-to-start arrows, milestones and a day or week zoom.', uiSdk: ['segmented-control', 'popover', 'button'], frame: 'desktop' },
    { id: 'grouped-swimlane-timeline', component: 'GroupedSwimlaneTimeline', title: 'Grouped swimlane timeline', caption: 'One lane per team; overlapping work stacks inside its lane so parallel load is easy to spot.', uiSdk: ['segmented-control', 'popover'], frame: 'desktop' },
    { id: 'monday-gantt', component: 'MondayGantt', title: 'Gantt with baseline', caption: 'Pattern as seen in monday.com: grouped items with a saved baseline under each bar, so slips show as an offset.', uiSdk: ['segmented-control', 'popover', 'button'], frame: 'desktop' },
    { id: 'jira-timeline', component: 'JiraTimeline', title: 'Epic timeline', caption: 'Pattern as seen in Jira: epics expand into child issues, each epic carries a progress strip, and sprints run along the scale.', uiSdk: ['segmented-control', 'popover', 'button'], frame: 'desktop' },
    { id: 'fiori-gantt', component: 'FioriGantt', title: 'Gantt with tree table', caption: 'Pattern as seen in SAP Fiori: a tree table of operations with duration, dates and status shares rows with the chart, plus baselines and a crew-load strip.', uiSdk: ['segmented-control', 'popover', 'button'], frame: 'desktop' },
  ],
})
