import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"

export function UseHoldActionDiscard(): React.ReactElement {
  const [isDiscarded, setIsDiscarded] = React.useState(false)
  const hold = useHoldAction({
    verb: "discard",
    question: "Discard draft INV-2045?",
    onHold: () => setIsDiscarded(true),
  })

  return (
    <div className="flex flex-col items-center gap-related text-body">
      <Button variant="destructive" disabled={isDiscarded} focusableWhenDisabled {...hold}>
        Discard INV-2045
      </Button>
      <p role="status" className="min-h-lh text-muted-foreground">
        {isDiscarded ? "Draft INV-2045 discarded" : null}
      </p>
    </div>
  )
}
