import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardFooter,
  CardHoverOnly,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { artCover } from "@/lib/generated-art.ts"

describe("Card", () => {
  it("names the record's page with the link inside its name", () => {
    render(
      <Card>
        <CardSubject>
          <CardName>
            <CardLink href="#REC-104">Quarterly access review</CardLink>
          </CardName>
        </CardSubject>
      </Card>
    )

    expect(screen.getByRole("link", { name: "Quarterly access review" })).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Quarterly access review" })).toBeTruthy()
  })
})

describe("CardAside", () => {
  it("exposes each action once, though it reserves their width with a hidden copy", () => {
    render(
      <CardAside actions={<CardAction aria-label="Pin">P</CardAction>}>
        <span>Draft</span>
      </CardAside>
    )

    expect(screen.getAllByRole("button", { name: "Pin" })).toHaveLength(1)
    expect(screen.getAllByText("Draft")).toHaveLength(2)
  })

  it("draws no actions row for a falsy actions value", () => {
    render(
      <CardAside actions={false}>
        <span>Draft</span>
      </CardAside>
    )

    expect(screen.getAllByText("Draft")).toHaveLength(1)
  })
})

describe("CardAction", () => {
  it("is a button that does not submit a form", async () => {
    const submitted: Array<string> = []
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          submitted.push("submitted")
        }}
      >
        <CardAction aria-label="Edit">E</CardAction>
      </form>
    )

    await userEvent.click(screen.getByRole("button", { name: "Edit" }))

    expect(submitted).toEqual([])
  })
})

describe("CardMedia", () => {
  it("names why a record has no picture", () => {
    render(<CardMedia kind="missing" reason="Hidden" />)

    expect(screen.getByText("Hidden")).toBeTruthy()
  })

  it("draws Unavailable when the picture fails to load", () => {
    render(<CardMedia kind="picture" src="/missing.png" />)

    fireEvent.error(screen.getByRole("presentation"))

    expect(screen.getByText("Unavailable")).toBeTruthy()
  })

  it("draws the caller's icon in the empty box", () => {
    render(
      <CardMedia
        kind="missing"
        reason="No picture"
        icon={<svg role="img" aria-label="Lucide image" />}
      />
    )

    expect(screen.getByRole("img", { name: "Lucide image" })).toBeTruthy()
  })
})

describe("CardMedia generated", () => {
  let reducedMotion = false
  let finePointer = true

  beforeEach(() => {
    reducedMotion = false
    finePointer = true
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches:
        query === "(pointer: fine) and (prefers-reduced-motion: no-preference)" &&
        finePointer &&
        !reducedMotion,
    }))
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({ x: 0, y: 0, width: 300, height: 100 })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  function cover(seed: string): HTMLElement {
    return renderCover(<CardMedia kind="generated" seed={seed} />)
  }

  function renderCover(ui: React.ReactElement): HTMLElement {
    const { container } = render(ui)
    const media = container.querySelector<HTMLElement>("[data-slot=card-media]")
    if (media === null) throw new Error("CardMedia drew no media")
    return media
  }

  it("draws the seed's cover in the seed's hues, hidden from screen readers", () => {
    const media = cover("usr_1015")
    const art = artCover("usr_1015")

    expect(media.getAttribute("aria-hidden")).toBe("true")
    expect(media.dataset.pattern).toBe(art.pattern)
    expect(media.style.getPropertyValue("--art-hue-1")).toBe(art.style["--art-hue-1"])
  })

  it("leans the hills toward a mouse and back when it leaves", () => {
    const media = cover("usr_1000")

    fireEvent.pointerMove(media, { pointerType: "mouse", clientX: 300, clientY: 50 })
    expect(media.style.getPropertyValue("--card-cover-x")).toBe("1")

    fireEvent.pointerLeave(media)
    expect(media.style.getPropertyValue("--card-cover-x")).toBe("0")
  })

  it("follows a mouse anywhere on the card, since the card's link covers the cover", () => {
    const media = renderCover(
      <Card>
        <CardSubject>
          <CardMedia kind="generated" seed="usr_1000" />
          <CardName>
            <CardLink href="#usr_1000">Mira Okafor</CardLink>
          </CardName>
        </CardSubject>
      </Card>
    )

    fireEvent.pointerMove(screen.getByRole("link"), {
      pointerType: "mouse",
      clientX: 0,
      clientY: 50,
    })

    expect(media.style.getPropertyValue("--card-cover-x")).toBe("-1")
  })

  it("grows the dots near a mouse and shrinks them when it leaves", () => {
    const media = cover("usr_1003")
    const circle = media.querySelector("circle")
    const cx = Number(circle?.getAttribute("cx"))
    const cy = Number(circle?.getAttribute("cy"))

    fireEvent.pointerMove(media, { pointerType: "mouse", clientX: cx, clientY: cy })
    expect(Number(circle?.style.scale)).toBeGreaterThan(1)

    fireEvent.pointerLeave(media)
    expect(circle?.style.scale).toBe("")
  })

  it("marks the cover active for a mouse and clears it when the mouse leaves", () => {
    const media = cover("usr_1005")

    fireEvent.pointerMove(media, { pointerType: "mouse", clientX: 150, clientY: 50 })
    expect(media.hasAttribute("data-active")).toBe(true)

    fireEvent.pointerLeave(media)
    expect(media.hasAttribute("data-active")).toBe(false)
  })

  it("leaves the cover inactive for a tap, so a touch screen starts no animation", () => {
    const media = cover("usr_1005")

    fireEvent.pointerMove(media, { pointerType: "touch", clientX: 150, clientY: 50 })

    expect(media.hasAttribute("data-active")).toBe(false)
  })

  it.each([
    ["a touch", "touch", false, true],
    ["reduced motion", "mouse", true, true],
    ["a pen on a device whose primary pointer is coarse", "pen", false, false],
  ])("stays still under %s", (_, pointerType, reduce, fine) => {
    reducedMotion = reduce
    finePointer = fine
    const media = cover("usr_1000")

    fireEvent.pointerMove(media, { pointerType, clientX: 300, clientY: 50 })

    expect(media.style.getPropertyValue("--card-cover-x")).toBe("")
  })
})

