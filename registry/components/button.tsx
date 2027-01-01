import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority"
import * as React from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/cn"
import { pressFeedback, releasePointer } from "@/lib/press-feedback"

type ButtonSize = "sm" | "md" | "icon-sm" | "icon"

/**
 * A button's look: a `variant`, the shape it is drawn in; a `color` that variant allows; and a
 * `size`, which `inline` and `hero` do not take. `filled`, the default variant, and `hero` default
 * to `primary`; the others default to `neutral`.
 */
export type ButtonLook =
  | {
      variant?: "filled" | "outline" | "ghost" | undefined
      color?: undefined
      size?: ButtonSize | undefined
    }
  | {
      variant?: "filled" | undefined
      /** `filled` takes `primary`, `secondary` or `destructive`; `ghost` takes `neutral` or `destructive`; `hero` takes `primary`; `outline` and `inline` take `neutral`. */
      color?: "primary" | "secondary" | "destructive" | undefined
      size?: ButtonSize | undefined
    }
  | { variant: "outline"; color?: "neutral" | undefined; size?: ButtonSize | undefined }
  | {
      variant: "ghost"
      color?: "neutral" | "destructive" | undefined
      size?: ButtonSize | undefined
    }
  | { variant: "hero"; color?: "primary" | undefined; size?: undefined }
  | { variant: "inline"; color?: "neutral" | undefined; size?: undefined }

type ButtonVariant = NonNullable<ButtonLook["variant"]>

type ButtonColor = NonNullable<ButtonLook["color"]>

type ButtonNaming =
  | {
      size: "icon-sm" | "icon"
      /** Names an icon-only button; wrap it in a tooltip that shows the same words and its key. */
      "aria-label": string
      /** An icon-only button takes neither hook; check intent with a popover or a dialog. */
      confirmation?: never
    }
  | { size?: "sm" | "md" | undefined }

const baseClass = cn(
  "group/button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-related whitespace-nowrap rounded-sm border border-transparent font-medium select-none",
  "focus-visible:z-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-loading:cursor-progress data-loading:opacity-100",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0"
)

const contentClass = "inline-flex items-center gap-related"

const heroStreak = <span data-slot="button-streak" aria-hidden="true" />

const coarseOutsetClass =
  "pointer-coarse:after:absolute pointer-coarse:after:-inset-hit-outset pointer-coarse:after:-m-px"

const smallProgressClass = "[--button-progress-bottom:1px] [--button-progress-inset:--spacing(1)]"

const sizeClass = {
  sm: cn(
    "h-6 px-2 text-label has-data-[icon=inline-start]:ps-1.5 has-data-[icon=inline-end]:pe-1.5 has-data-[align=inline-start]:ps-1.5 has-data-[align=inline-end]:pe-1.5 [&_svg]:size-3.5",
    coarseOutsetClass,
    smallProgressClass
  ),
  md: "h-8 px-3 text-body has-data-[icon=inline-start]:ps-2.5 has-data-[icon=inline-end]:pe-2.5 has-data-[align=inline-start]:ps-2.5 has-data-[align=inline-end]:pe-2.5 pointer-coarse:h-hit-coarse [&_[data-align=inline-end]]:ms-1 [&_[data-align=inline-start]]:me-1 [&_svg]:size-4",
  "icon-sm": cn("size-6 [&_svg]:size-3.5", coarseOutsetClass, smallProgressClass),
  icon: "size-8 pointer-coarse:size-hit-coarse [&_svg]:size-4",
  hero: "h-10 px-5 font-semibold font-stretch-semi-expanded text-body has-data-[icon=inline-start]:ps-4 has-data-[icon=inline-end]:pe-4 has-data-[align=inline-start]:ps-4 has-data-[align=inline-end]:pe-4 pointer-coarse:h-hit-coarse [&_[data-align=inline-end]]:ms-1 [&_[data-align=inline-start]]:me-1 [&_svg]:size-4",
  inline:
    "h-auto rounded-none border-0 border-current/30 border-b p-0 hover:border-current data-loading:border-transparent after:absolute after:top-1/2 after:left-1/2 after:h-hit-min after:w-full after:-translate-x-1/2 after:-translate-y-1/2 pointer-coarse:after:h-hit-coarse pointer-coarse:after:min-w-hit-coarse [&_svg]:size-4",
} as const

