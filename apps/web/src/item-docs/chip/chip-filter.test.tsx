import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { ChipFilter } from "./chip.filter.example.tsx"

describe("ChipFilter", () => {
  it("names the operator in words and reads every label behind the count", () => {
    render(<ChipFilter />)

    expect(screen.getByRole("button", { name: "includes any of" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "2 labels: Security, Audit" })).toBeTruthy()
  })

  it("names the operator choices", async () => {
    const user = userEvent.setup()
    render(<ChipFilter />)

    await user.click(screen.getByRole("button", { name: "includes any of" }))

    expect(await screen.findByRole("group", { name: "Operator" })).toBeDefined()
  })

  it("keeps the chip while its last label is swapped", async () => {
    const user = userEvent.setup()
    render(<ChipFilter />)
    await user.click(screen.getByRole("button", { name: "2 labels: Security, Audit" }))

    await user.click(await screen.findByRole("menuitemcheckbox", { name: "Audit" }))
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Security" }))
    expect(screen.getByText("No labels")).toBeDefined()
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Identity" }))
    await user.keyboard("{Escape}")

    expect(screen.getByRole("button", { name: "Identity" })).toBeDefined()
    expect(screen.queryByText("Label filter cleared")).toBeNull()
  })

  it("removes the chip when its menu closes with no label ticked", async () => {
    const user = userEvent.setup()
    render(<ChipFilter />)
    await user.click(screen.getByRole("button", { name: "2 labels: Security, Audit" }))
    await user.click(await screen.findByRole("menuitemcheckbox", { name: "Audit" }))
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Security" }))

    await user.keyboard("{Escape}")

    const add = await screen.findByRole("button", { name: "Add filter" })
    expect(screen.getByText("Label filter cleared")).toBeDefined()
    await waitFor(() => expect(document.activeElement).toBe(add))
    await user.click(add)
    expect(screen.getByRole("button", { name: "Security" })).toBeDefined()
  })
})