describe("CardFact", () => {
  it("pairs each fact's name with its value", () => {
    render(
      <CardFacts layout="labelled">
        <CardFact label="Workspace">Billing</CardFact>
      </CardFacts>
    )

    expect(screen.getByRole("term").textContent).toBe("Workspace")
    expect(screen.getByRole("definition").textContent).toBe("Billing")
  })
})

describe("CardDescription", () => {
  it("opens its more content in place after more is pressed, and closes it on less", async () => {
    render(<CardDescription more="Rotates the audit logs.">Security</CardDescription>)

    const more = screen.getByRole("button", { name: "more" })
    expect(more.getAttribute("aria-expanded")).toBe("false")

    await userEvent.click(more)

    expect(screen.getByText("Rotates the audit logs.")).toBeTruthy()
    const less = screen.getByRole("button", { name: "less" })
    expect(less.getAttribute("aria-expanded")).toBe("true")

    await userEvent.click(less)

    expect(screen.getByRole("button", { name: "more" }).getAttribute("aria-expanded")).toBe("false")
  })

  it("describes more by the card's name, so each card's button says which record it opens", () => {
    render(
      <Card>
        <CardSubject>
          <CardName>Quarterly access review</CardName>
          <CardDescription more="Rotates the audit logs.">Security</CardDescription>
        </CardSubject>
      </Card>
    )

    expect(
      screen.getByRole("button", { name: "more", description: "Quarterly access review" })
    ).toBeTruthy()
  })

  it("keeps the name as more's description when the caller gives the name an id", () => {
    const titleId = "rec-104-title"
    render(
      <Card>
        <CardSubject>
          <CardName id={titleId}>Quarterly access review</CardName>
          <CardDescription more="Rotates the audit logs.">Security</CardDescription>
        </CardSubject>
      </Card>
    )

    expect(
      screen.getByRole("button", { name: "more", description: "Quarterly access review" })
    ).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Quarterly access review" }).id).toBe(titleId)
  })

  it("draws no button when more is an empty string", () => {
    render(<CardDescription more="">Security</CardDescription>)

    expect(screen.queryByRole("button")).toBeNull()
  })

  it("draws no button without more content", () => {
    render(<CardDescription>Security</CardDescription>)

    expect(screen.queryByRole("button")).toBeNull()
  })

  it("refuses more content inside a hover card", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() =>
      render(
        <CardHoverOnly>
          <CardDescription more="Rotates the audit logs.">Security</CardDescription>
        </CardHoverOnly>
      )
    ).toThrow(/hover card/)
  })
})

describe("CardFooter", () => {
  it("draws its line", () => {
    render(
      <Card>
        <CardFooter>Updated 2 hours ago</CardFooter>
      </Card>
    )

    expect(screen.getByText("Updated 2 hours ago")).toBeTruthy()
  })

  it("refuses an action, which belongs in CardAside", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() =>
      render(
        <Card>
          <CardFooter>
            <a href="#people/dana-nguyen">Open profile</a>
          </CardFooter>
        </Card>
      )
    ).toThrow("CardFooter cannot hold an action")
  })
})

describe("CardFacts as bullets", () => {
  it("draws the value and names the property for screen readers", () => {
    render(
      <Card>
        <CardFacts layout="bullets">
          <CardFact label="Open records">4 open records</CardFact>
        </CardFacts>
      </Card>
    )

    expect(screen.getByRole("term").textContent).toBe("Open records")
    expect(screen.getByRole("definition").textContent).toBe("4 open records")
  })
})
