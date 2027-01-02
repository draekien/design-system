import { TextBoldIcon, TextItalicIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { ToggleGroup, ToggleGroupItem, ToggleGroupItemMedia } from "@/components/toggle-group.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import type { Guidelines } from "../guideline.ts"
import { InPlace } from "../tooltip/tooltip-open.specifications.tsx"
import { Alignment, Marks, Nested } from "./toggle-group-samples.tsx"

export const toggleGroupGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a toggle group for related toggles that change behaviour or a setting. It never changes which content a view shows; a segmented control switches part of a view.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Each toggle changes how the selected text is set.",
        Specimen: () => <Marks on={["bold"]} />,
      },
      {
        verdict: "dont",
        caption: "Actions that run once have no on state, so they take buttons.",
        Specimen: () => (
          <ToggleGroup aria-label="Document" defaultValue={["export"]}>
            <ToggleGroupItem value="export">Export</ToggleGroupItem>
            <ToggleGroupItem value="print">Print</ToggleGroupItem>
          </ToggleGroup>
        ),
      },
    ],
  },
  {
    id: "choice",
    title: "One or several",
    body: "A group keeps one toggle on, and pressing it again turns it off. Set multiple when several can be on together.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Text takes one alignment, so one toggle is on at a time.",
        Specimen: () => <Alignment on={["left"]} />,
      },
      {
        verdict: "dont",
        caption: "Choices that exclude each other can all be on with multiple.",
        Specimen: () => <Alignment multiple on={["left", "center", "right"]} />,
      },
      {
        verdict: "do",
        caption: "Bold and italic combine, so the group takes multiple.",
        Specimen: () => <Marks />,
      },
      {
        verdict: "dont",
        caption: "Without multiple, turning italic on turns bold off.",
        Specimen: () => <Marks multiple={false} on={["italic"]} />,
      },
    ],
  },
  {
    id: "layout",
    title: "Layout",
    body: null,
    options: [
      {
        name: "Separated",
        use: "Toggles that each read as their own control; a nested group gets a divider.",
        Specimen: () => <Marks />,
      },
      {
        name: "Joined",
        use: "Toggles that read as one block. It does not wrap, so use it where the run fits.",
        Specimen: () => <Marks layout="joined" />,
      },
    ],
    examples: [],
  },
  {
    id: "variant",
    title: "Variant",
    body: null,
    options: [
      {
        name: "Outline",
        use: "A group on its own, or any on state that must be unmistakable, since ghost draws no edge.",
        Specimen: () => <Marks on={["bold"]} />,
      },
      {
        name: "Ghost",
        use: "A toolbar, beside other ghost buttons.",
        Specimen: () => <Marks variant="ghost" on={["bold"]} />,
      },
    ],
    examples: [],
  },
  {
    id: "nesting",
    title: "Nested groups",
    body: "Nest a group inside a group when its toggles relate to the outer ones but keep their own choice.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Alignment keeps one choice beside styles that combine.",
        Specimen: () => <Nested on />,
      },
      {
        verdict: "dont",
        caption: "One group for both lets left and right be on together.",
        Specimen: () => (
          <ToggleGroup
            multiple
            aria-label="Text formatting"
            defaultValue={["bold", "left", "right"]}
          >
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
        ),
      },
    ],
  },
  {
    id: "icon-only",
    title: "Icon only",
    body: "Give an icon-only item an aria-label and a tooltip with the same words.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Hover or focus names the action.",
        Specimen: () => (
          <div className="flex justify-center px-10 py-7">
            <ToggleGroup aria-label="Text style" variant="ghost">
              <Tooltip open>
                <TooltipTrigger render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
                  <ToggleGroupItemMedia>
                    <HugeiconsIcon icon={TextBoldIcon} />
                  </ToggleGroupItemMedia>
                </TooltipTrigger>
                <InPlace>
                  <TooltipContent>Bold</TooltipContent>
                </InPlace>
              </Tooltip>
            </ToggleGroup>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "Without tooltips, a sighted reader has to guess what each icon does.",
        Specimen: () => (
          <ToggleGroup multiple aria-label="Text style" variant="ghost">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <ToggleGroupItemMedia>
                <HugeiconsIcon icon={TextBoldIcon} />
              </ToggleGroupItemMedia>
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <ToggleGroupItemMedia>
                <HugeiconsIcon icon={TextItalicIcon} />
              </ToggleGroupItemMedia>
            </ToggleGroupItem>
          </ToggleGroup>
        ),
      },
    ],
  },
]
