import registry from "@workspace/registry/registry.json" with { type: "json" }
import { describe, expect, it } from "vitest"
import { locate, type NavFolder, type NavNode, navTree } from "./nav-tree.ts"

function filePaths(nodes: ReadonlyArray<NavNode>): ReadonlyArray<string> {
  return nodes.flatMap((node) => (node.kind === "file" ? [node.path] : filePaths(node.children)))
}

function folders(nodes: ReadonlyArray<NavNode>): ReadonlyArray<NavFolder> {
  return nodes.flatMap((node) => (node.kind === "folder" ? [node, ...folders(node.children)] : []))
}

function childNames(path: string): ReadonlyArray<string> {
  const folder = folders(navTree).find((candidate) => candidate.path === path)
  if (folder === undefined) {
    throw new Error(`navTree has no folder ${path}.`)
  }
  return folder.children.map((node) => node.name)
}

describe("navTree", () => {
  it("lists the three pages, then the foundations, lockups, registry and experiments folders", () => {
    expect(navTree.map((node) => node.name)).toEqual([
      "overview",
      "getting-started",
      "changelog",
      "foundations",
      "lockups",
      "registry",
      "experiments",
    ])
  })

  it("gathers the card lockups into a cards folder listed before the other lockups, each in alphabetical order", () => {
    const [first, ...rest] = childNames("lockups")
    const cards = childNames("lockups/cards")

    expect(first).toBe("cards")
    expect(rest).toEqual([...rest].sort())
    expect(rest).toContain("record-list")
    expect(cards).toEqual([...cards].sort())
    expect(cards).toContain("profile-card")
  })

  it("names each component, hook and lib leaf for the file registry.json installs", () => {
    const installed = registry.items.flatMap((item) =>
      item.type === "registry:ui" || item.type === "registry:hook" || item.type === "registry:lib"
        ? (item.files ?? []).map((file) => `registry/${file.path}`)
        : []
    )

    expect(installed).toContain("registry/components/list.tsx")
    expect(filePaths(navTree)).toEqual(expect.arrayContaining(installed))
  })

  it("lists the registry's component, hook and lib folders before the tokens page", () => {
    expect(childNames("registry")).toEqual(["components", "hooks", "lib", "tokens"])
  })

  it("lists the rules and theme pages under foundations at their existing URLs", () => {
    expect(childNames("foundations")).toEqual(["rules", "theme"])
    expect(
      childNames("foundations").map(
        (name) => locate(navTree, (file) => file.path === `foundations/${name}`)?.file.link.to
      )
    ).toEqual(["/playground/rules", "/playground/theme"])
  })
})

describe("locate", () => {
  it("returns the active file and every folder on the way to it", () => {
    const located = locate(navTree, (file) => file.path === "registry/lib/cn.ts")

    expect(located?.file.path).toBe("registry/lib/cn.ts")
    expect(located?.folderPaths).toEqual(new Set(["registry", "registry/lib"]))
  })

  it("returns a top-level page with no folders", () => {
    expect(locate(navTree, (file) => file.path === "overview")?.folderPaths).toEqual(new Set())
  })

  it("returns null when no file is active", () => {
    expect(locate(navTree, () => false)).toBeNull()
  })
})
