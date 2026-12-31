import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { NotificationSettingsLockup, NotificationSettingsStates } from "./notification-settings.tsx"

/** The notification settings lockup canvas: its lockup, or its States view. */
export function NotificationSettingsCanvas({
  options,
}: {
  options: CanvasOptions
}): React.ReactElement {
  return (
    <LockupViews
      title="Notification settings"
      Lockup={NotificationSettingsLockup}
      States={NotificationSettingsStates}
      options={options}
    />
  )
}
