import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
} from "@/components/selection-bar.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"

export function SelectionBarHold(): React.ReactElement {
  const [count, setCount] = React.useState(3)
  const [result, setResult] = React.useState("")
  const restoreRef = React.useRef<HTMLButtonElement>(null)

  function close(message: string) {
    flushSync(() => {
      setCount(0)
      setResult(message)
    })
    restoreRef.current?.focus()
  }

  const hold = useHoldAction({
    verb: "archive",
    question: "Archive 3 invoices?",
    onHold: () => close("Archived 3 invoices"),
  })

  return (
    <div className="flex w-full flex-col items-center gap-related">
      <SelectionBar
        count={count}
        label="Selected invoices"
        announcement={result === "" ? undefined : result}
        onClear={() => close("")}
        className="static w-full"
      >
        <SelectionBarActions>
          <SelectionBarAction {...hold}>Archive invoices</SelectionBarAction>
        </SelectionBarActions>
      </SelectionBar>
      {count === 0 ? (
        <>
          <p aria-hidden="true" className="text-muted-foreground text-sm">
            {result}
          </p>
          <Button
            ref={restoreRef}
            variant="secondary"
            size="sm"
            onClick={() => {
              setCount(3)
              setResult("")
            }}
          >
            Select 3 invoices
          </Button>
        </>
      ) : null}
    </div>
  )
}
