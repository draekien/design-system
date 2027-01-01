import { readFileSync } from "node:fs"
import { join } from "node:path"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  Button,
  ButtonAddon,
  ButtonLabel,
  ButtonLink,
  ButtonMedia,
  buttonClass,
} from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

const theme = readFileSync(join(import.meta.dirname, "../styles/theme.gen.css"), "utf8")

function spacingPx(name: string): number {
  return Number(new RegExp(`--spacing-${name}: ([\\d.]+)rem`).exec(theme)?.[1]) * 16
}

function coarseHitHeight(): number {
  const classes = buttonClass({ size: "sm" }).split(" ")
  const height = Number(/^h-(\d+)$/m.exec(classes.join("\n"))?.[1]) * 4
  const border = classes.includes("border") ? 1 : 0
  const outset =
    classes.includes("pointer-coarse:after:absolute") &&
    classes.includes("pointer-coarse:after:-inset-hit-outset")
      ? spacingPx("hit-outset")
      : 0
  const margin = classes.includes("pointer-coarse:after:-m-px") ? 1 : 0
  return height + 2 * (outset + margin - border)
}

describe("Button", () => {
  it("gives a sm button a full touch hit area", () => {
    expect(coarseHitHeight()).toBeGreaterThanOrEqual(spacingPx("hit-coarse"))
  })

  it.each([
    [undefined, "h-8"],
    ["lg", "h-10"],
  ] as const)("draws a hero button of size %s at %s", (size, height) => {
    expect(buttonClass({ variant: "hero", size }).split(" ")).toContain(height)
  })

  it("stays a button to its styles when a tooltip names it", () => {
    render(
      <Tooltip>
        <TooltipTrigger render={<Button aria-label="More actions" />} />
        <TooltipContent>More actions</TooltipContent>
      </Tooltip>
    )

    const button = screen.getByRole("button", { name: "More actions" })

    expect(button.matches('[data-slot="button"]')).toBe(true)
  })

  it("keeps a link styled as a button when a tooltip names it", () => {
    render(
      <Tooltip>
        <TooltipTrigger render={<ButtonLink aria-label="View records" href="#records" />} />
        <TooltipContent>View records</TooltipContent>
      </Tooltip>
    )

    const link = screen.getByRole("link", { name: "View records" })

    expect(link.matches('[data-slot="button"]')).toBe(true)
  })

  it("runs its action when pressed", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Send reminder</Button>)

    await userEvent.click(screen.getByRole("button", { name: "Send reminder" }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it("runs nothing when the pointer is pressed on it and released off it", async () => {
    const onClick = vi.fn()
    render(
      <div>
        <Button onClick={onClick}>Export</Button>
        <p>Outside</p>
      </div>
    )
    const user = userEvent.setup()

    await user.pointer([
      { keys: "[MouseLeft>]", target: screen.getByRole("button", { name: "Export" }) },
      { target: screen.getByText("Outside") },
      { keys: "[/MouseLeft]", target: screen.getByText("Outside") },
    ])

    expect(onClick).not.toHaveBeenCalled()
  })

  it("stays focusable and busy while loading, keeps its name and ignores presses", async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Send reminder
      </Button>
    )

    await userEvent.tab()
    const button = screen.getByRole("button", { name: "Send reminder" })
    await userEvent.click(button)
    await userEvent.keyboard("{Enter}")

    expect(document.activeElement).toBe(button)
    expect(button.getAttribute("aria-busy")).toBe("true")
    expect(button.getAttribute("aria-disabled")).toBe("true")
    expect(onClick).not.toHaveBeenCalled()
  })

  it("keeps a ref in its label on the visible label while loading and after", () => {
    const labelRef = React.createRef<HTMLSpanElement>()
    const label = (loading: boolean) => (
      <Button loading={loading}>
        <span ref={labelRef}>Save review</span>
      </Button>
    )
    const { rerender } = render(label(false))

    rerender(label(true))
    expect(labelRef.current?.closest("[aria-hidden]")).toBeNull()

    rerender(label(false))
    expect(labelRef.current).toBe(screen.getByText("Save review"))
  })

  it("mounts each component in its label once when loading starts", () => {
    const onMount = vi.fn()
    function Tally(): React.ReactElement {
      React.useEffect(onMount, [])
      return <span>Save review</span>
    }
    const label = (loading: boolean) => (
      <Button loading={loading}>
        <Tally />
      </Button>
    )
    const { rerender } = render(label(false))

    rerender(label(true))

    expect(onMount).toHaveBeenCalledOnce()
  })

  it("draws one copy of its label while loading, beside a bar hidden from screen readers", () => {
    render(<Button loading>Send reminder</Button>)

    const bar = screen.getByRole("button").querySelector("[data-slot=button-progress]")

    expect(screen.getAllByText("Send reminder")).toHaveLength(1)
    expect(bar?.getAttribute("aria-hidden")).toBe("true")
  })

  it("draws an inline button's line as a bottom border, under its whole content", () => {
    render(<Button variant="inline">Retry lines</Button>)

    const classes = screen.getByRole("button").className.split(" ")
    expect(classes).toContain("border-b")
    expect(classes).toContain("rounded-none")
    expect(classes).not.toContain("rounded-sm")
    expect(classes).not.toContain("underline")
  })

  it("gives a short inline button a touch area as wide as it is tall", () => {
    render(<Button variant="inline">Undo</Button>)

    expect(screen.getByRole("button").classList).toContain("pointer-coarse:after:min-w-hit-coarse")
  })

  it("keeps the data-slot of a trigger that is not a tooltip", () => {
    render(<Button {...{ "data-slot": "preview-card-trigger" }}>Priya Shah</Button>)

    expect(screen.getByRole("button").dataset.slot).toBe("preview-card-trigger")
  })

  it("hides an inline button's bottom border while loading, so the bar is its only line", () => {
    render(
      <Button variant="inline" loading>
        Retry lines
      </Button>
    )

    expect(screen.getByRole("button").className).toContain("data-loading:border-transparent")
  })

  it("drops the loading bar to the bottom edge at a 24px size", () => {
    render(<Button size="sm" loading aria-label="Retry" />)

    expect(screen.getByRole("button").className).toContain("[--button-progress-bottom:1px]")
  })

  it("draws the bar only while loading", () => {
    render(<Button>Send reminder</Button>)

    expect(screen.getByRole("button").querySelector("[data-slot=button-progress]")).toBeNull()
  })

  it("is skipped by Tab while disabled", async () => {
    render(
      <>
        <Button disabled>Export</Button>
        <Button>Clear</Button>
      </>
    )

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Clear" }))
  })

  it("names an icon-only button from its aria-label", () => {
    render(
      <Button aria-label="More actions">
        <ButtonMedia>
          <svg aria-hidden="true" />
        </ButtonMedia>
      </Button>
    )

    expect(screen.getByRole("button", { name: "More actions" })).toBeDefined()
  })
})

