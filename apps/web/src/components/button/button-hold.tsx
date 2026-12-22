import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"

export function ButtonHold(): React.ReactElement {
  const [isVoided, setIsVoided] = React.useState(false)
  const hold = useHoldAction({
    question: "Void invoice INV-2041?",
    onHold: () => setIsVoided(true),
  })

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button variant="destructive" {...hold}>
        Hold to void INV-2041
      </Button>
      <p role="status" className="text-muted-foreground">
        {isVoided ? "Invoice INV-2041 voided" : null}
      </p>
    </div>
  )
}
