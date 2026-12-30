import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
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

  it("emphasises the word that marks a breaking change", () => {
    render(
      <ItemChanges
        changelog={[{ date: "2026-12-02", description: "Breaking: variant and color are props." }]}
      />
    )

    expect(screen.getByRole("strong").textContent).toBe("Breaking:")
    expect(screen.getByRole("listitem").textContent).toContain("Breaking: variant and color")
  })

  it("emphasises a breaking marker that follows another sentence", () => {
    render(
      <ItemChanges
        changelog={[{ date: "2026-12-02", description: "Adds a part. Breaking: removes another." }]}
      />
    )

    expect(screen.getByRole("strong").textContent).toBe("Breaking:")
    expect(screen.getByRole("listitem").textContent).toContain(
      "Adds a part. Breaking: removes another."
    )
  })

  it("draws two identical breaking sentences without a duplicate key", () => {
    const error = vi.spyOn(console, "error")

    render(
      <ItemChanges
        changelog={[
          { date: "2026-12-02", description: "Breaking: see notes. Breaking: see notes. " },
        ]}
      />
    )

    expect(screen.getAllByRole("strong")).toHaveLength(2)
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  it("counts the breaking changes hidden under Older changes", () => {
    render(
      <ItemChanges
        changelog={[
          ...changelog,
          { date: "2026-11-27", description: "Breaking: renames a prop." },
          { date: "2026-11-26", description: "Adds a part. Breaking: removes another." },
        ]}
      />
    )

    expect(screen.getByRole("button", { name: "Older changes (2 breaking) 5" })).toBeDefined()
  })

  it("draws no Older changes button when every change is recent", () => {
    render(<ItemChanges changelog={changelog.slice(0, 3)} />)

    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
  })
})
