import * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonLoading(): React.ReactElement {
  const [state, setState] = React.useState<"idle" | "saving" | "saved">("idle")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSave() {
    setState("saving")
    timer.current = window.setTimeout(() => setState("saved"), 2400)
  }

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button loading={state === "saving"} onClick={handleSave}>
        Save draft
      </Button>
      <p role="status" className="text-muted-foreground">
        {state === "saving" ? "Saving the draft for Bluegum Health" : null}
        {state === "saved" ? "Draft saved for Bluegum Health" : null}
      </p>
    </div>
  )
}
