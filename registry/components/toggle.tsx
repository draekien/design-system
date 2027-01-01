import { mergeProps } from "@base-ui/react/merge-props"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import type * as React from "react"
import { buttonClass } from "@/components/button"
import { cn } from "@/lib/cn"
import { pressFeedback } from "@/lib/press-feedback"

type ToggleNaming =
  | {
      size: "icon-sm" | "icon"
      /** Names an icon-only toggle, the same in both states; wrap it in a tooltip with the same words. */
      "aria-label": string
    }
  | { size?: "sm" | "md" | undefined }

/** Props for {@link Toggle}. */
export type ToggleProps = Omit<TogglePrimitive.Props, "className" | "color"> &
  ToggleNaming & {
    variant?: "outline" | "ghost" | undefined
    className?: string | undefined
  }

const pressLayer = <span data-slot="press-layer" aria-hidden="true" />

function slotOf(props: object): unknown {
  const given = "data-slot" in props ? props["data-slot"] : undefined
  return given === undefined || given === "tooltip-trigger" ? "button" : given
}

/**
 * A button that stays on or off, such as Bold in a toolbar or a list's Show archived filter. Its
 * name does not change with its state; an icon may. Use `Switch` for a setting that saves as soon
 * as it is pressed. Mark an icon beside a label `data-icon="inline-start"` or `"inline-end"`, as
 * in `Button`, to trim the padding on that side.
 */
export function Toggle({
  variant = "outline",
  size,
  className,
  children,
  ...props
}: ToggleProps): React.ReactElement {
  return (
    <TogglePrimitive
      data-toggle=""
      data-variant={variant}
      data-color="neutral"
      className={cn(
        buttonClass({ variant, size }),
        variant === "outline" && "aria-pressed:border-foreground",
        className
      )}
      {...mergeProps<typeof TogglePrimitive>(pressFeedback, props)}
      data-slot={slotOf(props)}
    >
      {pressLayer}
      <span data-slot="button-content" className="inline-flex items-center gap-related">
        {children}
      </span>
    </TogglePrimitive>
  )
}
