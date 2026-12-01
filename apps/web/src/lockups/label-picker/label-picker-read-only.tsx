import { sampleLabels } from "@workspace/fixtures/labels.ts"
import type * as React from "react"
import { LabelPicker } from "./label-picker.tsx"

export function LabelPickerReadOnly(): React.ReactElement {
  return (
    <div className="w-full max-w-md">
      <LabelPicker labels={[sampleLabels.security, sampleLabels.audit]} readOnly />
    </div>
  )
}