const litEdgeClass = "button-lit-edge"

const litFillClass = cn(
  litEdgeClass,
  "bg-linear-to-b bg-origin-border from-lit-sheen to-transparent to-55%"
)

const primaryClass = cn(
  "button-disk-light border-ring bg-primary text-primary-foreground",
  litFillClass
)

const destructiveFillClass = cn(
  "button-disk-light border-destructive bg-destructive text-background",
  litEdgeClass
)

const buttonVariants = cva(baseClass, {
  variants: {
    size: sizeClass,
    variant: {
      filled: "",
      outline: cn("border-control-border text-foreground", litEdgeClass),
      ghost: "data-loading:bg-state-active",
      hero: "",
      inline: "",
    },
    color: { primary: "", secondary: "", destructive: "", neutral: "" },
  },
  compoundVariants: [
    { variant: ["filled", "hero"], color: "primary", class: primaryClass },
    {
      variant: "filled",
      color: "secondary",
      class: cn("bg-secondary text-secondary-foreground", litFillClass),
    },
    { variant: "filled", color: "destructive", class: destructiveFillClass },
    { variant: "ghost", color: "neutral", class: "text-foreground" },
    { variant: "ghost", color: "destructive", class: "text-destructive" },
  ],
})

function colorOf(variant: ButtonVariant, color: ButtonColor | undefined): ButtonColor {
  return color ?? (variant === "filled" || variant === "hero" ? "primary" : "neutral")
}

/**
 * The classes of a button with this look, for an `<a>` that navigates but looks like a button.
 * Set `data-slot="button"`, `data-variant` and `data-color` on the link too, so it takes the hover
 * and press layers. For a link, use {@link ButtonLink}, which sets all three and draws the `hero`
 * streak.
 */
// biome-ignore lint/style/useComponentExportOnlyModules: links that look like buttons take their classes from this function
export function buttonClass({ variant = "filled", color, size }: ButtonLook = {}): string {
  return lookClass(variant, colorOf(variant, color), size)
}

function lookClass(
  variant: ButtonVariant,
  color: ButtonColor,
  size: ButtonSize | undefined
): string {
  const sized = variant === "inline" || variant === "hero" ? variant : (size ?? "md")
  return cn(buttonVariants({ size: sized, variant, color }))
}

function PressLayer(): React.ReactElement {
  return <span data-slot="press-layer" aria-hidden="true" />
}

/** What `useConfirmAction` or `useHoldAction` gives `Button` to draw while it asks or is held. */
export type ButtonConfirmation = { verb: string; question: string; isAsking: boolean } & (
  | { kind: "press" }
  | { kind: "hold"; isHolding: boolean; isHinting: boolean }
)

/** Props for {@link Button}. */
export type ButtonProps = Omit<ButtonPrimitive.Props, "className" | "color"> &
  ButtonLook &
  ButtonNaming & {
    className?: string | undefined
    /**
     * Set while the action runs: a bar slides along the bottom edge, a ghost button also holds a
     * tint, screen readers hear the button as busy, it keeps focus and ignores presses. Announce
     * the work in a polite live region beside it.
     */
    loading?: boolean | undefined
    /**
     * Spread from `useConfirmAction` or `useHoldAction`, on a button with a text label. While the
     * button asks, it reads `Confirm` and the verb and announces `question`, and keeps its variant and
     * color: a filled destructive button mixes its fill 30% towards the foreground, and a ghost or
     * outline button takes a tint. A hold
     * button shows the tooltip `Press and hold`, draws a fill that grows while it is held, and reads
     * `Hold to` and the verb while held and for 2 seconds after an early release, which it also
     * announces. A `ButtonAddon` that is a direct child stays beside each of those labels, so its
     * count stays readable. The button is as wide as its longest label.
     */
    confirmation?: ButtonConfirmation | undefined
  }

