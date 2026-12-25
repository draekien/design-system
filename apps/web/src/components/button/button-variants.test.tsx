import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ButtonVariants } from "./button-variants.tsx"

describe("ButtonVariants", () => {
  it("lists every variant under the group that names its job", () => {
    render(<ButtonVariants />)

    const names = (group: string) =>
      within(screen.getByRole("list", { name: group }))
        .getAllByRole("listitem")
        .map((item) => item.querySelector("code")?.textContent)

    expect(names("Leading actions")).toEqual(["primary", "hero"])
    expect(names("Supporting actions")).toEqual(["secondary", "outline", "ghost"])
    expect(names("Special actions")).toEqual(["destructive", "ghost destructive", "inline"])
  })
})
