import type * as React from "react"
import { Checkbox, type CheckboxProps } from "@/components/checkbox.tsx"

export function Pair({
  unchecked = {},
  checked = {},
  name,
}: {
  unchecked?: CheckboxProps
  checked?: CheckboxProps
  name: string
}): React.ReactElement {
  return (
    <div className="flex items-center gap-hit-coarse-gap">
      <Checkbox aria-label={`${name}, unchecked`} {...unchecked} />
      <Checkbox aria-label={`${name}, checked`} defaultChecked {...checked} />
    </div>
  )
}
