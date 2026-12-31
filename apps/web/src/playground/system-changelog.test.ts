import { describe, expect, it } from "vitest"
import type { Changelog, RegistryItem } from "./registry-items.ts"
import { type ChangeDay, systemChangelog } from "./system-changelog.ts"

function item(title: string, changelog: Changelog): RegistryItem {
  return {
    name: title.toLowerCase(),
    type: "registry:ui",
    title,
    description: "",
    docs: "",
    registryDependencies: [],
    changelog,
  }
}

function summary(days: ReadonlyArray<ChangeDay>) {
  return days.map(({ date, lines }) => ({
    date,
    lines: lines.map(({ item, breaking, summary }) => [item.title, breaking, summary]),
  }))
}

const date = "2026-12-02"
const description = "Changes something."

describe("systemChangelog", () => {
  it("gives each item one line a day, newest day first, with its types grouped by action", () => {
    const days = systemChangelog([
      item("Button", [
        { date, types: ["changed:visual", "added:api"], description },
        { date, breaking: true, types: ["changed:api", "changed:visual"], description },
        { date: "2026-12-01", types: ["fixed:behaviour"], description },
      ]),
    ])

    expect(summary(days)).toEqual([
      { date, lines: [["Button", true, "added API; changed API, visual"]] },
      { date: "2026-12-01", lines: [["Button", false, "fixed behaviour"]] },
    ])
  })

  it("ranks a day's items by their number of entries, then by title", () => {
    const entry: Changelog[number] = { date, types: ["changed:visual"], description }

    const days = systemChangelog([
      item("Tooltip", [entry, entry]),
      item("Button", [entry]),
      item("Avatar", [entry]),
    ])

    expect(days[0]?.lines.map((line) => line.item.title)).toEqual(["Tooltip", "Avatar", "Button"])
  })

  it("leaves out docs changes, and a day that has nothing else", () => {
    const days = systemChangelog([
      item("Button", [
        { date, types: ["changed:docs", "fixed:visual"], description },
        { date: "2026-12-01", types: ["changed:docs"], description },
      ]),
    ])

    expect(summary(days)).toEqual([{ date, lines: [["Button", false, "fixed visual"]] }])
  })
})
