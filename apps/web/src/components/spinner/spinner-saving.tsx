import * as React from "react"
import { Spinner } from "@/components/spinner.tsx"

const buttonClass =
  "h-hit-min shrink-0 cursor-pointer rounded-sm pointer-coarse:min-h-hit-coarse px-2 font-medium text-xs ring-1 ring-border ring-inset hover:bg-foreground/7 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 aria-disabled:cursor-progress aria-disabled:hover:bg-transparent"

export function SpinnerSaving(): React.ReactElement {
  const [state, setState] = React.useState<"idle" | "saving" | "saved">("idle")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSave() {
    if (state === "saving") {
      return
    }
    setState("saving")
    timer.current = window.setTimeout(() => setState("saved"), 1500)
  }

  return (
    <div className="flex items-center gap-related text-sm">
      <button
        type="button"
        className={buttonClass}
        aria-disabled={state === "saving"}
        onClick={handleSave}
      >
        Save review
      </button>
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
