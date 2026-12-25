import { readFileSync } from "node:fs"
import { join } from "node:path"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Button, ButtonAddon, ButtonLink, buttonClass } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"

const theme = readFileSync(join(import.meta.dirname, "../styles/theme.gen.css"), "utf8")

function spacingPx(name: string): number {
  return Number(new RegExp(`--spacing-${name}: ([\\d.]+)rem`).exec(theme)?.[1]) * 16
}

function coarseHitHeight(size: "sm" | "icon-sm"): number {
  const classes = buttonClass({ size }).split(" ")
  const height = Number(/^(?:h|size)-(\d+)$/m.exec(classes.join("\n"))?.[1]) * 4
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
  it.each(["sm", "icon-sm"] as const)("gives a %s button a full touch hit area", (size) => {
    expect(coarseHitHeight(size)).toBeGreaterThanOrEqual(spacingPx("hit-coarse"))
  })

  it("takes no confirmation at an icon size", () => {
    const confirmation = {
      kind: "press",
      verb: "void",
      question: "Void?",
      isAsking: false,
    } as const

    // @ts-expect-error an icon-only button takes neither hook
    render(<Button size="icon" aria-label="Void invoice" confirmation={confirmation} />)

    expect(screen.getByRole("button", { name: "Void invoice" })).toBeTruthy()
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
      <Button size="icon" aria-label="More actions">
        <svg aria-hidden="true" />
      </Button>
    )

    expect(screen.getByRole("button", { name: "More actions" })).toBeDefined()
  })
})

describe("Button while it checks intent", () => {
  const press = { kind: "press", verb: "send", question: "Send 2 reminders?" } as const
  const hold = {
    kind: "hold",
    verb: "send",
    question: "Send 2 reminders?",
    isAsking: false,
    isHinting: false,
  } as const

  const reminderAddon = (
    <ButtonAddon>
      <Figure value={2} />
      <span className="sr-only">reminders</span>
    </ButtonAddon>
  )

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

  it("gives a secondary button the primary look while it asks", () => {
    render(
      <Button variant="secondary" confirmation={{ ...press, isAsking: true }}>
        Send reminder
      </Button>
    )

    expect(screen.getByRole("button").classList).toContain("bg-primary")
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
      <Button variant="secondary" confirmation={{ ...hold, isHolding: true }}>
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
      <Button variant="secondary">
        <ButtonAddon align="inline-start">
          <kbd>N</kbd>
        </ButtonAddon>
        New invoice
      </Button>
    )

    expect(screen.getByRole("button", { name: "N New invoice" })).toBeDefined()
  })
})
