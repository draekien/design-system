import * as React from "react"
import { ConfirmButton } from "@/components/button.tsx"

export function ButtonConfirm(): React.ReactElement {
  const [isRemoved, setIsRemoved] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <ConfirmButton
        variant="destructive"
        confirmLabel="Remove Priya Shah?"
        onConfirm={() => setIsRemoved(true)}
      >
        Remove member
      </ConfirmButton>
      <p role="status" className="text-muted-foreground">
        {isRemoved ? "Priya Shah removed from Finance" : null}
      </p>
    </div>
  )
}
