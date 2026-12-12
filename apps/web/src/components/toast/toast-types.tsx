import type * as React from "react"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"

const buttonClass =
  "h-hit-min cursor-pointer rounded-sm px-2 font-medium text-xs ring-1 ring-border ring-inset hover:bg-foreground/7 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"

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
    <div className="flex flex-wrap gap-related">
      {toasts.map((toast) => (
        <button
          key={toast.type}
          type="button"
          className={buttonClass}
          onClick={() => manager.add(toast)}
        >
          Show {toast.type}
        </button>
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
