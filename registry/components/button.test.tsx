import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Button, ButtonAddon } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"

describe("Button", () => {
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
