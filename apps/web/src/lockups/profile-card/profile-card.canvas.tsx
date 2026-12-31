import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { ProfileCardLockup, ProfileCardStates } from "./profile-card.tsx"

/** The profile card lockup canvas: its lockup, or its States view. */
export function ProfileCardCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <LockupViews
      title="Profile cards"
      Lockup={ProfileCardLockup}
      States={ProfileCardStates}
      options={options}
    />
  )
}
