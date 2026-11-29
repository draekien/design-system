import { act, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { EntityLockup } from "./entity-lockup.tsx"

describe("EntityLockup", () => {
  it("renders every surface as valid markup, with no link inside a row or card link", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    render(<EntityLockup state="loaded" />)

    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  it("links each name to the profile where no row or card link surrounds it", () => {
    render(<EntityLockup state="loaded" />)

    for (const surface of ["Table", "Summary card", "Sentence"]) {
      const region = screen.getByRole("region", { name: surface })
      expect(within(region).getByRole("link", { name: "Mira Okafor" })).toHaveProperty(
        "href",
        "https://example.com/people/mo"
      )
      expect(within(region).getByRole("link", { name: "Security team" })).toHaveProperty(
        "href",
        "https://example.com/teams/security"
      )
    }
  })

  it("opens the person's hover card with their role and team when their name is focused", async () => {
    render(<EntityLockup state="loaded" />)
    expect(screen.queryByText("Security lead")).toBeNull()

    const summary = screen.getByRole("region", { name: "Summary card" })
    const link = within(summary).getByRole("link", { name: "Mira Okafor" })
    act(() => {
      link.focus()
    })

    expect(await screen.findByText("Security lead")).toBeDefined()
  })

  it("says the owner is hidden on every surface that shows the owner when the caller may not see it", () => {
    render(<EntityLockup state="no-permission" />)

    expect(screen.queryByText("Mira Okafor")).toBeNull()
    expect(screen.getAllByText("Owner hidden")).toHaveLength(4)
  })

  it("names the owner in the sentence only when the owner is known", () => {
    render(<EntityLockup state="no-permission" />)

    const sentence = screen.getByRole("region", { name: "Sentence" })
    expect(sentence.textContent).toContain("Only the record's owner can change its priority.")
  })
})
