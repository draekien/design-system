import { mergeProps } from "@base-ui/react/merge-props"
import { Tooltip } from "@base-ui/react/tooltip"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority"
import type * as React from "react"
import { CardName, CardSubject } from "@/components/card"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"
import { cn } from "@/lib/cn"

const toggleClass = [
  "[&[aria-pressed]]:relative [&[aria-pressed]]:cursor-pointer [&[aria-pressed]]:justify-center [&[aria-pressed]]:pointer-coarse:min-w-hit-coarse [&[aria-pressed]]:*:data-[slot=chip-media]:text-current",
  "aria-pressed:border-foreground aria-[pressed=false]:border-control-border aria-[pressed=false]:text-muted-foreground",
  "[&[aria-pressed]]:not-data-disabled:hover:bg-foreground/7 [&[aria-pressed]]:not-data-disabled:hover:text-foreground [&[aria-pressed]]:data-disabled:cursor-not-allowed [&[aria-pressed]]:data-disabled:opacity-50",
  "[&[aria-pressed]]:after:absolute [&[aria-pressed]]:after:inset-x-0 [&[aria-pressed]]:after:top-1/2 [&[aria-pressed]]:after:h-hit-min [&[aria-pressed]]:after:-translate-y-1/2 [&[aria-pressed]]:pointer-coarse:after:h-hit-coarse",
]

const chipVariants = cva(
  "inline-flex h-6 min-w-0 max-w-full shrink items-center gap-1 border border-border px-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring has-data-[slot=chip-action]:pr-0 has-data-[slot=chip-segment]:gap-0 has-data-[slot=chip-segment]:border-control-border has-data-[slot=chip-segment]:pr-0 has-data-[slot=chip-segment]:*:data-[slot=chip-action]:rounded-s-none has-data-[slot=chip-segment]:*:data-[slot=chip-action]:border-s has-data-[slot=chip-segment]:*:data-[slot=chip-action]:border-control-border has-data-[slot=chip-segment]:*:data-[slot=chip-action]:pointer-coarse:w-hit-coarse has-data-[slot=chip-segment]:*:data-[slot=chip-name]:pe-1.5 has-data-[slot=chip-segment]:*:data-[slot=chip-name]:text-muted-foreground",
  {
    variants: {
      shape: {
        pill: "rounded-full has-data-[slot=avatar]:pl-1 *:data-[slot=chip-action]:rounded-full",
        badge: "rounded-sm",
      },
    },
  }
)

/** Props for {@link Chip}. */
export type ChipProps = useRender.ComponentProps<"span"> & {
  /** `"pill"` has round ends; `"badge"` has 6px (`--radius-sm`) corners. A `ChipAction` inside follows it. */
  shape?: "pill" | "badge"
}

/**
 * One value of a property that holds several, such as one of a record's labels: a 24px pill with a
 * 1px edge around an optional `ChipMedia`, a `ChipName` and an optional `ChipAction`, 4px apart.
 * Chips in a run sit `gap-related` apart. Put a chip inside a
 * `PreviewCardTrigger` to say more about its value, or render it as a trigger with `render`, such
 * as `render={<Popover.Trigger nativeButton={false} />}`.
 *
 * Render a badge chip as a Base UI `Toggle`, `shape="badge" render={<Toggle value="owner" />}`, for a choice that
 * is on or off, such as whether each row shows its owner. While pressed, its edge and word are
 * Ink; while not, its edge is Control Edge (3:1) and its word Muted Ink. It turns Ink on a 7% Ink
 * tint on hover, draws its focus ring 2px outside, and has a 24px hit area, 44px on a touch screen.
 * Give it a `ChipMedia` icon that changes with the state, such as an eye and a struck-through eye,
 * so the state is never colour alone, and put a run of them in a `ToggleGroup` with `multiple`.
 */
export function Chip({
  render,
  shape = "pill",
  className,
  ...props
}: ChipProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "chip", shape },
    props: mergeProps<"span">(
      { className: cn(chipVariants({ shape }), toggleClass, className) },
      props
    ),
  })
}

/** The value in words, such as "Security"; it truncates when the chip is narrower than its text. */
export function ChipName({
  className,
  ...props
}: React.ComponentProps<"span">): React.ReactElement {
  return <span data-slot="chip-name" className={cn("min-w-0 truncate", className)} {...props} />
}

/**
 * One muted 14px icon, or a 16px `Avatar` for a person, before the `ChipName`. It is hidden from
 * screen readers: the name says what the value is. Never a colour dot alone.
 */
export function ChipMedia({
  className,
  ...props
}: React.ComponentProps<"span">): React.ReactElement {
  return (
    <span
      data-slot="chip-media"
      aria-hidden="true"
      className={cn(
        "flex size-3.5 shrink-0 items-center justify-center text-muted-foreground has-data-[slot=avatar]:size-4 *:data-[slot=avatar]:[--avatar-size:--spacing(4)] [&_svg]:size-full",
        className
      )}
      {...props}
    />
  )
}

function ChipTooltipPopup({ children }: { children: string }): React.ReactElement {
  return (
    <Tooltip.Portal>
      <Tooltip.Positioner side="top" sideOffset={4} className="z-popover">
        <Tooltip.Popup className="rounded-sm bg-foreground px-1.5 py-0.5 text-background text-xs">
          {children}
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  )
}

/** Props for {@link ChipSegment}. */
export type ChipSegmentProps = Omit<React.ComponentProps<"button">, "aria-label"> &
  Readonly<{
    /** The choice in words, such as "includes any of", when the segment draws a symbol such as ∪; read by screen readers and shown in a tooltip. */
    label?: string
  }>

