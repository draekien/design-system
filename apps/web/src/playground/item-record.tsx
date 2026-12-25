import type * as React from "react"
import { Disclosure } from "./disclosure.tsx"
import { type Changelog, type ChangelogDay, changelogByDate } from "./registry-items.ts"

const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium", timeZone: "UTC" })

function formatDate(date: string) {
  return dateFormat.format(new Date(date))
}

const recentChangeDays = 3

export function ItemChanges({ changelog }: { changelog: Changelog }): React.ReactElement {
  const days = changelogByDate(changelog)
  const older = days.slice(recentChangeDays)
  return (
    <div className="flex max-w-2xl flex-col gap-related">
      <ChangeDays days={days.slice(0, recentChangeDays)} />
      {older.length === 0 ? null : (
        <Disclosure
          label="Older changes"
          count={older.reduce((total, day) => total + day.descriptions.length, 0)}
        >
          <ChangeDays days={older} />
        </Disclosure>
      )}
    </div>
  )
}

function ChangeDays({ days }: { days: ReadonlyArray<ChangelogDay> }): React.ReactElement {
  return (
    <ol className="flex flex-col text-sm">
      {days.map((day) => (
        <li
          key={day.date}
          className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-b py-2.5 wrap-anywhere first:pt-0 last:border-b-0"
        >
          <time dateTime={day.date} className="text-muted-foreground tabular-nums">
            {formatDate(day.date)}
          </time>
          {day.descriptions.length === 1 ? (
            <span className="max-w-lg text-pretty">{day.descriptions[0]}</span>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {day.descriptions.map((description) => (
                <li key={description} className="max-w-lg text-pretty">
                  {description}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
