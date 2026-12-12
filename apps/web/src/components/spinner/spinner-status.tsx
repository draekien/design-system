import type * as React from "react"
import { Spinner } from "@/components/spinner.tsx"

export function SpinnerStatus(): React.ReactElement {
  return (
    <p role="status" className="flex items-center gap-related text-muted-foreground text-sm">
      <Spinner />
      Saving Quarterly access review
    </p>
  )
}
