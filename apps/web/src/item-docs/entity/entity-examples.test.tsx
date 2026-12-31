import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { EntityInRow } from "./entity.in-row.example.tsx"
import { EntitySentence } from "./entity.sentence.example.tsx"

describe("Entity examples", () => {
  it("links each name in a sentence to its profile", () => {
    render(<EntitySentence />)

    expect(screen.getByRole("link", { name: "Mira Okafor" })).toHaveProperty(
      "href",
      "https://example.com/people/mo"
    )
    expect(screen.getByRole("link", { name: "Security team" })).toHaveProperty(
      "href",
      "https://example.com/teams/security"
    )
  })

  it("leaves the row link as the only link in a row, as valid markup", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    render(<EntityInRow />)

    expect(screen.getAllByRole("link")).toHaveLength(1)
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })
})
