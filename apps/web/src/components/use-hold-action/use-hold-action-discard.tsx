import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"

export function UseHoldActionDiscard(): React.ReactElement {
  const [isDiscarded, setIsDiscarded] = React.useState(false)
  const hold = useHoldAction({
    question: "Discard draft INV-2045?",
    onHold: () => setIsDiscarded(true),
  })

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button variant="destructive" {...hold}>
        Hold to discard INV-2045
      </Button>
      <p role="status" className="text-muted-foreground">
        {isDiscarded ? "Draft INV-2045 discarded" : null}
      </p>
    </div>
  )
}
