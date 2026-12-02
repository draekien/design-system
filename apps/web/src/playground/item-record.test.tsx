import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { ItemChanges } from "./item-record.tsx"

const changelog = [
  { date: "2026-12-02", description: "Shortens the install notes." },
  { date: "2026-12-01", description: "Adds ChipSegment." },
  { date: "2026-11-30", description: "Adds the toggle chip." },
  { date: "2026-11-29", description: "Adds ChipMore." },
  { date: "2026-11-28", description: "Introduces Chip." },
  { date: "2026-11-28", description: "Adds ChipName." },
]

describe("ItemChanges", () => {
  it("shows the three newest dates and opens the older ones in place", async () => {
    const user = userEvent.setup()
    render(<ItemChanges changelog={changelog} />)

    expect(screen.getByText("Adds the toggle chip.")).toBeDefined()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)

    await user.click(screen.getByRole("button", { name: "Older changes 3" }))

    expect(screen.getByText("Adds ChipName.")).toBeDefined()
    expect(screen.getAllByRole("listitem")).toHaveLength(7)
  })

  it("draws no Older changes button when every change is recent", () => {
    render(<ItemChanges changelog={changelog.slice(0, 3)} />)

    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
  })
})
