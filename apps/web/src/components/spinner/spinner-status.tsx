import type * as React from "react"
import { Spinner } from "@/components/spinner.tsx"

export function SpinnerStatus({ loading = true }: { loading?: boolean }): React.ReactElement {
  return (
    <p role="status" className="flex items-center gap-related text-muted-foreground text-sm">
      {loading ? (
        <>
          <Spinner />
          Saving Quarterly access review
        </>
      ) : null}
    </p>
  )
}
