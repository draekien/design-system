import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { AvatarGroupPopover } from "./avatar.group-popover.example.tsx"

describe("AvatarGroupPopover", () => {
  it("lists each watcher as a link to their profile that says their role", async () => {
    const user = userEvent.setup()
    render(<AvatarGroupPopover />)

    await user.click(screen.getByRole("button", { name: "5 watchers" }))
    const popup = await screen.findByRole("dialog")

    const link = within(popup).getByRole("link", { name: /Mira Okafor/ })
    expect(link.getAttribute("href")).toBe("#mira-okafor")
    expect(within(link).getByText("Security lead")).toBeDefined()
    expect(within(popup).getAllByRole("link")).toHaveLength(5)
  })
})
