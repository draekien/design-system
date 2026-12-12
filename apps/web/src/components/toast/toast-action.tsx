import type * as React from "react"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"

const buttonClass =
  "h-hit-min cursor-pointer rounded-sm px-2 font-medium text-xs ring-1 ring-border ring-inset hover:bg-foreground/7 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"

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
        onClick: () => manager.close(id),
      },
    })
  }
  return (
    <button type="button" className={buttonClass} onClick={handleFail}>
      Fail a save
    </button>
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
