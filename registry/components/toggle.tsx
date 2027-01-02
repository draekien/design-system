import { mergeProps } from "@base-ui/react/merge-props"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { useRender } from "@base-ui/react/use-render"
import type * as React from "react"
import { buttonClass } from "@/components/button"
import { cn } from "@/lib/cn"
import { pressFeedback } from "@/lib/press-feedback"

/** Props for {@link Toggle}. */
export type ToggleProps = Omit<TogglePrimitive.Props, "className" | "color"> & {
  variant?: "outline" | "ghost" | undefined
  size?: "sm" | "md" | undefined
  className?: string | undefined
}

const pressLayer = <span data-slot="press-layer" aria-hidden="true" />

function slotOf(props: object): unknown {
  const given = "data-slot" in props ? props["data-slot"] : undefined
  return given === undefined || given === "tooltip-trigger" ? "button" : given
}

/**
 * A button that stays on or off, such as Bold in a toolbar or Mute notifications on a record. It
 * changes behaviour or a setting, never which content a view shows. Its name does not change with
 * its state; an icon may. Use `Switch` for a setting that saves as soon as it is pressed. Its
 * children are a string, or `ToggleMedia` for an icon and `ToggleLabel` for the text beside it. A
 * toggle holding only `ToggleMedia` is square: give it an `aria-label`, the same in both states,
 * and a tooltip with the same words.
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

/** Props for {@link ToggleMedia}. */
export type ToggleMediaProps = useRender.ComponentProps<"span">

/**
 * A toggle's icon. Place it before or after `ToggleLabel`; the padding on that side trims to it.
 * Alone, it makes the toggle square. Text beside it goes in `ToggleLabel`, or the toggle is drawn
 * square around both.
 */
export function ToggleMedia({ render, className, ...props }: ToggleMediaProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "button-media" },
    props: mergeProps<"span">({ className: cn("inline-flex shrink-0", className) }, props),
  })
}

/** Props for {@link ToggleLabel}. */
export type ToggleLabelProps = useRender.ComponentProps<"span">

/** A toggle's text, needed when the toggle also holds `ToggleMedia`. */
export function ToggleLabel({ render, ...props }: ToggleLabelProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "button-label" },
    props,
  })
}