const hold = {
  kind: "hold",
  verb: "send",
  question: "Send 2 reminders?",
  isAsking: false,
  isHinting: false,
} as const

describe("Button while it checks intent", () => {
  const press = { kind: "press", verb: "send", question: "Send 2 reminders?" } as const
  const reminderAddon = (
    <ButtonAddon>
      <Figure value={2} />
      <span className="sr-only">reminders</span>
    </ButtonAddon>
  )

  it.each([
    ["filled primary", { color: "primary" }, true, true],
    ["filled secondary", { color: "secondary" }, true, true],
    ["outline", { variant: "outline" }, true, false],
    ["filled destructive", { color: "destructive" }, true, false],
    ["ghost", { variant: "ghost" }, false, false],
    ["ghost destructive", { variant: "ghost", color: "destructive" }, false, false],
  ] as const)("lights an asking %s button by the look it draws", (_name, look, edged, sheen) => {
    render(
      <Button {...look} confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>
    )
    const classes = screen.getByRole("button").className

    expect(classes.split(" ").includes("button-lit-edge")).toBe(edged)
    expect(classes.includes("from-lit-sheen")).toBe(sheen)
  })

  it("keeps a ghost button ghost while it asks", () => {
    render(
      <Button variant="ghost" confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>
    )

    expect(screen.getByRole("button").classList).not.toContain("bg-primary")
  })

  it("tints a ghost button while its action runs", () => {
    render(
      <Button variant="ghost" loading>
        Send reminder
      </Button>
    )

    expect(screen.getByRole("button").classList).toContain("data-loading:bg-state-active")
  })

  it.each([
    [
      "secondary",
      <Button key="secondary" color="secondary" confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>,
    ],
    [
      "outline",
      <Button key="outline" variant="outline" confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>,
    ],
    [
      "inline",
      <Button key="inline" variant="inline" confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>,
    ],
  ])("keeps the %s look while a button asks", (_, button) => {
    render(button)

    expect(screen.getByRole("button").classList).not.toContain("bg-primary")
  })

  it("keeps its addon beside Confirm and the verb", () => {
    render(
      <Button variant="ghost" confirmation={{ ...press, isAsking: true }}>
        Send reminder
        {reminderAddon}
      </Button>
    )

    expect(screen.getByRole("button", { name: /^Confirm send 2 ?reminders$/ })).toBeDefined()
  })

  it("keeps its addon beside Hold to and the verb", () => {
    render(
      <Button variant="ghost" confirmation={{ ...hold, isHolding: true }}>
        Send reminder
        {reminderAddon}
      </Button>
    )

    expect(screen.getByRole("button", { name: /^Hold to send 2 ?reminders$/ })).toBeDefined()
  })

  it("keeps a leading addon before the held label", () => {
    render(
      <Button color="secondary" confirmation={{ ...hold, isHolding: true }}>
        <ButtonAddon align="inline-start">
          <kbd>S</kbd>
        </ButtonAddon>
        Send reminder
      </Button>
    )

    expect(screen.getByRole("button", { name: "S Hold to send" })).toBeDefined()
  })
})

