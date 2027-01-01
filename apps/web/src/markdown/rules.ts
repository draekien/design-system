import type { Rule } from "../playground/rule-notes.tsx"
import { blocks, list } from "./format.ts"

export function rulesSection(rules: ReadonlyArray<Rule>): string {
  return rules.length === 0 ? "" : blocks("## Rules", list(rules.map(({ rule }) => rule)))
}
