import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { MetricCardLockup, MetricCardStates } from "./metric-card.tsx"

/** The metric card lockup canvas: its lockup, or its States view. */
export function MetricCardCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <LockupViews
      title="Metric cards"
      Lockup={MetricCardLockup}
      States={MetricCardStates}
      options={options}
    />
  )
}
