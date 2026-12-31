import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "@/components/tooltip.tsx"

describe("Tooltip", () => {
  it("shows the action and its key on hover", async () => {
    render(
      <Tooltip>
        <TooltipTrigger aria-label="Peek" aria-keyshortcuts="Space" />
        <TooltipContent>
          Peek <TooltipShortcut keys="Space" />
        </TooltipContent>
      </Tooltip>
    )

    await userEvent.hover(screen.getByRole("button", { name: "Peek" }))

    expect(await screen.findByText("Space", { selector: "kbd" })).toBeTruthy()
  })

  it("draws arrow and Escape keys as symbols", async () => {
    render(
      <Tooltip defaultOpen>
        <TooltipTrigger aria-label="Expand" />
        <TooltipContent>
          Expand <TooltipShortcut keys="ArrowRight" /> <TooltipShortcut keys="Control+Escape" />
        </TooltipContent>
      </Tooltip>
    )

    expect(await screen.findByText("Right arrow")).toBeTruthy()
    const esc = screen.getByText("Esc", { selector: "kbd" })
    expect(esc.parentElement?.getAttribute("data-slot")).toBe("kbd-group")
    expect(esc.parentElement?.textContent).toBe("CtrlEsc")
  })

  it("opens on keyboard focus", async () => {
    render(
      <Tooltip>
        <TooltipTrigger aria-label="Send reminder" />
        <TooltipContent>Send reminder</TooltipContent>
      </Tooltip>
    )

    await userEvent.tab()

    expect(await screen.findByText("Send reminder", { selector: "div" })).toBeTruthy()
  })

  it("does not submit the form it sits in", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <Tooltip>
          <TooltipTrigger
            aria-label="Peek"
            // biome-ignore lint/a11y/useButtonType: the test checks that TooltipTrigger adds type="button"
            render={<button />}
          />
          <TooltipContent>Peek</TooltipContent>
        </Tooltip>
      </form>
    )

    await userEvent.click(screen.getByRole("button", { name: "Peek" }))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("disables an element passed through render and keeps its tooltip closed", async () => {
    const onClick = vi.fn()
    render(
      <Tooltip>
        <TooltipTrigger
          aria-label="Send reminder"
          disabled
          onClick={onClick}
          render={<button type="button" />}
        />
        <TooltipContent>Send reminder</TooltipContent>
      </Tooltip>
    )

    const trigger = screen.getByRole("button", { name: "Send reminder" })
    await userEvent.click(trigger)
    await userEvent.hover(trigger)

    expect(trigger).toHaveProperty("disabled", true)
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.queryByText("Send reminder", { selector: "div" })).toBeNull()
  })

  it("disables the element a render function returns", () => {
    render(
      <Tooltip>
        <TooltipTrigger
          aria-label="Send reminder"
          disabled
          render={(props) => <button type="button" {...props} />}
        />
        <TooltipContent>Send reminder</TooltipContent>
      </Tooltip>
    )

    expect(screen.getByRole("button", { name: "Send reminder" })).toHaveProperty("disabled", true)
  })

  it("stays closed while the tooltip is disabled, even when the trigger is enabled", async () => {
    render(
      <Tooltip disabled>
        <TooltipTrigger aria-label="Details" disabled={false} />
        <TooltipContent>Details</TooltipContent>
      </Tooltip>
    )

    await userEvent.hover(screen.getByRole("button", { name: "Details" }))

    expect(screen.queryByText("Details", { selector: "div" })).toBeNull()
  })

  it("draws each alternative key of a shortcut", async () => {
    render(
      <Tooltip defaultOpen>
        <TooltipTrigger aria-label="Select" />
        <TooltipContent shortcut="X Shift+Space">Select</TooltipContent>
      </Tooltip>
    )

    const x = await screen.findByText("X", { selector: "kbd" })
    expect(x.parentElement?.textContent).toBe("X/ShiftSpace")
  })

  it("stays closed while the tooltip is disabled", async () => {
    render(
      <Tooltip disabled>
        <TooltipTrigger aria-label="More actions" />
        <TooltipContent>More actions</TooltipContent>
      </Tooltip>
    )

    await userEvent.hover(screen.getByRole("button", { name: "More actions" }))

    expect(screen.queryByText("More actions", { selector: "div" })).toBeNull()
  })
})
