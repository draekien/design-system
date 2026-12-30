import { groupRules, servesLabel, visitsLabel } from "../playground/rule-groups.ts"
import type { Rule, Story } from "../playground/rule-notes.tsx"
import { blocks, list, table } from "./format.ts"

export function storySection(story: Story): string {
  return blocks(
    "## Story",
    list([
      `Who: ${story.who}`,
      `Situation: ${story.situation}`,
      `Primary action: ${story.primaryAction.action}`,
      `Never needs: ${story.neverNeeds.join("; ")}`,
    ]),
    table(
      ["Goal", "Brought by"],
      story.goals.map(({ goal, visits }) => [goal, visitsLabel[visits]])
    )
  )
}

export function rulesSection(rules: ReadonlyArray<Rule<string>>, story: Story): string {
  return blocks(
    "## Rules",
    ...groupRules(rules, story).flatMap((group) => [
      `### ${servesLabel(group.serves)}`,
      list(group.rules.map(({ rule }) => rule)),
    ])
  )
}
