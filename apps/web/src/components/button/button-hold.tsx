import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"

export function ButtonHold(): React.ReactElement {
  const [isDeleted, setIsDeleted] = React.useState(false)
  const hold = useHoldAction({
    verb: "delete",
    question: "Delete draft INV-2039?",
    onHold: () => setIsDeleted(true),
  })

  return (
    <div className="flex flex-col items-center gap-related text-body">
      <Button variant="destructive" disabled={isDeleted} focusableWhenDisabled {...hold}>
        Delete INV-2039
      </Button>
      <p role="status" className="min-h-lh text-muted-foreground">
        {isDeleted ? "Draft INV-2039 deleted" : null}
      </p>
    </div>
  )
}
