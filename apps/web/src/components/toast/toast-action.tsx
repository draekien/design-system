import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"

function FailedSave(): React.ReactElement {
  const manager = useToastManager()
  function handleFail() {
    const id = manager.add({
      type: "error",
      title: "Couldn't turn on emails when someone comments",
      description: "The connection dropped.",
      timeout: 0,
      actionProps: {
        children: "Try again",
        onClick: () => {
          manager.close(id)
          manager.add({ type: "success", title: "Turned on emails when someone comments" })
        },
      },
    })
  }
  return (
    <Button variant="outline" size="sm" onClick={handleFail}>
      Fail a save
    </Button>
  )
}

export function ToastAction(): React.ReactElement {
  return (
    <ToastProvider>
      <FailedSave />
      <Toast position="bottom-start" aria-label="Action example notifications" />
    </ToastProvider>
  )
}
