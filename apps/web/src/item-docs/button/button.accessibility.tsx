import { Download04Icon, MoreHorizontalIcon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, ButtonAddon, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"
import type { Accessibility } from "../accessibility.ts"
import { IconButton } from "./button-parts.guidelines.tsx"

function SendInvoice(): React.ReactElement {
  return <Button>Send invoice</Button>
}

export const buttonAccessibility: Accessibility = {
  cases: [
    "Find a button and hear what it does",
    "Run its action",
    "Tell that it is working or unavailable",
    "Stop an action that cannot be undone before it runs",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against its fill; an edge or a focus ring needs 3:1 against what is around it. Measured at rest on the default theme.",
      examples: [
        {
          Specimen: SendInvoice,
          text: null,
          measures: [{ term: "Label", foreground: "primary-foreground", background: "primary" }],
        },
        {
          Specimen: () => <Button color="secondary">Save draft</Button>,
          text: null,
          measures: [
            { term: "Label", foreground: "secondary-foreground", background: "secondary" },
          ],
        },
        {
          Specimen: () => <Button variant="ghost">Export</Button>,
          text: null,
          measures: [{ term: "Label", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => <Button variant="outline">Preview</Button>,
          text: null,
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Edge", foreground: "control-border", background: "background" },
          ],
        },
        {
          Specimen: () => <Button color="destructive">Void invoice</Button>,
          text: null,
          measures: [{ term: "Label", foreground: "background", background: "destructive" }],
        },
        {
          Specimen: () => (
            <Button variant="ghost" color="destructive">
              Remove
            </Button>
          ),
          text: null,
          measures: [{ term: "Label", foreground: "destructive", background: "background" }],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px ring outside the button. Every button's hit area is at least 24px high. On a touch screen it is 44px high, and an icon button's is 44px square.",
      examples: [
        {
          Specimen: () => (
            <Button variant="outline" className="outline-2 outline-ring outline-offset-2">
              Preview
            </Button>
          ),
          text: "Focused",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
        {
          Specimen: () => (
            <Button variant="outline" size="sm">
              Preview
            </Button>
          ),
          text: "24px high, 44px touch area",
          measures: [],
        },
      ],
    },
    {
      title: "Text size",
      body: "The button grows with the text size. Its label does not wrap, so a long label overflows a narrow screen. Keep it to a verb and a noun.",
      examples: [],
    },
    {
      title: "Rapid clicks",
      body: "Each press restarts the circle that grows from the pointer. Each click on a plain button runs the action, so set loading while it runs to ignore repeats. A double-click never confirms.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "No circle grows from a press, the hero streak does not move and the loading bar stays still. A hold button keeps its fill, which shows its progress.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a button" },
      { keys: "Space or Enter", action: "Activate a button" },
      { keys: "Enter", action: "Follow a ButtonLink" },
      { keys: "Hold Space or Enter", action: "Run a hold button" },
      { keys: "Space or Enter, twice", action: "Run a confirm button" },
      { keys: "Esc", action: "Stop a hold or a confirm" },
    ],
    notes: [
      "A screen reader cannot hold a button: the first activation asks and the second runs it.",
      "Tab skips a disabled button unless it is focusableWhenDisabled. A loading button keeps focus.",
      "A confirm button stops asking when focus leaves it, or after 4 seconds if a pointer started it.",
    ],
  },
  labelling: {
    body: "The accessible name starts with the visible label. An icon alone takes an aria-label and a tooltip with the same words. Give a ButtonAddon's figure its unit in sr-only text. Announce loading work in a polite live region beside the button.",
    examples: [
      { role: "button", name: "Send invoice", Specimen: SendInvoice },
      {
        role: "button",
        name: "Export",
        Specimen: () => (
          <Button variant="outline">
            <ButtonMedia>
              <HugeiconsIcon icon={Download04Icon} />
            </ButtonMedia>
            <ButtonLabel>Export</ButtonLabel>
          </Button>
        ),
      },
      {
        role: "button",
        name: "Show actions",
        Specimen: () => <IconButton label="Show actions" icon={MoreHorizontalIcon} />,
      },
      {
        role: "button",
        name: "Star 128,400 stars",
        Specimen: () => (
          <Button variant="outline">
            Star
            <ButtonAddon>
              <HugeiconsIcon icon={StarIcon} />
              <Figure value={128400} />
              <span className="sr-only">stars</span>
            </ButtonAddon>
          </Button>
        ),
      },
    ],
  },
}
