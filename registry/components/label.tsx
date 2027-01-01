import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type * as React from "react"
import { cn } from "@/lib/cn"

/** Props for {@link Label}. */
export type LabelProps = useRender.ComponentProps<"label">

/**
 * The name of one control. Give it `htmlFor`, or put a checkbox or switch inside it. Inside a Base UI
 * `Field.Root`, render it from `Field.Label` so the field wires the two.
 * Each child is laid out as its own column, so wrap words holding a link or other markup in one `<span>`.
 */
export function Label({ render, className, ...props }: LabelProps): React.ReactElement {
  return useRender({
    defaultTagName: "label",
    render,
    state: { slot: "label" },
    props: mergeProps<"label">(
      {
        className: cn(
          "flex min-h-hit-min w-fit items-start gap-related py-0.5 font-medium text-sm pointer-coarse:min-h-hit-coarse pointer-coarse:py-3",
          "*:data-[slot=checkbox]:mt-0.5 *:data-[slot=switch]:mt-0.5",
          "[&>input:is([type=checkbox],[type=radio])]:mt-0.5",
          "data-disabled:cursor-not-allowed has-data-disabled:cursor-not-allowed has-[:disabled:not(option)]:cursor-not-allowed",
          className
        ),
      },
      props
    ),
  })
}
