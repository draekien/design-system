import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"

const states = [
  { label: "Unchecked", props: {} },
  { label: "Checked", props: { defaultChecked: true } },
  { label: "Mixed", props: { checked: false, indeterminate: true } },
  { label: "Invalid", props: { "aria-invalid": true } },
  { label: "Disabled", props: { disabled: true } },
  { label: "Disabled, checked", props: { disabled: true, defaultChecked: true } },
  { label: "Read-only, checked", props: { readOnly: true, defaultChecked: true } },
] as const

export function CheckboxStates(): React.ReactElement {
  return (
    <div className="@container w-full">
      <ul className="grid grid-cols-2 gap-related pointer-coarse:gap-y-hit-coarse-gap text-sm @lg:grid-cols-4">
        {states.map(({ label, props }) => (
          <li key={label}>
            <span className="flex items-center gap-related">
              <Checkbox aria-label={label} {...props} />
              <span aria-hidden="true">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
