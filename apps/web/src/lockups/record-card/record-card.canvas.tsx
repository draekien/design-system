import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { RecordCardLockup, RecordCardStates } from "./record-card.tsx"

/** The record card lockup canvas: its lockup, or its States view. */
export function RecordCardCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <LockupViews
      title="Record cards"
      Lockup={RecordCardLockup}
      States={RecordCardStates}
      options={options}
    />
  )
}
