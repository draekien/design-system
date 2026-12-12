import type * as React from "react"
import { Switch } from "@/components/switch.tsx"

const states = [
  { id: "off", label: "Enabled", props: {} },
  { id: "on", label: "Enabled", props: { defaultChecked: true } },
  { id: "saving", label: "Saving", props: { defaultChecked: true, pending: true } },
  { id: "not-saved", label: "Not saved", props: { "aria-invalid": true } },
  { id: "disabled-off", label: "Disabled", props: { disabled: true } },
  { id: "disabled-on", label: "Disabled", props: { disabled: true, defaultChecked: true } },
  { id: "read-only", label: "Read-only", props: { readOnly: true, defaultChecked: true } },
] as const

export function SwitchStates(): React.ReactElement {
  return (
    <ul className="flex w-full max-w-xs flex-col text-body">
      {states.map(({ id, label, props }) => (
        <li key={id} className="flex min-h-row items-center justify-between gap-related">
          <span aria-hidden="true">{label}</span>
          <Switch
            aria-label={`${label}, starts ${"defaultChecked" in props ? "on" : "off"}`}
            {...props}
          />
        </li>
      ))}
    </ul>
  )
}
