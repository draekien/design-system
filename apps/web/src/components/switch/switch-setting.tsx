import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Switch } from "@/components/switch.tsx"

export function SwitchSetting(): React.ReactElement {
  return (
    <div className="flex w-full max-w-md flex-col text-body">
      <Field.Root className="flex min-h-row flex-col justify-center">
        <Field.Label className="flex items-center justify-between gap-related">
          Email me when a record is assigned to me
          <Switch name="assigned" defaultChecked />
        </Field.Label>
      </Field.Root>
      <Field.Root disabled className="flex min-h-row flex-col justify-center">
        <Field.Label className="flex items-center justify-between gap-related">
          Email me when a record is deleted
          <Switch name="deleted" />
        </Field.Label>
        <Field.Description className="text-label font-normal text-muted-foreground">
          Your admin turned this off for the workspace.
        </Field.Description>
      </Field.Root>
    </div>
  )
}
