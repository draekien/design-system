import { InformationCircleIcon, Link01Icon, ViewIcon } from "@hugeicons/core-free-icons"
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
  TooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"
import type { Accessibility } from "../accessibility.ts"
import { OpenRichTooltip, OpenTooltip } from "./tooltip-open.specifications.tsx"

function CopyLink(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" aria-label="Copy link" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={Link01Icon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>Copy link</TooltipContent>
    </Tooltip>
  )
}

function Peek(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" aria-label="Peek" aria-keyshortcuts="Space" />}
      >
        <ButtonMedia>
          <HugeiconsIcon icon={ViewIcon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent shortcut="Space">Peek</TooltipContent>
    </Tooltip>
  )
}

function ReferenceHelp(): React.ReactElement {
  const help = useRichTooltip()
  return (
    <RichTooltip {...help.root}>
      <RichTooltipTrigger
        {...help.trigger}
        render={<Button variant="ghost" aria-label="Reference format" />}
      >
        <ButtonMedia>
          <HugeiconsIcon icon={InformationCircleIcon} />
        </ButtonMedia>
      </RichTooltipTrigger>
      <RichTooltipContent {...help.content}>
        <RichTooltipTitle>Reference format</RichTooltipTitle>
        <RichTooltipDescription>INV, a hyphen, then four digits.</RichTooltipDescription>
        <ButtonLink variant="inline" href="#numbering-rules">
          Numbering rules
        </ButtonLink>
      </RichTooltipContent>
    </RichTooltip>
  )
}

export const tooltipAccessibility: Accessibility = {
  cases: [
    "Hear the name of an icon-only control",
    "See that name on hover or keyboard focus",
    "Close a tooltip that covers something",
    "Read and use the link in a rich tooltip",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against its fill. The key is drawn at 70% and still passes. Measured on the default theme.",
      examples: [
        {
          Specimen: () => <OpenTooltip label="Peek" icon={ViewIcon} shortcut="Space" />,
          text: "Name and key",
          measures: [{ term: "Label", foreground: "background", background: "foreground" }],
        },
        {
          Specimen: () => (
            <OpenRichTooltip title="Credit note" description="Reduces what the customer owes." />
          ),
          text: null,
          measures: [
            { term: "Label", foreground: "popover-foreground", background: "popover" },
            { term: "Text", foreground: "muted-foreground", background: "popover" },
          ],
        },
      ],
    },
    {
      title: "Hover and focus",
      body: "A tooltip opens 300ms after hover, and on keyboard focus. The pointer can move onto it, and Esc closes it.",
      examples: [],
    },
    {
      title: "Touch",
      body: "A tap does not open a plain tooltip, so never keep needed information there. A tap opens a rich tooltip.",
      examples: [],
    },
    {
      title: "Screen readers",
      body: "Plain tooltip text is not linked to its control, so the aria-label must carry it. A rich tooltip is a dialog named by its title and described by its description.",
      examples: [],
    },
    {
      title: "Motion",
      body: "Neither tooltip animates when it opens or closes.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to the control and show its tooltip" },
      { keys: "Enter or Space", action: "Run the control's action and close its tooltip" },
      { keys: "Enter or Space on a RichTooltipTrigger", action: "Open or close the rich tooltip" },
      { keys: "Tab from an open RichTooltipTrigger", action: "Move into the rich tooltip" },
      { keys: "Esc", action: "Close the tooltip" },
    ],
    notes: [
      "A rich tooltip opens on keyboard focus only with useRichTooltip. While focus opened it, Enter and Space keep it open.",
      "A tooltip draws a key and does not bind it.",
    ],
  },
  labelling: {
    body: "Give an icon-only control an aria-label with the tooltip's words, and aria-keyshortcuts with its key. Give a rich tooltip a RichTooltipTitle, and its icon-only trigger the same words.",
    examples: [
      { role: "button", name: "Copy link", Specimen: CopyLink },
      { role: "button", name: "Peek", Specimen: Peek },
      { role: "button", name: "Reference format", Specimen: ReferenceHelp },
      {
        role: "dialog",
        name: "Late payment",
        Specimen: () => (
          <OpenRichTooltip title="Late payment" description="A fee applies after 7 days." />
        ),
      },
    ],
  },
}
