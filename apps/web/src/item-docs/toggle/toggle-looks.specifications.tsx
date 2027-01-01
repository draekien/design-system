import type * as React from "react"
import { Toggle } from "@/components/toggle.tsx"

export function Looks(
  props: Readonly<{
    className?: string
    defaultPressed?: boolean
    disabled?: boolean
    ref?: React.Ref<HTMLButtonElement>
    "data-pressing"?: ""
    style?: React.CSSProperties
  }>
): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      <Toggle {...props}>Pin</Toggle>
      <Toggle variant="ghost" {...props}>
        Pin
      </Toggle>
    </span>
  )
}
