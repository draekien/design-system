import { Button } from "@/components/button.tsx"
import { Separator } from "@/components/separator.tsx"
import type { Guidelines } from "../guideline.ts"

export const separatorGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a separator where spacing alone leaves two groups reading as one. Rows of a list or table take none.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Set a destructive action apart from the actions before it.",
        Specimen: () => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              Assign
            </Button>
            <Separator orientation="vertical" />
            <Button variant="ghost" color="destructive" size="sm">
              Archive
            </Button>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A line between two like actions groups nothing.",
        Specimen: () => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              Approve
            </Button>
            <Separator orientation="vertical" />
            <Button variant="ghost" size="sm">
              Assign
            </Button>
          </div>
        ),
      },
      {
        verdict: "do",
        caption: "Let the gap alone separate rows of one kind.",
        Specimen: () => (
          <ul className="flex w-48 flex-col gap-run text-sm">
            <li className="flex min-h-row items-center">Vendor onboarding</li>
            <li className="flex min-h-row items-center">Access review</li>
          </ul>
        ),
      },
      {
        verdict: "dont",
        caption: "A line between rows adds noise to every record.",
        Specimen: () => (
          <div className="flex w-48 flex-col text-sm">
            <p className="flex min-h-row items-center">Vendor onboarding</p>
            <Separator aria-hidden />
            <p className="flex min-h-row items-center">Access review</p>
          </div>
        ),
      },
    ],
  },
]
