import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemAddon,
  MenuItemLabel,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { useTruncatedTooltip } from "@/hooks/use-truncated-tooltip.ts"

const ellipsis = { textOverflow: "ellipsis" }

function Named(): React.ReactElement {
  const truncated = useTruncatedTooltip()
  return (
    <Menu>
      <MenuTrigger>Move task</MenuTrigger>
      <MenuContent>
        <Tooltip {...truncated.root}>
          <TooltipTrigger
            render={
              <MenuItem>
                <MenuItemLabel style={ellipsis}>Billing</MenuItemLabel>
                <MenuItemAddon style={ellipsis}>Admins only</MenuItemAddon>
              </MenuItem>
            }
          />
          <TooltipContent>Billing tooltip</TooltipContent>
        </Tooltip>
        <MenuSubmenu>
          <Tooltip {...truncated.root}>
            <TooltipTrigger
              render={
                <MenuSubmenuTrigger>
                  <MenuItemLabel style={ellipsis}>Access review</MenuItemLabel>
                </MenuSubmenuTrigger>
              }
            />
            <TooltipContent>Review tooltip</TooltipContent>
          </Tooltip>
          <MenuContent>
            <MenuItem>Mira Okafor</MenuItem>
          </MenuContent>
        </MenuSubmenu>
      </MenuContent>
    </Menu>
  )
}

function truncate(slot: string): void {
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(200)
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockImplementation(function (this: Element) {
    return this.getAttribute("data-slot") === slot ? 300 : 200
  })
}

async function openOnFirstItem(): Promise<ReturnType<typeof userEvent.setup>> {
  const user = userEvent.setup()
  render(<Named />)
  await user.tab()
  await user.keyboard("{Enter}")
  await waitFor(() => expect(document.activeElement?.textContent).toContain("Billing"))
  return user
}

describe("useTruncatedTooltip", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("opens when a menu item's label is truncated", async () => {
    truncate("menu-item-label")
    await openOnFirstItem()
    expect(await screen.findByText("Billing tooltip")).toBeTruthy()
  })

  it("stays closed when only the addon is truncated", async () => {
    truncate("menu-item-addon")
    await openOnFirstItem()
    expect(screen.queryByText("Billing tooltip")).toBeNull()
  })

  it("opens on a submenu trigger again after its submenu closes", async () => {
    truncate("menu-item-label")
    const user = await openOnFirstItem()
    await user.keyboard("{ArrowDown}")
    expect(await screen.findByText("Review tooltip")).toBeTruthy()
    await user.keyboard("{ArrowRight}")
    await waitFor(() => expect(screen.queryByText("Review tooltip")).toBeNull())
    await user.keyboard("{ArrowLeft}")
    expect(await screen.findByText("Review tooltip")).toBeTruthy()
  })

  it("stays closed on a submenu trigger under the pointer", async () => {
    truncate("menu-item-label")
    const matches = Element.prototype.matches
    vi.spyOn(Element.prototype, "matches").mockImplementation(function (this: Element, selector) {
      return selector === ":hover" ? true : matches.call(this, selector)
    })
    const user = await openOnFirstItem()
    await user.keyboard("{ArrowDown}")
    expect(screen.queryByText("Review tooltip")).toBeNull()
  })
})
