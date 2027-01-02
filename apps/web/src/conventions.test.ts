import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { lockups } from "./lockups/lockups.ts"

const source = import.meta.dirname
const files = readdirSync(source, { recursive: true, encoding: "utf8" }).map((file) =>
  file.replaceAll("\\", "/")
)
const components = join(source, "../../../registry/components")

const directories = readdirSync(join(source, "lockups"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "shared")
  .map((entry) => entry.name)

const markdown = readFileSync(join(source, "markdown/lockup.ts"), "utf8")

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

describe("lockups", () => {
  it("lists every lockup directory in lockups.ts", () => {
    expect(new Set(lockups.map(({ name }) => name))).toEqual(new Set(directories))
  })

  it.each(directories)("%s has its routes and its Markdown page", (name) => {
    expect(existsSync(join(source, `routes/playground/lockups/${name}.tsx`))).toBe(true)
    expect(existsSync(join(source, `routes/canvas/lockups/${name}.tsx`))).toBe(true)
    expect(markdown).toMatch(new RegExp(`^  "?${name}"?:`, "m"))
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
