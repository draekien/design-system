import type { Rule } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"

/** The rules the metric card lockup follows. */
export const metricCardRules: ReadonlyArray<Rule> = [
  cardRules.ranks,
  cardRules.media,
  cardRules.aside,
  cardRules.asideFit,
  cardRules.metricOrder,
  cardRules.metricDisplay,
  cardRules.compact,
  cardRules.link,
  cardRules.surface,
  cardRules.grid,
  cardRules.missingFact,
  cardRules.hitArea,
]
