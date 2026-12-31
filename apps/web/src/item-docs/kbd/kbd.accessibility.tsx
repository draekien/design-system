import { Kbd } from "@/components/kbd.tsx"
import type { Accessibility } from "../accessibility.ts"
import { Command, CommandK } from "./kbd-parts.specifications.tsx"

export const kbdAccessibility: Accessibility = {
  cases: [
    "Hear the name of a key drawn as a symbol",
    "Tell the keys of a combination apart",
    "See which keys are held with motion turned off",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "A letter or symbol needs 4.5:1 against its cap. The fill and the bottom edge are under 3:1 against the page, so never rely on the cap alone to say something.",
      examples: [
        {
          Specimen: () => <CommandK />,
          text: null,
          measures: [{ term: "Text", foreground: "foreground", background: "muted" }],
        },
      ],
    },
    {
      title: "Focus",
      body: "A keycap takes no focus and has no keys of its own. Wire the shortcut to a control that can also be pressed.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "Caps darken while held, without moving or sweeping. Success then looks the same as holding, so state the result in words.",
      examples: [
        {
          Specimen: () => <CommandK held="both" />,
          text: "Keys held",
          measures: [],
        },
      ],
    },
  ],
  labelling: {
    body: "A letter or word is read as written. Give a symbol a label naming its key; without one a screen reader hears nothing.",
    examples: [
      { role: "text", name: "Command", Specimen: () => <Command /> },
      { role: "text", name: "Esc", Specimen: () => <Kbd>Esc</Kbd> },
      { role: "text", name: "Command K", Specimen: () => <CommandK /> },
    ],
  },
}
