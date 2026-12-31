import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"

export function UseConfirmActionLeave(): React.ReactElement {
  const [hasLeft, setHasLeft] = React.useState(false)
  const confirm = useConfirmAction({
    verb: "leave",
    question: "Leave Finance?",
    onConfirm: () => setHasLeft(true),
  })

  return (
    <div className="flex flex-col items-center gap-related text-body">
      <Button variant="outline" disabled={hasLeft} focusableWhenDisabled {...confirm}>
        Leave Finance
      </Button>
      <p role="status" className="min-h-lh text-muted-foreground">
        {hasLeft ? "You left Finance" : null}
      </p>
    </div>
  )
}
