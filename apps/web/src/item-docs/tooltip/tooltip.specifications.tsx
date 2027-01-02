import { Copy01Icon, InformationCircleIcon, Link01Icon, ViewIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonLink, ButtonMedia } from "@/components/button.tsx"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/tooltip.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { InPlace, OpenRichTooltip, OpenTooltip } from "./tooltip-open.specifications.tsx"

export const tooltipStates = [
  {
    name: "Closed",
    change: "Only the trigger shows",
    from: ["delay = 300"],
    Specimen: () => (
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" aria-label="Copy number" />}>
          <ButtonMedia>
            <HugeiconsIcon icon={Copy01Icon} />
          </ButtonMedia>
        </TooltipTrigger>
        <TooltipContent>Copy number</TooltipContent>
      </Tooltip>
    ),
  },
  {
    name: "Open",
    change: "Opens 300ms after hover, or at once on keyboard focus, with no motion",
    from: ["delay = 300"],
    Specimen: () => <OpenTooltip label="Copy link" icon={Link01Icon} />,
  },
  {
    name: "Disabled",
    change: "`disabled` on the trigger disables the control and keeps the tooltip closed",
    from: ["disabled={disabled}"],
    Specimen: () => (
      <Tooltip>
        <TooltipTrigger disabled render={<Button variant="ghost" aria-label="Preview invoice" />}>
          <ButtonMedia>
            <HugeiconsIcon icon={ViewIcon} />
          </ButtonMedia>
        </TooltipTrigger>
        <TooltipContent>Preview invoice</TooltipContent>
      </Tooltip>
    ),
  },
  {
    name: "Rich, open",
    change: "Opens on hover after 300ms or on press",
    from: ["openOnHover = true", "delay = 300"],
    Specimen: () => (
      <OpenRichTooltip inert title="Late fee" description="Added 7 days after the due date." />
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

export const tooltipMeasurements = [
  {
    name: "Tooltip",
    cells: [
      px(12, "text-xs"),
      px(6, "px-1.5"),
      px(2, "py-0.5"),
      px(6, "rounded-sm"),
      px(8, "gap-related"),
      px(4, "sideOffset={4}"),
      { value: "fits its text", from: null },
    ],
  },
  {
    name: "RichTooltip",
    cells: [
      px(12, "text-xs"),
      px(12, "p-3"),
      px(12, "p-3"),
      px(10, "rounded-lg"),
      px(8, "gap-related"),
      px(4, "sideOffset={4}"),
      px(240, "w-60"),
    ],
  },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue> }>

const containerDetails = [
  { label: "Side padding", value: "6px", from: "px-1.5" },
  { label: "Top and bottom padding", value: "2px", from: "py-0.5" },
  { label: "Radius", value: "6px", from: "rounded-sm" },
  { label: "Fill", value: "foreground", from: "bg-foreground" },
  { label: "Distance from trigger", value: "4px", from: "sideOffset={4}" },
] as const

const actionDetails = [
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "background", from: "text-background" },
] as const

const keyDetails = [
  { label: "Gap to words", value: "8px", from: "gap-related" },
  { label: "Keys", value: "Kbd caps in the tooltip\u0027s colors", from: null },
  {
    label: "Key fill",
    value: "background at 15%",
    from: "in-data-[slot=tooltip-content]:bg-background/15",
  },
  {
    label: "Separator between alternatives",
    value: "background at 70%",
    from: "in-data-[slot=tooltip-content]:text-background/70",
  },
  { label: "Part", value: "TooltipShortcut", from: null },
] as const

const surfaceDetails = [
  { label: "Width", value: "240px", from: "w-60" },
  { label: "Padding", value: "12px", from: "p-3" },
  { label: "Radius", value: "10px", from: "rounded-lg" },
  { label: "Gap between parts", value: "8px", from: "gap-related" },
  { label: "Fill", value: "popover", from: "bg-popover" },
  { label: "Ring", value: "1px inset", from: "ring-1 ring-inset" },
  { label: "Shadow", value: "popover", from: "shadow-popover" },
] as const

const titleDetails = [
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Weight", value: "500", from: "font-medium" },
  { label: "Part", value: "RichTooltipTitle", from: null },
] as const

const descriptionDetails = [
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Part", value: "RichTooltipDescription", from: null },
] as const

const linkDetails = [
  { label: "Limit", value: "one link or action", from: null },
  { label: "Part", value: "ButtonLink or Button", from: null },
] as const

function TooltipAnatomy(): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-24">
      <div className="flex h-14 w-60 items-end justify-center">
        <Tooltip open>
          <TooltipTrigger render={<Button variant="ghost" aria-label="Peek" />}>
            <ButtonMedia>
              <HugeiconsIcon icon={ViewIcon} />
            </ButtonMedia>
          </TooltipTrigger>
          <InPlace>
            <TooltipContent
              render={(props) => (
                <AnatomyContainer n={1}>
                  <div {...props} data-anatomy-box />
                </AnatomyContainer>
              )}
            >
              <AnatomyPart n={2} side="up" className="h-4 sm:h-4">
                Peek
              </AnatomyPart>
              <AnatomyPart n={3} side="up" className="h-5 sm:h-5">
                <TooltipShortcut keys="Space" />
              </AnatomyPart>
            </TooltipContent>
          </InPlace>
        </Tooltip>
      </div>
      <div className="flex h-44 w-60 items-end justify-center">
        <RichTooltip open>
          <RichTooltipTrigger render={<Button variant="ghost" aria-label="Payment terms" />}>
            <ButtonMedia>
              <HugeiconsIcon icon={InformationCircleIcon} />
            </ButtonMedia>
          </RichTooltipTrigger>
          <InPlace>
            <RichTooltipContent
              initialFocus={false}
              finalFocus={false}
              render={(props) => (
                <AnatomyContainer n={4}>
                  <div {...props} data-anatomy-box />
                </AnatomyContainer>
              )}
            >
              <AnatomyPart n={5} side="up" className="h-5 sm:h-5">
                <RichTooltipTitle>Terms</RichTooltipTitle>
              </AnatomyPart>
              <AnatomyPart n={6} side="up" className="h-auto sm:h-auto">
                <RichTooltipDescription>
                  Payment is due 14 days after sending.
                </RichTooltipDescription>
              </AnatomyPart>
              <AnatomyPart n={7} side="down" className="h-4 sm:h-4">
                <ButtonLink variant="inline" href="#billing-rules">
                  Billing rules
                </ButtonLink>
              </AnatomyPart>
            </RichTooltipContent>
          </InPlace>
        </RichTooltip>
      </div>
    </div>
  )
}

