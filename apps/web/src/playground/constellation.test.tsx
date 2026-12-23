import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { createPortal } from "react-dom"
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest"
import { Constellation } from "./constellation.tsx"

let drawnStage: HTMLDivElement | null = null

function Drawing({ centreExtra }: { centreExtra?: React.ReactNode }) {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  React.useEffect(() => {
    drawnStage = stage
  }, [stage])
  return (
    <Constellation
      label="Test constellation"
      stage={stage}
      onStageChange={setStage}
      parts={[
        {
          n: 1,
          name: "Button",
          depth: 0,
          note: "Sends",
          specimen: <button type="button">Drawn send</button>,
        },
      ]}
      groups={[
        {
          title: "Act",
          rank: null,
          summary: "Sends the reminder",
          reveal: "revealed",
          gesture: "Press Enter",
          links: [{ part: 1, anchor: 1 }],
        },
      ]}
      centre={
        <>
          <button type="button" data-anchor={1}>
            Real send
          </button>
          {centreExtra}
        </>
      }
    />
  )
}

function rect(x: number, y: number, width: number, height: number): DOMRect {
  return DOMRect.fromRect({ x, y, width, height })
}

function getSatellite() {
  return screen.getByRole("region", { name: "Act", hidden: true })
}

function mockRects(rectOf: (element: Element) => DOMRect | undefined) {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    if (this.getAttribute("aria-label") === "Test constellation") {
      return rect(0, 0, 400, 600)
    }
    return rectOf(this) ?? rect(0, 0, 0, 0)
  })
}

function connectorLabel() {
  return screen.queryByText("Press Enter", { selector: "span[aria-hidden='true']" })
}

function stageTransform() {
  return drawnStage?.style.transform
}

beforeAll(() => {
  Element.prototype.scrollIntoView = () => {}
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { ready: Promise.resolve() },
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe("Constellation", () => {
  it("keeps drawn controls inert and the centre live", () => {
    render(<Drawing />)

    expect(screen.getByText("Drawn send").closest("[inert]")).not.toBeNull()
    expect(screen.getByText("Real send").closest("[inert]")).toBeNull()
  })

  it("draws a satellite's connectors when the keyboard reaches it", async () => {
    render(<Drawing />)
    const satellite = getSatellite()

    expect(connectorLabel()).toBeNull()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()

    expect(document.activeElement).toBe(satellite)
    expect(connectorLabel()).not.toBeNull()
  })

  it("pans with the arrow keys from a focused satellite", async () => {
    render(<Drawing />)
    const satellite = getSatellite()

    satellite.focus()
    await userEvent.keyboard("{ArrowLeft}")

    expect(stageTransform()).toBe("translate(48px, 0px) scale(1)")
  })

  it("pans a satellite outside the frame into view when it takes keyboard focus", () => {
    mockRects((element) =>
      element.hasAttribute("data-satellite") ? rect(600, 200, 288, 100) : undefined
    )
    render(<Drawing />)
    const satellite = getSatellite()
    vi.spyOn(satellite, "matches").mockReturnValue(true)

    React.act(() => satellite.focus())

    expect(stageTransform()).toBe("translate(-512px, 0px) scale(1)")
  })

  it("pans a centre control outside the frame into view", () => {
    mockRects((element) =>
      element.textContent === "Real send" ? rect(0, -300, 100, 20) : undefined
    )
    render(<Drawing />)
    const control = screen.getByRole("button", { name: "Real send", hidden: true })
    vi.spyOn(control, "matches").mockReturnValue(true)

    React.act(() => control.focus())

    expect(stageTransform()).toBe("translate(24px, 324px) scale(1)")
  })

  it("scrolls the page to the panel once the pan has placed it", () => {
    mockRects((element) =>
      element.hasAttribute("data-satellite") ? rect(600, 200, 288, 100) : undefined
    )
    render(<Drawing />)
    const satellite = getSatellite()
    vi.spyOn(satellite, "matches").mockReturnValue(true)

    const placedAt: Array<string | undefined> = []
    vi.spyOn(satellite, "scrollIntoView").mockImplementation(() => {
      placedAt.push(stageTransform())
    })

    React.act(() => satellite.focus())

    expect(placedAt).toEqual(["translate(-512px, 0px) scale(1)"])
  })

  it("leaves the drawing where it is when focus moves into a popup outside it", () => {
    mockRects((element) =>
      element.textContent === "In popup" ? rect(600, 900, 100, 20) : undefined
    )
    render(
      <Drawing centreExtra={createPortal(<button type="button">In popup</button>, document.body)} />
    )
    const popupControl = screen.getByRole("button", { name: "In popup" })
    vi.spyOn(popupControl, "matches").mockReturnValue(true)

    React.act(() => popupControl.focus())

    expect(stageTransform()).toBe("translate(0px, 0px) scale(1)")
  })

  it("leaves a control under the pointer where it is when a press focuses it", async () => {
    mockRects((element) =>
      element.textContent === "Real send" ? rect(0, -300, 100, 20) : undefined
    )
    render(<Drawing />)
    const control = screen.getByRole("button", { name: "Real send", hidden: true })
    vi.spyOn(control, "matches").mockReturnValue(true)

    await userEvent.click(control)

    expect(stageTransform()).toBe("translate(0px, 0px) scale(1)")
  })

  it("draws a pressed panel's connectors only while the pointer is over it", async () => {
    render(<Drawing />)
    const satellite = getSatellite()

    await userEvent.click(satellite)
    await userEvent.unhover(satellite)

    expect(connectorLabel()).toBeNull()
  })

  it.each(["{Control>}={/Control}", "{Meta>}-{/Meta}", "{Alt>}{ArrowLeft}{/Alt}"])(
    "leaves the browser shortcut %s to the browser",
    async (keys) => {
      render(<Drawing />)
      getSatellite().focus()

      await userEvent.keyboard(keys)

      expect(stageTransform()).toBe("translate(0px, 0px) scale(1)")
    }
  )

  it("keeps a panel clear of the toolbar", () => {
    mockRects((element) =>
      element.hasAttribute("data-satellite") ? rect(24, 500, 288, 90) : undefined
    )
    render(<Drawing />)
    const satellite = getSatellite()
    vi.spyOn(satellite, "matches").mockReturnValue(true)

    React.act(() => satellite.focus())

    expect(stageTransform()).toBe("translate(0px, -46px) scale(1)")
  })

  it("keeps a focused panel's connectors when the pointer leaves it", async () => {
    render(<Drawing />)
    const satellite = getSatellite()

    React.act(() => satellite.focus())
    await userEvent.hover(satellite)
    await userEvent.unhover(satellite)

    expect(connectorLabel()).not.toBeNull()
  })
})

describe("Constellation wheel", () => {
  function drawing() {
    return screen.getByRole("region", { name: "Test constellation" })
  }

  function zoom() {
    return screen.getByRole("status", { name: "Zoom" }).textContent
  }

  it("leaves a plain wheel to scroll the page", () => {
    render(<Drawing />)

    const isScrollLeftToPage = fireEvent.wheel(drawing(), { deltaY: -100 })

    expect(isScrollLeftToPage).toBe(true)
    expect(zoom()).toBe("100%")
  })

  it.each([{ ctrlKey: true }, { metaKey: true }])(
    "zooms one step per notch with %o",
    (modifier) => {
      render(<Drawing />)

      const isScrollLeftToPage = fireEvent.wheel(drawing(), { deltaY: -100, ...modifier })

      expect(isScrollLeftToPage).toBe(false)
      expect(zoom()).toBe("128%")
    }
  )
})
