import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import * as React from "react"
import { Separator } from "@/components/separator"
import {
  Toggle,
  ToggleLabel,
  type ToggleLabelProps,
  ToggleMedia,
  type ToggleMediaProps,
  type ToggleProps,
} from "@/components/toggle"
import { cn } from "@/lib/cn"

type Orientation = "horizontal" | "vertical"

type Layout = "separated" | "joined"

type GroupContext = Readonly<{
  variant: NonNullable<ToggleProps["variant"]>
  size: NonNullable<ToggleProps["size"]>
  layout: Layout
  orientation: Orientation
  disabled: boolean
}>

const ToggleGroupContext = React.createContext<GroupContext | null>(null)

const defaultGroup: GroupContext = {
  variant: "outline",
  size: "md",
  layout: "separated",
  orientation: "horizontal",
  disabled: false,
}

type ToggleGroupNaming =
  | { "aria-label": string; "aria-labelledby"?: never }
  | { "aria-labelledby": string; "aria-label"?: never }

/** Props for {@link ToggleGroup}. */
export type ToggleGroupProps<Value extends string = string> = Omit<
  ToggleGroupPrimitive.Props<Value>,
  "className" | "orientation" | "aria-label" | "aria-labelledby"
> &
  ToggleGroupNaming & {
    variant?: ToggleProps["variant"]
    size?: ToggleProps["size"]
    /** `separated` spaces the items; `joined` makes them touch as one block. */
    layout?: Layout | undefined
    orientation?: Orientation | undefined
    className?: string | undefined
  }

function neighbour(
  from: Element,
  side: "previousElementSibling" | "nextElementSibling"
): HTMLElement | null {
  let sibling = from[side]
  while (sibling?.getAttribute("data-slot") === "separator") {
    sibling = sibling[side]
  }
  return sibling instanceof HTMLElement ? sibling : null
}

function hideWhenWrapped(divider: HTMLElement | null): (() => void) | undefined {
  const group = divider?.parentElement
  if (!divider || !group || typeof ResizeObserver === "undefined") {
    return undefined
  }
  const observer = new ResizeObserver(() => {
    const before = neighbour(divider, "previousElementSibling")
    const after = neighbour(divider, "nextElementSibling")
    divider.toggleAttribute(
      "data-wrapped",
      before !== null && after !== null && after.offsetTop >= before.offsetTop + before.offsetHeight
    )
  })
  for (const watched of [group, ...group.children]) {
    observer.observe(watched)
  }
  return () => {
    observer.disconnect()
    divider.removeAttribute("data-wrapped")
  }
}

const dividerClass =
  "first:hidden last:hidden [[data-slot=separator]+&]:hidden data-wrapped:invisible data-[orientation=horizontal]:w-full"

/**
 * Related toggles that change behaviour or a setting, such as text formatting. It never changes
 * which content a view shows. One item can be on, and pressing it again turns it off; `multiple`
 * lets several be on. A group inside a group keeps its own value and `multiple`, takes the outer
 * group's `variant`, `size`, `layout` and `orientation` unless it sets them, and is disabled when
 * the outer group is. A nested group has a divider on each side that has a neighbour on the same
 * line, in the `separated` layout and in a `joined` `ghost` group. A `separated` group wraps when
 * it runs out of width; a `joined` one does not. Each group is its own tab stop.
 */
