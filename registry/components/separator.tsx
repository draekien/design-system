import { Separator as BaseSeparator } from "@base-ui/react/separator"
import type * as React from "react"
import { cn } from "@/lib/cn"

/** Props for {@link Separator}. */
export type SeparatorProps = Omit<BaseSeparator.Props, "className"> & {
  className?: string | undefined
}

/**
 * A 1px line between two groups that spacing alone does not tell apart, announced as a separator.
 * Pass `aria-hidden` when the groups are already named. It has no margin: the container sets the
 * space around it. A side margin on a horizontal one insets or widens the line.
 */
export function Separator({
  orientation = "horizontal",
  className,
  ...props
}: SeparatorProps): React.ReactElement {
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 border-border",
        orientation === "vertical"
          ? "h-4 self-center border-l"
          : "[--separator-across:-webkit-fill-available] w-(--separator-across) border-t",
        className
      )}
      {...props}
    />
  )
}
