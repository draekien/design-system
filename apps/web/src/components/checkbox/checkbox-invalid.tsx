import { Field } from "@base-ui/react/field"
import * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"

export function CheckboxInvalid(): React.ReactElement {
  const [accepted, setAccepted] = React.useState(false)

  return (
    <Field.Root invalid={!accepted} className="flex w-64 flex-col gap-1 text-sm">
      <span className="flex items-center gap-related">
        <Checkbox name="terms" checked={accepted} onCheckedChange={setAccepted} />
        <Field.Label>Accept the payment terms</Field.Label>
      </span>
      <div className="min-h-lh">
        <Field.Error match={!accepted} className="text-destructive">
          Check the box to send the invoice.
        </Field.Error>
      </div>
    </Field.Root>
  )
}
