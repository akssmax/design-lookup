import { Toast, ToastDescription, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast'

export const toast = createToaster()

export function Toaster() {
  return (
    <ToastRegion toaster={toast} side="bottom" align="center" maxVisible={3}>
      {() => (
        <Toast>
          <div className="flex min-w-0 flex-col">
            <ToastTitle />
            <ToastDescription />
          </div>
        </Toast>
      )}
    </ToastRegion>
  )
}
