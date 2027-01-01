import { Button } from "@/components/button.tsx"
import { ChipMore } from "@/components/chip.tsx"
import { InlineItem, InlineItemLabel } from "@/components/inline-item.tsx"
import { StatusDot } from "../../lockups/shared/status-dot.tsx"
import { Row } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { ChipRemovable } from "./chip.removable.example.tsx"
import {
  ChipRun,
  IconOnlyChip,
  InvoiceCard,
  LabelFilter,
  PropertyToggles,
} from "./chip-parts.guidelines.tsx"
import { IconChip, PersonChip } from "./chip-parts.specifications.tsx"

const noun = { one: "label", other: "labels" } as const

export const chipGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a chip for one value of a property that holds several, such as a record's labels. For the state a record is in, use an inline item.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give each label its own chip.",
        Specimen: () => <ChipRun names={["Finance", "Audit"]} />,
      },
      {
        verdict: "dont",
        caption: "Two values in one chip read as a single label.",
        Specimen: () => <ChipRun names={["Finance, Audit"]} />,
      },
      {
        verdict: "do",
        caption: "Show a record's one state as an inline item.",
        Specimen: () => (
          <InlineItem>
            <StatusDot fill="half" />
            <InlineItemLabel>In review</InlineItemLabel>
          </InlineItem>
        ),
      },
      {
        verdict: "dont",
        caption: "A state in a chip reads as one more label.",
        Specimen: () => <ChipRun names={["In review"]} />,
      },
      {
        verdict: "do",
        caption: "Use a button for an action beside chips.",
        Specimen: () => (
          <ChipRun names={["Finance"]}>
            <Button variant="ghost" size="sm">
              Add label
            </Button>
          </ChipRun>
        ),
      },
      {
        verdict: "dont",
        caption: "An action drawn as a chip looks like a value the record already has.",
        Specimen: () => <ChipRun names={["Finance", "Add label"]} />,
      },
    ],
  },
  {
    id: "shape-and-media",
    title: "Shape and media",
    body: "Chips are pills, or badges beside square controls. Add an icon or avatar only when it helps the reader know the value.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Beside buttons, badge corners match the other controls.",
        Specimen: () => (
          <Row touchTargets>
            <ChipRun names={["Finance"]} shape="badge" />
            <Button variant="outline" size="sm">
              Export
            </Button>
          </Row>
        ),
      },
      {
        verdict: "caution",
        caption: "A pill beside buttons brings a second corner shape into the bar.",
        Specimen: () => (
          <Row touchTargets>
            <ChipRun names={["Finance"]} />
            <Button variant="outline" size="sm">
              Export
            </Button>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "Keep the word beside the icon or avatar.",
        Specimen: () => (
          <Row>
            <IconChip />
            <PersonChip />
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "An icon alone leaves the reader to guess the value.",
        Specimen: IconOnlyChip,
      },
    ],
  },
  {
    id: "runs",
    title: "Runs",
    body: "Where values are only shown, draw at most two chips in a run, then ChipMore for the rest. The count shows that values are missing.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Two chips and a count keep the run to one line.",
        Specimen: () => (
          <ChipRun names={["Finance", "Audit"]}>
            <ChipMore tabIndex={0} values={["Security", "Identity", "Incident"]} noun={noun} />
          </ChipRun>
        ),
      },
      {
        verdict: "dont",
        caption: "Every value at once wraps the run and pushes other content down.",
        Specimen: () => (
          <div className="w-full max-w-56">
            <ChipRun names={["Finance", "Audit", "Security", "Identity", "Incident"]} />
          </div>
        ),
      },
    ],
  },
  {
    id: "removing",
    title: "Removing values",
    body: "Add ChipAction only where the reader edits the values. Name it with the action and the value, such as Remove Audit.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "On a card at rest, show the labels alone.",
        Specimen: () => <InvoiceCard removable={false} />,
      },
      {
        verdict: "dont",
        caption: "Remove buttons on a card at rest invite an accidental change.",
        Specimen: () => <InvoiceCard removable />,
      },
      {
        verdict: "do",
        caption: "While editing, let the reader remove each label in place.",
        Specimen: ChipRemovable,
      },
    ],
  },
  {
    id: "toggles",
    title: "Toggles",
    body: "A toggle chip turns a choice on or off. Put a run of them in a ToggleGroup with multiple.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "An icon that changes shows the state without relying on color.",
        Specimen: () => <PropertyToggles icons="change" />,
      },
      {
        verdict: "dont",
        caption: "The same icon on both leaves only color to tell them apart.",
        Specimen: () => <PropertyToggles icons="fixed" />,
      },
      {
        verdict: "caution",
        caption: "Without an icon, a toggle chip can be read as a label.",
        Specimen: () => <PropertyToggles icons="none" />,
      },
    ],
  },
  {
    id: "filters",
    title: "Filters",
    body: "A filter chip holds the property, the operator, the value and a clear action. Give it role group and a name.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name the property so the reader knows what is filtered.",
        Specimen: () => <LabelFilter property value="Audit" />,
      },
      {
        verdict: "dont",
        caption: "Without the property, Audit could be a label, a team or a type.",
        Specimen: () => <LabelFilter property={false} value="Audit" />,
      },
      {
        verdict: "do",
        caption: "Count several values so the chip stays short.",
        Specimen: () => <LabelFilter property value="3 labels" />,
      },
      {
        verdict: "dont",
        caption: "A list of values is cut off in a narrow space.",
        Specimen: () => (
          <div className="flex w-full max-w-48 justify-center">
            <LabelFilter property value="Audit, Security, Finance" />
          </div>
        ),
      },
    ],
  },
]
