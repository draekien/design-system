import { render, screen } from "@testing-library/react"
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
})
