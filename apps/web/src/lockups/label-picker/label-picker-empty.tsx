import type * as React from "react"
import { LabelPicker } from "./label-picker.tsx"

export function LabelPickerEmpty(): React.ReactElement {
  return (
    <div className="w-full max-w-md">
      <LabelPicker labels={[]} />
    </div>
  )
}
