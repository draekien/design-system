import { Checkbox } from "@/components/checkbox.tsx"
import { Label } from "@/components/label.tsx"
import type { Accessibility } from "../accessibility.ts"

function WeeklySummary(): React.ReactElement {
  return (
    <Label>
      <Checkbox />
      Email me a weekly summary
    </Label>
  )
}

export const labelAccessibility: Accessibility = {
  cases: ["Hear the name of a control", "Press the words to reach a small control"],
  topics: [
    {
      title: "Color contrast",
      body: "The words need 4.5:1 against what is behind them.",
      examples: [
        {
          Specimen: WeeklySummary,
          text: null,
          measures: [{ term: "Text", foreground: "foreground", background: "background" }],
        },
      ],
    },
    {
      title: "Press target",
      body: "A label is at least 24px high, and 44px on a touch screen.",
      examples: [],
    },
    {
      title: "Focus",
      body: "A label takes no focus. Pressing it focuses or presses its control.",
      examples: [],
    },
  ],
  labelling: {
    body: "The label's words are the control's name. Give a control one label.",
    examples: [{ role: "checkbox", name: "Email me a weekly summary", Specimen: WeeklySummary }],
  },
}
