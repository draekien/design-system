import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import type { Guidelines } from "../components/guideline.ts"
import { GuidelineSections } from "./guideline-sections.tsx"

const guidelines: Guidelines = [
  {
    id: "emphasis",
    title: "Emphasis",
    body: "Rank the actions on a surface.",
    options: [{ name: "primary", use: "The main action.", Specimen: () => <span>Primary</span> }],
    examples: [
      { verdict: "do", caption: "One filled button.", Specimen: () => <span>One</span> },
      { verdict: "dont", caption: "Two filled buttons.", Specimen: () => <span>Two</span> },
      {
        verdict: "caution",
        caption: "An outline beside chips.",
        Specimen: () => <span>Chip</span>,
      },
    ],
  },
]

describe("GuidelineSections", () => {
  it("names each section, its options and the verdict of each example", () => {
    render(<GuidelineSections guidelines={guidelines} />)

    expect(screen.getByRole("region", { name: "Emphasis" }).id).toBe("emphasis")
    expect(screen.getByText("primary")).toBeDefined()
    expect(screen.getAllByRole("figure").map((figure) => figure.textContent)).toEqual([
      "DoOneOne filled button.",
      "Don'tTwoTwo filled buttons.",
      "CautionChipAn outline beside chips.",
    ])
  })
})
