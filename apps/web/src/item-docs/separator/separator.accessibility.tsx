import { Separator } from "@/components/separator.tsx"
import type { Accessibility } from "../accessibility.ts"
import { SeparatorGroups } from "./separator.groups.example.tsx"

export const separatorAccessibility: Accessibility = {
  cases: ["Hear where one group ends and the next begins", "Skip a line that only decorates"],
  topics: [
    {
      title: "Color contrast",
      body: "The line is under 3:1 against the page, so never rely on it alone to say what a group is. Name the groups where the difference matters.",
      examples: [{ Specimen: SeparatorGroups, text: null, measures: [] }],
    },
    {
      title: "Hiding the line",
      body: "Screen readers announce a separator. Pass aria-hidden where headings or labels already name the groups on both sides.",
      examples: [],
    },
    {
      title: "Focus",
      body: "A separator takes no focus and has no keys.",
      examples: [],
    },
  ],
  labelling: {
    body: "A separator needs no name. An aria-label names the line, not the group, so name each group with a visible heading.",
    examples: [
      {
        role: "heading",
        name: "Billing address",
        Specimen: () => (
          <div className="flex w-48 flex-col gap-related text-sm">
            <div className="flex flex-col gap-run">
              <h3 className="font-medium">Billing address</h3>
              <p>12 Harbour Street</p>
            </div>
            <Separator aria-hidden />
            <div className="flex flex-col gap-run">
              <h3 className="font-medium">Shipping address</h3>
              <p>4 Depot Road</p>
            </div>
          </div>
        ),
      },
    ],
  },
}
