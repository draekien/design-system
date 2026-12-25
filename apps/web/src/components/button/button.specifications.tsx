import { ArrowRight02Icon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Button,
  ButtonAddon,
  type ButtonConfirmation,
  type ButtonLook,
  buttonClass,
} from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import type { SourcedValue, Specification } from "../specification.ts"
import { Looks } from "./button-looks.specifications.tsx"

export const buttonColors = [
  {
    name: "primary",
    look: { color: "primary" },
    container: "bg-primary",
    label: "text-primary-foreground",
    border: "border-ring",
  },
  {
    name: "secondary",
    look: { color: "secondary" },
    container: "bg-secondary",
    label: "text-secondary-foreground",
    border: null,
  },
  {
    name: "outline",
    look: { variant: "outline" },
    container: null,
    label: "text-foreground",
    border: "border-control-border",
  },
  {
    name: "ghost",
    look: { variant: "ghost" },
    container: null,
    label: "text-foreground",
    border: null,
  },
  {
    name: "destructive",
    look: { color: "destructive" },
    container: "bg-destructive",
    label: "text-background",
    border: "border-destructive",
  },
  {
    name: "ghost destructive",
    look: { variant: "ghost", color: "destructive" },
    container: null,
    label: "text-destructive",
    border: null,
  },
  {
    name: "hero",
    look: { variant: "hero" },
    container: "bg-primary",
    label: "text-primary-foreground",
    border: "border-ring",
  },
  {
    name: "inline",
    look: { variant: "inline" },
    container: null,
    label: "inherits",
    border: null,
  },
] as const satisfies ReadonlyArray<{
  name: string
  look: ButtonLook
  container: string | null
  label: string | null
  border: string | null
}>

function px(value: number, from: string): SourcedValue {
  return { value: `${value}px`, from }
}

const smallTouch = px(44, "pointer-coarse:after:-inset-hit-outset pointer-coarse:after:-m-px")

const medium: SourcedValue = { value: "500", from: "font-medium" }

const inherited: SourcedValue = { value: "inherits", from: null }

export const buttonMeasurements = [
  {
    name: "sm",
    look: { size: "sm" },
    cells: [
      px(24, "h-6"),
      smallTouch,
      px(8, "px-2"),
      px(6, "has-data-[icon=inline-start]:ps-1.5"),
      px(12, "text-label"),
      medium,
      px(14, "[&_svg]:size-3.5"),
    ],
  },
  {
    name: "md",
    look: { size: "md" },
    cells: [
      px(32, "h-8"),
      px(44, "pointer-coarse:h-hit-coarse"),
      px(12, "px-3"),
      px(10, "has-data-[icon=inline-start]:ps-2.5"),
      px(14, "text-body"),
      medium,
      px(16, "[&_svg]:size-4"),
    ],
  },
  {
    name: "icon-sm",
    look: { size: "icon-sm" },
    cells: [px(24, "size-6"), smallTouch, null, null, null, null, px(14, "[&_svg]:size-3.5")],
  },
  {
    name: "icon",
    look: { size: "icon" },
    cells: [
      px(32, "size-8"),
      px(44, "pointer-coarse:size-hit-coarse"),
      null,
      null,
      null,
      null,
      px(16, "[&_svg]:size-4"),
    ],
  },
  {
    name: "hero",
    look: { variant: "hero" },
    cells: [
      px(40, "h-10"),
      px(44, "pointer-coarse:h-hit-coarse"),
      px(20, "px-5"),
      px(16, "has-data-[icon=inline-start]:ps-4"),
      px(14, "text-body"),
      { value: "600", from: "font-semibold" },
      px(16, "[&_svg]:size-4"),
    ],
  },
  {
    name: "inline",
    look: { variant: "inline" },
    cells: [
      { value: "auto", from: "h-auto" },
      px(44, "pointer-coarse:after:h-hit-coarse"),
      px(0, "p-0"),
      px(0, "p-0"),
      inherited,
      medium,
      px(16, "[&_svg]:size-4"),
    ],
  },
] as const satisfies ReadonlyArray<{
  name: string
  look: ButtonLook
  cells: ReadonlyArray<SourcedValue | null>
}>

const hoverLayer = "before:opacity-4"

