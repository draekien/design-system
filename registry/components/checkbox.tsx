import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import type * as React from "react"
// biome-ignore lint/correctness/useImportExtensions: shadcn add copies this import into consumer projects, which may not allow .ts extensions
import { cn } from "@/lib/cn"

/** Props for {@link Checkbox}. */
export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "children">

const checkPath = "M3.5 8.5 L6.5 11.5 L12.5 4.5"
const mixedPath = "M4 8 L8 8 L12 8"

const boxClass = cn(
  "group/checkbox relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-checkbox [corner-shape:squircle] border border-control-border bg-background text-primary-foreground outline-none transition-colors duration-quick ease-out",
  "after:absolute after:top-1/2 after:left-1/2 after:size-hit-min after:-translate-1/2 pointer-coarse:after:size-hit-coarse",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "not-data-checked:not-data-indeterminate:not-data-disabled:not-data-readonly:not-aria-invalid:hover:border-muted-foreground",
  "aria-invalid:not-data-checked:not-data-indeterminate:border-destructive",
  "data-checked:border-ring data-checked:bg-primary data-indeterminate:border-ring data-indeterminate:bg-primary",
  "data-checked:delay-(--checkbox-delay) data-indeterminate:delay-(--checkbox-delay) motion-reduce:delay-0",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:transition-none data-readonly:cursor-default data-readonly:transition-none",
  "data-disabled:data-checked:border-muted-foreground data-disabled:data-checked:bg-muted-foreground data-disabled:data-checked:text-background",
  "data-disabled:data-indeterminate:border-muted-foreground data-disabled:data-indeterminate:bg-muted-foreground data-disabled:data-indeterminate:text-background",
  "data-readonly:data-checked:border-muted-foreground data-readonly:data-checked:bg-muted-foreground data-readonly:data-checked:text-background",
  "data-readonly:data-indeterminate:border-muted-foreground data-readonly:data-indeterminate:bg-muted-foreground data-readonly:data-indeterminate:text-background"
)

const markClass = cn(
  "fill-none stroke-current stroke-2 opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] [stroke-linecap:round] [stroke-linejoin:round] transition-[stroke-dashoffset,opacity,d] duration-quick ease-out",
  "group-data-checked/checkbox:opacity-100 group-data-checked/checkbox:[stroke-dashoffset:0] group-data-indeterminate/checkbox:opacity-100 group-data-indeterminate/checkbox:[stroke-dashoffset:0]",
  "group-data-checked/checkbox:delay-(--checkbox-delay) group-data-indeterminate/checkbox:delay-(--checkbox-delay)",
  "group-data-disabled/checkbox:transition-none group-data-readonly/checkbox:transition-none",
  "motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-opacity motion-reduce:delay-0"
)

/**
 * A 16px checkbox on Base UI Checkbox, with checked, mixed (`indeterminate`), invalid
 * (`aria-invalid`), disabled and read-only states. Its hit area is 24×24px, 44×44px on a coarse
 * pointer. Checked and mixed fill with the accent; a checked box the caller cannot change fills
 * grey. Name it with a `<label>` around it, `aria-label`, or a Base UI `Field.Label`.
 */
export function Checkbox({
  className,
  indeterminate,
  ...props
}: CheckboxProps): React.ReactElement {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      indeterminate={indeterminate}
      className={cn(boxClass, className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator keepMounted className="flex">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3 overflow-visible">
          <path
            pathLength={1}
            d={indeterminate === true ? mixedPath : checkPath}
            className={markClass}
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

const cascadeClasses = [
  "[--checkbox-delay:var(--checkbox-cascade-step)]",
  "[--checkbox-delay:calc(var(--checkbox-cascade-step)*2)]",
  "[--checkbox-delay:calc(var(--checkbox-cascade-step)*3)]",
  "[--checkbox-delay:calc(var(--checkbox-cascade-step)*4)]",
  "[--checkbox-delay:calc(var(--checkbox-cascade-step)*5)]",
  "[--checkbox-delay:calc(var(--checkbox-cascade-step)*6)]",
] as const

/**
 * The class that delays the check of the checkbox at `index` among the rows one action checked,
 * so they fill top to bottom, `--checkbox-cascade-step` apart. Rows past the sixth share the sixth
 * delay; an `index` below 0 returns no class.
 */
// biome-ignore lint/style/useComponentExportOnlyModules: ListRowSelect and TableRowSelect read the cascade delay class from this helper
export function checkboxCascadeClass(index: number): string | undefined {
  if (index < 0) {
    return undefined
  }
  return cascadeClasses[Math.min(index, cascadeClasses.length - 1)]
}
