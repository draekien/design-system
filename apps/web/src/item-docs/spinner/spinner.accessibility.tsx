import { Spinner } from "@/components/spinner.tsx"
import { Switch } from "@/components/switch.tsx"
import type { Accessibility } from "../accessibility.ts"
import { Saving } from "./spinner-parts.guidelines.tsx"

export const spinnerAccessibility: Accessibility = {
  cases: [
    "Tell that work is still running",
    "Hear what is being worked on",
    "Tell that work is running with motion turned off",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "The arc needs 3:1 against what is behind it, and the words need 4.5:1. On a switch that is on and saving, the arc is under 3:1 in light mode.",
      examples: [
        {
          Specimen: Saving,
          text: null,
          measures: [
            { term: "Mark", foreground: "muted-foreground", background: "background" },
            { term: "Text", foreground: "muted-foreground", background: "background" },
          ],
        },
        {
          Specimen: () => <Switch aria-label="Email reminders" defaultChecked pending />,
          text: "Switch on and saving",
          measures: [{ term: "Mark", foreground: "card", background: "primary" }],
        },
      ],
    },
    {
      title: "Announcing the work",
      body: "Screen readers skip the spinner, so put the words in a status region that is on the page before they change. Where the work changes a region, set aria-busy on that region instead.",
      examples: [],
    },
    {
      title: "Focus",
      body: "A spinner takes no focus and has no keys. Keep focus on the control that started the work.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The ring stops turning and stays drawn. The words beside it are then the only sign that work is running.",
      examples: [
        {
          Specimen: () => <Spinner className="*:animate-none!" />,
          text: "Held still",
          measures: [],
        },
      ],
    },
  ],
  labelling: {
    body: "A spinner takes no name; an aria-label on it is never read. Name the work in text beside it. A pending switch keeps its own name and is announced as busy.",
    examples: [
      { role: "text", name: "Saving invoice INV-2041", Specimen: Saving },
      {
        role: "switch",
        name: "Email reminders",
        Specimen: () => <Switch aria-label="Email reminders" pending />,
      },
    ],
  },
}
