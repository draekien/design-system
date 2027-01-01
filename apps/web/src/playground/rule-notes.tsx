export type Rule = {
  rule: string
  detail?: string
  source: string
}

export function RuleNotes({ rules }: { rules: ReadonlyArray<Rule> }): React.ReactElement {
  return (
    <div className="@container">
      <ul className="max-w-prose text-sm @3xl:max-w-none @3xl:columns-2 @3xl:gap-x-10">
        {rules.map(({ rule }) => (
          <li
            key={rule}
            className="break-inside-avoid border-b py-2.5 text-pretty leading-relaxed last:border-b-0"
          >
            {rule}
          </li>
        ))}
      </ul>
    </div>
  )
}
