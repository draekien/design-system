import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"
import type { summaryCardStory } from "./summary-card.story.ts"

/** The rules the summary card lockup follows. */
export const summaryCardRules: ReadonlyArray<Rule<StoryGoal<typeof summaryCardStory>>> = [
  { ...cardRules.ranks, serves: "Read the record's key facts down one edge" },
  { ...cardRules.subject, serves: "Read the record's key facts down one edge" },
  { ...cardRules.media, serves: "Read the record's key facts down one edge" },
  { ...cardRules.labelledFacts, serves: "Read the record's key facts down one edge" },
  { ...cardRules.link, serves: "Open the record" },
  { ...cardRules.surface, serves: "all" },
  { ...cardRules.missingFact, serves: "all" },
  { ...cardRules.hitArea, serves: "all" },
]
