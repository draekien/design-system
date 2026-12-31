import { Kbd, KbdGroup } from "@/components/kbd.tsx"
import type { Guidelines } from "../guideline.ts"
import { CommandK } from "./kbd-parts.specifications.tsx"

export const kbdGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Draw a key the person can press as a keycap, beside the words for what it does. A keycap is not a control; use a button for something to click.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Put the keys beside the words for the action they run.",
        Specimen: () => (
          <p className="flex items-center gap-related">
            Search invoices
            <CommandK />
          </p>
        ),
      },
      {
        verdict: "dont",
        caption: "A keycap holding an action reads as a key with that name, not as a button.",
        Specimen: () => <Kbd>Send invoice</Kbd>,
      },
    ],
  },
  {
    id: "combinations",
    title: "Combinations",
    body: "Put keys pressed together in one group. Put separate shortcuts in an outer group.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "One group draws one cap, split into its keys.",
        Specimen: () => <CommandK />,
      },
      {
        verdict: "dont",
        caption: "A plus sign between caps reads as two separate keys and a third character.",
        Specimen: () => (
          <p className="flex items-center gap-related">
            <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
          </p>
        ),
      },
      {
        verdict: "do",
        caption: "An outer group keeps each shortcut in its own cap.",
        Specimen: () => (
          <KbdGroup>
            <CommandK />
            <Kbd>Esc</Kbd>
          </KbdGroup>
        ),
      },
      {
        verdict: "dont",
        caption: "One group for two shortcuts asks for all three keys at once.",
        Specimen: () => (
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
            <Kbd>Esc</Kbd>
          </KbdGroup>
        ),
      },
    ],
  },
  {
    id: "words",
    title: "Words and symbols",
    body: "Write a key as it is printed on the keyboard. Use the drawn symbols for Command, Shift, Option, Control, Return and the arrows.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use the short name on the key.",
        Specimen: () => <Kbd>Esc</Kbd>,
      },
      {
        verdict: "dont",
        caption: "The word key repeats what the cap already says.",
        Specimen: () => <Kbd>Escape key</Kbd>,
      },
    ],
  },
]