/**
 * One part of a filter chip that opens a choice, such as its operator or its value: a 22px button
 * after a 1px divider, muted unless it holds a `ChipName`, with a 24px hit area, and on a touch
 * screen at least 44px wide and tall, as is the `ChipAction` after it, so no two hit areas overlap.
 * Render it as a trigger, such as `<Menu.Trigger render={<ChipSegment />}>`. A chip that holds one
 * draws a 3:1 edge, and its own `ChipName` names the property, such as "Label".
 * Give that chip `role="group"` and an `aria-label` such as "Label filter".
 * It draws a child `svg` at 14px. Given a `label`, it shows the label in a tooltip: draw the
 * symbol as an `svg` with `aria-hidden`, and list each symbol beside its word in the menu it opens.
 */
export function ChipSegment({
  label,
  type = "button",
  className,
  children,
  ...props
}: ChipSegmentProps): React.ReactElement {
  const segment = {
    "data-slot": "chip-segment",
    type,
    "aria-label": label,
    className: cn(
      "relative inline-flex h-5.5 min-w-hit-min pointer-coarse:min-w-hit-coarse items-center justify-center gap-1 whitespace-nowrap border-control-border border-s px-1.5 text-muted-foreground last:rounded-e-sm enabled:cursor-pointer enabled:hover:bg-foreground/7 enabled:hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 [&>svg]:size-3.5 data-popup-open:bg-foreground/7 data-popup-open:text-foreground [&_[data-slot=chip-name]]:text-foreground",
      "focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
      "after:absolute after:inset-x-0 after:top-1/2 after:h-hit-min after:-translate-y-1/2 pointer-coarse:after:h-hit-coarse",
      className
    ),
    ...props,
  }
  if (label === undefined) {
    return <button {...segment}>{children}</button>
  }
  return (
    <Tooltip.Root>
      <Tooltip.Trigger delay={300} render={<button {...segment} />}>
        {children}
      </Tooltip.Trigger>
      <ChipTooltipPopup>{label}</ChipTooltipPopup>
    </Tooltip.Root>
  )
}

/** Props for {@link ChipAction}. */
export type ChipActionProps = Omit<React.ComponentProps<"button">, "aria-label"> &
  Readonly<{
    /** The action and the value it acts on, such as "Remove Security"; read by screen readers and shown in a tooltip. */
    label: string
  }>

/**
 * A 22px icon button after the `ChipName`, such as a remove button; it draws an × unless given
 * another icon. Its hit area is 24px, and 44px on a touch screen, so a run of chips holding it sets
 * `pointer-coarse:gap-y-hit-coarse-gap` to keep stacked hit areas apart. Never put it in a chip that is
 * itself a button or link, and never on a row's chips at rest.
 */
export function ChipAction({
  label,
  type = "button",
  className,
  children,
  ...props
}: ChipActionProps): React.ReactElement {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        delay={300}
        render={
          <button
            data-slot="chip-action"
            type={type}
            aria-label={label}
            className={cn(
              "relative inline-flex size-5.5 shrink-0 items-center justify-center rounded-sm text-muted-foreground enabled:cursor-pointer enabled:hover:bg-foreground/7 enabled:hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 [&>svg]:size-3",
              "focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
              "after:absolute after:top-1/2 after:left-1/2 after:size-hit-min after:-translate-1/2 pointer-coarse:after:size-hit-coarse",
              className
            )}
            {...props}
          />
        }
      >
        {children ?? (
          <svg
            viewBox="0 0 12 12"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 3l6 6M9 3l-6 6" strokeLinecap="round" />
          </svg>
        )}
      </Tooltip.Trigger>
      <ChipTooltipPopup>{label}</ChipTooltipPopup>
    </Tooltip.Root>
  )
}

/** Props for {@link ChipMore}. */
export type ChipMoreProps = Omit<React.ComponentProps<typeof PreviewCardTrigger>, "children"> &
  Readonly<{
    /** The values the run does not draw as chips, such as `["Audit", "Compliance"]`. */
    values: ReadonlyArray<string>
    /** The property's noun in each plural form, such as `{ one: "label", other: "labels" }`. */
    noun: Readonly<{ one: string; other: string }>
    /** The shape of the run it ends, used for its own chip and the chips in its hover card. */
    shape?: ChipProps["shape"]
  }>

/**
 * The chip that ends a run in place of the values it does not draw: `+2`, read by screen readers
 * as "2 more labels: Audit, Compliance", with a hover card that draws each of them as a chip. Draws nothing when
 * `values` is empty. Other props go to its `PreviewCardTrigger`.
 */
export function ChipMore({
  values,
  noun,
  shape = "pill",
  className,
  ...props
}: ChipMoreProps): React.ReactElement | null {
  if (values.length === 0) {
    return null
  }
  const count = `${values.length} more ${values.length === 1 ? noun.one : noun.other}`
  const names = values.join(", ")
  return (
    <PreviewCard>
      <PreviewCardTrigger
        className={cn(shape === "pill" ? "rounded-full" : "rounded-sm", className)}
        {...props}
      >
        <Chip shape={shape} className="tabular-nums">
          <span aria-hidden="true">+{values.length}</span>
          <span className="sr-only">
            {count}: {names}
          </span>
        </Chip>
      </PreviewCardTrigger>
      <PreviewCardContent>
        <CardSubject>
          <CardName>{count}</CardName>
        </CardSubject>
        <span className="flex flex-wrap gap-related">
          {values.map((value) => (
            <Chip key={value} shape={shape}>
              <ChipName>{value}</ChipName>
            </Chip>
          ))}
        </span>
      </PreviewCardContent>
    </PreviewCard>
  )
}
