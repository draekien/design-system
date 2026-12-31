import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "@/components/button.tsx"
import { Chip } from "@/components/chip.tsx"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/popover.tsx"

function Watchers() {
  return (
    <Popover>
      <PopoverTrigger>2 watchers</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Watchers · 2</PopoverTitle>
        <PopoverDescription>Told when the record changes</PopoverDescription>
        <a href="#people/mira-okafor">Mira Okafor</a>
      </PopoverContent>
    </Popover>
  )
}

describe("Popover", () => {
  it("opens a dialog named by its title and described by its description", async () => {
    const user = userEvent.setup()
    render(<Watchers />)

    await user.click(screen.getByRole("button", { name: "2 watchers" }))

    expect(
      await screen.findByRole("dialog", {
        name: "Watchers · 2",
        description: "Told when the record changes",
      })
    ).toBeTruthy()
  })

  it("opens from the keyboard, and Esc closes it and returns focus to the trigger", async () => {
    const user = userEvent.setup()
    render(<Watchers />)
    await user.tab()
    await user.keyboard("{Enter}")
    await screen.findByRole("dialog")

    await user.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "2 watchers" }))
  })

  it("stays closed on hover", async () => {
    const user = userEvent.setup()
    render(<Watchers />)

    await user.hover(screen.getByRole("button", { name: "2 watchers" }))
    await new Promise((resolve) => setTimeout(resolve, 400))

    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it.each([
    ["button", <Button key="button" variant="ghost" />],
    ["chip", <Chip key="chip" render={<button type="button" />} />],
  ])("leaves a %s it renders as its trigger styled as one", (slot, trigger) => {
    render(
      <Popover>
        <PopoverTrigger render={trigger}>Security</PopoverTrigger>
      </Popover>
    )

    const control = screen.getByRole("button", { name: "Security" })

    expect(control.matches(`[data-slot="${slot}"]`)).toBe(true)
  })

  it("takes its name from aria-label when it has no title", async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>Display</PopoverTrigger>
        <PopoverContent aria-label="Display">Properties</PopoverContent>
      </Popover>
    )

    await user.click(screen.getByRole("button", { name: "Display" }))

    expect(await screen.findByRole("dialog", { name: "Display" })).toBeTruthy()
  })
})
