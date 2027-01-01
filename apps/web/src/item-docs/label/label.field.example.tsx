import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { Label } from "@/components/label.tsx"

const inputClass =
  "h-8 rounded-sm border border-control-border bg-transparent px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring pointer-coarse:h-hit-coarse"

export function LabelField(): React.ReactElement {
  return (
    <div className="flex w-full max-w-xs flex-col gap-section">
      <Field.Root name="reference" className="flex flex-col gap-related">
        <Field.Label render={<Label />}>Payment reference</Field.Label>
        <Field.Control className={inputClass} />
      </Field.Root>
      <Label>
        <Checkbox name="weekly-summary" defaultChecked />
        Email me a weekly summary
      </Label>
      <Field.Root disabled>
        <Field.Label render={<Label />}>
          <Checkbox name="deleted" />
          Email me when a record is deleted
        </Field.Label>
      </Field.Root>
    </div>
  )
}
