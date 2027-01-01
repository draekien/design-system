import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Figure } from "@/components/figure.tsx"
import {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
  TabsLink,
  TabsNav,
} from "@/components/tabs.tsx"

function Record({
  list,
  ...props
}: React.ComponentProps<typeof Tabs> & {
  list?: Partial<React.ComponentProps<typeof TabGroup>>
}): React.ReactElement {
  return (
    <Tabs defaultValue="overview" {...props}>
      <TabGroup aria-label="Record views" activateOnFocus={list?.activateOnFocus}>
        <TabItem value="overview">
          <TabLabel>Overview</TabLabel>
        </TabItem>
        <TabItem value="files">
          <TabLabel>Files</TabLabel>
          <TabAddon>12</TabAddon>
        </TabItem>
        <TabItem value="audit" disabled>
          <TabLabel>Audit</TabLabel>
        </TabItem>
        <TabItem value="settings" label="Settings">
          <TabMedia>
            <svg />
          </TabMedia>
        </TabItem>
      </TabGroup>
      <TabContent value="overview">Overview view</TabContent>
      <TabContent value="files">Files view</TabContent>
      <TabContent value="audit">Audit view</TabContent>
      <TabContent value="settings">Settings view</TabContent>
    </Tabs>
  )
}

const tab = (name: string) => screen.getByRole("tab", { name })

const panelText = () => screen.getByRole("tabpanel").textContent

