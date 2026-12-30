import type { Rule, Story } from "./rule-notes.tsx"

export function groupRules(
  rules: ReadonlyArray<Rule<string>>,
  story: Story
): ReadonlyArray<{ serves: string; rules: ReadonlyArray<Rule<string>> }> {
  const order = new Set([...story.goals.map(({ goal }) => goal), story.primaryAction.action, "all"])
  return [...order].flatMap((serves) => {
    const served = rules.filter((rule) => rule.serves === serves)
    return served.length === 0 ? [] : [{ serves, rules: served }]
  })
}

export function servesLabel(serves: string): string {
  return serves === "all" ? "Every goal" : serves
}

export const visitsLabel = { most: "Most visits", some: "Some visits", few: "Few visits" } as const
