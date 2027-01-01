import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Separator } from "@/components/separator.tsx"

describe("Separator", () => {
  it("is a horizontal separator by default", () => {
    render(<Separator />)

    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal")
  })

  it("is a vertical separator when asked", () => {
    render(<Separator orientation="vertical" />)

    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("aria-orientation")).toBe("vertical")
  })

  it("is not announced when the caller hides it", () => {
    render(<Separator aria-hidden />)

    expect(screen.queryByRole("separator")).toBeNull()
  })
})