const destructiveHoverLayer = "before:opacity-15"

export const forcedLayers = [
  [hoverLayer, 4],
  [destructiveHoverLayer, 15],
] as const

const pressedNearEnd: React.CSSProperties &
  Record<"--button-press-x" | "--button-press-y", number> = {
  "--button-press-x": 0.8,
  "--button-press-y": 0,
}

function drawSettledDisk(button: HTMLElement | null): void {
  const disk = document.createElement("span")
  disk.dataset.slot = "button-disk"
  Object.assign(disk.style, { left: "90%", top: "50%", width: "220%", aspectRatio: "1" })
  button?.querySelector("[data-slot=button-press]")?.replaceChildren(disk)
}

const asked = { verb: "close", question: "Close March?" }

const confirming: ButtonConfirmation = { ...asked, kind: "press", isAsking: true }

const holding: ButtonConfirmation = {
  ...asked,
  kind: "hold",
  isAsking: false,
  isHolding: true,
  isHinting: false,
}

export const buttonStates = [
  {
    name: "Rest",
    change: "A light top and dark bottom edge, with a gradient on `secondary`",
    from: ["button-lit-edge", "from-lit-sheen"],
    Specimen: () => <Looks />,
  },
  {
    name: "Hover",
    change: "A 4% layer; 15% on filled `destructive`",
    from: ["opacity: 0.04;", "opacity: 0.15;"],
    Specimen: () => <Looks className={hoverLayer} destructiveClassName={destructiveHoverLayer} />,
  },
  {
    name: "Pressed",
    change: "An inset shadow and a disk from the pointer; no disk under reduced motion",
    from: ["data-pressed", "button-disk", "opacity: 0.07;"],
    Specimen: () => <Looks ref={drawSettledDisk} data-pressed="" style={pressedNearEnd} />,
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside",
    from: [
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => <Looks className="outline-2 outline-ring outline-offset-2 outline-solid" />,
  },
  {
    name: "Disabled",
    change: "50% opacity",
    from: ["data-disabled:opacity-50"],
    Specimen: () => <Looks disabled />,
  },
  {
    name: "Loading",
    change: "A bar slides along the bottom edge; `ghost` also takes a tint",
    from: ["data-loading:bg-state-active", "button-progress"],
    Specimen: () => <Looks loading />,
  },
  {
    name: "Confirming",
    change:
      "The primary look; filled `destructive` mixes its fill 30% towards the foreground, and `ghost` takes a tint",
    from: ["bg-destructive text-background", 'return "bg-state-active"'],
    Specimen: () => <Looks confirmation={confirming} />,
  },
  {
    name: "Holding",
    change: "A fill grows from the start, 25% on filled `destructive` and 14% on the others",
    from: ["opacity: 0.14;", "opacity: 0.25;"],
    Specimen: () => <Looks confirmation={holding} />,
  },
] as const satisfies ReadonlyArray<{
  name: string
  change: string | null
  from: ReadonlyArray<string>
  Specimen: React.ComponentType
}>

const containerDetails = [
  { label: "Height", value: "32px", from: "h-8" },
  { label: "Side padding", value: "12px", from: "px-3" },
  {
    label: "Beside an icon or addon",
    value: "10px",
    from: "has-data-[icon=inline-start]:ps-2.5",
  },
  { label: "Radius", value: "6px", from: "rounded-sm" },
  { label: "Fill", value: "secondary", from: "bg-secondary" },
] as const

const iconDetails = [
  { label: "Size", value: "16px", from: "[&_svg]:size-4" },
  { label: "Gap to label", value: "8px", from: "gap-related" },
  { label: "Side padding", value: "10px", from: "has-data-[icon=inline-start]:ps-2.5" },
  { label: "Mark", value: "data-icon", from: "data-icon" },
] as const

const labelDetails = [
  { label: "Text", value: "14px", from: "text-body" },
  { label: "Weight", ...medium },
  { label: "Color", value: "secondary-foreground", from: "text-secondary-foreground" },
] as const

const addonDetails = [
  { label: "Gap to label", value: "12px", from: "[&_[data-align=inline-end]]:ms-1" },
  { label: "Weight", value: "400", from: "font-normal" },
  { label: "Figures", value: "tabular", from: "tabular-nums" },
  { label: "Part", value: "ButtonAddon", from: null },
] as const

function ButtonAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <div
        data-anatomy-box
        className={cn(
          buttonClass({ color: "secondary" }),
          "cursor-default sm:h-16 sm:gap-4 sm:text-3xl sm:has-data-[align=inline-end]:pe-5 sm:has-data-[icon=inline-start]:ps-5 sm:pointer-coarse:h-16 sm:[&_svg]:size-8"
        )}
      >
        <AnatomyPart n={2} side="up">
          <HugeiconsIcon icon={StarIcon} data-icon="inline-start" aria-hidden="true" />
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          Star
        </AnatomyPart>
        <AnatomyPart n={4} side="up" className="ms-1 sm:ms-2">
          <ButtonAddon className="ms-0!">128K</ButtonAddon>
        </AnatomyPart>
      </div>
    </AnatomyContainer>
  )
}

