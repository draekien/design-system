import { describe, expect, it } from "vitest"
import { componentSpecimens } from "./component-specimens.tsx"
import { componentItems } from "./registry-items.ts"

describe("componentSpecimens", () => {
  it.each(componentItems.map((item) => item.name))("has a specimen for %s", (name) => {
    expect(componentSpecimens[name]).toBeDefined()
  })
})
