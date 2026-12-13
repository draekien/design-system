import * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonLoading(): React.ReactElement {
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSend() {
    setState("sending")
    timer.current = window.setTimeout(() => setState("sent"), 2400)
  }

  return (
    <div className="flex flex-wrap items-center gap-related text-body">
      <Button loading={state === "sending"} onClick={handleSend}>
        Send reminder
      </Button>
      <p role="status" className="text-muted-foreground">
        {state === "sending" ? "Sending a reminder to Bluegum Health" : null}
        {state === "sent" ? "Reminder sent to Bluegum Health" : null}
      </p>
    </div>
  )
}
