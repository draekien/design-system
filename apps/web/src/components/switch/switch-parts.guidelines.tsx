import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Switch, type SwitchProps } from "@/components/switch.tsx"

export function Setting({
  label,
  reason,
  disabled,
  ...props
}: SwitchProps & { label: string; reason?: string }): React.ReactElement {
  return (
    <Field.Root disabled={disabled} className="flex w-full min-w-0 max-w-xs flex-col">
      <Field.Label className="flex min-h-row items-center justify-between gap-related">
        {label}
        <Switch {...props} />
      </Field.Label>
      {reason === undefined ? null : (
        <Field.Description className="text-muted-foreground text-xs">{reason}</Field.Description>
      )}
    </Field.Root>
  )
}
