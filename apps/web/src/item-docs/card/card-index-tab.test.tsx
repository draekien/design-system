import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { CardIndexTab } from "./card.index-tab.example.tsx"

describe("CardIndexTab", () => {
  it("shows Due before the date but reads the word to a screen reader once", () => {
    render(<CardIndexTab />)

    expect(screen.getByText("22 Oct 2026").textContent).toBe("Due 22 Oct 2026")
    expect(screen.getAllByText(/\bDue\b/, { ignore: "[aria-hidden='true']" })).toHaveLength(1)
  })
})
