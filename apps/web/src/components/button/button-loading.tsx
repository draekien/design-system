import * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonLoading(): React.ReactElement {
  return (
    <div className="flex flex-col gap-section text-body">
      <PendingAction
        label="Save draft"
        pending="Saving the draft for Bluegum Health"
        done="Draft saved for Bluegum Health"
      />
      <PendingAction
        variant="ghost"
        label="Export"
        pending="Exporting the invoices for Bluegum Health"
        done="Invoices exported for Bluegum Health"
      />
    </div>
  )
}

function PendingAction({
  variant,
  label,
  pending,
  done,
}: Readonly<{
  variant?: "ghost"
  label: string
  pending: string
  done: string
}>): React.ReactElement {
  const [state, setState] = React.useState<"idle" | "pending" | "done">("idle")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleClick() {
    setState("pending")
    timer.current = window.setTimeout(() => setState("done"), 2400)
  }

  return (
    <div className="flex flex-col items-center gap-related">
      <Button variant={variant} loading={state === "pending"} onClick={handleClick}>
        {label}
      </Button>
      <p role="status" className="min-h-lh text-muted-foreground">
        {state === "pending" ? pending : null}
        {state === "done" ? done : null}
      </p>
    </div>
  )
}
