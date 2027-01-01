import type * as React from "react"
import { Disclosure } from "./disclosure.tsx"
import { formatDate } from "./format-date.ts"
import { ItemPageLink } from "./item-page-link.tsx"
import { PageTitle } from "./page-title.tsx"
import { textLink } from "./playground-styles.ts"
import { registryItems } from "./registry-items.ts"
import { type ChangeLine, systemChangelog } from "./system-changelog.ts"

const days = systemChangelog(registryItems)

const shownLines = 5

export function ChangelogPage(): React.ReactElement {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-page px-5 py-8 sm:px-8 lg:py-10">
      <header>
        <PageTitle>Changelog</PageTitle>
      </header>

      {days.map(({ date, lines }) => (
        <section
          key={date}
          aria-labelledby={`day-${date}`}
          className="grid grid-cols-1 gap-related border-t pt-section sm:grid-cols-[7rem_minmax(0,1fr)]"
        >
          <h2 id={`day-${date}`} className="text-muted-foreground text-sm tabular-nums">
            <time dateTime={date}>{formatDate(date)}</time>
          </h2>
          <div className="flex flex-col gap-related text-sm">
            <ChangeLines lines={lines.slice(0, shownLines)} />
            {lines.length > shownLines ? <MoreLines lines={lines.slice(shownLines)} /> : null}
          </div>
        </section>
      ))}
    </div>
  )
}

function MoreLines({ lines }: { lines: ReadonlyArray<ChangeLine> }) {
  const breaking = lines.filter((line) => line.breaking).length
  const label = `And ${lines.length} more`
  return (
    <Disclosure label={breaking === 0 ? label : `${label} (${breaking} breaking)`}>
      <ChangeLines lines={lines} />
    </Disclosure>
  )
}

function ChangeLines({ lines }: { lines: ReadonlyArray<ChangeLine> }) {
  return (
    <ul className="flex flex-col gap-related">
      {lines.map(({ item, breaking, summary }) => (
        <li key={item.name} className="text-pretty">
          <ItemPageLink item={item} changes className={textLink}>
            {item.title}
          </ItemPageLink>{" "}
          {breaking ? <strong className="font-medium">Breaking · </strong> : null}
          <span className="text-muted-foreground">{summary}</span>
        </li>
      ))}
    </ul>
  )
}