function pressOf(variant: ButtonVariant): Partial<typeof pressFeedback> {
  return variant === "inline" ? { onPointerDown: releasePointer } : pressFeedback
}

function armedClass(variant: ButtonVariant): string {
  return variant === "ghost" || variant === "outline" ? "bg-state-active" : ""
}

function slotOf(props: object): unknown {
  const given = "data-slot" in props ? props["data-slot"] : undefined
  return given === undefined || given === "tooltip-trigger" ? "button" : given
}

function relabel(children: React.ReactNode, text: string): React.ReactElement {
  const addons = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<ButtonAddonProps> =>
      React.isValidElement(child) && child.type === ButtonAddon
  )
  return (
    <>
      {addons.filter((addon) => addon.props.align === "inline-start")}
      {text}
      {addons.filter((addon) => addon.props.align !== "inline-start")}
    </>
  )
}

function StackedLabel({
  labels,
  shown,
}: {
  labels: ReadonlyArray<React.ReactNode>
  shown: number
}): React.ReactElement {
  return (
    <span className="grid justify-items-center">
      {labels.map((label, index) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: the labels keep their order
          key={index}
          aria-hidden={index !== shown}
          className={cn(contentClass, "col-start-1 row-start-1", index !== shown && "invisible")}
        >
          {label}
        </span>
      ))}
    </span>
  )
}

function holdLabel(verb: string): string {
  return `Hold to ${verb}`
}

function announcement(confirmation: ButtonConfirmation): string {
  if (confirmation.isAsking) {
    return confirmation.question
  }
  return confirmation.kind === "hold" && confirmation.isHinting ? holdLabel(confirmation.verb) : ""
}

function confirmationLabel(
  confirmation: ButtonConfirmation,
  label: React.ReactNode
): React.ReactElement {
  const { verb, isAsking } = confirmation
  const isHeld = confirmation.kind === "hold" && (confirmation.isHolding || confirmation.isHinting)
  const labels = [label, relabel(label, `Confirm ${verb}`)]
  if (confirmation.kind === "hold") {
    labels.push(relabel(label, holdLabel(verb)))
  }
  return <StackedLabel labels={labels} shown={isHeld ? 2 : Number(isAsking)} />
}

/**
 * A button on Base UI Button. Mark a leading icon `data-icon="inline-start"` and a trailing one
 * `data-icon="inline-end"` so the padding on that side trims to the icon. Releasing the pointer
 * off the button runs nothing. Before an action that cannot be undone, check intent: spread
 * `useHoldAction` or `useConfirmAction` when the label and the surface say everything a person
 * needs, and open an `AlertDialog` when the person needs a consequence stated or has a choice to
 * make. An icon-only button takes neither hook: open a popover or a dialog from it. A hold button
 * brings its own tooltip, so do not wrap it in another. A press deepens the inset shadow towards
 * the pointer and grows a disk from it; a hold button draws no disk, and an `inline` button neither.
 * Render a link that looks like a button with `ButtonLink`, never through `render`.
 */
