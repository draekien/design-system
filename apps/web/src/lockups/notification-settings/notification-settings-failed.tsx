import { sampleRecords } from "@workspace/fixtures/records.ts"
import * as React from "react"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"
import { SettingRow, SettingsCard } from "./notification-settings.tsx"
import { failedReason, failedTitle } from "./notification-settings-data.ts"

const label = "Someone comments"

const toastId = "save-comments"

function FailingRow(): React.ReactElement {
  const toasts = useToastManager()
  const [checked, setChecked] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const [announcement, setAnnouncement] = React.useState("")
  const failed = React.useRef<boolean>(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSave(next: boolean) {
    toasts.close(toastId)
    setChecked(next)
    setPending(true)
    setAnnouncement(`${label}: saving`)
    timer.current = window.setTimeout(() => {
      setPending(false)
      if (failed.current) {
        setAnnouncement(`${label}: ${next ? "on" : "off"}, saved`)
        return
      }
      failed.current = true
      setChecked(!next)
      setAnnouncement("")
      toasts.add({
        id: toastId,
        type: "error",
        title: failedTitle(sampleRecords[0].id, label, next),
        description: failedReason,
        timeout: 0,
        actionProps: { children: "Try again", onClick: () => handleSave(next) },
      })
    }, 600)
  }

  return (
    <>
      <SettingRow
        label={label}
        state={{ kind: "switch", checked, pending }}
        onCheckedChange={handleSave}
      />
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  )
}

export function NotificationSettingsFailed(): React.ReactElement {
  return (
    <ToastProvider>
      <SettingsCard>
        <SettingRow label="It's assigned to me" state={{ kind: "switch", checked: true }} />
        <FailingRow />
      </SettingsCard>
      <Toast aria-label="Failed save example notifications" />
    </ToastProvider>
  )
}
