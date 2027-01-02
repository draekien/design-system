import { cn } from "@/lib/cn.ts"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"
import { ToggleGroupFormatting } from "./toggle-group.formatting.example.tsx"
import { Sample } from "./toggle-group-samples.tsx"

export const toggleGroupAccessibility: Accessibility = {
  cases: [
    "Find a group of toggles and hear its name",
    "Hear whether each toggle is on, and turn it on or off",
    "Move past a group with one Tab press",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 and the outline edge 3:1. The divider is not a control and the groups are named, so it needs no contrast. Use outline where the on state must be unmistakable.",
      examples: [
        {
          Specimen: () => <Sample />,
          text: "Off",
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Edge", foreground: "control-border", background: "background" },
          ],
        },
        {
          Specimen: () => <Sample on />,
          text: "On",
          measures: [{ term: "Edge", foreground: "foreground", background: "background" }],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px ring outside the toggle, whole in a joined group. Hit areas are at least 24px high, and 44px on a touch screen.",
      examples: [
        {
          Specimen: () => <Sample layout="joined" italicClassName={cn("z-raised", forcedFocus)} />,
          text: "Focused",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "State and name",
      body: "Screen readers announce the group's name, then each toggle as a button that is pressed or not pressed. A nested group is announced inside the outer one.",
      examples: [],
    },
    {
      title: "Forced colors",
      body: "An on toggle is filled with the system highlight color, or gray when disabled.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "No circle grows from a press. The inner shadow and tint still show.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to the next group" },
      {
        keys: "← or →",
        action: "Move between the toggles of a horizontal group, looping at the ends",
      },
      {
        keys: "↑ or ↓",
        action: "Move between the toggles of a vertical group, looping at the ends",
      },
      { keys: "Home or End", action: "Move to the first or last toggle of the group" },
      { keys: "Space or Enter", action: "Turn the focused toggle on or off" },
    ],
    notes: [
      "A nested group is its own tab stop; arrow keys do not move into it.",
      "Tab skips a disabled group.",
    ],
  },
  labelling: {
    body: "Name every group, nested ones included, with aria-label or aria-labelledby. An item's name is its visible label; an icon alone takes an aria-label and a tooltip with the same words.",
    examples: [
      { role: "group", name: "Text formatting", Specimen: ToggleGroupFormatting },
      { role: "group", name: "Alignment", Specimen: ToggleGroupFormatting },
      { role: "button", name: "Bold", Specimen: ToggleGroupFormatting },
    ],
  },
}