export function ToggleGroup<Value extends string = string>({
  variant,
  size,
  layout,
  orientation,
  disabled = false,
  className,
  ...props
}: ToggleGroupProps<Value>): React.ReactElement {
  const parent = React.useContext(ToggleGroupContext)
  const inherited = parent ?? defaultGroup
  const group: GroupContext = {
    variant: variant ?? inherited.variant,
    size: size ?? inherited.size,
    layout: layout ?? inherited.layout,
    orientation: orientation ?? inherited.orientation,
    disabled: inherited.disabled || disabled,
  }
  const divided = parent !== null && (parent.layout === "separated" || parent.variant === "ghost")
  const divider = divided ? (
    <Separator
      ref={
        parent.orientation === "horizontal" && parent.layout === "separated"
          ? hideWhenWrapped
          : undefined
      }
      orientation={parent.orientation === "horizontal" ? "vertical" : "horizontal"}
      aria-hidden="true"
      className={cn(
        dividerClass,
        parent.layout === "joined" && joinedDividerClass[parent.orientation]
      )}
    />
  ) : null

  return (
    <ToggleGroupContext.Provider value={group}>
      {divider}
      <ToggleGroupPrimitive
        data-toggle-group=""
        data-layout={group.layout}
        orientation={group.orientation}
        disabled={group.disabled}
        className={cn(
          "flex w-fit",
          group.orientation === "vertical" ? "flex-col" : "items-center",
          group.layout === "separated" && [
            "gap-related",
            group.size === "sm" && "pointer-coarse:gap-hit-coarse-gap",
            group.orientation === "horizontal" && "max-w-full flex-wrap",
          ],
          parent?.orientation === "vertical" &&
            group.orientation === "vertical" &&
            "w-auto self-stretch",
          !divided && parent?.layout === "joined" && nestedJoinedClass[parent.orientation],
          className
        )}
        {...props}
      />
      {divider}
    </ToggleGroupContext.Provider>
  )
}

const joinedClass = {
  horizontal:
    "[[data-toggle-item]+&]:-ms-px [[data-toggle-item]+&]:rounded-s-none [[data-toggle-group]+&]:ms-related [&:has(+[data-toggle-item])]:rounded-e-none",
  vertical:
    "[[data-toggle-item]+&]:-mt-px [[data-toggle-item]+&]:rounded-t-none [[data-toggle-group]+&]:mt-related [&:has(+[data-toggle-item])]:rounded-b-none",
} as const

const joinedDividerClass = {
  horizontal: "mx-related",
  vertical: "my-related",
} as const

const nestedJoinedClass = {
  horizontal: "[*+&]:ms-related",
  vertical: "[*+&]:mt-related",
} as const

/** Props for {@link ToggleGroupItem}. */
export type ToggleGroupItemProps = Omit<ToggleProps, "variant" | "size" | "value"> & {
  /** Names this item in the group's `value`. */
  value: string
}

/**
 * A `Toggle` inside a `ToggleGroup`, which sets its `variant` and `size`. Its children are a
 * string, or `ToggleGroupItemMedia` for an icon and `ToggleGroupItemLabel` for the text beside it.
 */
export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps): React.ReactElement {
  const { variant, size, layout, orientation } =
    React.useContext(ToggleGroupContext) ?? defaultGroup

  return (
    <Toggle
      data-toggle-item=""
      variant={variant}
      size={size}
      className={cn(
        layout === "joined" && [
          joinedClass[orientation],
          "aria-pressed:z-raised [[data-toggle-item]:focus-visible+&]:z-auto",
          size === "sm" &&
            "pointer-coarse:h-hit-coarse pointer-coarse:min-w-hit-coarse pointer-coarse:after:hidden",
        ],
        className
      )}
      {...props}
    />
  )
}

/** Props for {@link ToggleGroupItemMedia}. */
export type ToggleGroupItemMediaProps = ToggleMediaProps

/** An item's icon. Alone, it makes the item square: name the item with `aria-label`. */
export function ToggleGroupItemMedia(props: ToggleGroupItemMediaProps): React.ReactElement {
  return <ToggleMedia {...props} />
}

/** Props for {@link ToggleGroupItemLabel}. */
export type ToggleGroupItemLabelProps = ToggleLabelProps

/** An item's text, needed when the item also holds `ToggleGroupItemMedia`. */
export function ToggleGroupItemLabel(props: ToggleGroupItemLabelProps): React.ReactElement {
  return <ToggleLabel {...props} />
}
