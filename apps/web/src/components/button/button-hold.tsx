import * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonHold(): React.ReactElement {
  const [isVoided, setIsVoided] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button
        behaviour="hold"
        variant="destructive"
        confirmLabel="Void invoice INV-2041?"
        onHold={() => setIsVoided(true)}
      >
        Hold to void INV-2041
      </Button>
      <p role="status" className="text-muted-foreground">
        {isVoided ? "Invoice INV-2041 voided" : null}
      </p>
    </div>
  )
}
