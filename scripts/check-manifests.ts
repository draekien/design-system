import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"

const dependencyFields = ["dependencies", "devDependencies", "optionalDependencies"] as const
const exact = /^(workspace:\*|\d+\.\d+\.\d+(-[\w.-]+)?)$/

const manifests = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "package.json", "*/package.json"],
  { encoding: "utf8" }
)
  .split("\n")
  .filter(Boolean)

const failures = manifests.flatMap((file) => {
  const manifest: Partial<
    Record<(typeof dependencyFields)[number], Readonly<Record<string, string>>>
  > = JSON.parse(readFileSync(file, "utf8"))
  return dependencyFields.flatMap((field) =>
    Object.entries(manifest[field] ?? {}).flatMap(([name, version]) => [
      ...(name === "radix-ui" || name.startsWith("@radix-ui/")
        ? [`${file}: ${name} is a Radix package; build on @base-ui/react instead`]
        : []),
      ...(exact.test(version)
        ? []
        : [`${file}: ${name}@${version} is not exact; pin one version with no ^, ~ or tag`]),
    ])
  )
})

if (failures.length > 0) {
  console.error(failures.join("\n"))
  process.exit(1)
}
