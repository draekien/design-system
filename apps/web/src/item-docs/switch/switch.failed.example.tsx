import { Field } from "@base-ui/react/field"
import * as React from "react"
import { Switch } from "@/components/switch.tsx"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"

const label = "Email me when a record is assigned to me"

const toastId = "save-assigned"

function FailingSetting(): React.ReactElement {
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
        title: `Couldn't turn ${next ? "on" : "off"} emails when a record is assigned to me`,
        description: "The connection dropped.",
        timeout: 0,
        actionProps: { children: "Try again", onClick: () => handleSave(next) },
      })
    }, 600)
  }

  return (
    <Field.Root className="flex flex-col">
      <Field.Label
        className={
          pending
            ? "flex min-h-row cursor-progress items-center justify-between gap-related"
            : "flex min-h-row cursor-pointer items-center justify-between gap-related"
        }
      >
        {label}
        <Switch name="assigned" checked={checked} pending={pending} onCheckedChange={handleSave} />
      </Field.Label>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </Field.Root>
  )
}

export function SwitchFailed(): React.ReactElement {
  return (
    <ToastProvider>
      <div className="flex w-full max-w-md flex-col text-body">
        <FailingSetting />
      </div>
      <Toast aria-label="Failed save example notifications" />
    </ToastProvider>
  )
}
