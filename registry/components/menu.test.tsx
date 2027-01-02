import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemLabel,
  MenuItemShortcut,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components/menu.tsx"

function Actions(
  props: Readonly<{
    onDuplicate?: () => void
    onShowOwner?: (checked: boolean) => void
    onSort?: (value: unknown) => void
    onArchive?: () => void
  }>
): React.ReactElement {
  return (
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>Invoice</MenuGroupLabel>
          <MenuItem onClick={props.onDuplicate}>Duplicate</MenuItem>
          <MenuItem disabled={true} onClick={props.onArchive}>
            Archive
          </MenuItem>
          <MenuLinkItem href="#payment">Open payment</MenuLinkItem>
        </MenuGroup>
        <MenuCheckboxItem onCheckedChange={props.onShowOwner}>Show owner</MenuCheckboxItem>
        <MenuRadioGroup defaultValue="newest" onValueChange={props.onSort}>
          <MenuGroupLabel>Sort by</MenuGroupLabel>
          <MenuRadioItem value="newest">Newest</MenuRadioItem>
          <MenuRadioItem value="oldest">Oldest</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
          <MenuContent>
            <MenuItem>Backlog</MenuItem>
          </MenuContent>
        </MenuSubmenu>
      </MenuContent>
    </Menu>
  )
}

const open = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Actions" }))
  await screen.findByRole("menu")
}

const closed = () => waitFor(() => expect(screen.queryByRole("menu")).toBeNull())

describe("Menu", () => {
  it("runs an action and closes", async () => {
    const onDuplicate = vi.fn()
    render(<Actions onDuplicate={onDuplicate} />)

    await open()
    await userEvent.click(screen.getByRole("menuitem", { name: "Duplicate" }))

    expect(onDuplicate).toHaveBeenCalledOnce()
    await closed()
  })

  it("does not run a disabled action", async () => {
    const onArchive = vi.fn()
    render(<Actions onArchive={onArchive} />)

    await open()
    await userEvent.click(screen.getByRole("menuitem", { name: "Archive" }))

    expect(onArchive).not.toHaveBeenCalled()
  })

  it("closes when a link is pressed", async () => {
    render(<Actions />)

    await open()
    await userEvent.click(screen.getByRole("menuitem", { name: "Open payment" }))

    await closed()
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("stays open while ticking and choosing", async () => {
    const onShowOwner = vi.fn()
    const onSort = vi.fn()
    render(<Actions onShowOwner={onShowOwner} onSort={onSort} />)

    await open()
    await userEvent.click(screen.getByRole("menuitemcheckbox", { name: "Show owner" }))
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Oldest" }))

    expect(onShowOwner.mock.calls[0]?.[0]).toBe(true)
    expect(onSort.mock.calls[0]?.[0]).toBe("oldest")
    expect(screen.getByRole("menuitemradio", { name: "Oldest" }).ariaChecked).toBe("true")
  })

  it("names each group from its header label", async () => {
    render(<Actions />)

    await open()

    expect(screen.getByRole("group", { name: "Invoice" })).toBeTruthy()
    expect(screen.getByRole("group", { name: "Sort by" })).toBeTruthy()
  })

  it("leaves a shortcut out of the item's name, and draws its letters", async () => {
    render(
      <Menu>
        <MenuTrigger>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem aria-keyshortcuts="Shift+C">
            <MenuItemLabel>Copy link</MenuItemLabel>
            <MenuItemShortcut>⇧C</MenuItemShortcut>
          </MenuItem>
        </MenuContent>
      </Menu>
    )

    await open()

    const item = screen.getByRole("menuitem", { name: "Copy link" })
    expect(item.getAttribute("aria-keyshortcuts")).toBe("Shift+C")
    expect(item.textContent).toBe("Copy linkC")
  })

  it("opens and closes a submenu with the arrow keys", async () => {
    render(<Actions />)

    await open()
    const checked = screen.getByRole("menuitemradio", { name: "Newest" })
    await waitFor(() => expect(document.activeElement).toBe(checked))
    await userEvent.keyboard("{End}{ArrowRight}")
    expect(await screen.findByRole("menuitem", { name: "Backlog" })).toBeTruthy()

    await userEvent.keyboard("{ArrowLeft}")
    await waitFor(() => expect(screen.queryByRole("menuitem", { name: "Backlog" })).toBeNull())
  })
})

function Priorities(): React.ReactElement {
  return (
    <Menu>
      <MenuTrigger>Priority</MenuTrigger>
      <MenuContent>
        <MenuRadioGroup aria-label="Priority" defaultValue="medium">
          <MenuRadioItem value="high">High</MenuRadioItem>
          <MenuRadioItem value="medium">Medium</MenuRadioItem>
          <MenuRadioItem value="low">Low</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

const choice = (name: string) => screen.getByRole("menuitemradio", { name })

describe("Menu with a checked choice", () => {
  it.each(["pointer", "Enter", "ArrowUp"])(
    "opens at it by %s, and arrows go on from there",
    async (by) => {
      render(<Priorities />)
      const trigger = screen.getByRole("button", { name: "Priority" })

      if (by === "pointer") {
        await userEvent.click(trigger)
      } else {
        trigger.focus()
        await userEvent.keyboard(`{${by}}`)
      }

      await waitFor(() => expect(document.activeElement).toBe(choice("Medium")))
      await userEvent.keyboard("{ArrowDown}")
      await waitFor(() => expect(document.activeElement).toBe(choice("Low")))
    }
  )

  it("opens a submenu at it", async () => {
    render(
      <Menu>
        <MenuTrigger>Actions</MenuTrigger>
        <MenuContent>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Sort by</MenuSubmenuTrigger>
            <MenuContent>
              <MenuRadioGroup aria-label="Sort by" defaultValue="oldest">
                <MenuRadioItem value="newest">Newest</MenuRadioItem>
                <MenuRadioItem value="oldest">Oldest</MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </MenuSubmenu>
        </MenuContent>
      </Menu>
    )

    await open()
    await userEvent.keyboard("{ArrowDown}{ArrowRight}")

    await waitFor(() => expect(document.activeElement).toBe(choice("Oldest")))
  })

  it("keeps it for the arrow keys after a submenu opens by hover", async () => {
    render(
      <Menu>
        <MenuTrigger>Actions</MenuTrigger>
        <MenuContent>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Sort by</MenuSubmenuTrigger>
            <MenuContent>
              <MenuRadioGroup aria-label="Sort by" defaultValue="oldest">
                <MenuRadioItem value="newest">Newest</MenuRadioItem>
                <MenuRadioItem value="oldest">Oldest</MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </MenuSubmenu>
        </MenuContent>
      </Menu>
    )

    await open()
    await userEvent.hover(screen.getByRole("menuitem", { name: "Sort by" }))
    await screen.findByRole("menuitemradio", { name: "Oldest" })
    await new Promise((resolve) => setTimeout(resolve, 100))
    await userEvent.keyboard("{ArrowRight}")

    await waitFor(() => expect(document.activeElement).toBe(choice("Oldest")))
  })
})
