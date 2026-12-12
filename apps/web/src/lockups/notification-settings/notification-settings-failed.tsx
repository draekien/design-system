import type * as React from "react"
import { SettingRow, SettingsCard } from "./notification-settings.tsx"
import { failedError } from "./notification-settings-data.ts"

export function NotificationSettingsFailed(): React.ReactElement {
  return (
    <SettingsCard>
      <SettingRow label="It's assigned to me" state={{ kind: "switch", checked: true }} />
      <SettingRow
        label="Someone comments"
        state={{ kind: "switch", checked: false, error: failedError }}
      />
    </SettingsCard>
  )
}
