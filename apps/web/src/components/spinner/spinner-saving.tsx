import * as React from "react"
import { Button } from "@/components/button.tsx"
import { Spinner } from "@/components/spinner.tsx"

export function SpinnerSaving(): React.ReactElement {
  const [state, setState] = React.useState<"idle" | "saving" | "saved">("idle")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSave() {
    setState("saving")
    timer.current = window.setTimeout(() => setState("saved"), 1500)
  }

  return (
    <div className="flex items-center gap-related text-sm">
      <Button variant="outline" size="sm" loading={state === "saving"} onClick={handleSave}>
        Save review
      </Button>
      <p role="status" className="flex items-center gap-related text-muted-foreground">
        {state === "saving" ? (
          <>
            <Spinner />
            Saving Quarterly access review
          </>
        ) : null}
        {state === "saved" ? "Quarterly access review saved" : null}
      </p>
    </div>
  )
}
