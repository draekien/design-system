import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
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
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("moves between tabs with the left and right arrows where the picker is a row", async () => {
    const stub = window.matchMedia("(width < 64rem)")
    vi.spyOn(window, "matchMedia").mockReturnValue({ ...stub, matches: true })
    const user = userEvent.setup()
    render(<ExampleList examples={[labels, removable]} />)

    await user.click(screen.getByRole("tab", { name: "Labels" }))
    await user.keyboard("{ArrowRight}")

    expect(screen.getByRole("tab", { name: "Removable", selected: true })).toBeDefined()
  })

  it("takes the hidden preview out of reach while the code is shown", async () => {
    const user = userEvent.setup()
    render(<ExampleList examples={[labels]} />)

    await user.click(screen.getByRole("button", { name: "Code" }))

    expect(screen.getByText("Labels preview").closest("[inert]")).not.toBeNull()
  })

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

  it("writes the chosen example's use above its canvas, not in the picker", async () => {
    const user = userEvent.setup()
    render(<ExampleList examples={[labels, removable]} />)

    expect(screen.getByRole("tab", { name: "Labels" }).textContent).toBe("Labels")
    expect(screen.getByRole("tabpanel", { description: labels.description })).toBeDefined()

    await user.click(screen.getByRole("tab", { name: "Removable" }))

    expect(screen.getByRole("tabpanel", { description: removable.description })).toBeDefined()
    expect(screen.queryByText(labels.description)).toBeNull()
  })

  it("mounts an example when it is first opened, and keeps it after", async () => {
    const user = userEvent.setup()
    render(<ExampleList examples={[labels, removable]} />)

    expect(screen.queryByText("Removable preview")).toBeNull()

    await user.click(screen.getByRole("tab", { name: "Removable" }))
    await user.click(screen.getByRole("tab", { name: "Labels" }))

    expect(screen.getByText("Removable preview")).toBeDefined()
  })

  it("shows the first example again when its owner clears the selection", () => {
    const list = (selected: string | undefined) => (
      <ExampleList examples={[labels, removable]} selected={selected} onSelect={() => {}} />
    )
    const { rerender } = render(list(undefined))

    rerender(list("chip-removable"))
    rerender(list(undefined))

    expect(screen.getByRole("tab", { name: "Labels", selected: true })).toBeDefined()
  })

  it("draws a single example under its title, with no tabs", () => {
    render(<ExampleList examples={[labels]} />)

    expect(screen.queryByRole("tablist")).toBeNull()
    expect(screen.getByRole("heading", { name: "Labels" })).toBeDefined()
    expect(screen.getByText("Labels preview")).toBeDefined()
  })
})
