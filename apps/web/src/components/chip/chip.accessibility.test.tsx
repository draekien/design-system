import { Menu } from "@base-ui/react/menu"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Chip, ChipAction, ChipMore, ChipName, ChipSegment } from "@/components/chip.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { chipAccessibility } from "./chip.accessibility.tsx"

describe("chip accessibility tab", () => {
  it("draws the four sections with each example's ratio in both themes", () => {
    render(<AccessibilitySections accessibility={chipAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
    expect(screen.getAllByText(/:1 dark, needs/)).toHaveLength(9)
  })
})

describe("what the chip accessibility tab states", () => {
  it("skips a value chip and disabled controls on Tab", async () => {
    render(
      <>
        <Chip>
          <ChipName>Security</ChipName>
        </Chip>
        <ChipMore values={["Audit"]} noun={{ one: "label", other: "labels" }} />
        <Chip>
          <ChipSegment disabled>Value</ChipSegment>
          <ChipAction label="Remove Audit" disabled />
        </Chip>
        <Chip shape="badge" render={<Toggle disabled />}>
          <ChipName>Owner</ChipName>
        </Chip>
        <Chip>
          <ChipAction label="Remove Finance" />
        </Chip>
      </>
    )

    await userEvent.tab()

    expect(document.activeElement?.getAttribute("aria-label")).toBe("Remove Finance")
  })

  it.each(["{Enter}", " "])("runs an action on %j and closes its tooltip on Esc", async (key) => {
    const onClick = vi.fn()
    render(
      <Chip>
        <ChipName>Security</ChipName>
        <ChipAction label="Remove Security" onClick={onClick} />
      </Chip>
    )

    await userEvent.tab()
    expect(await screen.findByText("Remove Security", { selector: "div" })).toBeDefined()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("Remove Security", { selector: "div" })).toBeNull()
    )
    await userEvent.keyboard(key)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it.each(["{Enter}", " "])("opens a segment's menu on %j and closes it on Esc", async (key) => {
    render(
      <Chip shape="badge" role="group" aria-label="Label filter">
        <Menu.Root>
          <Menu.Trigger render={<ChipSegment />}>Audit</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Security</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Chip>
    )

    await userEvent.tab()
    await userEvent.keyboard(key)
    expect(await screen.findByRole("menu")).toBeDefined()
    await userEvent.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("moves between toggles with arrows in one tab stop and announces the state", async () => {
    render(
      <>
        <ToggleGroup multiple aria-label="Properties">
          {["Owner", "Labels"].map((name) => (
            <Chip key={name} shape="badge" render={<Toggle value={name} />}>
              <ChipName>{name}</ChipName>
            </Chip>
          ))}
        </ToggleGroup>
        <button type="button">After</button>
      </>
    )
    const owner = screen.getByRole("button", { name: "Owner" })
    const labels = screen.getByRole("button", { name: "Labels" })

    await userEvent.tab()
    expect(document.activeElement).toBe(owner)
    await userEvent.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(labels)
    await userEvent.keyboard(" ")
    expect(labels.getAttribute("aria-pressed")).toBe("true")
    await userEvent.keyboard("{Enter}")
    expect(labels.getAttribute("aria-pressed")).toBe("false")
    await userEvent.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(owner)
    await userEvent.tab()
    expect(document.activeElement?.textContent).toBe("After")
  })

  it("gives ChipMore's values in text, not through its hover card", () => {
    render(<ChipMore values={["Audit"]} noun={{ one: "label", other: "labels" }} />)

    expect(screen.getByText("1 more label: Audit")).toBeDefined()
    expect(document.querySelector("[aria-describedby]")).toBeNull()
  })
})
