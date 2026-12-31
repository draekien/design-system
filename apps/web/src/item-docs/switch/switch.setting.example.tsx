import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Switch } from "@/components/switch.tsx"
import { cn } from "@/lib/cn.ts"

const labelClass = "flex min-h-row items-center justify-between gap-related"

const reasonClass = "pb-1 text-muted-foreground text-xs leading-5"

export function SwitchSetting(): React.ReactElement {
  return (
    <div className="flex w-full max-w-md flex-col text-body">
      <Field.Root className="flex flex-col">
        <Field.Label className={cn(labelClass, "cursor-pointer")}>
          Email me when a record is assigned to me
          <Switch name="assigned" defaultChecked />
        </Field.Label>
      </Field.Root>
      <Field.Root disabled className="flex flex-col">
        <Field.Label className={cn(labelClass, "cursor-not-allowed")}>
          Email me when a record is deleted
          <Switch name="deleted" />
        </Field.Label>
        <Field.Description className={reasonClass}>
          Your admin turned this off for the workspace.
        </Field.Description>
      </Field.Root>
      <Field.Root className="flex flex-col">
        <Field.Label className={labelClass}>
          Email me when a record is due
          <Switch name="due" defaultChecked readOnly />
        </Field.Label>
        <Field.Description className={reasonClass}>
          Only the record's owner can change this.
        </Field.Description>
      </Field.Root>
    </div>
  )
}
