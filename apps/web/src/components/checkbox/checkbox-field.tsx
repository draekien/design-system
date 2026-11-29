import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"

export function CheckboxField(): React.ReactElement {
  return (
    <Field.Root className="flex items-center gap-related text-sm">
      <Checkbox name="weekly-summary" defaultChecked />
      <Field.Label>Email me a weekly summary</Field.Label>
    </Field.Root>
  )
}
