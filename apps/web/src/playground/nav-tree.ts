import { type LinkOptions, linkOptions } from "@tanstack/react-router"
import { type Lockup, lockups } from "../lockups/lockups.ts"
import { componentItems, hookItems, libItems } from "./registry-items.ts"

export type NavFile = {
  kind: "file"
  path: string
  name: string
  link: LinkOptions
  exact: boolean
}

export type NavFolder = {
  kind: "folder"
  path: string
  name: string
  children: ReadonlyArray<NavNode>
}

export type NavNode = NavFile | NavFolder

export type Located = { file: NavFile; folderPaths: ReadonlySet<string> }

function lastSegment(path: string): string {
  return path.slice(path.lastIndexOf("/") + 1)
}

function file(path: string, link: LinkOptions, exact = false): NavFile {
  return { kind: "file", path, name: lastSegment(path), link, exact }
}

function folder(path: string, children: ReadonlyArray<NavNode>): NavFolder {
  const sorted = [...children].sort((a, b) =>
    a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === "folder" ? -1 : 1
  )
  return { kind: "folder", path, name: lastSegment(path), children: sorted }
}

function lockupFile(lockup: Lockup, folderPath: string): NavFile {
  return file(`${folderPath}/${lockup.name}`, linkOptions({ to: lockup.page }))
}

function lockupFolder(): NavFolder {
  const groups = [...new Set(lockups.flatMap((lockup) => lockup.group ?? []))]
  return folder("lockups", [
    ...groups.map((group) => {
      const path = `lockups/${group.toLowerCase().replaceAll(" ", "-")}`
      return folder(
        path,
        lockups.filter((lockup) => lockup.group === group).map((lockup) => lockupFile(lockup, path))
      )
    }),
    ...lockups
      .filter((lockup) => lockup.group === null)
      .map((lockup) => lockupFile(lockup, "lockups")),
  ])
}

/** The playground's pages as a file tree: registry items under their installed file names, lockups under their folder names, other pages under their URL segment. */
export const navTree: ReadonlyArray<NavNode> = [
  file("overview", linkOptions({ to: "/playground" }), true),
  file("getting-started", linkOptions({ to: "/playground/getting-started" })),
  file("changelog", linkOptions({ to: "/playground/changelog" })),
  folder("foundations", [
    file("foundations/rules", linkOptions({ to: "/playground/rules" })),
    file("foundations/theme", linkOptions({ to: "/playground/theme" })),
  ]),
  lockupFolder(),
  folder("registry", [
    folder(
      "registry/components",
      componentItems.map((item) =>
        file(
          `registry/components/${item.name}.tsx`,
          linkOptions({ to: "/playground/components/$component", params: { component: item.name } })
        )
      )
    ),
    folder(
      "registry/hooks",
      hookItems.map((item) =>
        file(
          `registry/hooks/${item.name}.ts`,
          linkOptions({ to: "/playground/hooks/$item", params: { item: item.name } })
        )
      )
    ),
    folder(
      "registry/lib",
      libItems.map((item) =>
        file(
          `registry/lib/${item.name}.ts`,
          linkOptions({ to: "/playground/lib/$item", params: { item: item.name } })
        )
      )
    ),
    file("registry/tokens", linkOptions({ to: "/playground/tokens" })),
  ]),
  folder("experiments", [
    file("experiments/popover-card", linkOptions({ to: "/playground/experiments/popover-card" })),
  ]),
]

/** Finds the first file `isActive` accepts and the path of every folder that contains it, or null when no file is active. */
export function locate(
  tree: ReadonlyArray<NavNode>,
  isActive: (file: NavFile) => boolean
): Located | null {
  for (const node of tree) {
    if (node.kind === "file") {
      if (isActive(node)) {
        return { file: node, folderPaths: new Set() }
      }
      continue
    }
    const found = locate(node.children, isActive)
    if (found !== null) {
      return { file: found.file, folderPaths: new Set([node.path, ...found.folderPaths]) }
    }
  }
  return null
}
