import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ButtonVariants } from "./button-variants.tsx"

describe("ButtonVariants", () => {
  it("lists every variant with its color or size, icon-only ones named", () => {
    render(<ButtonVariants />)

    const items = within(screen.getByRole("list", { name: "Button variants" }))
      .getAllByRole("listitem")
      .map((item) => item.textContent)

    expect(items).toEqual([
      "Send invoicefilled primary",
      "Save draftfilled secondary",
      "Voidfilled destructive",
      "Get startedhero",
      "Previewoutline",
      "Duplicateghost",
      "Removeghost destructive",
      "Undoinline",
      "icon only",
      "icon only sm",
    ])
    for (const name of ["Show actions", "Copy link"]) {
      expect(screen.getByRole("button", { name })).toBeDefined()
    }
  })
})
