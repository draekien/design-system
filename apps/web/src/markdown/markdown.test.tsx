import { describe, expect, it } from "vitest"
import { type NavNode, navTree } from "../playground/nav-tree.ts"
import { sourcePagePath } from "./imports.ts"
import { markdownGroups, renderAgentFile } from "./index.ts"
import { markdownPages, sourceFiles } from "./paths.ts"

const pages = markdownGroups.flatMap((group) => group.pages)

function sidebarPaths(nodes: ReadonlyArray<NavNode>): ReadonlyArray<string> {
  return nodes.flatMap((node) => {
    if (node.kind === "folder") {
      return sidebarPaths(node.children)
    }
    const { to = "", params } = node.link
    const names = typeof params === "object" ? Object.values(params) : []
    return [to.replace(/\$\w+/, String(names[0]))]
  })
}

describe("agent markdown", () => {
  it("reaches from llms.txt exactly the files the build writes, with no broken link", () => {
    const found = new Set(["/llms.txt"])
    for (const path of found) {
      const markdown = renderAgentFile(path)
      expect(markdown, path).not.toBeNull()
      for (const [, link = ""] of (markdown ?? "").matchAll(/\]\((\/[^)\s]+\.md)\)/g)) {
        found.add(link)
      }
    }

    expect([...found].sort()).toEqual(
      [
        "/llms.txt",
        ...markdownPages().map((page) => `${page}/index.md`),
        ...sourceFiles().map(sourcePagePath),
      ].sort()
    )
  })

  it("has a page for every file in the playground sidebar", () => {
    for (const to of sidebarPaths(navTree)) {
      expect(markdownPages()).toContain(to)
    }
  })

  it.each(pages)("renders $path", ({ render }) => {
    const markdown = render()

    expect(markdown).toMatch(/^# /)
    expect(markdown).not.toContain("[object Object]")
  })

  it("prints color and component tokens by the names the page prints", () => {
    const list = renderAgentFile("/playground/components/list/specifications/index.md") ?? ""
    const avatar = renderAgentFile("/playground/components/avatar/specifications/index.md") ?? ""

    expect(list).toContain("ring 40%")
    expect(list).not.toMatch(/inset-ring-|\| bg-/)
    expect(avatar).toContain("--avatar-overlap")
  })

  function sourceLinks(markdown: string): ReadonlyArray<string> {
    return Array.from(markdown.matchAll(/\]\((\/source\/[^)]+)\)/g), ([, path = ""]) => path)
  }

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
