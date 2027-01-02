import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/toggle-group.tsx"

const item = (name: string) => screen.getByRole("button", { name })

const isOn = (name: string) => item(name).getAttribute("aria-pressed") === "true"

function Formatting(
  props: Readonly<{
    disabled?: boolean
    layout?: ToggleGroupProps["layout"]
    onFormat?: (value: ReadonlyArray<string>) => void
    onAlign?: (value: ReadonlyArray<string>) => void
  }>
): React.ReactElement {
  return (
    <ToggleGroup
      multiple={true}
      aria-label="Text formatting"
      disabled={props.disabled ?? false}
      layout={props.layout}
      onValueChange={props.onFormat}
    >
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroup aria-label="Alignment" onValueChange={props.onAlign}>
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
    </ToggleGroup>
  )
}

describe("ToggleGroup", () => {
  it("keeps several items on with multiple", async () => {
    render(<Formatting />)

    await userEvent.click(item("Bold"))
    await userEvent.click(item("Italic"))

    expect([isOn("Bold"), isOn("Italic")]).toEqual([true, true])
  })

  it("keeps one item on without multiple, and clears it when pressed again", async () => {
    const onAlign = vi.fn()
    render(<Formatting onAlign={onAlign} />)

    await userEvent.click(item("Left"))
    await userEvent.click(item("Right"))
    await userEvent.click(item("Right"))

    expect(onAlign.mock.calls.map(([value]) => value)).toEqual([["left"], ["right"], []])
  })

  it("keeps a nested group's value out of the outer group", async () => {
    const onFormat = vi.fn()
    render(<Formatting onFormat={onFormat} />)

    await userEvent.click(item("Left"))

    expect(onFormat).not.toHaveBeenCalled()
  })

  it("disables the items of nested groups with the outer group", async () => {
    const onAlign = vi.fn()
    render(<Formatting disabled={true} onAlign={onAlign} />)

    await userEvent.click(item("Left"))

    expect(onAlign).not.toHaveBeenCalled()
  })

  it("gives each group its own tab stop and arrow keys", async () => {
    render(<Formatting />)

    await userEvent.tab()
    expect(document.activeElement).toBe(item("Bold"))
    await userEvent.keyboard("{ArrowRight}{ArrowRight}")
    expect(document.activeElement).toBe(item("Bold"))
    await userEvent.tab()
    expect(document.activeElement).toBe(item("Left"))
    await userEvent.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(item("Right"))
    await userEvent.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(item("Left"))
  })

  it("names the group and each nested group", () => {
    render(<Formatting />)

    expect(screen.getByRole("group", { name: "Text formatting" })).toBeTruthy()
    expect(screen.getByRole("group", { name: "Alignment" })).toBeTruthy()
  })

  it("passes its variant and size to every item, nested ones included", () => {
    render(
      <ToggleGroup aria-label="View" variant="ghost" size="sm">
        <ToggleGroup aria-label="Inner">
          <ToggleGroupItem value="a">A</ToggleGroupItem>
        </ToggleGroup>
      </ToggleGroup>
    )

    expect(item("A").dataset.variant).toBe("ghost")
    expect(item("A").className).toContain("h-6")
  })
})
