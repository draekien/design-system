import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { ChipInput } from "./chip-input.tsx"

async function focusInput(user: ReturnType<typeof userEvent.setup>) {
  const input = screen.getByRole("combobox", { name: "Labels" })
  while (document.activeElement !== input) {
    await user.tab()
  }
}

describe("ChipInput", () => {
  it("keeps every label when Escape is pressed with the list closed", async () => {
    const user = userEvent.setup()
    render(<ChipInput />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{ArrowDown}{Escape}{Escape}")

    expect(screen.getAllByRole("button", { name: /^Remove / })).toHaveLength(2)
  })

  it("keeps the typed text and says why when Enter finds no label", async () => {
    const user = userEvent.setup()
    render(<ChipInput />)
    const input = screen.getByRole("combobox", { name: "Labels" })

    await user.type(input, "zzz{Enter}")

    expect(screen.getByDisplayValue("zzz")).toBe(input)
    expect(screen.getByText("No label matches what you typed.")).toBeDefined()
  })

  it("announces a label removed with Backspace", async () => {
    const user = userEvent.setup()
    render(<ChipInput />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{Escape}{Backspace}")

    expect(screen.getByRole("status").textContent).toBe("Removed Audit")
  })

  it("announces the last label removed with Delete on its chip", async () => {
    const user = userEvent.setup()
    Element.prototype.scrollIntoView = () => {}
    render(<ChipInput />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{Escape}{Backspace}")
    await user.keyboard("{ArrowLeft}{Delete}")

    expect(screen.queryByRole("button", { name: /^Remove / })).toBeNull()
    expect(screen.getByText("Removed Security")).toBeDefined()
  })

  it("leaves the list closed when Tab reaches the input", async () => {
    const user = userEvent.setup()
    render(<ChipInput />)
    const input = screen.getByRole("combobox", { name: "Labels" })

    await user.tab()
    while (document.activeElement !== input) {
      await user.tab()
    }

    expect(screen.queryByRole("listbox")).toBeNull()
  })

  it("opens the list when Enter is pressed on a chip", async () => {
    const user = userEvent.setup()
    Element.prototype.scrollIntoView = () => {}
    render(<ChipInput />)

    await focusInput(user)
    await user.keyboard("{ArrowLeft}{Enter}")

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("opens the list when the field's name is clicked", async () => {
    const user = userEvent.setup()
    render(<ChipInput />)

    await user.click(screen.getByText("Labels", { selector: "label" }))

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("lets Escape reach the surface around the field while the list is closed", async () => {
    const user = userEvent.setup()
    const keys: Array<string> = []
    const record = (event: KeyboardEvent) => keys.push(event.key)
    document.addEventListener("keydown", record)
    render(<ChipInput />)

    await focusInput(user)
    await user.keyboard("{Escape}")
    document.removeEventListener("keydown", record)

    expect(keys).toContain("Escape")
    expect(screen.getAllByRole("button", { name: /^Remove / })).not.toHaveLength(0)
  })
})
