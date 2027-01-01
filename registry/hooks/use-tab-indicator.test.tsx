import { render, screen, waitFor } from "@testing-library/react"
import * as React from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { TabLabel, TabsLink, TabsNav } from "@/components/tabs.tsx"
import { useTabIndicator } from "@/hooks/use-tab-indicator.ts"

const pages = ["Overview", "Code", "Changelog"] as const

function Sections({ open }: { open: (typeof pages)[number] | null }) {
  const indicator = useTabIndicator()
  return (
    <TabsNav aria-label="Sections" {...indicator}>
      {pages.map((page) => (
        <TabsLink key={page} href={`/${page}`} aria-current={page === open ? "page" : undefined}>
          <TabLabel>{page}</TabLabel>
        </TabsLink>
      ))}
    </TabsNav>
  )
}

const observers = new Set<() => void>()

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      private readonly run: () => void
      constructor(run: () => void) {
        this.run = run
      }
      observe() {
        observers.add(this.run)
      }
      disconnect() {
        observers.delete(this.run)
      }
    }
  )
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement
  ) {
    const index = pages.map(String).indexOf(this.textContent)
    return index === -1 || this.tagName !== "A"
      ? new DOMRect(10, 20, 300, 39)
      : new DOMRect(10 + index * 100, 20, 80, 32)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  observers.clear()
})

function indicator(): HTMLElement {
  const element = screen
    .getByRole("navigation")
    .querySelector<HTMLElement>("[data-slot=tabs-indicator]")
  if (element === null) {
    throw new Error("No indicator.")
  }
  return element
}

const left = () => indicator().style.getPropertyValue("--active-tab-left")

describe("useTabIndicator", () => {
  it("places the indicator on the open link when it mounts", () => {
    render(<Sections open="Code" />)

    expect(indicator().hidden).toBe(false)
    expect(left()).toBe("100px")
    expect(indicator().style.getPropertyValue("--active-tab-width")).toBe("80px")
    expect(indicator().style.getPropertyValue("--active-tab-height")).toBe("32px")
  })

  it("places it in the link's own pixels while a parent is scaled", () => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(600)

    render(<Sections open="Code" />)

    expect(left()).toBe("200px")
    expect(indicator().style.getPropertyValue("--active-tab-width")).toBe("160px")
  })

  it("places it exactly when the row's width is not a whole number of pixels", () => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(299.5)

    render(<Sections open="Code" />)

    expect(left()).toBe("100px")
  })

  it("moves it when another link opens, without rendering again", async () => {
    const onRender = vi.fn()
    const sections = (open: (typeof pages)[number]) => (
      <React.Profiler id={open} onRender={onRender}>
        <Sections open={open} />
      </React.Profiler>
    )
    const { rerender } = render(sections("Overview"))
    rerender(sections("Changelog"))

    await waitFor(() => expect(left()).toBe("200px"))
    expect(onRender).toHaveBeenCalledTimes(2)
  })

  it("hides it while no link is open", async () => {
    const { rerender } = render(<Sections open="Overview" />)
    rerender(<Sections open={null} />)

    await waitFor(() => expect(indicator().hidden).toBe(true))
  })

  it("scrolls a row wider than its space to the link that opens", async () => {
    const { rerender } = render(<Sections open="Overview" />)
    const nav = screen.getByRole("navigation")
    nav.getBoundingClientRect = () => new DOMRect(10, 20, 150, 39)
    Object.defineProperty(nav, "scrollLeft", { value: 0, writable: true })

    rerender(<Sections open="Changelog" />)

    await waitFor(() => expect(nav.scrollLeft).toBe(130))
  })

  it("does not measure the links again when one draws a press", async () => {
    render(<Sections open="Overview" />)
    const link = screen.getByRole("link", { name: "Code" })
    const disconnect = vi.spyOn(ResizeObserver.prototype, "disconnect")

    link.querySelector("[data-slot=press-layer]")?.append(document.createElement("span"))
    await Promise.resolve()

    expect(disconnect).not.toHaveBeenCalled()
  })

  it("stops watching when the links unmount", () => {
    const { unmount } = render(<Sections open="Overview" />)
    expect(observers.size).toBe(1)

    unmount()

    expect(observers.size).toBe(0)
  })
})
