import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const source = import.meta.dirname
const files = readdirSync(source, { recursive: true, encoding: "utf8" }).map((file) =>
  file.replaceAll("\\", "/")
)
const components = join(source, "../../../registry/components")

const ellipsisTrigger = /(…|\.\.\.)\s*<\/[\w.]*(Button|Trigger|Action|MenuItem)>/

describe("routes", () => {
  it("holds test files only inside -prefixed folders", () => {
    expect(
      files.filter(
        (file) =>
          file.startsWith("routes/") && /\.(test|spec)\.tsx?$/.test(file) && !/\/-/.test(file)
      )
    ).toEqual([])
  })
})

describe("menus", () => {
  it("are composed from the menu item, never from Base UI", () => {
    const importsBaseMenu = /import(?!\s+type\b)[^"]*?from "@base-ui\/react\/menu"/
    const handBuilt = files.filter(
      (file) =>
        /\.tsx?$/.test(file) &&
        !/\.test\.tsx?$/.test(file) &&
        importsBaseMenu.test(readFileSync(join(source, file), "utf8"))
    )

    expect(handBuilt).toEqual(["item-docs/selection-bar/selection-bar-parts.specifications.tsx"])
  })
})

describe("trigger labels", () => {
  const sources = [
    ...files
      .filter((file) => file.endsWith(".tsx") && !file.endsWith(".guidelines.tsx"))
      .map((file) => join(source, file)),
    ...readdirSync(components)
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => join(components, file)),
  ]

  it("never end in an ellipsis", () => {
    expect(sources.filter((file) => ellipsisTrigger.test(readFileSync(file, "utf8")))).toEqual([])
  })
})
