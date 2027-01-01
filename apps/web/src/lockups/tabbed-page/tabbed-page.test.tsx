import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { TabbedPageLinks } from "./tabbed-page.links.example.tsx"
import { TabbedPage } from "./tabbed-page.tsx"

vi.mock("@tanstack/react-router", () => ({
  Link: ({ onClick }: { onClick?: () => void }) => (
    <button type="button" onClick={onClick}>
      Retry
    </button>
  ),
}))

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }))
})

const views = () => within(screen.getByRole("tablist", { name: "Button" }))

describe("TabbedPage", () => {
  it("shows one view at a time", async () => {
    render(<TabbedPage state="loaded" />)
    expect(screen.getByRole("button", { name: "New invoice" })).toBeDefined()

    await userEvent.click(views().getByRole("tab", { name: "Guidelines" }))

    expect(screen.queryByRole("button", { name: "New invoice" })).toBeNull()
    expect(screen.getByText("Give each surface one primary button.")).toBeDefined()
  })

  it.each([
    [false, "vertical"],
    [true, null],
  ])("draws the examples in a column unless narrow is %s", (narrow, orientation) => {
    render(<TabbedPage state="loaded" narrow={narrow} />)

    expect(screen.getByRole("tablist", { name: "Examples" }).getAttribute("aria-orientation")).toBe(
      orientation
    )
  })

  it("keeps the other views open when one fails", async () => {
    render(<TabbedPage state="partial" />)
    expect(screen.getByRole("alert").textContent).toContain("could not load")

    await userEvent.click(views().getByRole("tab", { name: "Guidelines" }))

    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("keeps the failed view open and focused when Retry loads it", async () => {
    const { rerender } = render(<TabbedPage state="partial" />)
    await userEvent.click(screen.getByRole("button", { name: "Retry" }))
    rerender(<TabbedPage state="loaded" />)

    expect(
      views().getByRole("tab", { name: /^Changelog 4\s*changes$/, selected: true })
    ).toBeDefined()
    expect(document.activeElement).toBe(screen.getByRole("tabpanel"))
  })

  it.each(["Overview", "Guidelines", "Usage", "Changelog"])("says %s is loading", async (name) => {
    render(<TabbedPage state="loading" />)

    await userEvent.click(views().getByRole("tab", { name }))

    const view = screen.getByRole("tabpanel", { name })
    expect(view.getAttribute("aria-busy")).toBe("true")
    expect(within(view).getByText("Loading")).toBeDefined()
  })

  it("keeps a restricted view's tab and says whom to ask", () => {
    render(<TabbedPage state="no-permission" />)

    expect(views().getByRole("tab", { name: "Usage", selected: true })).toBeDefined()
    expect(screen.getByText(/Ask a Design team admin/)).toBeDefined()
  })
})

describe("TabbedPageLinks", () => {
  it("marks the open page's link and shows its view", async () => {
    render(<TabbedPageLinks />)

    await userEvent.click(screen.getByRole("link", { name: "Payments 2" }))

    expect(screen.getByRole("link", { current: "page" }).textContent).toContain("Payments")
    expect(screen.getByText(/2 payments/)).toBeDefined()
  })
})
