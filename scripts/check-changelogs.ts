import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"

const git = (...args: ReadonlyArray<string>): string =>
  execFileSync("git", args, { encoding: "utf8" })

const base = process.env.BASE_REF ?? "main"
const since = git("merge-base", `origin/${base}`, "HEAD").trim()

const changed = new Set(
  [git("diff", "--name-only", since), git("ls-files", "--others", "--exclude-standard")].flatMap(
    (output) => output.split("\n").filter(Boolean)
  )
)

const registry: { items: ReadonlyArray<{ files?: ReadonlyArray<{ path: string }> }> } = JSON.parse(
  readFileSync("registry/registry.json", "utf8")
)

const generated = new Set(["lib/cn.ts"])

const changelogs = new Map(
  registry.items.flatMap((item) =>
    (item.files ?? [])
      .filter(({ path }) => !generated.has(path))
      .flatMap(({ path }) => {
        const changelog = `registry/${path.replace(/\.tsx?$/, ".changelog.json")}`
        const name = path.replace(/^.*\/|\.tsx?$/g, "")
        return [
          [`registry/${path}`, changelog],
          [`registry/styles/${name}.css`, changelog],
        ] as const
      })
  )
)

const missing = [...changed].flatMap((file) => {
  const changelog = changelogs.get(file)
  return changelog === undefined || changed.has(changelog) || !existsSync(file)
    ? []
    : [`${file} changed without a new entry in ${changelog}`]
})

if (missing.length > 0) {
  console.error(missing.join("\n"))
  process.exit(1)
}
