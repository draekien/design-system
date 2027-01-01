import {
  ArrowRight02Icon,
  Download04Icon,
  MoreHorizontalIcon,
  StarIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonAddon, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import type { Specification } from "../specification.ts"

const downloadIcon = (
  <ButtonMedia>
    <HugeiconsIcon icon={Download04Icon} />
  </ButtonMedia>
)

const arrowIcon = (
  <ButtonMedia>
    <HugeiconsIcon icon={ArrowRight02Icon} />
  </ButtonMedia>
)

const starCount = (
  <ButtonAddon>
    <HugeiconsIcon icon={StarIcon} />
    <Figure value={12_000} />
    <span className="sr-only">stars</span>
  </ButtonAddon>
)

function showActions(size: "sm" | "md"): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size={size} aria-label="Show actions" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>Show actions</TooltipContent>
    </Tooltip>
  )
}

export const buttonVariantTables = [
  {
    by: "Variant",
    rows: [
      {
        name: 'variant="filled"',
        use: "The main action and the rank below it",
        Specimen: () => <Button>Review invoice</Button>,
      },
      {
        name: 'variant="outline"',
        use: "A lower rank beside a filled button",
        Specimen: () => <Button variant="outline">Cancel</Button>,
      },
      {
        name: 'variant="ghost"',
        use: "An action in a row or a toolbar",
        Specimen: () => <Button variant="ghost">Export</Button>,
      },
      {
        name: 'variant="hero"',
        use: "Once, on a page that asks the reader to start",
        Specimen: () => (
          <Button variant="hero" size="lg">
            <ButtonLabel>Create a workspace</ButtonLabel>
            {arrowIcon}
          </Button>
        ),
      },
      {
        name: 'variant="inline"',
        use: "An action inside a sentence",
        Specimen: () => <Button variant="inline">Retry lines</Button>,
      },
    ],
  },
  {
    by: "Color",
    rows: [
      {
        name: 'color="primary"',
        use: "The one main action of a surface",
        Specimen: () => (
          <>
            <Button>Send invoice</Button>
            <Button variant="hero" size="lg">
              Create a workspace
            </Button>
          </>
        ),
      },
      {
        name: 'color="secondary"',
        use: "The next rank below the main action",
        Specimen: () => <Button color="secondary">Save draft</Button>,
      },
      {
        name: 'color="destructive"',
        use: "An action that deletes or voids a record",
        Specimen: () => (
          <>
            <Button color="destructive">Void invoice</Button>
            <Button variant="ghost" color="destructive">
              Remove
            </Button>
          </>
        ),
      },
      {
        name: 'color="neutral"',
        use: "A lower rank; the default for outline, ghost and inline",
        Specimen: () => (
          <>
            <Button variant="outline">Preview</Button>
            <Button variant="ghost">Duplicate</Button>
            <Button variant="inline">Undo</Button>
          </>
        ),
      },
    ],
  },
  {
    by: "Size",
    rows: [
      {
        name: 'size="sm"',
        use: "The header of a panel or card",
        Specimen: () => (
          <Button color="secondary" size="sm">
            Export
          </Button>
        ),
      },
      {
        name: 'size="md"',
        use: "Pages, forms and dialogs; the default",
        Specimen: () => <Button color="secondary">Export</Button>,
      },
      {
        name: 'size="lg"',
        use: "The main action of a landing page",
        Specimen: () => (
          <Button color="secondary" size="lg">
            Export
          </Button>
        ),
      },
      {
        name: "Icon only",
        use: "A row's one action takes sm; beside md buttons, md",
        Specimen: () => (
          <>
            {showActions("sm")}
            {showActions("md")}
          </>
        ),
      },
    ],
  },
  {
    by: "Content",
    rows: [
      {
        name: "Label",
        use: "Most actions",
        Specimen: () => <Button variant="outline">Export</Button>,
      },
      {
        name: "Icon before",
        use: "To show the kind of action",
        Specimen: () => (
          <Button variant="outline">
            {downloadIcon}
            <ButtonLabel>Export</ButtonLabel>
          </Button>
        ),
      },
      {
        name: "Icon after",
        use: "An arrow on an action that goes on",
        Specimen: () => (
          <Button variant="outline">
            <ButtonLabel>Continue</ButtonLabel>
            {arrowIcon}
          </Button>
        ),
      },
      {
        name: "Addon",
        use: "A count that belongs to the action",
        Specimen: () => (
          <Button variant="outline">
            Star
            {starCount}
          </Button>
        ),
      },
      {
        name: "Icon and addon",
        use: "A counted action whose kind the icon shows",
        Specimen: () => (
          <Button variant="outline">
            <ButtonMedia>
              <HugeiconsIcon icon={StarIcon} />
            </ButtonMedia>
            <ButtonLabel>Star</ButtonLabel>
            <ButtonAddon>
              <Figure value={12_000} />
              <span className="sr-only">stars</span>
            </ButtonAddon>
          </Button>
        ),
      },
      {
        name: "Icon only",
        use: "Where the icon is enough; a tooltip names it",
        Specimen: () => showActions("md"),
      },
    ],
  },
] as const satisfies Specification["variants"]
