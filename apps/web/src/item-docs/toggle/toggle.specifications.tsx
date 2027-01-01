import { PinIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { ButtonLabel, ButtonMedia, buttonClass } from "@/components/button.tsx"
import type { ToggleProps } from "@/components/toggle.tsx"
import { cn } from "@/lib/cn.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { buttonMeasurements } from "../button/button.specifications.tsx"
import { forcedFocus } from "../forced-focus.ts"
import { drawSettledDisk, pressedNearEnd } from "../forced-press.ts"
import type { SourcedState, Specification } from "../specification.ts"
import { Looks } from "./toggle-looks.specifications.tsx"

export const toggleStates = [
  {
    name: "Off",
    change: "`outline` draws an edge; `ghost` draws none",
    from: ["border-control-border", "border-transparent"],
    Specimen: () => <Looks />,
  },
  {
    name: "On",
    change: "A tint and an inner shadow; `outline` also darkens its edge",
    from: ['[data-toggle][aria-pressed="true"]', "aria-pressed:border-foreground"],
    Specimen: () => <Looks defaultPressed />,
  },
  {
    name: "Hover",
    change: "A 4% layer, on or off",
    from: ["opacity: 0.04;"],
    Specimen: () => <Looks className="before:opacity-4" />,
  },
  {
    name: "Hover, on",
    change: "The 4% layer over the tint",
    from: ["opacity: 0.04;", '[data-toggle][aria-pressed="true"]'],
    Specimen: () => <Looks defaultPressed className="before:opacity-4" />,
  },
  {
    name: "Pressed",
    change: "An inner shadow and a disk from the pointer; no disk under reduced motion",
    from: ["pressFeedback", "press-disk"],
    Specimen: () => <Looks ref={drawSettledDisk} data-pressing="" style={pressedNearEnd} />,
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside",
    from: [
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => <Looks className={forcedFocus} />,
  },
  {
    name: "Disabled",
    change: "50% opacity",
    from: ["data-disabled:opacity-50"],
    Specimen: () => <Looks disabled />,
  },
  {
    name: "Disabled, on",
    change: "50% opacity; the tint, shadow and `outline` edge stay",
    from: ["data-disabled:opacity-50", '[data-toggle][aria-pressed="true"]'],
    Specimen: () => <Looks disabled defaultPressed />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const containerDetails = [
  { label: "Height", value: "32px", from: "h-8" },
  { label: "Side padding", value: "12px", from: "px-3" },
  { label: "Radius", value: "6px", from: "rounded-sm" },
  { label: "Edge off, outline", value: "control-border", from: "border-control-border" },
  { label: "Edge on, outline", value: "foreground", from: "aria-pressed:border-foreground" },
  { label: "Edge, ghost", value: "none", from: "border-transparent" },
  { label: "Tint on", value: "label color, 7% light and 12% dark", from: null },
  { label: "Shadow on", value: "inner, from the top edge", from: null },
] as const

const iconDetails = [
  { label: "Size", value: "16px", from: "[&_svg]:size-4" },
  { label: "Gap to label", value: "8px", from: "gap-related" },
  {
    label: "Side padding",
    value: "10px",
    from: "[&:has([data-slot=button-media]~:is([data-slot=button-label],[data-slot=button-addon]))]:ps-2.5",
  },
  { label: "Part", value: "ButtonMedia", from: null },
] as const

const labelDetails = [
  { label: "Text", value: "14px", from: "text-body" },
  { label: "Weight", value: "500", from: "font-medium" },
  { label: "Color", value: "foreground", from: "text-foreground" },
] as const

function ToggleAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <div
        data-anatomy-box
        className={cn(
          buttonClass({ variant: "outline" }),
          "cursor-default border-foreground bg-[color-mix(in_oklab,currentColor_calc(var(--state-pressed-opacity,0.07)*100%),transparent)] shadow-[inset_0_2px_3px_var(--color-press-shadow)]",
          "sm:h-16 sm:gap-4 sm:px-6 sm:text-3xl ps-2.5 sm:ps-5 sm:pointer-coarse:h-16 sm:[&_svg]:size-8"
        )}
      >
        <AnatomyPart n={2} side="up">
          <ButtonMedia>
            <HugeiconsIcon icon={PinIcon} aria-hidden="true" />
          </ButtonMedia>
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <ButtonLabel>Pin</ButtonLabel>
        </AnatomyPart>
      </div>
    </AnatomyContainer>
  )
}

const sizes: ReadonlyArray<NonNullable<ToggleProps["size"]>> = ["sm", "md"]

export const toggleMeasurements = buttonMeasurements.filter((row) =>
  sizes.some((size) => size === row.name)
)

const [firstSize, ...otherSizes] = toggleMeasurements

export const toggleSpecification: Specification = {
  configurations: [
    { setting: "Variant", values: "`outline` (default), `ghost`", unavailable: null },
    { setting: "Size", values: "`sm`, `md` (default)", unavailable: null },
    { setting: "Pressed", values: "On, off", unavailable: null },
    { setting: "Disabled", values: "On, off", unavailable: null },
  ],
  anatomy: {
    Drawing: ToggleAnatomy,
    parts: [
      { name: "Container", details: containerDetails },
      { name: "Icon", details: iconDetails },
      { name: "Label", details: labelDetails },
    ],
  },
  states: toggleStates,
  measurements: firstSize && {
    columns: [
      "Height",
      "Touch height",
      "Side padding",
      "Padding by icon or addon",
      "Text size",
      "Weight",
      "Icon",
    ],
    rows: [firstSize, ...otherSizes],
  },
}
