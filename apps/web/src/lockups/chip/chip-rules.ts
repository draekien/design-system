import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { chipStory } from "./chip-story.ts"

export const chipRules: ReadonlyArray<Rule<StoryGoal<typeof chipStory>>> = [
  {
    rule: "A chip is one value of a property that holds several, such as one of a record's labels: its word in a 24px pill with a 1px edge, so two labels side by side read as two values.",
    source:
      "Linear issue list (screenshots, 2026-10-08); Design rules: Clear principle (a value shows its word)",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "A record's labels are one rank 2 fact at the end of its row, read without opening anything.",
    source:
      "Design rules: Ranking information; Goals (the top goal reads across to one rank 2 slot)",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "A row draws its first two labels, then a +N chip; below 768px it draws its first label, then a +N chip for the rest. The +N chip's hover card draws the labels it stands for as chips, and screen readers hear the property's name, every label and the count in words, such as Labels: Security, Audit, 1 more label: Identity.",
    source:
      "Design rules: a narrow surface truncates, then abbreviates, then hides; the limit of two is this design system's own decision",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "Each chip opens a hover card naming its label and what the label marks, after 300ms; the row link opens the record, whose page lists every label, as the keyboard route.",
    source:
      "Linear issue list (every chip on a row has a hover card); Design rules: every hover card has a keyboard route",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "Chips in a row sit gap-related (8px) apart.",
    source: "Design rules: Spacing between components (parts of one record)",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "A chip draws no colour of its own: its edge is the border token and its word is the foreground, because a label is not something to act on.",
    source: "Design rules: monochrome plus one accent, which marks only what can be acted on",
    serves: "all",
  },
  {
    rule: "A chip on a row draws no remove button and opens nothing but its hover card; pressing anywhere else on the row opens the record.",
    source:
      "Design rules: Quiet principle; list-story.ts primary action; Linear opens a picker when a row's chip is pressed, so opening the record instead is this design system's own decision",
    serves: "Open the record",
  },
  {
    rule: "While the user relabels a record, each chip ends in a remove button named for its action and label, such as Remove Security, which shows that name in a tooltip; after a removal, focus moves to the next chip's remove button. On a touch screen, wrapped rows sit 20px apart so no two remove buttons' 44px hit areas overlap.",
    source:
      "Design rules: an icon button names its action in a tooltip; chip-story.ts neverNeeds keeps the button off row chips at rest; Fitts's Law test: no two hit areas overlap at the narrowest width with a coarse pointer",
    serves: "Relabel a record in place",
  },
  {
    rule: "When a record's labels fail to load the slot says Unavailable, and when the caller may not see them it says Hidden; the rest of the row stays readable, and one line below the list says why and how to fix it.",
    source:
      "Design rules: Ranking information; an error states what went wrong, then how to fix it; the list's missing fact",
    serves: "all",
  },
  {
    rule: "While the records load, each row draws a placeholder bar where its chips will be, at their loaded width.",
    source: "Design rules: Loading, results and help (Doherty Threshold)",
    serves: "all",
  },
  {
    rule: "When the records fail to load, the message says what failed and offers Retry.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
]
