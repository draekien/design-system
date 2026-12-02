import * as React from "react"

export type Story = {
  who: string
  situation: string
  goals: ReadonlyArray<{ goal: string; visits: "most" | "some" | "few"; basis: string }>
  primaryAction: { action: string; basis: string }
  neverNeeds: ReadonlyArray<string>
}

export type StoryGoal<TStory extends Story> =
  | TStory["goals"][number]["goal"]
  | TStory["primaryAction"]["action"]

export type Rule<TServes extends string> = {
  rule: string
  detail?: string
  source: string
  serves: TServes | "all"
}

export function RuleNotes({
  rules,
  story,
}: {
  rules: ReadonlyArray<Rule<string>>
  story: Story
}): React.ReactElement {
  const order = new Set([...story.goals.map(({ goal }) => goal), story.primaryAction.action, "all"])
  const groups = [...order].flatMap((serves) => {
    const served = rules.filter((rule) => rule.serves === serves)
    return served.length === 0 ? [] : [{ serves, rules: served }]
  })

  return (
    <div className="@container">
      <div className="flex max-w-prose flex-col gap-6 text-sm @3xl:block @3xl:max-w-none @3xl:columns-2 @3xl:gap-x-10 @3xl:*:mb-6 @3xl:*:break-inside-avoid">
        {groups.map((group) => (
          <RuleGroup key={group.serves} title={servesLabel(group.serves)} rules={group.rules} />
        ))}
      </div>
    </div>
  )
}

function RuleGroup({
  title,
  rules,
}: {
  title: string
  rules: ReadonlyArray<Rule<string>>
}): React.ReactElement {
  const headingId = React.useId()
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className="font-medium text-pretty">
        {title}
      </h3>
      <ul className="mt-1">
        {rules.map(({ rule }) => (
          <li key={rule} className="border-b py-2.5 text-pretty leading-relaxed last:border-b-0">
            {rule}
          </li>
        ))}
      </ul>
    </section>
  )
}

function servesLabel(serves: string): string {
  return serves === "all" ? "Every goal" : serves
}

const visitsLabel = { most: "Most visits", some: "Some visits", few: "Few visits" } as const

export function StoryNotes({ story }: { story: Story }): React.ReactElement {
  return (
    <div className="@container">
      <div className="flex max-w-prose flex-col gap-6 text-sm @3xl:grid @3xl:max-w-none @3xl:grid-cols-2 @3xl:items-start @3xl:gap-x-10">
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 leading-relaxed">
          <dt className="text-muted-foreground">Who</dt>
          <dd className="text-pretty">{story.who}</dd>
          <dt className="text-muted-foreground">Situation</dt>
          <dd className="text-pretty">{story.situation}</dd>
          <dt className="text-muted-foreground">Primary action</dt>
          <dd className="text-pretty">{story.primaryAction.action}</dd>
          <dt className="text-muted-foreground">Never needs</dt>
          <dd>
            <ul className="flex flex-col gap-1">
              {story.neverNeeds.map((item) => (
                <li key={item} className="text-pretty">
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </dl>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">The user's goals and how many visits bring each</caption>
          <thead className="text-muted-foreground text-xs">
            <tr className="border-b">
              <th scope="col" className="py-2.5 pr-6 font-medium">
                Goal
              </th>
              <th scope="col" className="w-1/4 py-2.5 font-medium">
                Brought by
              </th>
            </tr>
          </thead>
          <tbody>
            {story.goals.map(({ goal, visits }) => (
              <tr key={goal} className="border-b align-top last:border-b-0">
                <td className="py-3 pr-6 text-pretty leading-relaxed">{goal}</td>
                <td className="py-3 text-muted-foreground leading-relaxed">
                  {visitsLabel[visits]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
