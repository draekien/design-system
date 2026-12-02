import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { NoteText } from "./note-text.tsx"

describe("NoteText", () => {
  it("reads a backtick span as its words, without the backticks", () => {
    render(
      <p>
        <NoteText text="Compose `EntityMedia`, then `EntityName`." />
      </p>
    )

    expect(screen.getByRole("paragraph").textContent).toBe("Compose EntityMedia, then EntityName.")
    expect(screen.getByText("EntityMedia")).toBeTruthy()
  })
})
