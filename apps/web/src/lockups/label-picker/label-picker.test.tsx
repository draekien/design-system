import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { sampleLabels } from "@workspace/fixtures/labels.ts"
import { describe, expect, it } from "vitest"
import { LabelPicker } from "./label-picker.tsx"

const recordLabels = [sampleLabels.security, sampleLabels.audit, sampleLabels.identity]

async function focusInput(user: ReturnType<typeof userEvent.setup>) {
  const input = screen.getByRole("combobox", { name: "Labels" })
  while (document.activeElement !== input) {
    await user.tab()
  }
}

describe("LabelPicker", () => {
  it("names each remove button for its label", () => {
    render(<LabelPicker labels={recordLabels} />)

    for (const name of ["Security", "Audit", "Identity"]) {
      expect(screen.getByRole("button", { name: `Remove ${name}` })).toBeDefined()
    }
  })

  it("removes the last label when Backspace is pressed in the empty input, and says so", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("combobox", { name: "Labels" }))
    await user.keyboard("{ArrowDown}{Backspace}")

    expect(screen.queryByRole("button", { name: "Remove Identity" })).toBeNull()
    expect(screen.getAllByRole("status").map((region) => region.textContent)).toContain(
      "Removed Identity"
    )
  })

  it("tells the caller that Backspace removes the last label", () => {
    render(<LabelPicker labels={recordLabels} />)

    expect(
      screen.getByRole("combobox", { name: "Labels" }).getAttribute("aria-describedby")
    ).not.toBeNull()
    expect(screen.getByText(/Backspace removes the last label/)).toBeDefined()
  })

  it("adds a label picked from the list after typing part of its name", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "comp")
    await user.click(await screen.findByRole("option", { name: "Compliance" }))

    expect(screen.getByRole("button", { name: "Remove Compliance" })).toBeDefined()
    expect(screen.getByRole("status").textContent).toBe("Added Compliance")
  })

  it("adds the first matching label when Enter is pressed after typing", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "comp{Enter}")

    expect(screen.getByRole("button", { name: "Remove Compliance" })).toBeDefined()
  })

  it("keeps the typed text and says why when Enter finds no label", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)
    const input = screen.getByRole("combobox", { name: "Labels" })

    await user.type(input, "zzz{Enter}")

    expect(screen.getByDisplayValue("zzz")).toBe(input)
    expect(screen.getByText("No label matches what you typed.")).toBeDefined()
    expect(screen.getAllByRole("button", { name: /^Remove /, hidden: true })).toHaveLength(3)
  })

  it("keeps every label when Escape is pressed with the list closed", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{ArrowDown}{Escape}{Escape}")

    expect(screen.getAllByRole("button", { name: /^Remove / })).toHaveLength(3)
  })

  it("announces each change once", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{ArrowDown}{Backspace}")

    const announced = screen
      .getAllByRole("status", { hidden: true })
      .filter((status) => status.textContent === "Removed Identity")
    expect(announced).toHaveLength(1)
  })

  it("does not announce the last change again when the list reopens", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(
      screen.getByRole("combobox", { name: "Labels" }),
      "{Backspace}{Escape}{ArrowDown}"
    )

    const repeated = screen
      .getAllByRole("status", { hidden: true })
      .filter((status) => status.textContent?.startsWith("Removed Identity"))
    expect(repeated).toHaveLength(0)
  })

  it("does not announce the last change again when the list closes", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "{Backspace}{Escape}")

    const repeated = screen
      .getAllByRole("status", { hidden: true })
      .filter((status) => status.textContent?.startsWith("Removed Identity"))
    expect(repeated).toHaveLength(0)
  })

  it("announces a label removed with Enter after the list closes", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.type(screen.getByRole("combobox", { name: "Labels" }), "sec{Enter}")

    expect(screen.getByRole("status").textContent).toBe("Removed Security")
  })

  it("removes labels from the keyboard when no label can be added", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} addable={false} />)

    await user.tab()
    await user.keyboard("{ArrowDown}{Backspace}")

    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.queryByRole("button", { name: "Remove Identity" })).toBeNull()
    expect(screen.getByRole("status").textContent).toBe("Removed Identity")
  })

  it("removes a label when its remove button is pressed", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("button", { name: "Remove Audit" }))

    expect(screen.queryByRole("button", { name: "Remove Audit" })).toBeNull()
    expect(screen.getByRole("status").textContent).toBe("Removed Audit")
  })

  it("draws the labels with no input or remove button when the caller may not edit them", () => {
    render(<LabelPicker labels={recordLabels} readOnly />)

    expect(screen.getByText("Security")).toBeDefined()
    expect(screen.queryByRole("combobox")).toBeNull()
    expect(screen.queryByRole("button", { name: "Remove Security" })).toBeNull()
  })

  it("says the record has no labels when the caller may not edit them and none are set", () => {
    render(<LabelPicker labels={[]} readOnly />)

    expect(screen.getByText("No labels")).toBeDefined()
    expect(screen.queryByRole("list")).toBeNull()
  })

  it("draws two read-only labels and counts the rest", () => {
    render(<LabelPicker labels={recordLabels} readOnly />)

    expect(screen.queryByText("Identity")).toBeNull()
    expect(screen.getByText("1 more label: Identity")).toBeDefined()
  })

  it("marks a picked label with its tick alone", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("combobox", { name: "Labels" }))
    await user.keyboard("{ArrowDown}")

    expect(screen.getAllByRole("option").map((option) => option.textContent)).toContain("Audit")
    expect(screen.queryByText("Remove", { exact: true })).toBeNull()
  })

  it("shows the key hint in the open list and describes the input with it", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)
    const input = screen.getByRole("combobox", { name: "Labels" })
    const description = document.getElementById(input.getAttribute("aria-describedby") ?? "")

    await user.click(input)

    expect(description?.textContent).toMatch(/Backspace removes the last label/)
    const popup = screen.getByRole("listbox").parentElement
    if (popup === null) {
      throw new Error("The label list has no popup.")
    }
    expect(within(popup).getByText(/Backspace removes the last label/)).toBeDefined()
  })

  it("leaves the list closed and the labels reachable when Tab reaches the input", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    const input = screen.getByRole("combobox", { name: "Labels" })
    await user.tab()
    while (document.activeElement !== input) {
      await user.tab()
    }

    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.getAllByRole("button", { name: /^Remove / })).toHaveLength(3)
    expect(input.getAttribute("placeholder")).toBeNull()
  })

  it("opens the list when the input is clicked", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("combobox", { name: "Labels" }))

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("opens the list when a chip is pressed", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByText("Audit"))

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("removes a label by its remove button without opening the list", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("button", { name: "Remove Audit" }))

    expect(screen.queryByRole("listbox")).toBeNull()
  })

  it("does not announce a removal again when a chip opens the list", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByRole("button", { name: "Remove Audit" }))
    await user.click(screen.getByText("Security"))

    expect(screen.queryByText("Removed Audit")).toBeNull()
  })

  it("keeps the list closed after Escape while focus stays in the input", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await focusInput(user)
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("listbox")).toBeDefined()
    await user.keyboard("{Escape}")

    expect(screen.queryByRole("listbox")).toBeNull()
  })

  it("announces the only label removed with Delete on its chip", async () => {
    const user = userEvent.setup()
    Element.prototype.scrollIntoView = () => {}
    render(<LabelPicker labels={[sampleLabels.security]} />)

    await user.tab()
    await user.keyboard("{Escape}{ArrowLeft}{Delete}")

    expect(screen.queryByRole("button", { name: "Remove Security" })).toBeNull()
    expect(screen.getByText("Removed Security")).toBeDefined()
  })

  it("opens the list when Enter is pressed on a chip", async () => {
    const user = userEvent.setup()
    Element.prototype.scrollIntoView = () => {}
    render(<LabelPicker labels={recordLabels} />)

    await focusInput(user)
    await user.keyboard("{ArrowLeft}{Enter}")

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("opens the list when the field's name is clicked", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await user.click(screen.getByText("Labels", { selector: "label" }))

    expect(screen.getByRole("listbox")).toBeDefined()
  })

  it("lets Escape reach the surface around the field while the list is closed", async () => {
    const user = userEvent.setup()
    const keys: Array<string> = []
    const record = (event: KeyboardEvent) => keys.push(event.key)
    document.addEventListener("keydown", record)
    render(<LabelPicker labels={recordLabels} />)

    await focusInput(user)
    await user.keyboard("{Escape}")
    document.removeEventListener("keydown", record)

    expect(keys).toContain("Escape")
    expect(screen.getAllByRole("button", { name: /^Remove / })).not.toHaveLength(0)
  })

  it("opens the list when the user types in the input", async () => {
    const user = userEvent.setup()
    render(<LabelPicker labels={recordLabels} />)

    await focusInput(user)
    await user.keyboard("co")

    expect(screen.getByRole("listbox")).toBeDefined()
  })
})
