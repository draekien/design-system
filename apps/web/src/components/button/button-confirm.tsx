import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"

export function ButtonConfirm(): React.ReactElement {
  const [isRemoved, setIsRemoved] = React.useState(false)
  const confirm = useConfirmAction({
    question: "Remove Priya Shah?",
    onConfirm: () => setIsRemoved(true),
  })

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button variant="destructive" {...confirm}>
        Remove member
      </Button>
      <p role="status" className="text-muted-foreground">
        {isRemoved ? "Priya Shah removed from Finance" : null}
      </p>
    </div>
  )
}
