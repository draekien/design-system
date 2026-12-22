import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"

export function UseConfirmActionLeave(): React.ReactElement {
  const [hasLeft, setHasLeft] = React.useState(false)
  const confirm = useConfirmAction({
    question: "Leave Finance?",
    onConfirm: () => setHasLeft(true),
  })

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button variant="outline" {...confirm}>
        Leave team
      </Button>
      <p role="status" className="text-muted-foreground">
        {hasLeft ? "You left Finance" : null}
      </p>
    </div>
  )
}
