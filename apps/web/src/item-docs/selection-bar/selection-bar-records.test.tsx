import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it } from "vitest"
import { SelectionBarRecords } from "./selection-bar.records.example.tsx"

afterEach(cleanup)

describe("selected records example", () => {
  it("keeps focus on the next control after Remove and after Undo", async () => {
    render(<SelectionBarRecords />)

    await userEvent.click(screen.getByRole("checkbox", { name: "INV-2040" }))
    await userEvent.click(screen.getByRole("button", { name: "Show actions" }))
    const menu = await screen.findByRole("menu")
    await userEvent.click(within(menu).getByRole("menuitem", { name: "Remove" }))

    const undo = screen.getByRole("button", { name: "Undo" })
    await expect.poll(() => document.activeElement).toBe(undo)
    expect(screen.getByText("Removed INV-2040")).toBeDefined()

    await userEvent.keyboard("{Enter}")

    const restored = screen.getByRole("checkbox", { name: "INV-2040" })
    await expect.poll(() => document.activeElement).toBe(restored)
    expect(screen.getByText("Restored INV-2040")).toBeDefined()
  })

  it("offers Undo only while the message names what it restores", async () => {
    render(<SelectionBarRecords />)

    async function choose(invoice: string, action: string) {
      await userEvent.click(screen.getByRole("checkbox", { name: invoice }))
      await userEvent.click(screen.getByRole("button", { name: "Show actions" }))
      const menu = await screen.findByRole("menu")
      await userEvent.click(within(menu).getByRole("menuitem", { name: action }))
    }

    await choose("INV-2040", "Remove")
    await choose("INV-2041", "Print")

    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
  })
})
