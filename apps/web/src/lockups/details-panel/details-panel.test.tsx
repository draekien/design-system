import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { DetailsReadonly } from "./details-panel.readonly.example.tsx"
import { DetailsPanel } from "./details-panel.tsx"

const cases = [
  ["read-only example", () => <DetailsReadonly />],
  ["details panel", () => <DetailsPanel state="no-permission" />],
] as const

describe("the priority picker", () => {
  it("names its choices", async () => {
    const user = userEvent.setup()
    render(<DetailsPanel state="loaded" />)

    await user.click(screen.getByRole("button", { name: /^Change priority/ }))

    expect(await screen.findByRole("group", { name: "Priority" })).toBeDefined()
  })
})

describe("the sentence saying who can change the priority", () => {
  it.each(cases)("draws the owner as a button, not a link, in the %s", (_, Sentence) => {
    render(<Sentence />)

    expect(screen.queryByRole("link", { name: "Mira Okafor" })).toBeNull()
    expect(screen.getByRole("button", { name: "Mira Okafor" })).toBeDefined()
  })

  it.each(cases)("opens the owner's profile card from the chip in the %s", async (_, Sentence) => {
    const user = userEvent.setup()
    render(<Sentence />)

    await user.click(screen.getByRole("button", { name: "Mira Okafor" }))

    const popup = await screen.findByRole("dialog", { name: "Mira Okafor" })
    expect(within(popup).getByRole("link", { name: "Mira Okafor" })).toHaveProperty(
      "href",
      "https://example.com/people/mo"
    )
    expect(within(popup).getByText("Open records")).toBeDefined()
  })

  it("renders the owner's chip without a console error", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)

    render(<DetailsReadonly />)

    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  it("moves keyboard focus to the card, so no tooltip opens over it", async () => {
    const user = userEvent.setup()
    render(<DetailsReadonly />)

    screen.getByRole("button", { name: "Mira Okafor" }).focus()
    await user.keyboard("{Enter}")

    const popup = await screen.findByRole("dialog", { name: "Mira Okafor" })
    await waitFor(() => expect(document.activeElement).toBe(popup))
  })
})
