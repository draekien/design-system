import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"
import { OpenPreview, Person, PersonDetails } from "./preview-card-open.specifications.tsx"

function Focusable({ className }: { className?: string }): React.ReactElement {
  return (
    <PreviewCard>
      <PreviewCardTrigger tabIndex={0} className={className}>
        <Person initials="PS" name="Priya Shah" />
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PersonDetails name="Priya Shah" description="Approver · Finance" link="Profile" />
      </PreviewCardContent>
    </PreviewCard>
  )
}

export const previewCardAccessibility: Accessibility = {
  cases: [
    "Open the card from a focusable value",
    "Close the card without moving focus",
    "Find every field of a row's card in peek or on the item's page",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against the card, and a focus ring 3:1 against the page. Measured on the default theme.",
      examples: [
        {
          Specimen: () => (
            <OpenPreview trigger={<Person initials="MO" name="Mira Okafor" />} className="h-28">
              <PersonDetails name="Mira Okafor" description="Record owner · Security" />
            </OpenPreview>
          ),
          text: null,
          measures: [
            { term: "Label", foreground: "popover-foreground", background: "popover" },
            { term: "Text", foreground: "muted-foreground", background: "popover" },
          ],
        },
        {
          Specimen: () => <Focusable className={forcedFocus} />,
          text: "Focused trigger",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Hover and focus",
      body: "The card opens 300ms after hover, or after a focusable trigger takes keyboard focus. The pointer can move onto it, and Esc closes it. A focused trigger draws a 2px ring outside it.",
      examples: [],
    },
    {
      title: "Links in the card",
      body: "Tab does not move from the trigger into the card. Give every link in it a second route by keyboard, such as peek or the item's page.",
      examples: [],
    },
    {
      title: "Touch",
      body: "A tap does not open the card. Show anything a touch user needs on the page, in peek or on the item's page.",
      examples: [],
    },
    {
      title: "Screen readers",
      body: "The trigger has no role and is not linked to the card, so the card is not announced. Never keep a fact only in the card.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The card appears without fading or scaling.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to a focusable trigger and open its card" },
      { keys: "Esc", action: "Close the card" },
    ],
    notes: [
      "Without tabIndex={0} the trigger takes no focus, so peek or a link must reach the same fields.",
    ],
  },
  labelling: {
    body: "Give the trigger the value's own words, and name the person or record again in the card's CardName.",
    examples: [
      { role: "text", name: "Priya Shah", Specimen: Focusable },
      {
        role: "heading",
        name: "Mira Okafor",
        Specimen: () => (
          <OpenPreview trigger={<Person initials="MO" name="Mira Okafor" />} className="h-28">
            <PersonDetails name="Mira Okafor" description="Record owner · Security" />
          </OpenPreview>
        ),
      },
    ],
  },
}
