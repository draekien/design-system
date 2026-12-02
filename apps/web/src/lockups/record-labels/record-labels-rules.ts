import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { recordLabelsStory } from "./record-labels-story.ts"

export const recordLabelsRules: ReadonlyArray<Rule<StoryGoal<typeof recordLabelsStory>>> = [
  {
    rule: "A chip is one value of a property that holds several, so two labels side by side read as two values.",
    detail:
      "A chip is one value of a property that holds several, such as one of a record's labels: its word in a 24px pill with a 1px edge, so two labels side by side read as two values.",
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
    rule: "A row shows its first labels and counts the rest in a +N chip, fewer on a narrow screen, and the +N chip opens the rest.",
    detail:
      "A row draws its first two labels, then a +N chip; below 768px it draws its first label, then a +N chip for the rest. The +N chip's hover card draws the labels it stands for as chips, and screen readers hear the property's name, every label and the count in words, such as Labels: Security, Audit, 1 more label: Identity.",
    source:
      "Design rules: a narrow surface truncates, then abbreviates, then hides; the limit of two is this design system's own decision",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "Each chip opens a hover card naming its label and what it marks, and the row link is the keyboard route to the record.",
    detail:
      "Each chip opens a hover card naming its label and what the label marks, after 300ms; the row link opens the record, whose page lists every label, as the keyboard route.",
    source:
      "Linear issue list (every chip on a row has a hover card); Design rules: every hover card has a keyboard route",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "Chips in a row sit close together, as parts of one record.",
    detail: "Chips in a row sit gap-related (8px) apart.",
    source: "Design rules: Spacing between components (parts of one record)",
    serves: "See each record's labels without opening it",
  },
  {
    rule: "A chip draws no colour of its own, because a label is not something to act on.",
    detail:
      "A chip draws no colour of its own: its edge is the border token and its word is the foreground, because a label is not something to act on.",
    source: "Design rules: monochrome plus one accent, which marks only what can be acted on",
    serves: "all",
  },
  {
    rule: "A chip on a row has no remove button and opens only its hover card; pressing anywhere else on the row opens the record.",
    detail:
      "A chip on a row draws no remove button and opens nothing but its hover card; pressing anywhere else on the row opens the record.",
    source:
      "Design rules: Quiet principle; list-story.ts primary action; Linear opens a picker when a row's chip is pressed, so opening the record instead is this design system's own decision",
    serves: "Open the record",
  },
  {
    rule: "While the user relabels a record, each chip gets a named remove button, and focus moves to the next one after a removal.",
    detail:
      "While the user relabels a record, each chip ends in a remove button named for its action and label, such as Remove Security, which shows that name in a tooltip; after a removal, focus moves to the next chip's remove button. On a touch screen, wrapped rows sit 20px apart so no two remove buttons' 44px hit areas overlap.",
    source:
      "Design rules: an icon button names its action in a tooltip; chip-story.ts neverNeeds keeps the button off row chips at rest; Fitts's Law test: no two hit areas overlap at the narrowest width with a coarse pointer",
    serves: "Relabel a record in place",
  },
  {
    rule: "A Display button opens one toggle chip per row property, in row order with the labels last, to show or hide it on every row.",
    detail:
      "A Display button above the list opens one badge toggle chip per row property, ID, Owner and Labels, in the order the row draws them, under the title Properties; each press shows or hides that property on every row at once. The owner sits before the labels, so the labels stay last.",
    source:
      "Linear Display options (a toggle chip per row property, filled while shown); Design rules: the fact the top goal looks for sits last",
    serves: "Choose which properties each row shows",
  },
  {
    rule: "A toggle chip shows whether its property is shown by its icon and weight, never by colour alone, and the chips form one keyboard group.",
    detail:
      "A shown property's chip draws an eye with an Ink edge and word; a hidden one draws a struck-through eye with a 3:1 edge and Muted Ink, so the state is never colour alone. The chips sit in one group: Tab reaches it once, the arrow keys move between chips and Space presses one; each has a 24px hit area, 44px on a touch screen, with wrapped rows 20px apart.",
    source:
      "Design rules: a state is never colour alone; every mouse interaction has a keyboard route; every hit area is at least 24×24px. The eye is this design system's own decision; Linear fills the chip",
    serves: "Choose which properties each row shows",
  },
  {
    rule: "When labels fail to load or the caller may not see them, the slot says so and the rest of the row stays readable.",
    detail:
      "When a record's labels fail to load the slot says Unavailable, and when the caller may not see them it says Hidden; the rest of the row stays readable, and one line below the list says why and how to fix it.",
    source:
      "Design rules: Ranking information; an error states what went wrong, then how to fix it; the list's missing fact",
    serves: "all",
  },
  {
    rule: "While records load, each row holds the labels' place with a placeholder of their loaded width.",
    detail:
      "While the records load, each row draws a placeholder bar where its chips will be, at their loaded width.",
    source: "Design rules: Loading, results and help (Doherty Threshold)",
    serves: "all",
  },
  {
    rule: "When the records fail to load, the message says what failed and offers Retry.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
]
