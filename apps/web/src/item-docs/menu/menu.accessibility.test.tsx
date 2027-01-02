import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { menuAccessibility } from "./menu.accessibility.tsx"
import { MenuRecordActions } from "./menu.record-actions.example.tsx"
import { MenuSubmenus } from "./menu.submenu.example.tsx"
import { MenuViewOptions } from "./menu.view-options.example.tsx"

const item = (name: string) => screen.getByRole("menuitem", { name })

const focusOn = (name: string) => waitFor(() => expect(document.activeElement).toBe(item(name)))

const closed = () => waitFor(() => expect(screen.queryByRole("menu")).toBeNull())

async function openWith(key: string): Promise<void> {
  await userEvent.tab()
  await userEvent.keyboard(key)
  await screen.findByRole("menu")
}

describe("menu accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={menuAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the menu accessibility tab states", () => {
  it.each(["{Enter}", " ", "{ArrowDown}"])("opens from its button with %j", async (key) => {
    render(<MenuRecordActions />)

    await openWith(key)

    await focusOn("Edit invoice")
  })

  it("opens on the last item with the up arrow", async () => {
    render(<MenuRecordActions />)

    await openWith("{ArrowUp}")

    await waitFor(() => expect(document.activeElement).toBe(item("Delete draft")))
  })

  it("loops with the arrows and jumps with Home, End and a letter", async () => {
    render(<MenuRecordActions />)

    await openWith("{Enter}")
    await focusOn("Edit invoice")
    await userEvent.keyboard("{ArrowUp}")
    await focusOn("Delete draft")
    await userEvent.keyboard("{Home}")
    await focusOn("Edit invoice")
    await userEvent.keyboard("{End}")
    await focusOn("Delete draft")
    await userEvent.keyboard("r")
    await waitFor(() => expect(document.activeElement).toBe(item("Record payment")))
  })

  it("closes with Escape and returns focus to its button", async () => {
    render(<MenuRecordActions />)

    await openWith("{Enter}")
    await focusOn("Edit invoice")
    await userEvent.keyboard("{Escape}")

    await closed()
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("button", { name: "Invoice actions" }))
    )
  })

  it("opens on the checked choice, and stays open while a choice changes", async () => {
    render(<MenuViewOptions />)

    await openWith("{Enter}")
    const checked = screen.getByRole("menuitemradio", { name: "Due date" })
    await waitFor(() => expect(document.activeElement).toBe(checked))
    await userEvent.keyboard("{Home} ")

    expect(screen.getByRole("menuitemcheckbox", { name: "ID" }).ariaChecked).toBe("false")
    expect(screen.getByRole("menu")).toBeTruthy()
  })

  it("opens and closes a submenu with the arrows, and Escape closes only the submenu", async () => {
    render(<MenuSubmenus />)

    await openWith("{Enter}")
    await focusOn("Assign to")
    await userEvent.keyboard("{ArrowRight}")
    await focusOn("Mira Okafor")
    await userEvent.keyboard("{ArrowLeft}")
    await focusOn("Assign to")
    await userEvent.keyboard("{ArrowRight}")
    await focusOn("Mira Okafor")
    await userEvent.keyboard("{Escape}")

    await focusOn("Assign to")
    expect(screen.getAllByRole("menu")).toHaveLength(1)
  })

  it("keeps a disabled item reachable by arrow keys", async () => {
    render(
      <Menu>
        <MenuTrigger>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem>Edit</MenuItem>
          <MenuItem disabled={true}>Duplicate</MenuItem>
        </MenuContent>
      </Menu>
    )

    await openWith("{Enter}")
    await focusOn("Edit")
    await userEvent.keyboard("{ArrowDown}")

    await waitFor(() => expect(document.activeElement).toBe(item("Duplicate")))
    expect(item("Duplicate").getAttribute("aria-disabled")).toBe("true")
  })
})
