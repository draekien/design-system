import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { SeedControls } from "./seed-controls.tsx"

describe("SeedControls", () => {
  it("presses ember for the site theme, with no separate site option", () => {
    render(
      <SeedControls
        accent={{ kind: "preset", name: "ember" }}
        mood="neutral"
        harmony="monochrome"
        onHarmonyChange={() => undefined}
        onAccentChange={() => undefined}
        onMoodChange={() => undefined}
      />
    )

    expect(screen.getByRole("button", { name: "ember", pressed: true })).toBeDefined()
    expect(screen.queryByRole("button", { name: "This site" })).toBeNull()
  })

  it("picks presets by name", async () => {
    const onAccentChange = vi.fn()
    render(
      <SeedControls
        accent={{ kind: "preset", name: "ocean" }}
        mood="neutral"
        harmony="monochrome"
        onHarmonyChange={() => undefined}
        onAccentChange={onAccentChange}
        onMoodChange={() => undefined}
      />
    )

    await userEvent.click(screen.getByRole("button", { name: "ember" }))
    await userEvent.click(screen.getByRole("button", { name: "nord" }))

    expect(onAccentChange.mock.calls).toEqual([
      [{ kind: "preset", name: "ember" }],
      [{ kind: "preset", name: "nord" }],
    ])
  })

  it("picks a mood", async () => {
    const onMoodChange = vi.fn()
    render(
      <SeedControls
        accent={{ kind: "preset", name: "ember" }}
        mood="neutral"
        harmony="monochrome"
        onHarmonyChange={() => undefined}
        onAccentChange={() => undefined}
        onMoodChange={onMoodChange}
      />
    )

    await userEvent.click(screen.getByRole("button", { name: "Vivid" }))

    expect(onMoodChange).toHaveBeenCalledWith("vivid")
  })

  it("picks a harmony", async () => {
    const onHarmonyChange = vi.fn()
    render(
      <SeedControls
        accent={{ kind: "preset", name: "ember" }}
        mood="neutral"
        harmony="monochrome"
        onAccentChange={() => undefined}
        onMoodChange={() => undefined}
        onHarmonyChange={onHarmonyChange}
      />
    )

    await userEvent.click(screen.getByRole("button", { name: "Next hue" }))

    expect(onHarmonyChange).toHaveBeenCalledWith("analogous-next")
  })
})
