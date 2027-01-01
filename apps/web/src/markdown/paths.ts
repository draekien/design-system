import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import registry from "@workspace/registry/registry.json" with { type: "json" }
import { componentSections } from "../playground/component-sections.ts"
import { fixtureRoot, linkedImports, lockupLinks } from "./imports.ts"
import { lockupMain } from "./lockup-mains.ts"

const source = join(dirname(fileURLToPath(import.meta.url)), "..")

const fixtures = join(source, "../../../packages/fixtures/src")

function routeNames(folder: string): ReadonlyArray<string> {
  const routes = join(source, "routes/playground", folder)
  return existsSync(routes)
    ? readdirSync(routes)
        .filter((file) => !file.startsWith("-"))
        .map((file) => file.replace(/\.tsx$/, ""))
    : []
}

function itemsOfType(type: string): ReadonlyArray<string> {
  return registry.items.filter((item) => item.type === type).map((item) => item.name)
}

export function markdownPages(): ReadonlyArray<string> {
  return [
    "/playground",
    "/playground/getting-started",
    "/playground/changelog",
    "/playground/theme",
    "/playground/rules",
    "/playground/tokens",
    ...itemsOfType("registry:ui").flatMap((name) => [
      `/playground/components/${name}`,
      ...componentSections(name).map((section) => `/playground/components/${name}/${section}`),
    ]),
    ...itemsOfType("registry:hook").map((name) => `/playground/hooks/${name}`),
    ...itemsOfType("registry:lib").map((name) => `/playground/lib/${name}`),
    ...routeNames("lockups").map((name) => `/playground/lockups/${name}`),
    ...routeNames("experiments").map((name) => `/playground/experiments/${name}`),
  ]
}

function readSource(file: string): string {
  const path = file.startsWith(fixtureRoot)
    ? join(fixtures, file.slice(fixtureRoot.length))
    : join(source, file)
  return readFileSync(path, "utf8")
}

function linkedByLockup(name: string): ReadonlyArray<string> {
  const docs = `lockups/${name}/${name}.docs.ts`
  const examples = linkedImports(docs, readSource(docs))
    .filter((path) => path.endsWith(".tsx"))
    .map((path) => ({ path, code: readSource(path) }))
  return lockupLinks(lockupMain(name), examples)
}

export function sourceFiles(): ReadonlyArray<string> {
  const found = new Set(routeNames("lockups").flatMap(linkedByLockup))
  for (const file of found) {
    for (const path of linkedImports(file, readSource(file))) {
      found.add(path)
    }
  }
  return [...found]
}
