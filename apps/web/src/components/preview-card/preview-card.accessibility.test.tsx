import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it } from "vitest"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { previewCardAccessibility } from "./preview-card.accessibility.tsx"

function Example({ focusable }: { focusable: boolean }): React.ReactElement {
  return (
    <>
      <PreviewCard>
        <PreviewCardTrigger tabIndex={focusable ? 0 : undefined}>Priya Shah</PreviewCardTrigger>
        <PreviewCardContent>
          <a href="#priya">Profile</a>
        </PreviewCardContent>
      </PreviewCard>
      <button type="button">Next</button>
    </>
  )
}

function card(): HTMLElement | null {
  return screen.queryByRole("link", { name: "Profile" })
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

describe("preview card accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={previewCardAccessibility} />)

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

describe("what the preview card accessibility tab states", () => {
  it("opens after a delay on keyboard focus and closes on Esc, keeping focus", async () => {
    render(<Example focusable />)

    await userEvent.tab()
    await wait(100)
    expect(card()).toBeNull()
    await waitFor(() => expect(card()).not.toBeNull())

    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(card()).toBeNull())
    expect(document.activeElement?.textContent).toBe("Priya Shah")
  })

  it("does not move focus from the trigger into the card on Tab", async () => {
    render(<Example focusable />)

    await userEvent.tab()
    await screen.findByRole("link", { name: "Profile" })
    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next" }))
  })

  it("leaves a default trigger out of the tab order", async () => {
    render(<Example focusable={false} />)

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next" }))
  })

  it("does not open on a tap", async () => {
    render(<Example focusable={false} />)

    await userEvent.pointer({ keys: "[TouchA]", target: screen.getByText("Priya Shah") })
    await wait(450)

    expect(card()).toBeNull()
  })

  it("gives the trigger no role and no link to the card", async () => {
    render(<Example focusable />)

    await userEvent.tab()
    await screen.findByRole("link", { name: "Profile" })
    const trigger = screen.getByText("Priya Shah")

    expect(trigger.getAttribute("role")).toBeNull()
    expect(trigger.getAttribute("aria-describedby")).toBeNull()
  })
})
