import { Checkbox } from "@/components/checkbox.tsx"
import { Label } from "@/components/label.tsx"
import type { Guidelines } from "../guideline.ts"

export const labelGuidelines: Guidelines = [
  {
    id: "words",
    title: "Words",
    body: "Name what the control sets, in sentence case, with no closing colon.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Say what turning it on does.",
        Specimen: () => (
          <Label>
            <Checkbox />
            Email me a weekly summary
          </Label>
        ),
      },
      {
        verdict: "dont",
        caption: "Enable does not say what is enabled.",
        Specimen: () => (
          <Label>
            <Checkbox />
            Enable
          </Label>
        ),
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: "Write a checkbox or switch inside its label, so pressing the words presses the control.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "One press target holds the box and its words.",
        Specimen: () => (
          <Label>
            <Checkbox />
            Accept the payment terms
          </Label>
        ),
      },
      {
        verdict: "dont",
        caption: "Words outside a label do nothing when pressed.",
        Specimen: () => (
          <div className="flex items-center gap-related text-sm">
            <Checkbox aria-label="Accept the payment terms" />
            <span>Accept the payment terms</span>
          </div>
        ),
      },
      {
        verdict: "do",
        caption: "Wrap words that hold a link in one span, so they wrap as one sentence.",
        Specimen: () => (
          <Label className="max-w-56">
            <Checkbox />
            <span>
              Accept the <span className="border-current/30 border-b">payment terms</span> for this
              account
            </span>
          </Label>
        ),
      },
    ],
  },
]
