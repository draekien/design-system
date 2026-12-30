// biome-ignore lint/correctness/noUnresolvedImports: the registry-jsdoc Vite plugin serves this virtual module
import registryJsdoc from "virtual:registry-jsdoc"
import { describe, expect, it } from "vitest"
import { componentItems, hookItems, libItems, registryItems } from "../playground/registry-items.ts"
import { itemDocs } from "./docs-index.ts"
import type { CompositionNode, ItemDocs, LockupDocs } from "./item-docs.ts"

const lockupModules = import.meta.glob<Readonly<Record<string, LockupDocs>>>(
  "../lockups/*/*.docs.ts",
  { eager: true }
)

const lockupDocs = Object.entries(lockupModules).flatMap(([path, module]) =>
  Object.values(module).map((docs) => [path, docs] as const)
)

const allDocs: ReadonlyArray<readonly [string, ItemDocs | LockupDocs]> = [
  ...Object.entries(itemDocs),
  ...lockupDocs,
]

const examples = allDocs.flatMap(([name, docs]) =>
  docs.examples.map((example) => [`${name} ${example.name}`, example.description] as const)
)

function linkedItems(node: CompositionNode): ReadonlyArray<string> {
  return [...(node.item === null ? [] : [node.item]), ...node.children.flatMap(linkedItems)]
}

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

describe("itemDocs", () => {
  it.each(componentItems.map((item) => item.name))("has component docs for %s", (name) => {
    expect(itemDocs[name]?.kind).toBe("component")
  })

  it.each(libItems.map((item) => item.name))("has lib docs for %s", (name) => {
    expect(itemDocs[name]?.kind).toBe("lib")
  })

  it.each(hookItems.map((item) => item.name))("has hook docs for %s", (name) => {
    expect(itemDocs[name]?.kind).toBe("lib")
  })

  it("has no docs for an item the registry does not publish", () => {
    const published = [...componentItems, ...hookItems, ...libItems].map((item) => item.name)

    expect(Object.keys(itemDocs).filter((name) => !published.includes(name))).toEqual([])
  })

  it.each(
    Object.values(itemDocs).flatMap((docs) =>
      docs.api.flatMap((entry) => (entry.kind === "part" ? [entry.name] : []))
    )
  )("reads the notes of API part %s from a registry export", (part) => {
    expect(registryJsdoc[part]).toBeDefined()
  })

  it("reads the docs of every lockup", () => {
    expect(lockupDocs.length).toBeGreaterThanOrEqual(10)
  })

  it.each(allDocs)("keeps the usage description of %s to 50 words", (_name, docs) => {
    expect(words(docs.usage.description ?? "")).toBeLessThanOrEqual(50)
  })

  it.each(examples)(
    "keeps the description of example %s to one sentence of 20 words",
    (_name, description) => {
      expect(words(description)).toBeLessThanOrEqual(20)
      expect(description.match(/[.!?](\s|$)/g)).toHaveLength(1)
    }
  )

  it.each(allDocs)("links the composition of %s only to published items", (_name, docs) => {
    const published = registryItems.map((item) => item.name)
    const roots =
      docs.kind === "lib"
        ? []
        : [docs.composition, ...("alsoComposes" in docs ? (docs.alsoComposes ?? []) : [])]
    const linked = roots.flatMap(linkedItems)

    expect(linked.filter((name) => !published.includes(name))).toEqual([])
  })
})
