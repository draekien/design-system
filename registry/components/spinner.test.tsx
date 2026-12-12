import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Spinner } from "@/components/spinner.tsx"

describe("Spinner", () => {
  it("is hidden from screen readers and keeps the caller's className", () => {
    render(<Spinner data-testid="saving" className="size-3" />)

    const spinner = screen.getByTestId("saving")
    expect(spinner.getAttribute("aria-hidden")).toBe("true")
    expect(spinner.classList.contains("size-3")).toBe(true)
    expect(spinner.classList.contains("size-4")).toBe(false)
  })
})
