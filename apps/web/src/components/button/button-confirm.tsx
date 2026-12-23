import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"

export function ButtonConfirm(): React.ReactElement {
  const [isRemoved, setIsRemoved] = React.useState(false)
  const confirm = useConfirmAction({
    verb: "remove",
    question: "Remove Priya Shah?",
    onConfirm: () => setIsRemoved(true),
  })

  return (
    <div className="flex flex-col items-center gap-related text-body">
      <Button variant="destructive" disabled={isRemoved} focusableWhenDisabled {...confirm}>
        Remove Priya Shah
      </Button>
      <p role="status" className="min-h-lh text-muted-foreground">
        {isRemoved ? "Priya Shah removed from Finance" : null}
      </p>
    </div>
  )
}
