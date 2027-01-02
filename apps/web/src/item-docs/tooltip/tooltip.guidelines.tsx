import {
  Archive02Icon,
  Delete02Icon,
  Download04Icon,
  InformationCircleIcon,
  Link01Icon,
  MoreVerticalIcon,
  PencilEdit02Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { Row, Stack } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { InvoiceMenu, MenuTrigger } from "./tooltip-menu.guidelines.tsx"
import {
  InfoTrigger,
  InPlace,
  OpenRichTooltip,
  OpenTooltip,
} from "./tooltip-open.specifications.tsx"

export const tooltipGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use Tooltip to name the action of an icon-only control, or with useTruncatedTooltip to show a truncated menu item label in full. Use RichTooltip for a title, text and one link on a control with no action.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name an icon-only button so people learn its action before pressing it.",
        Specimen: () => <OpenTooltip label="Copy link" icon={Link01Icon} />,
      },
      {
        verdict: "dont",
        caption:
          "A tooltip that repeats a label shown in full adds nothing and covers what is above.",
        Specimen: () => (
          <div className="flex justify-center py-7">
            <Tooltip open>
              <TooltipTrigger render={<Button variant="filled" color="secondary" />}>
                Send invoice
              </TooltipTrigger>
              <InPlace>
                <TooltipContent>Send invoice</TooltipContent>
              </InPlace>
            </Tooltip>
          </div>
        ),
      },
      {
        verdict: "do",
        caption: "Put an explanation in a rich tooltip, which opens on a tap.",
        Specimen: () => (
          <OpenRichTooltip title="Due date" description="14 days after the invoice is sent." />
        ),
      },
      {
        verdict: "dont",
        caption: "Touch users never see an explanation held in a plain tooltip.",
        Specimen: () => (
          <OpenTooltip
            label="Due date help"
            icon={InformationCircleIcon}
            text="14 days after sending, then a late fee"
          />
        ),
      },
    ],
  },
  {
    id: "words",
    title: "Words",
    body: "Give the control an aria-label with the same words as the tooltip.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name the action in the words the control's label uses.",
        Specimen: () => <OpenTooltip label="Archive" icon={Archive02Icon} />,
      },
      {
        verdict: "dont",
        caption: "Different words leave voice control users saying a name that does not match.",
        Specimen: () => (
          <OpenTooltip label="Delete" icon={Delete02Icon} text="Remove this record" />
        ),
      },
    ],
  },
  {
    id: "keys",
    title: "Keys",
    body: "Pass the same string to shortcut and aria-keyshortcuts. The tooltip only draws the key, so your app has to handle it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Pass the key as shortcut so it reads apart from the action.",
        Specimen: () => <OpenTooltip label="Peek" icon={ViewIcon} shortcut="Space" />,
      },
      {
        verdict: "dont",
        caption: "A key typed into the words reads as part of the action.",
        Specimen: () => <OpenTooltip label="Peek" icon={ViewIcon} text="Peek (Space)" />,
      },
      {
        verdict: "caution",
        caption: "A single-character key needs a way to turn it off or remap it.",
        Specimen: () => <OpenTooltip label="Edit" icon={PencilEdit02Icon} shortcut="E" />,
      },
    ],
  },
  {
    id: "rich-content",
    title: "Rich content",
    body: "Hold a title, supporting text and at most one link or action. A press or tap opens it, so its trigger has no action of its own.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "End with one link to the longer answer.",
        Specimen: () => (
          <OpenRichTooltip
            title="Credit limit"
            description="The most Bluegum Health can owe."
            link="Credit rules"
          />
        ),
      },
      {
        verdict: "dont",
        caption: "Two actions make a menu or a popover, not a tooltip.",
        Specimen: () => (
          <OpenRichTooltip title="Shared invoice" description="Priya Shah can view it.">
            <Row>
              <Button size="sm" variant="outline">
                Copy link
              </Button>
              <Button size="sm" variant="ghost">
                Stop sharing
              </Button>
            </Row>
          </OpenRichTooltip>
        ),
      },
      {
        verdict: "do",
        caption: "Put the help on its own button beside the action.",
        Specimen: () => (
          <Row>
            <Button variant="outline">Void invoice</Button>
            <InfoTrigger label="About voiding" />
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "A press on this trigger opens help instead of voiding the invoice.",
        Specimen: () => (
          <OpenRichTooltip
            trigger="Void INV-2041"
            title="Voiding"
            description="A voided invoice cannot be sent."
          />
        ),
      },
    ],
  },
  {
    id: "keeping-closed",
    title: "Keeping it closed",
    body: "Set disabled on Tooltip while the control's own menu is open. A disabled control opens no tooltip.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Close the tooltip while the menu it names is open.",
        Specimen: () => (
          <Stack>
            <MenuTrigger />
            <InvoiceMenu />
          </Stack>
        ),
      },
      {
        verdict: "dont",
        caption: "An open tooltip competes with the menu that already answers the press.",
        Specimen: () => (
          <Stack>
            <OpenTooltip label="Show actions" icon={MoreVerticalIcon} />
            <InvoiceMenu />
          </Stack>
        ),
      },
      {
        verdict: "do",
        caption: "Say beside a disabled control why it is unavailable.",
        Specimen: () => (
          <Stack>
            <Button disabled>Send invoice</Button>
            <p className="text-muted-foreground">Add a recipient to send</p>
          </Stack>
        ),
      },
      {
        verdict: "dont",
        caption: "A disabled icon button cannot show its tooltip, so its reason is lost.",
        Specimen: () => (
          <Tooltip>
            <TooltipTrigger disabled render={<Button variant="ghost" aria-label="Download PDF" />}>
              <ButtonMedia>
                <HugeiconsIcon icon={Download04Icon} />
              </ButtonMedia>
            </TooltipTrigger>
            <TooltipContent>Add a recipient to download</TooltipContent>
          </Tooltip>
        ),
      },
    ],
  },
]
