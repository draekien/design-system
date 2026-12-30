import { Switch } from "@/components/switch.tsx"
import type { Accessibility } from "../accessibility.ts"
import { Setting } from "./switch-parts.guidelines.tsx"

export const switchAccessibility: Accessibility = {
  cases: [
    "Find a switch and hear its name and whether it is on or off",
    "Turn it on or off",
    "Tell that a change is saving",
    "Tell that it cannot be changed, and hear why",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1; the track edge and thumb need 3:1. In the light theme the thumb and spinner on an orange track fall below 3:1, and the word On states the value too.",
      examples: [
        {
          Specimen: () => <Switch aria-label="Off example" />,
          text: "Off",
          measures: [
            { term: "Text", foreground: "muted-foreground", background: "background" },
            { term: "Edge", foreground: "muted-foreground", background: "background" },
            { term: "Mark", foreground: "muted-foreground", background: "background" },
          ],
        },
        {
          Specimen: () => <Switch aria-label="On example" defaultChecked />,
          text: "On",
          measures: [
            { term: "Edge", foreground: "ring", background: "background" },
            { term: "Mark", foreground: "card", background: "primary" },
          ],
        },
        {
          Specimen: () => <Switch aria-label="Read-only example" defaultChecked readOnly />,
          text: "Read-only, on",
          measures: [
            { term: "Fill", foreground: "muted-foreground", background: "background" },
            { term: "Mark", foreground: "card", background: "muted-foreground" },
          ],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px ring outside the track. The word and track share one hit area, 24px high and 44px on a touch screen.",
      examples: [
        {
          Specimen: () => (
            <Switch
              aria-label="Focused example"
              className="*:data-[slot=switch-track]:outline-2 *:data-[slot=switch-track]:outline-ring *:data-[slot=switch-track]:outline-offset-2 *:data-[slot=switch-track]:outline-solid"
            />
          ),
          text: "Focused",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "State without color",
      body: "The word On or Off and the thumb's position show the value. Screen readers hear the switch's checked state, not the word.",
      examples: [],
    },
    {
      title: "Saving",
      body: "A pending switch is announced as busy, keeps focus and ignores presses. The spinner is hidden from screen readers, so announce saving and the result in a polite live region.",
      examples: [],
    },
    {
      title: "Disabled and read-only",
      body: "Tab skips a disabled switch, and screen readers hear it as disabled. A read-only switch takes focus and is announced as read-only; its lock is hidden. Put the reason in a Field.Description.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The thumb jumps without stretching on press, hover or focus. The spinner stays still.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a switch" },
      { keys: "Space or Enter", action: "Turn it on or off" },
    ],
    notes: ["Enter does not submit the form a switch is in."],
  },
  labelling: {
    body: "Name a switch with a Base UI Field.Label, a label around it, or aria-label where the surface already names the setting. The On and Off words are not part of the name.",
    examples: [
      {
        role: "switch",
        name: "Email me when assigned",
        Specimen: () => <Setting label="Email me when assigned" defaultChecked />,
      },
      {
        role: "switch",
        name: "Weekly summary",
        Specimen: () => (
          // biome-ignore lint/a11y/noLabelWithoutControl: Switch renders the input the label wraps
          <label className="flex items-center gap-related">
            Weekly summary
            <Switch />
          </label>
        ),
      },
      {
        role: "switch",
        name: "Watch INV-2041",
        Specimen: () => (
          <span className="flex items-center gap-related">
            <span aria-hidden="true">INV-2041</span>
            <Switch aria-label="Watch INV-2041" />
          </span>
        ),
      },
    ],
  },
}
