import registry from "@workspace/registry/registry.json" with { type: "json" }
import { z } from "zod"

const itemMetaSchema = z.strictObject({
  critiqued: z.iso.date().nullable(),
})

type ItemMeta = z.output<typeof itemMetaSchema>

export const changeActions = ["added", "changed", "removed", "fixed"] as const

export const changeAreas = [
  "api",
  "visual",
  "behaviour",
  "accessibility",
  "dependencies",
  "docs",
] as const

const changeTypes = changeActions.flatMap((action) =>
  changeAreas.map((area) => `${action}:${area}` as const)
)

const changelogEntrySchema = z
  .strictObject({
    date: z.iso.date(),
    breaking: z.literal(true).optional(),
    types: z
      .array(z.enum(changeTypes))
      .nonempty()
      .refine((types) => new Set(types).size === types.length, "repeats a type"),
    description: z.string().min(1),
  })
  .refine(
    (entry) => entry.breaking === true || !entry.description.includes("Breaking:"),
    'says "Breaking:" without breaking: true'
  )
  .refine(
    (entry) => entry.breaking !== true || entry.types.some((type) => !type.endsWith(":docs")),
    "is breaking with only docs types"
  )

const changelogSchema = z
  .array(changelogEntrySchema)
  .min(1, "has no entry")
  .refine(
    (entries) =>
      entries.every((entry, index) => (entries[index - 1]?.date ?? entry.date) >= entry.date),
    "is not newest first"
  )

export type Changelog = z.output<typeof changelogSchema>

export type ChangelogDay = { date: string; descriptions: Readonly<[string, ...Array<string>]> }

export function changelogByDate(
  changelog: ReadonlyArray<Pick<Changelog[number], "date" | "breaking" | "description">>
): ReadonlyArray<ChangelogDay> {
  const days = new Map<string, [string, ...Array<string>]>()
  for (const { date, breaking, description } of changelog) {
    const marked =
      breaking === true && !description.includes("Breaking:")
        ? `Breaking: ${description}`
        : description
    const descriptions = days.get(date)
    if (descriptions === undefined) {
      days.set(date, [marked])
    } else {
      descriptions.push(marked)
    }
  }
  return Array.from(days, ([date, descriptions]) => ({ date, descriptions }))
}

const itemTypeSchema = z.enum(["registry:ui", "registry:theme", "registry:lib", "registry:hook"])

export type RegistryItem = {
  name: string
  type: z.output<typeof itemTypeSchema>
  title: string
  description: string
  docs: string
  registryDependencies: ReadonlyArray<string>
  changelog: Changelog
}

const changelogFiles: Readonly<Record<string, unknown>> = import.meta.glob(
  "../../../../registry/*/*.changelog.json",
  { eager: true, import: "default" }
)

export function parseItemMeta(name: string, meta: unknown): ItemMeta {
  const parsed = itemMetaSchema.safeParse(meta)
  if (!parsed.success) {
    throw new Error(`registry.json item ${name} has invalid meta: ${z.prettifyError(parsed.error)}`)
  }
  return parsed.data
}

export function parseChangelog(name: string, files: Readonly<Record<string, unknown>>): Changelog {
  const fileName = `${name}.changelog.json`
  const path = Object.keys(files).find((candidate) => candidate.endsWith(`/${fileName}`))
  if (path === undefined) {
    throw new Error(`${name} has no ${fileName} beside its source.`)
  }
  const parsed = changelogSchema.safeParse(files[path])
  if (!parsed.success) {
    throw new Error(`${fileName} is invalid: ${z.prettifyError(parsed.error)}`)
  }
  return parsed.data
}

/** Lists each lifecycle criterion in `docs/contexts/component-lifecycle.md` that registry.json alone shows an item fails. */
export function lifecycleFailures(
  item: Pick<RegistryItem, "name" | "description" | "docs">,
  itemNames: ReadonlyArray<string>
): ReadonlyArray<string> {
  const usage = usageText(item.docs)
  const namesReplacement = itemNames.some(
    (name) => name !== item.name && new RegExp(String.raw`(?<![\w-])${name}(?![\w-])`).test(usage)
  )
  return [
    ...(usage.trim() === "" ? ["has no docs"] : []),
    ...(item.description.startsWith("Deprecated:") && !namesReplacement
      ? ["is deprecated without naming its replacement"]
      : []),
  ]
}

const itemNames = registry.items.map((item) => item.name)

function meetsLifecycle(item: RegistryItem): RegistryItem {
  const failures = lifecycleFailures(item, itemNames)
  if (failures.length > 0) {
    throw new Error(`registry.json item ${item.name} ${failures.join(", ")}.`)
  }
  return item
}

const repository = "draekien/design-system"
const registryPrefix = `${repository}/`

export const registryItems: ReadonlyArray<RegistryItem> = registry.items.map((item) => {
  parseItemMeta(item.name, "meta" in item ? item.meta : undefined)
  return meetsLifecycle({
    name: item.name,
    type: itemTypeSchema.parse(item.type),
    title: item.title,
    description: item.description,
    docs: item.docs,
    registryDependencies: (
      ("registryDependencies" in item ? item.registryDependencies : undefined) ?? []
    ).map((dependency) => dependency.replace(registryPrefix, "")),
    changelog: parseChangelog(item.name, changelogFiles),
  })
})

export const tokensItemName = "tokens"

export const tokensPageChangesId = { tokens: "changes", presets: "preset-changes" } as const

export const componentItems: ReadonlyArray<RegistryItem> = registryItems.filter(
  (item) => item.type === "registry:ui"
)

export const libItems: ReadonlyArray<RegistryItem> = registryItems.filter(
  (item) => item.type === "registry:lib"
)

export const hookItems: ReadonlyArray<RegistryItem> = registryItems.filter(
  (item) => item.type === "registry:hook"
)

export function usageText(docs: string): string {
  return docs.replace(/\s*Playground: \S+$/, "")
}

const skillName = "using-design-system"

export const skillInstallCommands: ReadonlyArray<string> = [
  `pnpm dlx skills add ${repository} --skill ${skillName}`,
  `gh skill install ${repository} skills/${skillName}`,
]

const shadcnCli = "pnpm dlx shadcn@latest"

export const initCommand = `${shadcnCli} init`

const appName = "my-app"

export const createAppCommand = `pnpm create @draekien/d9-app ${appName}`

export const createAppUiDirectoryCommand = `cd ${appName}/packages/ui`

export function installCommand(name: string): string {
  return `${shadcnCli} add ${registryPrefix}${name}`
}

export function requireRegistryItem(name: string): RegistryItem {
  const item = registryItems.find((candidate) => candidate.name === name)
  if (item === undefined) {
    throw new Error(`registry.json has no item named ${name}.`)
  }
  return item
}