export function Button({
  variant = "filled",
  color,
  size,
  loading = false,
  disabled = false,
  focusableWhenDisabled = false,
  confirmation,
  className,
  children,
  ...props
}: ButtonProps): React.ReactElement {
  const isAsking = confirmation?.isAsking === true
  const drawn = colorOf(variant, color)
  const button = (
    <ButtonPrimitive
      data-variant={variant}
      data-color={drawn}
      data-loading={loading ? "" : undefined}
      data-asking={isAsking ? "" : undefined}
      data-holding={confirmation?.kind === "hold" && confirmation.isHolding ? "" : undefined}
      aria-busy={loading ? true : undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading ? true : focusableWhenDisabled}
      className={cn(lookClass(variant, drawn, size), className, isAsking && armedClass(variant))}
      {...mergeProps<typeof ButtonPrimitive>(pressOf(variant), props)}
      data-slot={slotOf(props)}
    >
      {variant === "inline" || confirmation?.kind === "hold" ? null : <PressLayer />}
      {variant === "hero" ? heroStreak : null}
      {confirmation?.kind === "hold" ? (
        <span data-slot="hold-button-fill" aria-hidden="true" />
      ) : null}
      <span data-slot="button-content" className={contentClass}>
        {confirmation === undefined ? children : confirmationLabel(confirmation, children)}
      </span>
      {loading ? <span data-slot="button-progress" aria-hidden="true" /> : null}
    </ButtonPrimitive>
  )

  if (confirmation === undefined) {
    return button
  }
  return (
    <>
      {confirmation.kind === "hold" ? (
        <Tooltip
          disabled={
            disabled || loading || confirmation.isHolding || confirmation.isHinting || isAsking
          }
        >
          <TooltipTrigger render={button} />
          <TooltipContent>Press and hold</TooltipContent>
        </Tooltip>
      ) : (
        button
      )}
      <span role="status" className="sr-only">
        {announcement(confirmation)}
      </span>
    </>
  )
}

type ButtonLinkNaming =
  | {
      size: "icon-sm" | "icon"
      /** Names an icon-only link; wrap it in a tooltip that shows the same words. */
      "aria-label": string
    }
  | { size?: "sm" | "md" | undefined }

/** Props for {@link ButtonLink}. */
export type ButtonLinkProps = Omit<useRender.ComponentProps<"a">, "className" | "color"> &
  ButtonLook &
  ButtonLinkNaming & { className?: string | undefined }

/**
 * A link that looks like a button, for going to another page. It is an `<a>`, so screen readers
 * announce a link. Pass a router's link as `render`. A `hero` link draws the hero streak.
 */
export function ButtonLink({
  variant = "filled",
  color,
  size,
  render,
  className,
  children,
  ...props
}: ButtonLinkProps): React.ReactElement {
  const drawn = colorOf(variant, color)
  const linkProps = {
    ...mergeProps<"a">(
      {
        ...pressOf(variant),
        className: cn(lookClass(variant, drawn, size), className),
        children: (
          <>
            {variant === "inline" ? null : <PressLayer />}
            {variant === "hero" ? heroStreak : null}
            {children}
          </>
        ),
      },
      props
    ),
    "data-slot": slotOf(props),
  }
  return useRender({
    defaultTagName: "a",
    render,
    state: { slot: "button", variant, color: drawn },
    props: linkProps,
  })
}

/** Props for {@link ButtonAddon}. */
export type ButtonAddonProps = useRender.ComponentProps<"span"> & {
  /**
   * The side of the label it is placed on, before or after the label in the button's children;
   * the button's padding on that side trims to it. Defaults to `inline-end`.
   */
  align?: "inline-start" | "inline-end" | undefined
}

/**
 * Content beside a button's label, such as an icon with a count, or a key. Icons in it are muted
 * until the button is hovered, and it shows the short form of any part with `data-abbreviation`,
 * such as `Figure`'s `128K`, while screen readers read the long form. Add the count's unit for
 * screen readers in an `sr-only` span.
 */
export function ButtonAddon({
  align = "inline-end",
  render,
  className,
  ...props
}: ButtonAddonProps): React.ReactElement {
  const addon = useRender({
    defaultTagName: "span",
    render,
    state: { slot: "button-addon", align },
    props: mergeProps<"span">(
      {
        className: cn(
          "inline-flex items-center gap-1 font-normal tabular-nums",
          "[&_svg]:text-current/55 [&_svg]:transition-colors [&_svg]:duration-quick [&_svg]:ease-out group-hover/button:[&_svg]:text-current",
          "**:data-[abbreviation=long]:sr-only **:data-[abbreviation=short]:inline",
          className
        ),
      },
      props
    ),
  })

  return align === "inline-start" ? <>{addon} </> : <> {addon}</>
}
