import { cleanup, render, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { isNamedAsTagged } from "../components/section-testing.ts"
import { sectionContent } from "./component-content.ts"

afterEach(cleanup)

const examples = Object.entries(sectionContent).flatMap(([item, content]) =>
  (content?.accessibility?.labelling.examples ?? []).map((example) => ({ item, ...example }))
)

describe("labelled examples", () => {
  it.each(examples)("$item names $name as its tag says", async (example) => {
    render(<example.Specimen />)

    await waitFor(() => expect(isNamedAsTagged(example)).toBe(true))
  })
})
