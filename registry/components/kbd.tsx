import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import {
  ArrowDown02Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  ArrowUp02Icon,
  ArrowUpBigIcon,
  ChevronUpIcon,
  CommandIcon,
  CornerDownLeftIcon,
  OptionIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { cn } from "@/lib/cn"

/** Props for {@link Kbd}. */
export type KbdProps = useRender.ComponentProps<"kbd"> & {
  /** The key's name for screen readers, such as "Command". Pass it whenever the children are a drawing or a symbol. */
  label?: string | undefined
}

/** One key, drawn as a keycap. Inside a `KbdGroup` it is one segment of the group's cap. */
export function Kbd({
  label,
  render,
  className,
  children,
  ...props
}: KbdProps): React.ReactElement {
  return useRender({
    defaultTagName: "kbd",
    render,
    state: { slot: "kbd" },
    props: mergeProps<"kbd">(
      {
        className: cn(
          "relative inline-flex h-5 min-w-5 shrink-0 items-center justify-center overflow-hidden bg-muted px-1.25 font-sans text-foreground text-label [corner-shape:squircle]",
          "in-data-[slot=tooltip-content]:bg-background/15 in-data-[slot=tooltip-content]:text-background in-data-[slot=tooltip-content]:[--color-keycap-edge:color-mix(in_oklab,var(--color-background)_18%,transparent)] in-data-[slot=tooltip-content]:[--color-keycap-shade:transparent]",
          className
        ),
        children:
          label === undefined ? (
            children
          ) : (
            <>
              <span aria-hidden="true" className="inline-flex">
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
 * Keys pressed together, drawn as one cap split into a segment for each `Kbd`. A group of groups
 * draws no cap of its own and spaces them apart.
 */
export function KbdGroup({
  render,
  className,
  ...props
}: useRender.ComponentProps<"kbd">): React.ReactElement {
  return useRender({
    defaultTagName: "kbd",
    render,
    state: { slot: "kbd-group" },
    props: mergeProps<"kbd">(
      {
        className: cn(
          "relative inline-flex shrink-0 items-center gap-px overflow-hidden font-sans [corner-shape:squircle] has-data-[slot=kbd-group]:gap-related has-data-[slot=kbd-group]:overflow-visible",
          className
        ),
      },
      props
    ),
  })
}

/** Props for a key symbol, such as {@link KbdCommand}. */
export type KbdGlyphProps = Omit<
  React.ComponentProps<typeof HugeiconsIcon>,
  "icon" | "size" | "strokeWidth" | "absoluteStrokeWidth"
>

function glyph(icon: IconSvgElement, viewBox: string, props: KbdGlyphProps): React.ReactElement {
  return (
    <HugeiconsIcon
      aria-hidden="true"
      data-slot="kbd-glyph"
      viewBox={viewBox}
      {...props}
      icon={icon}
    />
  )
}

/** The ⌘ symbol at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdCommand(props: KbdGlyphProps): React.ReactElement {
  return glyph(CommandIcon, "3 3 18 18", props)
}

/** The ⇧ symbol at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdShift(props: KbdGlyphProps): React.ReactElement {
  return glyph(ArrowUpBigIcon, "5 3.5 14 17", props)
}

/** The ⌥ symbol at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdOption(props: KbdGlyphProps): React.ReactElement {
  return glyph(OptionIcon, "4 5 16 14", props)
}

/** The ⌃ symbol, as wide as a capital letter is high. Name its `Kbd` with `label`. */
export function KbdControl(props: KbdGlyphProps): React.ReactElement {
  return glyph(ChevronUpIcon, "6 9 12 6", props)
}

/** The ↵ symbol at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdReturn(props: KbdGlyphProps): React.ReactElement {
  return glyph(CornerDownLeftIcon, "4 4 16 16", props)
}

/** The ↑ symbol, at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdArrowUp(props: KbdGlyphProps): React.ReactElement {
  return glyph(ArrowUp02Icon, "6 5 12 14", props)
}

/** The ↓ symbol, at the height of a capital letter. Name its `Kbd` with `label`. */
export function KbdArrowDown(props: KbdGlyphProps): React.ReactElement {
  return glyph(ArrowDown02Icon, "6 5 12 14", props)
}

/** The ← symbol, as wide as a capital letter is high. Name its `Kbd` with `label`. */
export function KbdArrowLeft(props: KbdGlyphProps): React.ReactElement {
  return glyph(ArrowLeft02Icon, "5 6 14 12", props)
}

/** The → symbol, as wide as a capital letter is high. Name its `Kbd` with `label`. */
export function KbdArrowRight(props: KbdGlyphProps): React.ReactElement {
  return glyph(ArrowRight02Icon, "5 6 14 12", props)
}
