import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"
import type { metricCardStory } from "./metric-card.story.ts"

/** The rules the metric card lockup follows. */
export const metricCardRules: ReadonlyArray<Rule<StoryGoal<typeof metricCardStory>>> = [
  { ...cardRules.ranks, serves: "Read this month's figure" },
  { ...cardRules.media, serves: "Read this month's figure" },
  { ...cardRules.aside, serves: "See how it changed since last month" },
  { ...cardRules.asideFit, serves: "See how it changed since last month" },
  { ...cardRules.metricOrder, serves: "Read this month's figure" },
  { ...cardRules.metricDisplay, serves: "Read this month's figure" },
  { ...cardRules.compact, serves: "Read this month's figure" },
  { ...cardRules.link, serves: "Open what the figure counts, such as the overdue invoices" },
  { ...cardRules.surface, serves: "all" },
  { ...cardRules.grid, serves: "all" },
  { ...cardRules.missingFact, serves: "all" },
  { ...cardRules.hitArea, serves: "all" },
]
