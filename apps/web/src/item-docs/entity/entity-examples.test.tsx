import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { EntityInRow } from "./entity.in-row.example.tsx"
import { EntitySentence } from "./entity.sentence.example.tsx"

describe("Entity examples", () => {
  it("draws each name in a sentence as a chip that opens a profile card", async () => {
    const user = userEvent.setup()
    render(<EntitySentence />)

    expect(screen.queryByRole("link")).toBeNull()
    for (const [name, url] of [
      ["Mira Okafor", "https://example.com/people/mo"],
      ["Security team", "https://example.com/teams/security"],
    ] as const) {
      await user.click(screen.getByRole("button", { name }))
      const popup = await screen.findByRole("dialog", { name })
      expect(within(popup).getByRole("link", { name })).toHaveProperty("href", url)
      await user.keyboard("{Escape}")
    }
  })

  it("leaves the row link as the only link in a row, as valid markup", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    render(<EntityInRow />)

    expect(screen.getAllByRole("link")).toHaveLength(1)
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })
})
