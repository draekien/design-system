import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import { Chip, ChipAction, ChipName } from "@/components/chip.tsx"

const initialLabels = ["Incident", "Security", "Audit"] as const

export function ChipRemovable(): React.ReactElement {
  const [removed, setRemoved] = React.useState<ReadonlyArray<string>>([])
  const labels = initialLabels.filter((name) => !removed.includes(name))
  const runRef = React.useRef<HTMLUListElement>(null)
  const headingId = React.useId()

  function remove(label: (typeof initialLabels)[number]) {
    const index = labels.indexOf(label)
    flushSync(() => setRemoved([...removed, label]))
    const actions = runRef.current?.querySelectorAll<HTMLElement>("[data-slot=chip-action]")
    const next = actions?.[Math.min(index, actions.length - 1)]
    ;(next ?? runRef.current)?.focus()
  }

  function handleUndo() {
    flushSync(() => setRemoved(removed.slice(0, -1)))
    if (removed.length === 1) {
      runRef.current?.focus()
    }
  }

  return (
    <div className="flex flex-col items-start gap-related text-sm">
      <span id={headingId} className="font-medium">
        Labels
      </span>
      <ul
        ref={runRef}
        tabIndex={-1}
        aria-labelledby={headingId}
        className="flex flex-wrap items-center gap-related pointer-coarse:gap-y-hit-coarse-gap"
      >
        {labels.map((label) => (
          <li key={label} className="flex">
            <Chip>
              <ChipName>{label}</ChipName>
              <ChipAction label={`Remove ${label}`} onClick={() => remove(label)} />
            </Chip>
          </li>
        ))}
        {labels.length === 0 ? <li className="text-muted-foreground">No labels</li> : null}
      </ul>
      {removed.length === 0 ? null : (
        <Button variant="ghost" size="sm" onClick={handleUndo}>
          Undo
        </Button>
      )}
    </div>
  )
}
