import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { notificationSettingsLockup } from "../lockups.ts"
import { notificationSettingsDocs } from "./notification-settings.docs.ts"
import { NotificationSettingsConstellation } from "./notification-settings.drawing.tsx"
import { notificationSettingsRules } from "./notification-settings.rules.ts"

const sources = import.meta.glob<string>(
  ["./notification-settings.tsx", "./notification-settings.canvas.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const lockupCode = {
  code: requireSource(sources, "./notification-settings.tsx"),
  fileName: "notification-settings.tsx",
}

const statesCode = {
  code: requireSource(sources, "./notification-settings.canvas.tsx"),
  fileName: "notification-settings.canvas.tsx",
}

/** The notification settings lockup's playground page. */
export function NotificationSettingsPage({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  return (
    <LockupPage
      lockup={notificationSettingsLockup}
      canvas="/canvas/lockups/notification-settings"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<NotificationSettingsConstellation state={search.state} />}
      docs={notificationSettingsDocs}
      rules={notificationSettingsRules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}
