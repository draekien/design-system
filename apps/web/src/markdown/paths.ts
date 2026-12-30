import { readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import registry from "@workspace/registry/registry.json" with { type: "json" }
import { componentSections } from "../playground/component-sections.ts"
import { fixtureRoot, linkedImports } from "./imports.ts"

const source = join(dirname(fileURLToPath(import.meta.url)), "..")

const fixtures = join(source, "../../../packages/fixtures/src")

const lockupRoutes = join(source, "routes/playground/lockups")

function itemsOfType(type: string): ReadonlyArray<string> {
  return registry.items.filter((item) => item.type === type).map((item) => item.name)
}

export function markdownPages(): ReadonlyArray<string> {
  return [
    "/playground/getting-started",
    "/playground/rules",
    "/playground/tokens",
    ...itemsOfType("registry:ui").flatMap((name) => [
      `/playground/components/${name}`,
      ...componentSections(name).map((section) => `/playground/components/${name}/${section}`),
    ]),
    ...itemsOfType("registry:hook").map((name) => `/playground/hooks/${name}`),
    ...itemsOfType("registry:lib").map((name) => `/playground/lib/${name}`),
    ...readdirSync(lockupRoutes).map((file) => `/playground/lockups/${file.replace(/\.tsx$/, "")}`),
  ]
}

function readSource(file: string): string {
  const path = file.startsWith(fixtureRoot)
    ? join(fixtures, file.slice(fixtureRoot.length))
    : join(source, file)
  return readFileSync(path, "utf8")
}

export function sourceFiles(): ReadonlyArray<string> {
  const found = new Set(
    readdirSync(join(source, "lockups"), { recursive: true, encoding: "utf8" })
      .map((file) => `lockups/${file.replaceAll("\\", "/")}`)
      .filter((file) => /^lockups\/[^/]+\/(?!.*\.test\.)[^/]+\.tsx?$/.test(file))
  )
  for (const file of found) {
    for (const path of linkedImports(file, readSource(file))) {
      found.add(path)
    }
  }
  return [...found]
}
