import { describe, expect, it } from "vitest"
import { cardDocs } from "./card.docs.ts"

describe("cardDocs", () => {
  it("names no person in the usage, since a name must be drawn as an Entity", () => {
    expect(cardDocs.usage.code).not.toContain("Mira Okafor")
  })
})
