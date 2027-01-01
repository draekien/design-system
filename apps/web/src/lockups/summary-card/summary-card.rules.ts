import type { Rule } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"

/** The rules the summary card lockup follows. */
export const summaryCardRules: ReadonlyArray<Rule> = [
  cardRules.ranks,
  cardRules.subject,
  cardRules.media,
  cardRules.labelledFacts,
  cardRules.link,
  cardRules.surface,
  cardRules.missingFact,
  cardRules.hitArea,
]
