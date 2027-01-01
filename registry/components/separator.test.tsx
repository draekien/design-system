import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Separator } from "@/components/separator.tsx"

describe("Separator", () => {
  it("is a horizontal separator by default", () => {
    render(<Separator />)

    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal")
    expect(separator.classList.contains("border-t")).toBe(true)
    expect(separator.classList.contains("w-full")).toBe(true)
  })

  it("draws its line down the side when vertical", () => {
    render(<Separator orientation="vertical" />)

    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("aria-orientation")).toBe("vertical")
    expect(separator.classList.contains("border-l")).toBe(true)
    expect(separator.classList.contains("h-4")).toBe(true)
    expect(separator.classList.contains("border-t")).toBe(false)
  })

  it("is not announced when the caller hides it, and keeps the caller's className", () => {
    render(<Separator aria-hidden className="h-6" orientation="vertical" data-testid="line" />)

    expect(screen.queryByRole("separator")).toBeNull()
    expect(screen.getByTestId("line").classList.contains("h-6")).toBe(true)
    expect(screen.getByTestId("line").classList.contains("h-4")).toBe(false)
  })
})
