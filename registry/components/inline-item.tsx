import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"
import { cn } from "@/lib/cn"

/** The row's layout alone, for a part that draws no trigger styles of its own. */
// biome-ignore lint/style/useComponentExportOnlyModules: Entity draws the same layout with no trigger styles
export const inlineItemLayoutClass = "inline-flex min-w-0 items-center gap-related"

/** The label's look alone, for a part that stays drawn when a row abbreviates. */
// biome-ignore lint/style/useComponentExportOnlyModules: ChipName draws the same label and never abbreviates it
export const inlineItemLabelClass = "min-w-0 truncate"

const inlineItemVariants = cva(
  [
    inlineItemLayoutClass,
    "max-w-full",
    "[:where(&:is([data-size],button,a,[tabindex]))]:relative [:where(&:is([data-size],button,a,[tabindex]))]:isolate [:where(&:is([data-size],button,a,[tabindex]))]:min-h-hit-min [:where(&:is([data-size],button,a,[tabindex]))]:justify-start [:where(&:is([data-size],button,a,[tabindex]))]:text-left [:where(&:is([data-size],button,a,[tabindex]))]:outline-hidden",
    "[:where(&:is([data-size],button,a,[tabindex]))]:before:absolute [:where(&:is([data-size],button,a,[tabindex]))]:before:inset-y-0 [:where(&:is([data-size],button,a,[tabindex]))]:before:-inset-x-1 [:where(&:is([data-size],button,a,[tabindex]))]:before:-z-10 [:where(&:is([data-size],button,a,[tabindex]))]:before:rounded-sm",
    "[&:is(button,a):not([data-slot=preview-card-trigger])]:hover:before:bg-state-hover [&:is(button,a):not([data-slot=preview-card-trigger])]:data-popup-open:before:bg-state-active",
    "focus-visible:before:outline-2 focus-visible:before:outline-foreground focus-visible:before:outline-solid",
    "[&:is(button,a)]:min-w-hit-min [&:is(button,a)]:pointer-coarse:min-h-hit-coarse",
  ],
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm **:data-[slot=avatar]:[--avatar-size:--spacing(6)] *:data-[slot=inline-item-media]:size-4",
      },
    },
  }
)

/** Props for {@link InlineItem}. */
export type InlineItemProps = useRender.ComponentProps<"span"> &
  Readonly<{
    /** `"sm"` is 12px text and `"md"` 14px; omit it to take the surrounding text's size. */
    size?: VariantProps<typeof inlineItemVariants>["size"]
  }>

/**
 * One line of `InlineItemMedia`, `InlineItemLabel` and `InlineItemAddon`, drawn in the order they
 * are written. Render it as a trigger, such as `render={<Menu.Trigger />}`, or as a link to open
 * something; an item that opens nothing looks the same as one that does.
 */
export function InlineItem({
  render,
  size,
  className,
  ...props
}: InlineItemProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { size },
    props: mergeProps<"span">({ className: cn(inlineItemVariants({ size }), className) }, props),
  })
}

/** Props for {@link InlineItemMedia}. */
export type InlineItemMediaProps = useRender.ComponentProps<"span"> & {
  /**
   * What the media adds for screen readers, such as ", restricted". Without it the whole media is
   * hidden from them.
   */
  label?: string
}

/** One icon, avatar or dot before or after the label. */
export function InlineItemMedia({
  label,
  render,
  className,
  children,
  ...props
}: InlineItemMediaProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "inline-item-media" },
    props: mergeProps<"span">(
      {
        "aria-hidden": label === undefined ? true : undefined,
        className: cn(
          "flex size-3.5 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-full",
          className
        ),
        children:
          label === undefined ? (
            children
          ) : (
            <>
              <span aria-hidden="true" className="contents">
                {children}
              </span>
              <span className="sr-only">{label}</span>
            </>
          ),
      },
      props
    ),
  })
}

/**
 * The value in words, such as "High". In a list, table or card part that abbreviates when narrow, it
 * moves to screen readers only and the media stays.
 */
export function InlineItemLabel({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "inline-item-label", abbreviation: "long" },
    props: mergeProps<"span">({ className: cn(inlineItemLabelClass, className) }, props),
  })
}

/**
 * One muted line after the label, such as "since 3 Oct". It truncates before the label does, and is
 * abbreviated with it.
 */
export function InlineItemAddon({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "inline-item-addon", abbreviation: "long" },
    props: mergeProps<"span">(
      { className: cn("min-w-0 grow basis-0 truncate text-muted-foreground", className) },
      props
    ),
  })
}
