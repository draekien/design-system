import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"
import { cn } from "@/lib/cn.ts"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"
import { OpenPopover, Watchers } from "./popover-open.specifications.tsx"

function Closed({ className }: { className?: string }): React.ReactElement {
  return (
    <Popover>
      <PopoverTrigger className={cn("min-h-6", className)}>2 watchers</PopoverTrigger>
      <PopoverContent>
        <Watchers />
      </PopoverContent>
    </Popover>
  )
}

function Open(): React.ReactElement {
  return (
    <OpenPopover trigger="2 watchers">
      <Watchers />
    </OpenPopover>
  )
}

export const popoverAccessibility: Accessibility = {
  cases: [
    "Open the popover from the keyboard",
    "Close it and return to the trigger",
    "Hear what the popover is about",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against the popover, and a focus ring 3:1 against the page. Measured on the default theme.",
      examples: [
        {
          Specimen: Open,
          text: null,
          measures: [
            { term: "Label", foreground: "popover-foreground", background: "popover" },
            { term: "Text", foreground: "muted-foreground", background: "popover" },
          ],
        },
        {
          Specimen: () => <Closed className={forcedFocus} />,
          text: "Focused trigger",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Focus",
      body: "Opening moves focus to the first control inside, or to the popover when it has none. Esc closes it and returns focus to the trigger.",
      examples: [],
    },
    {
      title: "Screen readers",
      body: "The popover is a dialog. PopoverTitle names it and PopoverDescription describes it; without a title, pass aria-label.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The popover appears without fading or scaling.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Enter", action: "Open the popover" },
      { keys: "Space", action: "Open the popover" },
      { keys: "Esc", action: "Close it and return focus to the trigger" },
    ],
    notes: [],
  },
  labelling: {
    body: "Name the trigger for what the popover holds, and name the popover with its title.",
    examples: [
      { role: "button", name: "2 watchers", Specimen: Closed },
      { role: "dialog", name: "Watchers · 2", Specimen: Open },
    ],
  },
}
