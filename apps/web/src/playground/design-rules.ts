export type Rank = {
  rank: 1 | 2 | 3 | 4 | 5
  name: string
  holds: string
  shows: string
  drawnAs: string
}

/** The information ranks as the site shows them; restates `docs/contexts/design-rules.md`, so change both together. */
export const ranks: ReadonlyArray<Rank> = [
  {
    rank: 1,
    name: "Subject",
    holds: "What the row is about: its media, ID, name and a one-line description.",
    shows: "Always, at the start of the row or head.",
    drawnAs: "Text, an icon, an inline item or entity, a muted description",
  },
  {
    rank: 2,
    name: "Fact",
    holds:
      "One fact about the subject that the surface exists to compare: a state, a person, a figure.",
    shows: "Always, in its own table column or at the end of a list row.",
    drawnAs: "Status, entity, figure, meter, relative time",
  },
  {
    rank: 3,
    name: "Explain",
    holds:
      "What the purpose does not need at a glance: purpose, breakdown, history, older entries.",
    shows: "In place, one click or key press away.",
    drawnAs: "An expanded row, a collapsible section, “Show N more”",
  },
  {
    rank: 4,
    name: "Enrich",
    holds:
      "More about one named entity or property already on screen: a person, a service, an organisation, a stage, a truncated value.",
    shows: "In an overlay on that value's own trigger.",
    drawnAs: "Preview card (a hover card)",
  },
  {
    rank: 5,
    name: "Elsewhere",
    holds: "Everything about one record.",
    shows: "On the record's own page; peek previews part of it read-only without leaving.",
    drawnAs: "The row's link, peek",
  },
]

export const rankingRules: ReadonlyArray<string> = [
  "Rank by what the caller came to the surface to decide, not by what the server returns.",
  "A surface shows ranks 1 and 2 for every item before it shows rank 3 for any.",
  "A collapsed group, section or row keeps its rank 1 and 2 on screen, as a collapsed catalogue group keeps its counts.",
  "Rank 3 never holds content the purpose needs: collapsing that costs a click on every visit.",
  "A component's parts are named for the rank they hold, never for a data field, so a part takes any data ranked for it.",
  "A narrow surface truncates rank 1 and 2 values first, then abbreviates them, then hides the ones marked hideable; a hidden value stays reachable at rank 3 or 5.",
  "Peek previews a read-only part of rank 5 without leaving the surface, and holds nothing rank 5 lacks: in a list, a floating card under the peeked row that leaves focus on the row; in a table, beside the table, under the row or in a drawer.",
  "Peek opens with Space on the focused row, so a click on the row opens rank 5.",
  "A drawer that shows peek returns focus to the row that opened it.",
  "A description is one line after the name, in rank 1 and in an inline item or entity; it truncates and hides before the name does.",
  "A row is selectable only when it draws a selection checkbox.",
]

export const encodingRules: ReadonlyArray<string> = [
  "A rule is encoded through component composition and Base UI, so the layout the rule forbids cannot be composed from the parts.",
  "A component never depends on another component's part unless that component's container is rendered, as itself or through a render prop.",
  "A behaviour that Base UI ships as a primitive is its own registry item. Another item may compose that item for its own context, and never implements the behaviour itself or documents it as its own.",
]

export const sourceRules: ReadonlyArray<string> = [
  "Linear is followed first. Primer, Carbon, Geist, Stripe Apps and Saga are consulted only where Linear has no answer.",
  "Every rule a component encodes cites its source; a rule with no source is marked as this design system's own decision.",
  "Hover cards may hold links, following Linear over Primer; every hover card still has a keyboard route.",
]

export const generalRules: ReadonlyArray<string> = [
  "Every error or refusal states what went wrong, then how the caller fixes it; it apologises only when the product itself failed.",
  "Surfaces are drawn monochrome plus one accent colour; the accent marks only what can be acted on and the bar that marks the open tab.",
  "Tabs open views whose content no other tab repeats; a segmented control filters or redraws part of one view.",
  "A toggle changes behaviour or a setting, never which content a view shows. A segmented control switches part of a view.",
  "Four status colours, info, success, warning and error, mark the state of a message or verdict, always beside its symbol and word; they never mark what can be acted on.",
  "Every mouse interaction has a keyboard route, and every control keeps the minimum hit area.",
  "Components show the pointer cursor only on a link, or on a row that follows its link when clicked; an app may turn it on for its other controls in its own CSS.",
]

export const rulesIntro =
  "The rules every component follows: how information is ranked, what a surface shows and hides, and how hidden information is reached."
