import type * as React from "react"
import { lockedReason } from "./notification-settings.data.ts"
import { SettingRow, SettingsCard } from "./notification-settings.tsx"

export function NotificationSettingsLocked(): React.ReactElement {
  return (
    <SettingsCard>
      <SettingRow label="Its status changes" state={{ kind: "switch", checked: true }} />
      <SettingRow
        label="It's deleted"
        state={{ kind: "switch", checked: false, disabled: true }}
        reason={lockedReason}
      />
    </SettingsCard>
  )
}
