import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import type { DocExample } from "../components/item-docs.ts"
import { ExampleList } from "./item-docs-sections.tsx"

const labels: DocExample = {
  name: "chip-labels",
  title: "Labels",
  description: "Use when a record has more values than fit in a row.",
  Preview: () => <p>Labels preview</p>,
  source: "export function ChipLabels() {}",
}

const removable: DocExample = {
  name: "chip-removable",
  title: "Removable",
  description: "Use when a record's labels must be edited in place.",
  Preview: () => <p>Removable preview</p>,
  source: "export function ChipRemovable() {}",
}

describe("ExampleList", () => {
  it("shows one example at a time and switches with the arrow keys", async () => {
    const user = userEvent.setup()
    render(<ExampleList examples={[labels, removable]} />)

    expect(screen.getByRole("tablist", { name: "Examples" })).toBeDefined()
    expect(within(screen.getByRole("tabpanel")).getByText("Labels preview")).toBeDefined()

    await user.click(screen.getByRole("tab", { name: "Labels" }))
    await user.keyboard("{ArrowDown}")

    expect(screen.getByRole("tab", { name: "Removable", selected: true })).toBeDefined()
    expect(within(screen.getByRole("tabpanel")).getByText("Removable preview")).toBeDefined()
  })

  it("names each tab by its title and describes it with its use", () => {
    render(<ExampleList examples={[labels, removable]} />)

    const tab = screen.getByRole("tab", { name: "Labels" })
    expect(tab.getAttribute("aria-describedby")).not.toBeNull()
    expect(
      screen.getByRole("tab", {
        description: "Use when a record has more values than fit in a row.",
      })
    ).toBe(tab)
  })

  it("draws a single example under its title, with no tabs", () => {
    render(<ExampleList examples={[labels]} />)

    expect(screen.queryByRole("tablist")).toBeNull()
    expect(screen.getByRole("heading", { name: "Labels" })).toBeDefined()
    expect(screen.getByText("Labels preview")).toBeDefined()
  })
})
