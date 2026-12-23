import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { ChipInput } from "./chip-input.tsx"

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
})
