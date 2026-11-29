import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { entityStory } from "./entity-story.ts"

export const entityRules: ReadonlyArray<Rule<StoryGoal<typeof entityStory>>> = [
  {
    rule: "A person, team or organisation named as a value, such as an owner fact, a list row's owner or a table cell, is drawn as an Entity: a 24px avatar with their picture or initials, then their name.",
    source:
      'Geist Entity ("Lead with a scannable identifier, such as an Avatar or icon"); Design rules: Ranking information',
    serves: "Recognise who it is at a glance",
  },
  {
    rule: "A person, team or organisation named inside a sentence is drawn as a 20px chip holding a 16px avatar, then their name, on the text's baseline, so the line keeps its 20px height.",
    source: "This design system's own decision",
    serves: "Recognise who it is at a glance",
  },
  {
    rule: "A team or organisation's avatar is square and its sentence chip is square (--radius-sm); a person's avatar is round and their chip is a pill.",
    source: "Design rules: Radius (circles are exempt; square chips take --radius-sm)",
    serves: "Tell a person from a team or organisation",
  },
  {
    rule: "Every name opens the same hover card 300ms after hover, or on focus: the avatar and name, then their role or member count, then their team. It never shows contact details, presence or local time.",
    source:
      "Linear issue list (an assignee's hover card); Design rules: rank 4 Enrich; entity-story.ts neverNeeds",
    serves: "Open their hover card",
  },
  {
    rule: "Where no row or card link surrounds the name, the name is a link to their profile; inside a row or card link it is not focusable, so the row stays one tab stop and the record's page reaches the person.",
    source:
      "Design rules: Ranking information (rank 5 Elsewhere); every hover card has a keyboard route",
    serves: "Go to their profile",
  },
  {
    rule: "A person card's own name and a hover card's heading stay text, because both already draw the person's avatar.",
    source: "This design system's own decision",
    serves: "Recognise who it is at a glance",
  },
  {
    rule: "When the owner fails to load the value says Owner unavailable, and when the caller may not see it Owner hidden; a sentence drops the name, and one line above says why and how to fix it.",
    source: "DESIGN.md: Missing; Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
  {
    rule: "While the people load, each name draws a 24px muted circle and a bar at the name's width; when they fail to load, the message says what failed and offers Retry.",
    source: "Design rules: Loading, results and help (Doherty Threshold)",
    serves: "all",
  },
]
