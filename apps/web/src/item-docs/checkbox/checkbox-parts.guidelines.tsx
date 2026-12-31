import { Field } from "@base-ui/react/field"
import type * as React from "react"
import { Checkbox, type CheckboxProps } from "@/components/checkbox.tsx"
import { cn } from "@/lib/cn.ts"

export function Option({
  label,
  invalid,
  error,
  reason,
  className,
  ...props
}: CheckboxProps & {
  label: string
  invalid?: boolean
  error?: string
  reason?: string
}): React.ReactElement {
  return (
    <Field.Root invalid={invalid} className={cn("flex min-w-0 flex-col gap-1", className)}>
      <span className="flex min-h-hit-min items-center gap-related">
        <Checkbox {...props} />
        <Field.Label>{label}</Field.Label>
      </span>
      {error === undefined ? null : (
        <Field.Error match className="text-destructive text-xs">
          {error}
        </Field.Error>
      )}
      {reason === undefined ? null : (
        <Field.Description className="text-muted-foreground text-xs">{reason}</Field.Description>
      )}
    </Field.Root>
  )
}

export function Options({ children }: { children: React.ReactNode }): React.ReactElement {
  return <div className="flex min-w-0 flex-col pointer-coarse:gap-hit-coarse-gap">{children}</div>
}
