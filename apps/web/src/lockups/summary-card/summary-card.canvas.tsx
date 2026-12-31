import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { SummaryCardLockup, SummaryCardStates } from "./summary-card.tsx"

/** The summary card lockup canvas: its lockup, or its States view. */
export function SummaryCardCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <LockupViews
      title="Summary card"
      Lockup={SummaryCardLockup}
      States={SummaryCardStates}
      options={options}
    />
  )
}
