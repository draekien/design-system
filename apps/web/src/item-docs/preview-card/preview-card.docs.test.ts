import { describe, expect, it } from "vitest"
import { previewCardDocs } from "./preview-card.docs.ts"

describe("previewCardDocs", () => {
  it("draws the person in the usage trigger as an Entity", () => {
    expect(previewCardDocs.usage.code).toContain("<EntityName>Mira Okafor</EntityName>")
    expect(previewCardDocs.usage.imports).toContain('from "@/components/entity"')
  })
})
