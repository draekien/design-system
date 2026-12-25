import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ButtonVariants } from "./button-variants.tsx"

describe("ButtonVariants", () => {
  it("lists every variant under the group that names its job", () => {
    render(<ButtonVariants />)

    const names = (group: string) =>
      within(screen.getByRole("list", { name: group }))
        .getAllByRole("listitem")
        .map((item) => item.textContent)

    expect(names("Leading actions")).toEqual(["Send invoiceprimary", "Get startedhero"])
    expect(names("Supporting actions")).toEqual([
      "Save draftsecondary",
      "Previewoutline",
      "Duplicateghost",
    ])
    expect(names("Special actions")).toEqual([
      "Voiddestructive",
      "Removeghost destructive",
      "Undoinline",
    ])
  })
})
