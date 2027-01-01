import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Figure } from "@/components/figure.tsx"
import {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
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
    expect(tab("Files 12").hasAttribute("data-pressing")).toBe(true)

    fireEvent.pointerUp(tab("Files 12"))
    expect(tab("Files 12").hasAttribute("data-pressing")).toBe(false)
  })

  it("presses no disabled tab", () => {
    render(<Record />)

    fireEvent.pointerDown(tab("Audit"), { button: 0, clientX: 4, clientY: 4 })

    expect(tab("Audit").hasAttribute("data-pressing")).toBe(false)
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

describe("a tab that is a link", () => {
  const follow = vi.fn()

  function Linked({ url = "?view=details" }: { url?: string }): React.ReactElement {
    return (
      <Tabs value={new URLSearchParams(url).get("view")}>
        <TabGroup aria-label="Invoice">
          {["details", "payments"].map((view) => (
            <TabItem
              key={view}
              value={view}
              render={
                <a
                  href={`?view=${view}`}
                  onClick={(event) => {
                    event.preventDefault()
                    follow(event.currentTarget.search)
                  }}
                />
              }
            >
              <TabLabel>{view}</TabLabel>
            </TabItem>
          ))}
        </TabGroup>
        <TabContent value="details">Details view</TabContent>
        <TabContent value="payments">Payments view</TabContent>
      </Tabs>
    )
  }

  beforeEach(() => {
    follow.mockClear()
  })

  it("keeps the tab role and its address", () => {
    render(<Linked />)

    expect(tab("payments").tagName).toBe("A")
    expect(tab("payments").getAttribute("href")).toBe("?view=payments")
    expect(tab("payments").hasAttribute("type")).toBe(false)
  })

  it("opens the view that the address names", () => {
    const { rerender } = render(<Linked />)
    expect(panelText()).toBe("Details view")

    rerender(<Linked url="?view=payments" />)

    expect(panelText()).toBe("Payments view")
  })

  it("follows the link once for a click", async () => {
    render(<Linked />)

    await userEvent.click(tab("payments"))

    expect(follow.mock.calls).toEqual([["?view=payments"]])
  })

  it("follows the link once when an arrow key reaches it", async () => {
    render(<Linked />)

    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")

    expect(follow.mock.calls).toEqual([["?view=payments"]])
  })

  it("follows the link once for a tap, which focuses the tab after the finger lifts", () => {
    render(<Linked />)
    act(() => tab("details").focus())

    fireEvent.pointerDown(tab("payments"), { button: 0, pointerType: "touch" })
    fireEvent.pointerUp(tab("payments"), { pointerType: "touch" })
    act(() => tab("payments").focus())
    fireEvent.click(tab("payments"))

    expect(follow.mock.calls).toEqual([["?view=payments"]])
  })

  it("stays a native button when render draws one", () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => undefined)
    render(
      <Tabs defaultValue="a">
        <TabGroup aria-label="Views">
          <TabItem value="a" render={<button type="button" />}>
            <TabLabel>A</TabLabel>
          </TabItem>
        </TabGroup>
      </Tabs>
    )

    expect(tab("A").getAttribute("type")).toBe("button")
    expect(report).not.toHaveBeenCalled()
  })

  it.each(["Control", "Meta", "Shift"])(
    "keeps the open tab when %s opens the link elsewhere",
    async (key) => {
      const onValueChange = vi.fn()
      render(
        <Tabs defaultValue="details" onValueChange={onValueChange}>
          <TabGroup aria-label="Invoice">
            <TabItem value="details" render={<a href="?view=details" />}>
              <TabLabel>details</TabLabel>
            </TabItem>
            <TabItem value="payments" render={<a href="?view=payments" />}>
              <TabLabel>payments</TabLabel>
            </TabItem>
          </TabGroup>
        </Tabs>
      )

      const user = userEvent.setup()
      await user.keyboard(`{${key}>}`)
      await user.click(tab("payments"))

      expect(tab("details").getAttribute("aria-selected")).toBe("true")
      expect(onValueChange).not.toHaveBeenCalled()
    }
  )
})