export function asProps(look: ButtonLook): string {
  return Object.entries(look)
    .map(([prop, value]) => `${prop}="${value}"`)
    .join(" ")
}

const variantRows = [
  {
    name: asProps({ color: "primary" }),
    use: "The one main action of a surface",
    Specimen: () => <Button>Review invoice</Button>,
  },
  {
    name: asProps({ color: "secondary" }),
    use: "The next rank below the main action",
    Specimen: () => <Button color="secondary">Save draft</Button>,
  },
  {
    name: asProps({ variant: "outline" }),
    use: "A lower rank beside a filled button",
    Specimen: () => <Button variant="outline">Cancel</Button>,
  },
  {
    name: asProps({ variant: "ghost" }),
    use: "An action in a row or a toolbar",
    Specimen: () => <Button variant="ghost">Export</Button>,
  },
  {
    name: asProps({ color: "destructive" }),
    use: "An action that deletes or voids a record",
    Specimen: () => <Button color="destructive">Void invoice</Button>,
  },
  {
    name: asProps({ variant: "ghost", color: "destructive" }),
    use: "Deleting or voiding among ghost buttons",
    Specimen: () => (
      <Button variant="ghost" color="destructive">
        Remove
      </Button>
    ),
  },
  {
    name: asProps({ variant: "hero" }),
    use: "Once, on a page that asks the reader to start",
    Specimen: () => (
      <Button variant="hero">
        Create a workspace
        <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" aria-hidden="true" />
      </Button>
    ),
  },
  {
    name: asProps({ variant: "inline" }),
    use: "An action inside a sentence",
    Specimen: () => <Button variant="inline">Retry lines</Button>,
  },
] as const

const [firstColor, ...otherColors] = buttonColors

function namedByProps<TRow extends { name: string; look: ButtonLook }>(row: TRow): TRow {
  return { ...row, name: asProps(row.look) }
}

export const buttonSpecification: Specification = {
  variantColumn: "Props",
  variants: variantRows,
  configurations: [
    {
      setting: "Size",
      values: "`sm`, `md` (default), `icon-sm`, `icon`",
      unavailable: "`hero`, `inline`",
    },
    {
      setting: "Icon",
      values: "Before or after the label",
      unavailable: "Icon-only sizes",
    },
    { setting: "Addon", values: "Before or after the label", unavailable: "Icon-only sizes" },
    { setting: "Loading", values: "On, off", unavailable: "`ButtonLink`" },
    { setting: "Disabled", values: "On, off", unavailable: "`ButtonLink`" },
    {
      setting: "Confirmation",
      values: "Press, hold",
      unavailable: "Icon-only sizes, `ButtonLink`",
    },
  ],
  anatomy: {
    Drawing: ButtonAnatomy,
    parts: [
      { name: "Container", details: containerDetails },
      { name: "Icon", details: iconDetails },
      { name: "Label", details: labelDetails },
      { name: "Addon", details: addonDetails },
    ],
  },
  color: [namedByProps(firstColor), ...otherColors.map(namedByProps)],
  states: buttonStates,
  measurements: {
    columns: [
      "Height",
      "Touch height",
      "Side padding",
      "Padding by icon or addon",
      "Text size",
      "Weight",
      "Icon",
    ],
    rows: buttonMeasurements,
  },
}