describe("Tabs", () => {
  it("names the list and shows only the open tab's panel", async () => {
    render(<Record />)

    expect(screen.getByRole("tablist", { name: "Record views" })).toBeDefined()
    expect(panelText()).toBe("Overview view")

    await userEvent.click(tab("Files 12"))

    expect(screen.getAllByRole("tabpanel")).toHaveLength(1)
    expect(panelText()).toBe("Files view")
  })

  it("opens each tab the arrow keys reach, passing over none", async () => {
    render(<Record />)

    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")

    expect(document.activeElement).toBe(tab("Files 12"))
    expect(panelText()).toBe("Files view")
  })

  it("only moves focus with the arrow keys when activateOnFocus is false", async () => {
    render(<Record list={{ activateOnFocus: false }} />)

    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")
    expect(panelText()).toBe("Overview view")

    await userEvent.keyboard("{Enter}")
    expect(panelText()).toBe("Files view")
  })

  it("moves with the up and down arrows when vertical", async () => {
    render(<Record orientation="vertical" />)

    expect(screen.getByRole("tablist").getAttribute("aria-orientation")).toBe("vertical")
    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")
    expect(panelText()).toBe("Overview view")
    await userEvent.keyboard("{ArrowDown}")
    expect(panelText()).toBe("Files view")
  })

  it("opens a tab on release, so a pointer released off it opens nothing", async () => {
    const onValueChange = vi.fn()
    render(<Record onValueChange={onValueChange} />)
    const user = userEvent.setup()

    await user.pointer({ keys: "[MouseLeft>]", target: tab("Files 12") })
    expect(panelText()).toBe("Overview view")
    await user.pointer({ target: document.body })
    await user.pointer({ keys: "[/MouseLeft]", target: document.body })

    expect(panelText()).toBe("Overview view")
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("keeps the open tab when focus returns to a tab whose press was released off it", async () => {
    render(<Record />)
    const user = userEvent.setup()
    await user.pointer({ keys: "[MouseLeft>]", target: tab("Files 12") })
    await user.pointer({ keys: "[/MouseLeft]", target: document.body })

    act(() => tab("Files 12").blur())
    act(() => tab("Files 12").focus())
    expect(panelText()).toBe("Overview view")

    await user.keyboard("{Enter}")
    expect(panelText()).toBe("Files view")
  })

  it("calls onValueChange once for a click", async () => {
    const onValueChange = vi.fn()
    render(<Record onValueChange={onValueChange} />)

    await userEvent.click(tab("Files 12"))

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(onValueChange.mock.calls[0]?.[0]).toBe("files")
  })

  it("opens no disabled tab", async () => {
    render(<Record />)

    await userEvent.click(tab("Audit"))

    expect(panelText()).toBe("Overview view")
  })

  it("names an icon-only tab and shows the name in a tooltip on focus", async () => {
    render(<Record defaultValue="files" />)

    await userEvent.tab()
    await userEvent.keyboard("{End}")

    expect(document.activeElement).toBe(tab("Settings"))
    expect(await screen.findByText("Settings", { selector: "div" })).toBeDefined()
  })

  it("centres an icon-only tab, whose TabMedia trims no padding", () => {
    render(
      <Tabs defaultValue="home">
        <TabGroup aria-label="Views">
          <TabItem value="home" label="Home">
            <TabMedia>
              <svg />
            </TabMedia>
          </TabItem>
        </TabGroup>
      </Tabs>
    )

    expect(tab("Home").className).not.toMatch(/tab-media\]:ps-/)
  })

  it("submits no form from an icon-only tab", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <Record />
      </form>
    )

    await userEvent.click(tab("Settings"))

    expect(panelText()).toBe("Settings view")
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("presses a closed tab and ends the press on release", () => {
    render(<Record />)

    fireEvent.pointerDown(tab("Files 12"), { button: 0, clientX: 4, clientY: 4 })
    expect(tab("Files 12").hasAttribute("data-pressed")).toBe(true)

    fireEvent.pointerUp(tab("Files 12"))
    expect(tab("Files 12").hasAttribute("data-pressed")).toBe(false)
  })

  it("presses no disabled tab", () => {
    render(<Record />)

    fireEvent.pointerDown(tab("Audit"), { button: 0, clientX: 4, clientY: 4 })

    expect(tab("Audit").hasAttribute("data-pressed")).toBe(false)
  })
})

describe("TabAddon", () => {
  it("is read after the label, in full when its figure is abbreviated", () => {
    render(
      <Tabs defaultValue="events">
        <TabGroup aria-label="Views">
          <TabItem value="events">
            <TabLabel>Events</TabLabel>
            <TabAddon>
              <Figure value={12_840} /> <span className="sr-only">events</span>
            </TabAddon>
          </TabItem>
        </TabGroup>
      </Tabs>
    )

    expect(screen.getByRole("tab", { name: /^Events 12,840 ?events$/ })).toBeDefined()
  })
})

describe("class names", () => {
  it("takes a function of the state on every part that Base UI draws", () => {
    render(
      <Tabs defaultValue="a" className={({ orientation }) => `root-${orientation}`}>
        <TabGroup aria-label="Views" className={({ orientation }) => `group-${orientation}`}>
          <TabItem value="a" className={({ active }) => `item-${active}`}>
            <TabLabel>A</TabLabel>
          </TabItem>
        </TabGroup>
        <TabContent value="a" className={({ hidden }) => `content-${hidden}`}>
          View
        </TabContent>
      </Tabs>
    )

    expect(document.querySelector("[data-slot=tabs]")?.classList).toContain("root-horizontal")
    expect(screen.getByRole("tablist").classList).toContain("group-horizontal")
    expect(tab("A").classList).toContain("item-true")
    expect(screen.getByRole("tabpanel").classList).toContain("content-false")
  })
})

describe("TabMedia", () => {
  it("is hidden from screen readers, so the label alone names the tab", () => {
    render(
      <Tabs defaultValue="files">
        <TabGroup aria-label="Views">
          <TabItem value="files">
            <TabMedia>
              <svg role="img" aria-label="Folder" />
            </TabMedia>
            <TabLabel>Files</TabLabel>
          </TabItem>
        </TabGroup>
      </Tabs>
    )

    expect(tab("Files")).toBeDefined()
  })
})

describe("TabsNav", () => {
  it("is a navigation of links with no tab roles", () => {
    render(
      <TabsNav aria-label="Invoice sections">
        <TabsLink href="/invoice" aria-current="page">
          <TabLabel>Details</TabLabel>
        </TabsLink>
        <TabsLink href="/invoice/files" label="Files">
          <TabMedia>
            <svg />
          </TabMedia>
        </TabsLink>
      </TabsNav>
    )

    const nav = screen.getByRole("navigation", { name: "Invoice sections" })
    expect(nav.querySelectorAll("[role]")).toHaveLength(0)
    expect(screen.getByRole("link", { current: "page" }).textContent).toBe("Details")
    expect(screen.getByRole("link", { name: "Files" }).getAttribute("href")).toBe("/invoice/files")
  })

  it("takes one Tab press for each link", async () => {
    render(
      <TabsNav aria-label="Sections">
        <TabsLink href="/a">
          <TabLabel>A</TabLabel>
        </TabsLink>
        <TabsLink href="/b">
          <TabLabel>B</TabLabel>
        </TabsLink>
      </TabsNav>
    )

    await userEvent.tab()
    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "B" }))
  })

  it("presses a link, and renders a router's link through render", () => {
    render(
      <TabsNav aria-label="Sections">
        <TabsLink render={<a href="/routed" data-router="" />}>Routed</TabsLink>
      </TabsNav>
    )
    const link = screen.getByRole("link", { name: "Routed" })

    fireEvent.pointerDown(link, { button: 0, clientX: 4, clientY: 4 })

    expect(link.hasAttribute("data-router")).toBe(true)
    expect(link.hasAttribute("data-pressed")).toBe(true)
  })
})
