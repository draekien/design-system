import type { Rule, StoryGoal } from "../playground/rule-notes.tsx"
import type { popoverCardStory } from "./popover-card-story.ts"

export const popoverCardRules: ReadonlyArray<Rule<StoryGoal<typeof popoverCardStory>>> = [
  {
    rule: "A popover card opens only on press or keyboard, never on hover, so a card that holds controls is not lost to a passing pointer.",
    detail:
      "A popover card opens when its trigger is pressed, or on Enter or Space, and never on hover; a preview card is the hover-only card, and it holds no control but a link.",
    source: "This design system's own decision",
    serves: "all",
  },
  {
    rule: "A popover card is a Card that opens just below its trigger and holds any Card part, so it reads as the same card everywhere.",
    detail:
      "A popover card is a Card with the popover shadow, 4px below its trigger and aligned to its start edge, and holds any Card part: CardAside actions, a CardMenu, facts, a CardDescription with more and CardFooter.",
    source:
      "Design rules: menus and hover cards open 4px below their trigger; Card's ranks and spacing",
    serves: "See who the person is and how busy they are",
  },
  {
    rule: "A card's menu replaces the card's contents in place under a back button, so one popup never opens over another.",
    detail:
      "A CardMenu in a popover card replaces the card's parts with its items under a back button naming the menu, and never opens a second popup over the first.",
    source: "This design system's own decision",
    serves: "Change their part in the record, such as reassigning or removing them",
  },
  {
    rule: "Esc steps back from the menu to the card and then closes it, and choosing an item runs it and closes the card.",
    detail:
      "In the menu, Esc goes back to the card and returns focus to the ⋮ button; a second Esc closes the card. Choosing an item runs it and closes the card. Reassign records and Remove can be reversed, so they run on the first press, and their result under the people has an Undo that states the reversal.",
    source: "Design rules: every mouse interaction has a keyboard route",
    serves: "Change their part in the record, such as reassigning or removing them",
  },
  {
    rule: "Opening the menu puts focus on its first item, and destructive items go last, after a divider.",
    detail:
      "Opening the menu moves focus to its first item. Destructive items go last, after a divider.",
    source: "Design rules: destructive actions go last in the menu, after a divider",
    serves: "Change their part in the record, such as reassigning or removing them",
  },
  {
    rule: "The same menu on a card in the page opens just below its button, as it does in a popover card.",
    detail: "The same CardMenu on a card in the page opens a menu 4px below its ⋮ button.",
    source: "Design rules: menus open 4px below their trigger",
    serves: "Change their part in the record, such as reassigning or removing them",
  },
  {
    rule: "Only the most used actions show on the card, and the rest wait in the menu.",
    detail: "At most two actions show in CardAside, then the ⋮ menu.",
    source:
      "Design rules: CardAside holds at most two actions, as the selection bar does, following Hick's Law",
    serves: "Contact them",
  },
  {
    rule: "The name links to the profile and the footer states only recency, so every action stays in one place.",
    detail:
      "The person's name links to their profile, and CardFooter says only when they were last active; the card's actions are in CardAside.",
    source: "Design rules: a card's actions go in CardAside, never in CardFooter",
    serves: "See who the person is and how busy they are",
  },
  {
    rule: "A caller who cannot manage people gets no menu, and the footer names who can.",
    detail: "A caller who cannot manage people sees no ⋮ menu, and the footer names who can.",
    source: "This design system's own decision",
    serves: "Change their part in the record, such as reassigning or removing them",
  },
  {
    rule: "A fact that fails to load says Unavailable and the footer says what failed, while the rest of the card stays usable.",
    detail:
      "When a fact fails to load, its slot says Unavailable and the footer says what did not load; the rest of the card stays usable.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
]