export const tooltipSpecification: Specification = {
  variants: [
    {
      by: "Variant",
      rows: [
        {
          name: "Tooltip",
          use: "For the name, and the key, of an icon-only control's action.",
          Specimen: () => <OpenTooltip label="Peek" icon={ViewIcon} shortcut="Space" />,
        },
        {
          name: "RichTooltip",
          use: "For a title, text and one link on a control with no action of its own.",
          Specimen: () => (
            <OpenRichTooltip
              title="Reference format"
              description="INV, a hyphen, then four digits."
              link="Numbering rules"
            />
          ),
        },
      ],
    },
  ],
  configurations: [
    { setting: "Key", values: "`shortcut`, `TooltipShortcut`", unavailable: "`RichTooltip`" },
    { setting: "Delay", values: "300ms on hover by default, any `delay`", unavailable: null },
    { setting: "Disabled", values: "On, off", unavailable: null },
    {
      setting: "Side",
      values: "`top` (default), `bottom`, `left`, `right`, `inline-start`, `inline-end`",
      unavailable: null,
    },
    { setting: "Align", values: "`start`, `center` (default), `end`", unavailable: "`Tooltip`" },
    { setting: "Open on hover", values: "On (default), off", unavailable: "`Tooltip`" },
  ],
  anatomy: {
    Drawing: TooltipAnatomy,
    parts: [
      { name: "Tooltip surface", details: containerDetails },
      { name: "Action", details: actionDetails },
      { name: "Key", details: keyDetails },
      { name: "Rich surface", details: surfaceDetails },
      { name: "Title", details: titleDetails },
      { name: "Description", details: descriptionDetails },
      { name: "Link", details: linkDetails },
    ],
  },
  colorColumn: "Part",
  colorParts: { border: "Ring" },
  color: [
    { name: "TooltipContent", container: "bg-foreground", label: "text-background", border: null },
    {
      name: "TooltipShortcut",
      container: "in-data-[slot=tooltip-content]:bg-background/15",
      label: "in-data-[slot=tooltip-content]:text-background",
      border: null,
    },
    {
      name: "RichTooltipContent",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "ring-border",
    },
    {
      name: "RichTooltipDescription",
      container: null,
      label: "text-muted-foreground",
      border: null,
    },
  ],
  wideStates: true,
  states: tooltipStates,
  measurements: {
    heading: "Part",
    columns: [
      "Text size",
      "Side padding",
      "Top and bottom padding",
      "Radius",
      "Gap between parts",
      "Distance from trigger",
      "Width",
    ],
    rows: tooltipMeasurements,
  },
}
