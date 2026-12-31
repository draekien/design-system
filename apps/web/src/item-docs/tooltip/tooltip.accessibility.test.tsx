import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { tooltipAccessibility } from "./tooltip.accessibility.tsx"

function Plain({ onPress }: { onPress?: () => void }): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger aria-label="Peek" onClick={onPress} />
      <TooltipContent>Peek words</TooltipContent>
    </Tooltip>
  )
}

function Rich({ focusable }: { focusable: boolean }): React.ReactElement {
  const help = useRichTooltip()
  return (
    <RichTooltip {...(focusable ? help.root : {})}>
      <RichTooltipTrigger {...(focusable ? help.trigger : {})} aria-label="About voiding" />
      <RichTooltipContent {...(focusable ? help.content : {})}>
        <RichTooltipTitle>About voiding</RichTooltipTitle>
        <RichTooltipDescription>Only an admin can void.</RichTooltipDescription>
        <a href="#rules">Billing rules</a>
      </RichTooltipContent>
    </RichTooltip>
  )
}

function focusVisible(): void {
  const trigger = screen.getByRole("button")
  const matches = trigger.matches.bind(trigger)
  vi.spyOn(trigger, "matches").mockImplementation((selector) =>
    selector === ":focus-visible" ? document.activeElement === trigger : matches(selector)
  )
}

function words(): HTMLElement | null {
  return screen.queryByText("Peek words")
}

describe("tooltip accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={tooltipAccessibility} />)

    for (const id of [
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ]) {
      expect(document.getElementById(id)).not.toBeNull()
    }
  })
})

describe("what the tooltip accessibility tab states", () => {
  it("opens on keyboard focus without a delay and closes on Esc", async () => {
    render(<Plain />)

    await userEvent.tab()
    expect(words()).not.toBeNull()

    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(words()).toBeNull())
  })

  it("closes on Enter after running the control's action", async () => {
    const onPress = vi.fn()
    render(<Plain onPress={onPress} />)

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")

    expect(onPress).toHaveBeenCalledOnce()
    await waitFor(() => expect(words()).toBeNull())
  })

  it("does not open a plain tooltip on a tap", async () => {
    render(<Plain />)

    await userEvent.pointer({ keys: "[TouchA]", target: screen.getByRole("button") })
    await new Promise((resolve) => setTimeout(resolve, 450))

    expect(words()).toBeNull()
  })

  it("leaves the plain tooltip's words unlinked from its control", async () => {
    render(<Plain />)

    await userEvent.tab()

    expect(screen.getByRole("button").getAttribute("aria-describedby")).toBeNull()
  })

  it("names a rich tooltip by its title and describes it by its description", async () => {
    render(<Rich focusable={false} />)

    await userEvent.click(screen.getByRole("button"))

    const dialog = await screen.findByRole("dialog", { name: "About voiding" })
    const described = document.getElementById(dialog.getAttribute("aria-describedby") ?? "")
    expect(described?.textContent).toBe("Only an admin can void.")
  })

  it("leaves a rich tooltip closed on focus without the hook", async () => {
    render(<Rich focusable={false} />)
    focusVisible()

    await userEvent.tab()

    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("opens a rich tooltip on focus with the hook, keeps it on Enter, then Tabs in", async () => {
    render(<Rich focusable />)
    focusVisible()

    await userEvent.tab()
    await screen.findByRole("dialog")
    await userEvent.keyboard("{Enter}")
    expect(screen.getByRole("dialog")).toBeDefined()

    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Billing rules" }))

    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("opens and closes a rich tooltip on Enter and Space", async () => {
    render(<Rich focusable={false} />)

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    await screen.findByRole("dialog")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await userEvent.keyboard(" ")
    expect(await screen.findByRole("dialog")).toBeDefined()
  })
})
