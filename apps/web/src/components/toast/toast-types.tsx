import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"

const toasts = [
  {
    type: "info",
    title: "Export started",
    description: "You'll get an email when the CSV is ready.",
  },
  { type: "success", title: "Reminder sent for 3 invoices" },
  {
    type: "warning",
    title: "2 records weren't moved",
    description: "They're locked by Mira Okafor.",
  },
  {
    type: "error",
    title: "Couldn't archive REC-104",
    description: "The connection dropped.",
    timeout: 0,
    actionProps: { children: "Try again" },
  },
] as const

function AddButtons(): React.ReactElement {
  const manager = useToastManager()
  return (
    <div className="flex flex-wrap gap-related pointer-coarse:gap-hit-coarse-gap">
      {toasts.map((toast) => (
        <Button key={toast.type} variant="outline" size="sm" onClick={() => manager.add(toast)}>
          Show {toast.type}
        </Button>
      ))}
    </div>
  )
}

export function ToastTypes(): React.ReactElement {
  return (
    <ToastProvider>
      <AddButtons />
      <Toast aria-label="Toast specimen notifications" />
    </ToastProvider>
  )
}
