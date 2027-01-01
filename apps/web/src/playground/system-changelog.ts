import { changeActions, changeAreas, type RegistryItem } from "./registry-items.ts"

export type ChangeLine = { item: RegistryItem; breaking: boolean; summary: string }

export type ChangeDay = { date: string; lines: ReadonlyArray<ChangeLine> }

const listedAreas = changeAreas.filter((area) => area !== "docs")

function summarise(entries: RegistryItem["changelog"]): string {
  const types = new Set(entries.flatMap((entry) => entry.types))
  return changeActions
    .flatMap((action) => {
      const areas = listedAreas
        .filter((area) => types.has(`${action}:${area}`))
        .map((area) => (area === "api" ? "API" : area))
      return areas.length === 0 ? [] : [`${action} ${areas.join(", ")}`]
    })
    .join("; ")
}

/** Lists, newest first, each day any item changed beyond its docs, with one line per item, ranked by its number of entries. */
export function systemChangelog(items: ReadonlyArray<RegistryItem>): ReadonlyArray<ChangeDay> {
  const dates = new Set(items.flatMap((item) => item.changelog.map((entry) => entry.date)))
  const byTitle = [...items].sort((a, b) => a.title.localeCompare(b.title))
  return [...dates]
    .sort()
    .reverse()
    .map((date) => ({
      date,
      lines: byTitle
        .map((item) => ({
          item,
          entries: item.changelog.filter(
            (entry) =>
              entry.date === date &&
              (entry.breaking === true || entry.types.some((type) => !type.endsWith(":docs")))
          ),
        }))
        .filter(({ entries }) => entries.length > 0)
        .sort((a, b) => b.entries.length - a.entries.length)
        .map(({ item, entries }) => ({
          item,
          breaking: entries.some((entry) => entry.breaking === true),
          summary: summarise(entries),
        })),
    }))
    .filter((day) => day.lines.length > 0)
}
