import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import type { Specification } from "../components/specification.ts"
import { AnatomyContainer, AnatomyPart } from "./anatomy.tsx"
import { specificationNav } from "./specification-nav.ts"
import { SpecificationSections } from "./specification-sections.tsx"

const color: Specification = {
  color: [{ name: "primary", container: "bg-primary", label: null, border: "border-ring" }],
}

function Drawing() {
  return (
    <AnatomyContainer n={1}>
      <AnatomyPart n={2} side="up">
        Star
      </AnatomyPart>
    </AnatomyContainer>
  )
}

const anatomy: Specification = {
  anatomy: {
    Drawing,
    parts: [
      { name: "Container", details: [{ label: "Height", value: "32px", from: null }] },
      { name: "Label", details: [{ label: "Text", value: "14px", from: null }] },
    ],
  },
}

const variants: Specification = {
  variants: [
    {
      by: "Variant",
      rows: [
        { name: "ghost", use: "In a row", Specimen: () => <button type="button">Export</button> },
      ],
    },
    {
      by: "Size",
      rows: [{ name: "sm", use: "In a card", Specimen: () => <button type="button">Copy</button> }],
    },
  ],
}

describe("SpecificationSections", () => {
  it("draws one table for each kind of variant and lists each under Variants", () => {
    render(<SpecificationSections item="button" specification={variants} />)

    expect(screen.getByRole("table", { name: "By variant" })).toBeDefined()
    expect(screen.getByRole("table", { name: "By size" })).toBeDefined()
    expect(specificationNav("button", variants)).toEqual([
      {
        id: "variants",
        label: "Variants",
        children: [
          { id: "variants-variant", label: "By variant" },
          { id: "variants-size", label: "By size" },
        ],
      },
    ])
  })

  it("lets a variant specimen be focused and pressed", async () => {
    const user = userEvent.setup()
    render(<SpecificationSections item="button" specification={variants} />)

    const specimen = screen.getByRole("button", { name: "Export" })
    await user.tab()

    expect(specimen.closest("[inert]")).toBeNull()
    expect(document.activeElement).toBe(specimen)
  })

  it("draws only the sections that have something to list", () => {
    render(<SpecificationSections item="button" specification={color} />)

    expect(screen.getByRole("heading", { name: "Color" })).toBeDefined()
    expect(screen.queryByRole("heading", { name: "Variants" })).toBeNull()
    expect(screen.queryByRole("heading", { name: "Tokens" })).toBeNull()
    expect(specificationNav("button", color)).toEqual([{ id: "color", label: "Color" }])
  })

  it("prints a colour class as its token name", () => {
    render(<SpecificationSections item="button" specification={color} />)

    expect(screen.getByText("primary", { selector: "td code" })).toBeDefined()
    expect(screen.getByText("ring")).toBeDefined()
    expect(screen.queryByText("bg-primary")).toBeNull()
  })

  it("names each variant row by its variant, and says when there is no colour", () => {
    render(<SpecificationSections item="button" specification={color} />)

    expect(screen.getByRole("rowheader", { name: "primary" })).toBeDefined()
    expect(screen.getByText("none")).toBeDefined()
  })

  it("leaves one tab stop for each part, on its list row, in part order", async () => {
    const user = userEvent.setup()
    render(<SpecificationSections item="button" specification={anatomy} />)

    await user.tab()
    expect(document.activeElement?.textContent).toBe("1Container")
    await user.tab()
    expect(document.activeElement?.textContent).toBe("2Label")
  })

  it("adds Tokens only for an item with component tokens", () => {
    render(<SpecificationSections item="avatar" specification={color} />)

    expect(screen.getByRole("heading", { name: "Tokens" })).toBeDefined()
    expect(screen.getByText("overlap")).toBeDefined()
    expect(specificationNav("avatar", color).at(-1)).toEqual({ id: "tokens", label: "Tokens" })
  })

  it("opens a part's details from its balloon and returns focus on Escape", async () => {
    const user = userEvent.setup()
    render(<SpecificationSections item="button" specification={anatomy} />)
    const balloon = screen.getByRole("button", { name: "2, Label" })

    await user.click(balloon)

    const dialog = await screen.findByRole("dialog", { name: "Label" })
    expect(dialog.textContent).toContain("14px")

    await user.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(balloon))
  })
})
