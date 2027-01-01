import { Button } from "@/components/button.tsx"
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
        role: "separator",
        name: "End of record actions",
        Specimen: () => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              Assign
            </Button>
            <Separator orientation="vertical" aria-label="End of record actions" />
            <Button variant="ghost" color="destructive" size="sm">
              Archive
            </Button>
          </div>
        ),
      },
    ],
  },
}
