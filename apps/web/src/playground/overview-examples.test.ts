import { describe, expect, it } from "vitest"
import { requireItemDocs } from "../components/docs-index.ts"
import { componentSpecimens } from "./component-specimens.tsx"
import { overviewExamples } from "./overview-examples.ts"
import { componentItems } from "./registry-items.ts"

function listed(name: string) {
  const docs = requireItemDocs(name)
  const specimen = componentSpecimens[name]
  if (docs.kind !== "component" || specimen === undefined) {
    throw new Error(`${name} has no component docs or specimen.`)
  }
  return { docs, specimen, examples: overviewExamples(docs, specimen) }
}

describe("overviewExamples", () => {
  it.each(componentItems.map((item) => item.name))(
    "lists the specimen of %s first and no preview twice",
    (name) => {
      const { docs, specimen, examples } = listed(name)
      const previews = examples.map((example) => example.Preview)

      expect(previews[0]).toBe(specimen.Preview)
      expect(new Set(previews).size).toBe(previews.length)
      expect(examples).toEqual(expect.arrayContaining([...docs.examples]))
    }
  )

  it.each(componentItems.map((item) => item.name))(
    "describes the first example of %s in one sentence of 20 words",
    (name) => {
      const [first] = listed(name).examples

      expect(first.title).not.toBe("")
      expect(first.description.split(/\s+/).length).toBeLessThanOrEqual(20)
      expect(first.description.match(/[.!?](\s|$)/g)).toHaveLength(1)
    }
  )

  it("lists the button's variants specimen as All variants", () => {
    expect(listed("button").examples[0].title).toBe("All variants")
  })
})
