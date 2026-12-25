import { ArrowRight02Icon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Button,
  ButtonAddon,
  type ButtonConfirmation,
  type ButtonLook,
  type ButtonProps,
  buttonClass,
} from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import type { SourcedValue, Specification } from "../specification.ts"

type ButtonVariant = NonNullable<ButtonProps["variant"]>

export const buttonColors = [
  {
    name: "primary",
    container: "bg-primary",
    label: "text-primary-foreground",
    border: "border-ring",
  },
  {
    name: "secondary",
    container: "bg-secondary",
    label: "text-secondary-foreground",
    border: null,
  },
  {
    name: "outline",
    container: null,
    label: "text-foreground",
    border: "border-control-border",
  },
  {
    name: "ghost",
    container: null,
    label: "text-foreground",
    border: null,
  },
  {
    name: "destructive",
    container: null,
    label: "text-destructive",
    border: "border-destructive",
  },
  {
    name: "hero",
    container: "bg-primary",
    label: "text-primary-foreground",
    border: "border-ring",
  },
  { name: "inline", container: null, label: "inherits", border: null },
] as const satisfies ReadonlyArray<{
  name: ButtonVariant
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

export const forcedLayers = [[hoverLayer, 4]] as const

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

const asked = { verb: "archive", question: "Archive this record?" }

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
    change:
      "Light top and dark bottom edge; a gradient on `primary`, `secondary` and `hero`; neither on `ghost` or `inline`",
    from: ["button-lit-edge", "from-lit-sheen"],
    Specimen: () => <Button variant="secondary">Archive</Button>,
  },
  {
    name: "Hover",
    change: "4% layer of the label color; `inline` darkens its underline",
    from: ["opacity: 0.04;"],
    Specimen: () => (
      <Button variant="secondary" className={hoverLayer}>
        Archive
      </Button>
    ),
  },
  {
    name: "Pressed",
    change:
      "Inset shadow, deepened on the edges nearest the pointer, while a disk spreads from that point; under reduced motion, the shadow and a 7% layer of the label color; none on `inline`",
    from: ["data-pressed", "button-disk", "opacity: 0.07;"],
    Specimen: () => (
      <Button variant="secondary" ref={drawSettledDisk} data-pressed="" style={pressedNearEnd}>
        Archive
      </Button>
    ),
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside",
    from: [
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => (
      <Button variant="secondary" className="outline-2 outline-ring outline-offset-2 outline-solid">
        Archive
      </Button>
    ),
  },
  {
    name: "Disabled",
    change: "50% opacity",
    from: ["data-disabled:opacity-50"],
    Specimen: () => (
      <Button variant="secondary" disabled>
        Archive
      </Button>
    ),
  },
  {
    name: "Loading",
    change: "The label shimmers; `ghost` also takes a tint",
    from: ["data-loading:bg-state-active", "button-shimmer"],
    Specimen: () => (
      <Button variant="secondary" loading>
        Archive
      </Button>
    ),
  },
  {
    name: "Confirming",
    change: "The primary look; `destructive` fills red and `ghost` takes a tint",
    from: ["bg-destructive text-background", 'ghost: "bg-state-active"'],
    Specimen: () => (
      <Button variant="secondary" confirmation={confirming}>
        Archive
      </Button>
    ),
  },
  {
    name: "Holding",
    change: "A 14% fill grows from the start",
    from: ["opacity: 0.14;"],
    Specimen: () => (
      <Button variant="secondary" confirmation={holding}>
        Archive
      </Button>
    ),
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
          buttonClass({ variant: "secondary" }),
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

export const buttonSpecification: Specification = {
  variants: [
    {
      name: "primary",
      use: "The one main action of a surface",
      Specimen: () => <Button>Review invoice</Button>,
    },
    {
      name: "secondary",
      use: "The next rank below the main action",
      Specimen: () => <Button variant="secondary">Save draft</Button>,
    },
    {
      name: "outline",
      use: "A lower rank beside a filled button",
      Specimen: () => <Button variant="outline">Cancel</Button>,
    },
    {
      name: "ghost",
      use: "An action in a row or a toolbar",
      Specimen: () => <Button variant="ghost">Export</Button>,
    },
    {
      name: "destructive",
      use: "An action that deletes or voids a record",
      Specimen: () => <Button variant="destructive">Void invoice</Button>,
    },
    {
      name: "hero",
      use: "Once, on a page that asks the reader to start",
      Specimen: () => (
        <Button variant="hero">
          Create a workspace
          <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" aria-hidden="true" />
        </Button>
      ),
    },
    {
      name: "inline",
      use: "An action inside a sentence",
      Specimen: () => <Button variant="inline">Retry lines</Button>,
    },
  ],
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
  color: buttonColors,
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
