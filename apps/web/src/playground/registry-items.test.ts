import { describe, expect, it } from "vitest"
import readme from "../../../../README.md?raw"
import {
  changelogByDate,
  componentItems,
  installCommand,
  lifecycleFailures,
  parseChangelog,
  parseItemMeta,
  registryItems,
  skillInstallCommands,
} from "./registry-items.ts"

describe("componentItems", () => {
  it("lists every registry:ui item and no theme or lib item", () => {
    expect(componentItems.map((item) => item.name)).toEqual([
      "list",
      "table",
      "status",
      "avatar",
      "bullet",
      "entity",
      "figure",
      "meter",
      "relative-time",
      "popover",
      "preview-card",
      "tooltip",
      "card",
      "checkbox",
      "chip",
      "spinner",
      "switch",
      "toast",
      "selection-bar",
      "button",
    ])
  })
})

describe("parseItemMeta", () => {
  it.each(["2026-09-30", null])("reads a critique date of %s", (critiqued) => {
    expect(parseItemMeta("figure", { critiqued })).toEqual({ critiqued })
  })

  it.each([
    ["no meta", undefined],
    ["no critique date", {}],
    ["a critique date that is not an ISO date", { critiqued: "1 Oct 2026" }],
    ["a status", { critiqued: null, status: "beta" }],
    ["an accessibility review date", { critiqued: null, a11yReviewed: null }],
  ])("rejects an item with %s", (_case, meta) => {
    expect(() => parseItemMeta("figure", meta)).toThrow(
      "registry.json item figure has invalid meta"
    )
  })
})

describe("parseChangelog", () => {
  const path = "../components/figure.changelog.json"

  it("reads the entries newest first", () => {
    const entries = [
      { date: "2026-10-17", description: "Compact form rounds to two figures." },
      { date: "2026-10-16", description: "Component introduced." },
    ]

    expect(parseChangelog("figure", { [path]: entries })).toEqual(entries)
  })

  it("rejects an item with no changelog file", () => {
    expect(() => parseChangelog("figure", {})).toThrow("figure has no figure.changelog.json")
  })

  it("rejects a changelog with no entry", () => {
    expect(() => parseChangelog("figure", { [path]: [] })).toThrow("has no entry")
  })

  it("rejects a changelog that is oldest first", () => {
    const entries = [
      { date: "2026-10-16", description: "Component introduced." },
      { date: "2026-10-17", description: "Compact form rounds to two figures." },
    ]

    expect(() => parseChangelog("figure", { [path]: entries })).toThrow("is not newest first")
  })
})

describe("changelogByDate", () => {
  it("puts entries that share a date under one day, keeping their order", () => {
    const changelog = [
      { date: "2026-10-18", description: "Installs into your components folder." },
      { date: "2026-10-18", description: "Depends on the tokens item." },
      { date: "2026-10-16", description: "Component introduced." },
    ]

    expect(changelogByDate(changelog)).toEqual([
      {
        date: "2026-10-18",
        descriptions: ["Installs into your components folder.", "Depends on the tokens item."],
      },
      { date: "2026-10-16", descriptions: ["Component introduced."] },
    ])
  })
})

describe("lifecycleFailures", () => {
  const itemNames = ["figure", "meter"]
  const published = {
    name: "figure",
    description: "A number the caller compares down a list.",
    docs: "Pass value and format.",
  }
  const deprecated = {
    ...published,
    description: "Deprecated: use meter.",
    docs: "Install meter instead.",
  }

  it.each([
    ["an item with docs", published],
    ["a deprecated item that names its replacement", deprecated],
  ])("passes %s", (_case, item) => {
    expect(lifecycleFailures(item, itemNames)).toEqual([])
  })

  it.each([
    ["blank docs", { ...published, docs: " " }, "has no docs"],
    [
      "docs holding only a Playground link",
      { ...published, docs: "Playground: https://design-system.wpei.me/playground/figure" },
      "has no docs",
    ],
    [
      "deprecated with docs naming no other item",
      { ...deprecated, docs: "Install figure from a later release." },
      "is deprecated without naming its replacement",
    ],
    [
      "deprecated with another item named only in its Playground link",
      {
        ...deprecated,
        docs: "No longer kept. Playground: https://design-system.wpei.me/playground/meter",
      },
      "is deprecated without naming its replacement",
    ],
    [
      "deprecated with another item's name inside a longer word",
      { ...deprecated, docs: "Use parameterised values instead." },
      "is deprecated without naming its replacement",
    ],
  ])("fails an item with %s", (_case, item, failure) => {
    expect(lifecycleFailures(item, itemNames)).toEqual([failure])
  })
})

describe("registryItems", () => {
  it("gives every published item a changelog", () => {
    for (const item of registryItems) {
      expect(item.changelog.length).toBeGreaterThan(0)
    }
  })
})

describe("installCommand", () => {
  it.each(["tokens", "cn", "status"])(
    "installs %s alone, with tokens installed once beforehand",
    (name) => {
      expect(installCommand(name)).toBe(`pnpm dlx shadcn@latest add draekien/design-system/${name}`)
    }
  )
})

describe("skillInstallCommands", () => {
  it("matches the commands the README shows", () => {
    for (const command of skillInstallCommands) {
      expect(readme).toContain(command)
    }
  })
})