describe("ButtonLink", () => {
  it("is a link to its href, not a button", () => {
    render(<ButtonLink href="/invoices">View all invoices</ButtonLink>)

    expect(screen.getByRole("link", { name: "View all invoices" }).getAttribute("href")).toBe(
      "/invoices"
    )
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("renders the link it is given, keeping its own label and both click handlers", async () => {
    const onLink = vi.fn()
    const onRender = vi.fn()
    render(
      <ButtonLink
        variant="hero"
        onClick={onLink}
        render={<a href="/invoices" onClick={onRender} />}
      >
        View all invoices
      </ButtonLink>
    )

    await userEvent.click(screen.getByRole("link", { name: "View all invoices" }))

    expect(onLink).toHaveBeenCalledOnce()
    expect(onRender).toHaveBeenCalledOnce()
  })
})

describe("ButtonMedia and ButtonLabel", () => {
  it("names a button from its label alone", () => {
    render(
      <Button>
        <ButtonMedia>
          <svg aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel>Export</ButtonLabel>
      </Button>
    )

    expect(screen.getByRole("button", { name: "Export" })).toBeDefined()
  })

  it("reads Confirm and the verb in place of the parts while asking", () => {
    render(
      <Button confirmation={{ kind: "press", verb: "void", question: "Void?", isAsking: true }}>
        <ButtonMedia>
          <svg aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel>Void invoice</ButtonLabel>
      </Button>
    )

    expect(screen.getByRole("button", { name: "Confirm void" })).toBeDefined()
  })
})

describe("ButtonAddon", () => {
  it("reads a figure in its long form after the label", () => {
    render(
      <Button variant="outline">
        Star on GitHub
        <ButtonAddon>
          <svg aria-hidden="true" />
          <Figure value={128400} />
        </ButtonAddon>
      </Button>
    )

    expect(screen.getByRole("button", { name: "Star on GitHub 128,400" })).toBeDefined()
  })

  it("reads content placed before the label before the label", () => {
    render(
      <Button color="secondary">
        <ButtonAddon align="inline-start">
          <kbd>N</kbd>
        </ButtonAddon>
        New invoice
      </Button>
    )

    expect(screen.getByRole("button", { name: "N New invoice" })).toBeDefined()
  })
})

describe("press feedback", () => {
  function measure(element: HTMLElement): void {
    Object.defineProperties(element, {
      offsetWidth: { value: 100, configurable: true },
      offsetHeight: { value: 40, configurable: true },
    })
    element.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40)
  }

  function pressAt(element: HTMLElement, clientX: number, clientY: number): void {
    fireEvent.pointerDown(element, { button: 0, clientX, clientY })
  }

  function depth(element: HTMLElement): ReadonlyArray<number> {
    return ["x", "y"].map((axis) => Number(element.style.getPropertyValue(`--press-${axis}`)))
  }

  function disk(element: HTMLElement): HTMLElement | null {
    return element.querySelector("[data-slot=press-disk]")
  }

  function renderButton(props: React.ComponentProps<typeof Button> = {}): HTMLElement {
    render(<Button {...props}>Save</Button>)
    const button = screen.getByRole("button")
    measure(button)
    return button
  }

  it("deepens the shadow towards the pointer, more the nearer the edge", () => {
    const button = renderButton()

    pressAt(button, 100, 20)
    const edge = depth(button)[0] ?? 0
    fireEvent.pointerUp(button)
    pressAt(button, 80, 20)
    const nearer = depth(button)[0] ?? 0

    expect(edge).toBeCloseTo(1)
    expect(nearer).toBeGreaterThan(0)
    expect(nearer).toBeLessThan(edge)
  })

  it("deepens no edge for a press in the middle or with a key", () => {
    const button = renderButton()

    pressAt(button, 60, 22)
    expect(depth(button)).toEqual([0, 0])
    fireEvent.pointerUp(button)

    fireEvent.keyDown(button, { key: "Enter" })
    expect(button.hasAttribute("data-pressing")).toBe(true)
    expect(depth(button)).toEqual([0, 0])
  })

  it("grows a disk from the point pressed and ends the press on release", () => {
    const button = renderButton()

    pressAt(button, 10, 20)

    expect(disk(button)?.style.left).toBe("10px")
    fireEvent.pointerUp(button)
    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("ends the press when the pointer leaves", () => {
    const button = renderButton()

    pressAt(button, 10, 20)
    fireEvent.pointerLeave(button)

    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("draws no disk on a hold button", () => {
    const button = renderButton({ confirmation: { ...hold, isHolding: false } })

    pressAt(button, 10, 20)

    expect(button.hasAttribute("data-pressing")).toBe(true)
    expect(disk(button)).toBeNull()
  })

  it.each([
    ["an inline", { variant: "inline" }],
    ["a disabled", { disabled: true }],
    ["a loading", { loading: true }],
  ] as const)("gives %s button no press effect", (_name, props) => {
    const button = renderButton(props)

    pressAt(button, 10, 20)

    expect(button.hasAttribute("data-pressing")).toBe(false)
    expect(disk(button)).toBeNull()
  })

  it("still runs the caller's press handlers", () => {
    const onPointerDown = vi.fn()
    const button = renderButton({ onPointerDown })

    pressAt(button, 10, 20)

    expect(onPointerDown).toHaveBeenCalledOnce()
    expect(button.hasAttribute("data-pressing")).toBe(true)
  })

  it("gives a link that looks like a button the same press", () => {
    render(<ButtonLink href="/invoices">Invoices</ButtonLink>)
    const link = screen.getByRole("link")
    measure(link)

    pressAt(link, 10, 20)

    expect(link.hasAttribute("data-pressing")).toBe(true)
    expect(disk(link)).not.toBeNull()
  })

  it("ends a key press released after the button became disabled", () => {
    const { rerender } = render(<Button>Save</Button>)
    const button = screen.getByRole("button")
    measure(button)

    fireEvent.keyDown(button, { key: "Enter" })
    rerender(<Button loading>Save</Button>)
    fireEvent.keyUp(button, { key: "Enter" })

    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("presses again when a held pointer comes back", () => {
    const button = renderButton()

    pressAt(button, 10, 20)
    fireEvent.pointerLeave(button)
    fireEvent.pointerEnter(button, { buttons: 1, clientX: 90, clientY: 20 })

    expect(button.hasAttribute("data-pressing")).toBe(true)
  })

  it("does not press for a pointer held from somewhere else or already released", () => {
    const button = renderButton()

    fireEvent.pointerEnter(button, { buttons: 1, clientX: 90, clientY: 20 })
    expect(button.hasAttribute("data-pressing")).toBe(false)

    pressAt(button, 10, 20)
    fireEvent.pointerLeave(button)
    fireEvent.pointerUp(document.body)
    fireEvent.pointerEnter(button, { buttons: 1, clientX: 90, clientY: 20 })
    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it.each(["animationcancel", "transitioncancel"])("removes the disk on %s", (type) => {
    const button = renderButton()

    pressAt(button, 10, 20)
    fireEvent(disk(button) ?? button, new Event(type))

    expect(disk(button)).toBeNull()
  })

  it("does not press a hold button again when the pointer comes back", () => {
    const button = renderButton({ confirmation: { ...hold, isHolding: false } })

    pressAt(button, 10, 20)
    fireEvent.pointerLeave(button)
    fireEvent.pointerEnter(button, { buttons: 1, clientX: 90, clientY: 20 })

    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("does not press again for a pointer that was cancelled", () => {
    const button = renderButton()

    pressAt(button, 10, 20)
    fireEvent.pointerCancel(button)
    fireEvent.pointerEnter(button, { buttons: 1, clientX: 90, clientY: 20 })

    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("removes both release listeners once the pointer is up", () => {
    const listen = vi.spyOn(document, "addEventListener")
    const button = renderButton()

    pressAt(button, 10, 20)
    fireEvent.pointerUp(button)
    const releases = listen.mock.calls.filter(([type]) =>
      ["pointerup", "pointercancel"].includes(type)
    )
    listen.mockRestore()

    expect(releases).toHaveLength(2)
    for (const [, , options] of releases) {
      expect(options).toMatchObject({ signal: { aborted: true } })
    }
  })

  it("ends a pointer press released after the button became disabled", () => {
    const { rerender } = render(<Button>Save</Button>)
    const button = screen.getByRole("button")
    measure(button)

    pressAt(button, 10, 20)
    rerender(<Button disabled>Save</Button>)
    fireEvent.pointerUp(document.body)

    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("keeps a key press while another key is released", () => {
    const button = renderButton()

    fireEvent.keyDown(button, { key: " " })
    fireEvent.keyUp(button, { key: "Shift" })
    expect(button.hasAttribute("data-pressing")).toBe(true)

    fireEvent.keyUp(button, { key: " " })
    expect(button.hasAttribute("data-pressing")).toBe(false)
  })

  it("lets go of a touch so that sliding off ends the press", () => {
    const button = renderButton()
    const release = vi.fn()
    Object.assign(button, { hasPointerCapture: () => true, releasePointerCapture: release })

    pressAt(button, 10, 20)

    expect(release).toHaveBeenCalledOnce()
  })

  it("lets go of a touch on an inline button and draws no press on it", () => {
    const button = renderButton({ variant: "inline" })
    const release = vi.fn()
    Object.assign(button, { hasPointerCapture: () => true, releasePointerCapture: release })

    pressAt(button, 10, 20)

    expect(release).toHaveBeenCalledOnce()
    expect(button.hasAttribute("data-press")).toBe(false)
  })

  it("draws no lit surface on an inline button that is asking", () => {
    render(
      <Button variant="inline" confirmation={{ ...hold, kind: "press", isAsking: true }}>
        Send
      </Button>
    )

    expect(screen.getByRole("button").classList.contains("button-lit-edge")).toBe(false)
  })
})
