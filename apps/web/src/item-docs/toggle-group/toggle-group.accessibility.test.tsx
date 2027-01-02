import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { ToggleGroup, ToggleGroupItem } from "@/components/toggle-group.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { toggleGroupAccessibility } from "./toggle-group.accessibility.tsx"
import { ToggleGroupFormatting } from "./toggle-group.formatting.example.tsx"

const item = (name: string) => screen.getByRole("button", { name })

function Settings(
  props: Readonly<{ orientation?: "vertical"; disabled?: boolean }>
): React.ReactElement {
  return (
    <ToggleGroup aria-label="Editor settings" {...props}>
      <ToggleGroupItem value="wrap">Wrap lines</ToggleGroupItem>
      <ToggleGroupItem value="spelling">Check spelling</ToggleGroupItem>
      <ToggleGroupItem value="numbers">Line numbers</ToggleGroupItem>
    </ToggleGroup>
  )
}

describe("toggle group accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={toggleGroupAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the toggle group accessibility tab states", () => {
  it("names the nested group inside the outer group", () => {
    render(<ToggleGroupFormatting />)

    const outer = screen.getByRole("group", { name: "Text formatting" })
    expect(within(outer).getByRole("group", { name: "Alignment" })).toBeTruthy()
  })

  it("gives each group one tab stop that arrow keys do not leave", async () => {
    render(<ToggleGroupFormatting />)

    await userEvent.tab()
    expect(document.activeElement).toBe(item("Bold"))
    await userEvent.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(item("Underline"))
    await userEvent.tab()
    expect(document.activeElement).toBe(item("Align left"))
  })

  it("moves to the first and last toggle with Home and End", async () => {
    render(<Settings />)

    await userEvent.tab()
    await userEvent.keyboard("{End}")
    expect(document.activeElement).toBe(item("Line numbers"))
    await userEvent.keyboard("{Home}")
    expect(document.activeElement).toBe(item("Wrap lines"))
  })

  it("moves with the up and down arrows in a vertical group", async () => {
    render(<Settings orientation="vertical" />)

    await userEvent.tab()
    await userEvent.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(item("Check spelling"))
    await userEvent.keyboard("{ArrowUp}{ArrowUp}")
    expect(document.activeElement).toBe(item("Line numbers"))
  })

  it("skips a disabled group on Tab", async () => {
    render(<Settings disabled />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })
})
