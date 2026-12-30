import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"

function Help({
  onPress,
  disabled,
}: {
  onPress?: () => void
  disabled?: boolean
}): React.ReactElement {
  const help = useRichTooltip()
  return (
    <>
      <RichTooltip {...help.root}>
        <RichTooltipTrigger
          {...help.trigger}
          aria-label="About voiding"
          disabled={disabled}
          onClick={onPress}
        />
        <RichTooltipContent {...help.content}>
          <RichTooltipTitle>Voiding is off</RichTooltipTitle>
          <RichTooltipDescription>Only a billing admin can void it.</RichTooltipDescription>
          <button type="button">Ask an admin</button>
        </RichTooltipContent>
      </RichTooltip>
      <button type="button">Next control</button>
    </>
  )
}

function Bare(): React.ReactElement {
  const help = useRichTooltip()
  return (
    <>
      <button type="button" {...help.trigger} />
      <div data-slot="rich-tooltip-content">
        <button
          type="button"
          onKeyDown={(event) =>
            help.root.onOpenChange(false, {
              reason: "escape-key",
              event: event.nativeEvent,
              cancel: () => undefined,
            })
          }
        >
          Inside
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          const event = new KeyboardEvent("keydown")
          document.body.dispatchEvent(event)
          help.root.onOpenChange(false, {
            reason: "escape-key",
            event,
            cancel: () => undefined,
          })
        }}
      >
        Escape from the page
      </button>
      <output>{help.root.open ? "open" : "closed"}</output>
    </>
  )
}

const trigger = () => screen.getByRole("button", { name: "About voiding" })
const popup = () => screen.queryByRole("dialog", { name: "Voiding is off" })

async function openByFocus(): Promise<void> {
  await userEvent.tab()
  await screen.findByRole("dialog")
}

function reportFocusVisible(element: HTMLElement): void {
  const matches = element.matches.bind(element)
  vi.spyOn(element, "matches").mockImplementation(
    (selector) => selector === ":focus-visible" || matches(selector)
  )
}

describe("useRichTooltip", () => {
  it("opens on hover, named by its title and described by its text", async () => {
    render(<Help />)

    await userEvent.hover(trigger())

    const dialog = await screen.findByRole("dialog", { name: "Voiding is off" })
    const described = dialog.getAttribute("aria-describedby") ?? ""
    expect(document.getElementById(described)?.textContent).toBe(
      "Only a billing admin can void it."
    )
  })

  it("opens on keyboard focus and keeps focus on the trigger", async () => {
    render(<Help />)

    await userEvent.tab()

    expect(await screen.findByRole("dialog", { name: "Voiding is off" })).toBeTruthy()
    expect(document.activeElement).toBe(trigger())
  })

  it("moves focus to the action with Tab", async () => {
    render(<Help />)
    await openByFocus()

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ask an admin" }))
    expect(popup()).toBeTruthy()
  })

  it("closes when focus moves past it", async () => {
    render(<Help />)
    await openByFocus()

    await userEvent.tab()
    await userEvent.tab()

    await waitFor(() => expect(popup()).toBeNull())
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next control" }))
  })

  it("closes on Escape from the action and returns focus to the trigger", async () => {
    render(<Help />)
    await openByFocus()
    await userEvent.tab()

    await userEvent.keyboard("{Escape}")

    await waitFor(() => expect(popup()).toBeNull())
    expect(document.activeElement).toBe(trigger())
  })

  it("ignores the focus that returns to the trigger after Escape, until the trigger blurs", () => {
    render(<Bare />)
    const [button, inside] = screen.getAllByRole("button")
    if (button === undefined || inside === undefined) {
      throw new Error("Bare renders two buttons")
    }
    vi.spyOn(button, "matches").mockReturnValue(true)
    const state = () => screen.getByRole("status").textContent

    fireEvent.keyDown(inside, { key: "Escape" })
    fireEvent.focus(button)
    expect(state()).toBe("closed")

    fireEvent.blur(button)
    fireEvent.focus(button)
    expect(state()).toBe("open")
  })

  it("reopens on the next keyboard focus after Escape", async () => {
    render(<Help />)
    await openByFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(popup()).toBeNull())

    await userEvent.tab()
    await userEvent.tab({ shift: true })

    expect(await screen.findByRole("dialog")).toBeTruthy()
  })

  it.each(["{Enter}", " "])(
    "stays open when %j is pressed on a focus-opened trigger",
    async (key) => {
      const onPress = vi.fn()
      render(<Help onPress={onPress} />)
      await userEvent.tab()
      await screen.findByRole("dialog")

      await userEvent.keyboard(key)

      expect(onPress).toHaveBeenCalledOnce()
      expect(popup()).toBeTruthy()
    }
  )

  it("stays open when the pointer leaves a trigger that has keyboard focus", async () => {
    render(<Help />)
    await openByFocus()

    await userEvent.hover(trigger())
    await userEvent.unhover(trigger())
    await new Promise((resolve) => setTimeout(resolve, 100))

    expect(popup()).toBeTruthy()
  })

  it("opens on keyboard focus after Escape closed it while another control had focus", async () => {
    render(<Help />)
    act(() => screen.getByRole("button", { name: "Next control" }).focus())
    await userEvent.hover(trigger())
    await screen.findByRole("dialog")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(popup()).toBeNull())
    await userEvent.unhover(trigger())
    reportFocusVisible(trigger())

    await userEvent.tab({ shift: true })

    expect(await screen.findByRole("dialog")).toBeTruthy()
  })

  it("ignores the focus Base UI moves to the trigger when Escape is pressed with none", () => {
    render(<Bare />)
    const [button] = screen.getAllByRole("button")
    if (button === undefined) {
      throw new Error("Bare renders a trigger")
    }
    vi.spyOn(button, "matches").mockReturnValue(true)

    fireEvent.click(screen.getByRole("button", { name: "Escape from the page" }))
    fireEvent.focus(button)

    expect(screen.getByRole("status").textContent).toBe("closed")
  })

  it("moves focus to the action with Tab when hover had already opened it", async () => {
    render(<Help />)
    reportFocusVisible(trigger())
    await userEvent.hover(trigger())
    await screen.findByRole("dialog")
    act(() => trigger().focus())

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ask an admin" }))
  })

  it("runs the trigger's own press handler", async () => {
    const onPress = vi.fn()
    render(<Help onPress={onPress} />)

    await userEvent.click(trigger())

    expect(onPress).toHaveBeenCalledOnce()
    expect(await screen.findByRole("dialog")).toBeTruthy()
  })

  it("stays closed on a disabled trigger", async () => {
    render(<Help disabled />)

    await userEvent.hover(trigger())
    await userEvent.tab()
    await new Promise((resolve) => setTimeout(resolve, 450))

    expect(popup()).toBeNull()
  })
})
