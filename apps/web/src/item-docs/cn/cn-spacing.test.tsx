import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { CnSpacing } from "./cn.spacing.example.tsx"

describe("CnSpacing", () => {
  it("spaces a record's id and title, not a person's name, which must be drawn as an Entity", () => {
    render(<CnSpacing />)

    expect(screen.getByText("REC-104")).toBeDefined()
    expect(screen.getByText("Quarterly access review")).toBeDefined()
    expect(screen.queryByText("Mira Okafor")).toBeNull()
  })
})
