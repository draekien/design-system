import { readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import registry from "@workspace/registry/registry.json" with { type: "json" }
import { componentSections } from "../playground/component-sections.ts"

const lockupRoutes = join(dirname(fileURLToPath(import.meta.url)), "../routes/playground/lockups")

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
