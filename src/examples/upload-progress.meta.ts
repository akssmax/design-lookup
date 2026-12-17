import { defineExamples } from './types'

export default defineExamples({
  slug: 'upload-progress',
  load: () => import('./upload-progress'),
  examples: [
    { id: 'inline-file-list', component: 'InlineFileList', title: 'Inline file list', caption: 'Attachments stack under the drop zone with their own bar, status, Cancel and Retry.', uiSdk: ['file-input', 'progress', 'button', 'tooltip'], frame: 'component' },
    { id: 'thumbnail-grid', component: 'ThumbnailGrid', title: 'Thumbnail grid', caption: 'A photo library where each tile shows its own progress, a queue of waiting files and a failed tile to retry.', uiSdk: ['file-input', 'progress', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'floating-upload-tray', component: 'FloatingUploadTray', title: 'Floating upload tray', caption: 'Uploads run in a collapsible corner tray while you keep browsing the drive.', uiSdk: ['file-input', 'progress', 'collapsible', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'carbon-file-uploader', component: 'CarbonFileUploader', title: 'File uploader', caption: 'Pattern as seen in Carbon: heading, limits and drop zone; rows go from a spinner to a check, or show an error under the name.', uiSdk: ['file-input', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'ant-picture-wall', component: 'AntPictureWall', title: 'Picture wall', caption: 'Pattern as seen in Ant Design: picture cards with an Uploading state; the add tile goes away at six photos.', uiSdk: ['file-input', 'progress', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'dropbox-replay-upload-drawer', component: 'DropboxReplayUploadDrawer', title: 'Upload drawer', caption: 'Pattern as seen in Dropbox Replay: a drawer docked to the bottom lists uploads with Cancel while running and Retry on failure.', uiSdk: ['file-input', 'progress', 'collapsible', 'button'], frame: 'desktop' },
  ],
})
