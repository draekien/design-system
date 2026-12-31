import { Popover as BasePopover } from "@base-ui/react/popover"
import type * as React from "react"
import { cn } from "@/lib/cn"

/**
 * Content and controls about one value or control, opened by pressing it. For short help on a
 * control use `RichTooltip`; for a hover card holding only links use `PreviewCard`.
 */
export function Popover<Payload>(props: BasePopover.Root.Props<Payload>): React.ReactElement {
  return <BasePopover.Root {...props} />
}

/**
 * The control that opens its `Popover` on press, Enter or Space, a `<button>` unless you pass
 * another through `render`. Pass `openOnHover` where hover opens it too.
 */
export function PopoverTrigger<Payload>(
  props: BasePopover.Trigger.Props<Payload>
): React.ReactElement {
  const slot = props.render === undefined ? { "data-slot": "popover-trigger" } : {}
  return <BasePopover.Trigger {...slot} {...props} />
}

/** Props for {@link PopoverContent}. */
export type PopoverContentProps = BasePopover.Popup.Props &
  Pick<BasePopover.Positioner.Props, "align" | "side" | "sideOffset" | "collisionAvoidance"> &
  Pick<BasePopover.Portal.Props, "container">

/**
 * The surface, a dialog 4px below the start of its trigger. A `PopoverTitle` names it; without one,
 * give it an `aria-label`. Content taller than the space beside the trigger scrolls. Where the
 * content is a card, which draws its own padding and edge, pass `className="p-0 ring-0"`.
 */
export function PopoverContent({
  align = "start",
  side = "bottom",
  sideOffset = 4,
  collisionAvoidance,
  container,
  className,
  ...props
}: PopoverContentProps): React.ReactElement {
  return (
    <BasePopover.Portal container={container}>
      <BasePopover.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        className="z-popover"
      >
        <BasePopover.Popup
          data-slot="popover-content"
          className={cn(
            "flex max-h-(--available-height) w-60 max-w-(--available-width) origin-(--transform-origin) flex-col gap-related overflow-y-auto rounded-lg bg-popover p-3 text-popover-foreground text-xs shadow-popover outline-hidden ring-1 ring-border ring-inset transition-[opacity,scale] duration-quick ease-out data-ending-style:opacity-0 data-ending-style:duration-0 data-starting-style:scale-(--preview-card-enter-scale) data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

/** What the content is about, in a few words; it names the dialog. */
export function PopoverTitle({ className, ...props }: BasePopover.Title.Props): React.ReactElement {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={cn("font-medium text-sm", className)}
      {...props}
    />
  )
}

/** Supporting text under the title; it describes the dialog. */
export function PopoverDescription({
  className,
  ...props
}: BasePopover.Description.Props): React.ReactElement {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={cn("text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}
