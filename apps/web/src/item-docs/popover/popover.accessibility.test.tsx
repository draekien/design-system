import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"

describe("what the popover accessibility tab states", () => {
  it("moves focus to the first control inside, and Space opens it", async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>2 watchers</PopoverTrigger>
        <PopoverContent aria-label="Watchers">
          <a href="#mira">Mira Okafor</a>
        </PopoverContent>
      </Popover>
    )

    await user.tab()
    await user.keyboard(" ")

    await expect
      .poll(() => document.activeElement)
      .toBe(screen.queryByRole("link", { name: "Mira Okafor" }))
  })

  it("moves focus to the popover when it has no control", async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>2 watchers</PopoverTrigger>
        <PopoverContent aria-label="Watchers">Mira Okafor</PopoverContent>
      </Popover>
    )

    await user.click(screen.getByRole("button", { name: "2 watchers" }))

    await expect
      .poll(() => document.activeElement)
      .toBe(screen.queryByRole("dialog", { name: "Watchers" }))
  })
})
