import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Switch } from "@/components/switch.tsx"

export function SwitchFailed(): React.ReactElement {
  return (
    <div className="flex w-full max-w-md flex-col text-body">
      <Field.Root invalid className="flex min-h-row flex-col justify-center">
        <Field.Label className="flex items-center justify-between gap-related">
          Email me when a record is assigned to me
          <Switch name="assigned" aria-invalid />
        </Field.Label>
        <Field.Error match className="text-label font-normal text-destructive">
          Couldn't turn this on because the connection dropped. Press the switch to try again.
        </Field.Error>
      </Field.Root>
    </div>
  )
}
