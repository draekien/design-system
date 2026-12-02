import { Menu } from "@base-ui/react/menu"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Chip, ChipAction, ChipMedia, ChipMore, ChipName, ChipSegment } from "@/components/chip.tsx"

describe("Chip", () => {
  it("draws its value as text that is not a control", () => {
    render(
      <Chip>
        <ChipName>Security</ChipName>
      </Chip>
    )

    expect(screen.getByText("Security")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("renders as the element passed to render and takes its name from ChipName", () => {
    render(
      <Chip render={<button type="button" />}>
        <ChipName>Security</ChipName>
      </Chip>
    )

    expect(screen.getByRole("button", { name: "Security" })).toBeTruthy()
  })

  it("dims only a disabled toggle, not a chip rendered as another disabled control", () => {
    render(
      <Chip render={<button type="button" data-disabled="" />}>
        <ChipName>Security</ChipName>
      </Chip>
    )

    const classes = screen.getByRole("button", { name: "Security" }).className.split(" ")
    expect(classes).not.toContain("data-disabled:opacity-50")
    expect(classes).not.toContain("data-disabled:cursor-not-allowed")
  })
})

describe("ChipMedia", () => {
  it("leaves the chip named by its ChipName alone", () => {
    render(
      <Chip render={<button type="button" />}>
        <ChipMedia>
          <svg role="img" aria-label="Shield" />
        </ChipMedia>
        <ChipName>Security</ChipName>
      </Chip>
    )

    expect(screen.getByRole("button", { name: "Security" })).toBeTruthy()
  })
})

describe("ChipAction", () => {
  it("is a button named by its label that runs its handler", async () => {
    const onClick = vi.fn()
    render(
      <Chip>
        <ChipName>Security</ChipName>
        <ChipAction label="Remove Security" onClick={onClick} />
      </Chip>
    )

    await userEvent.click(screen.getByRole("button", { name: "Remove Security" }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("does not run its handler while disabled", async () => {
    const onClick = vi.fn()
    render(
      <Chip>
        <ChipName>Security</ChipName>
        <ChipAction label="Remove Security" disabled onClick={onClick} />
      </Chip>
    )

    await userEvent.click(screen.getByRole("button", { name: "Remove Security" }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it("shows its label in a tooltip on hover", async () => {
    render(
      <Chip>
        <ChipName>Security</ChipName>
        <ChipAction label="Remove Security" />
      </Chip>
    )

    await userEvent.hover(screen.getByRole("button", { name: "Remove Security" }))

    expect(await screen.findByText("Remove Security", { selector: "div" })).toBeTruthy()
  })

  it("does not submit the form it sits in", async () => {
    const onSubmit = vi.fn()
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <Chip>
          <ChipName>Security</ChipName>
          <ChipAction label="Remove Security" />
        </Chip>
      </form>
    )

    await userEvent.click(screen.getByRole("button", { name: "Remove Security" }))

    expect(onSubmit).not.toHaveBeenCalled()
  })
})

describe("ChipMore", () => {
  it("reads the count and every value it stands for", () => {
    render(<ChipMore values={["Audit", "Compliance"]} noun={{ one: "label", other: "labels" }} />)

    expect(screen.getByText("2 more labels: Audit, Compliance")).toBeTruthy()
  })

  it("uses the singular noun for one value", () => {
    render(<ChipMore values={["Identity"]} noun={{ one: "label", other: "labels" }} />)

    expect(screen.getByText("1 more label: Identity")).toBeTruthy()
  })

  it("draws nothing when no values are left over", () => {
    const { container } = render(<ChipMore values={[]} noun={{ one: "label", other: "labels" }} />)

    expect(container.textContent).toBe("")
  })
})

function LabelFilter() {
  return (
    <Chip shape="badge" role="group" aria-label="Label filter">
      <ChipName>Label</ChipName>
      <Menu.Root>
        <Menu.Trigger render={<ChipSegment label="includes any of" />}>
          <svg aria-hidden="true" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>includes all of</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <ChipSegment>
        <ChipName>2 labels</ChipName>
      </ChipSegment>
      <ChipAction label="Clear Label filter" />
    </Chip>
  )
}

describe("ChipSegment", () => {
  it("draws each pressable part of a filter as a button in tab order, inside a named group", async () => {
    render(<LabelFilter />)

    const group = screen.getByRole("group", { name: "Label filter" })
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "includes any of" }))
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "2 labels" }))
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Clear Label filter" }))
    expect(group.contains(document.activeElement)).toBe(true)
  })

  it("is not a submit button, so a filter bar inside a form does not submit it", () => {
    render(<ChipSegment>is</ChipSegment>)

    expect(screen.getByRole("button", { name: "is" }).getAttribute("type")).toBe("button")
  })

  it("does not run its handler while disabled", async () => {
    const onClick = vi.fn()
    render(
      <ChipSegment disabled onClick={onClick}>
        is
      </ChipSegment>
    )

    await userEvent.click(screen.getByRole("button", { name: "is" }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it("names a symbol by its label and shows the label in a tooltip on hover", async () => {
    render(<LabelFilter />)

    const operator = screen.getByRole("button", { name: "includes any of" })
    await userEvent.hover(operator)

    expect(await screen.findByText("includes any of", { selector: "div" })).toBeTruthy()
  })

  it("opens the menu it triggers and marks itself open", async () => {
    render(<LabelFilter />)

    const operator = screen.getByRole("button", { name: "includes any of" })
    await userEvent.click(operator)

    expect(await screen.findByRole("menuitem", { name: "includes all of" })).toBeTruthy()
    expect(operator.hasAttribute("data-popup-open")).toBe(true)
  })

  it("widens each part to its 44px touch hit area, so a tap near the clear button does not clear the filter", () => {
    render(<LabelFilter />)

    expect(screen.getByRole("group", { name: "Label filter" }).className).toContain(
      "has-data-[slot=chip-segment]:*:data-[slot=chip-action]:pointer-coarse:w-hit-coarse"
    )
    expect(screen.getByRole("button", { name: "2 labels" }).className).toContain(
      "pointer-coarse:min-w-hit-coarse"
    )
  })

  it("draws the control edge on a chip that holds a segment", () => {
    render(<LabelFilter />)

    expect(screen.getByRole("group", { name: "Label filter" }).className).toContain(
      "has-data-[slot=chip-segment]:border-control-border"
    )
  })
})
