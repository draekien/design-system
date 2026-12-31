import type * as React from "react"
import { Switch } from "@/components/switch.tsx"

const states = [
  { label: "Email reminders", state: null, props: {} },
  { label: "Weekly summary", state: null, props: { defaultChecked: true } },
  { label: "Comment alerts", state: "Saving", props: { defaultChecked: true, pending: true } },
  { label: "Delete alerts", state: "Disabled", props: { disabled: true } },
  { label: "Security alerts", state: "Disabled", props: { disabled: true, defaultChecked: true } },
  { label: "Due reminders", state: "Read-only", props: { readOnly: true, defaultChecked: true } },
] as const

export function SwitchStates(): React.ReactElement {
  return (
    <ul className="flex w-full max-w-xs flex-col text-body">
      {states.map(({ label, state, props }) => (
        <li key={label} className="flex min-h-row items-center justify-between gap-related">
          <span className="flex flex-col">
            <span aria-hidden="true">{label}</span>
            {state === null ? null : <span className="text-muted-foreground text-xs">{state}</span>}
          </span>
          <Switch aria-label={label} {...props} />
        </li>
      ))}
    </ul>
  )
}
