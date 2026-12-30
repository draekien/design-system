import { describe, expect, it } from "vitest"
import { sourcePagePath } from "./imports.ts"
import { markdownGroups, renderAgentFile } from "./index.ts"
import { markdownPages, sourceFiles } from "./paths.ts"

const pages = markdownGroups.flatMap((group) => group.pages)

describe("agent markdown", () => {
  it("prerenders every page the index links to", () => {
    expect([...markdownPages()].sort()).toEqual(pages.map((page) => page.path).sort())
  })

  it.each(pages)("renders $path", ({ path, render }) => {
    const markdown = render()

    expect(markdown).toMatch(/^# /)
    expect(markdown).not.toContain("[object Object]")
    expect(renderAgentFile("/llms.txt")).toContain(`${path}/index.md`)
  })

  const prerendered = new Set(sourceFiles().map(sourcePagePath))

  function sourceLinks(markdown: string): ReadonlyArray<string> {
    return Array.from(markdown.matchAll(/\]\((\/source\/[^)]+)\)/g), ([, path = ""]) => path)
  }

  it.each(pages.filter((page) => page.path.startsWith("/playground/lockups/")))(
    "links $path only to source files the build writes, and theirs do too",
    ({ render }) => {
      const found = new Set(sourceLinks(render()))
      for (const path of found) {
        expect(prerendered).toContain(path)
        const file = renderAgentFile(path)
        expect(file).not.toBeNull()
        for (const next of sourceLinks(file ?? "")) {
          found.add(next)
        }
      }
    }
  )

  it.each(sourceFiles())("links every local file %s imports", (file) => {
    const markdown = renderAgentFile(sourcePagePath(file)) ?? ""
    const specifiers = new Set(
      Array.from(
        markdown.matchAll(/(?:from|import\()\s*["']((?:\.\.?|@workspace\/fixtures)\/[^"']+)["']/g),
        ([, specifier]) => specifier?.split("/").at(-1)
      )
    )

    for (const name of specifiers) {
      expect(sourceLinks(markdown).join("\n")).toContain(`/${name}.md`)
    }
  })

  it("answers only the paths it lists", () => {
    expect(renderAgentFile("/playground/rules")).toBeNull()
    expect(renderAgentFile("/playground/components/nothing/index.md")).toBeNull()
  })
})
