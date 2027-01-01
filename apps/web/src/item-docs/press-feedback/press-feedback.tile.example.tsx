import type * as React from "react"
import { pressFeedback } from "@/lib/press-feedback.ts"

export function PressFeedbackTile(): React.ReactElement {
  return (
    <button
      type="button"
      className="relative isolate flex h-20 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border border-control-border outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
      {...pressFeedback}
    >
      <span data-slot="press-layer" aria-hidden="true" />
      <span className="font-medium text-sm">March</span>
      <span className="text-muted-foreground text-xs">14 invoices</span>
    </button>
  )
}
