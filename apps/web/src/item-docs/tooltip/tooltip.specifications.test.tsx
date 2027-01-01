import { ViewIcon } from "@hugeicons/core-free-icons"
import { render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { tooltipSpecification, tooltipStates } from "./tooltip.specifications.tsx"
import { OpenRichTooltip, OpenTooltip } from "./tooltip-open.specifications.tsx"

const source = registrySource("components/tooltip.tsx") + registrySource("components/kbd.tsx")

function partClasses(slot: string): ReadonlyArray<string> {
  return document.querySelector(`[data-slot=${slot}]`)?.getAttribute("class")?.split(" ") ?? []
}

describe("tooltip specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(tooltipSpecification), source)).toEqual([])
  })

  it("draws both kinds as variants", () => {
    expect(tooltipSpecification.variants?.map(({ rows }) => rows.map(({ name }) => name))).toEqual([
      ["Tooltip", "RichTooltip"],
    ])
  })

  it.each([
    ["tooltip", () => <OpenTooltip label="Peek" icon={ViewIcon} />],
    ["rich-tooltip", () => <OpenRichTooltip title="Due date" description="14 days." />],
  ] as const)("draws an open %s inside its specimen", async (slot, Specimen) => {
    const { container } = render(<Specimen />)

    await waitFor(() =>
      expect(container.querySelector(`[data-slot=${slot}-content]`)).not.toBeNull()
    )
  })

  it("draws the listed classes on a plain tooltip", async () => {
    render(<OpenTooltip label="Peek" icon={ViewIcon} shortcut="Space" />)
    await screen.findByText("Space")

    expect(partClasses("tooltip-content")).toEqual(
      expect.arrayContaining([
        "gap-related",
        "rounded-sm",
        "bg-foreground",
        "px-1.5",
        "py-0.5",
        "text-background",
        "text-xs",
      ])
    )
    expect(partClasses("tooltip-shortcut")).toContain(
      "in-data-[slot=tooltip-content]:text-background/70"
    )
  })

  it("draws the listed classes on a rich tooltip", async () => {
    render(<OpenRichTooltip title="Late fee" description="Added after 7 days." />)
    await screen.findByRole("dialog", { name: "Late fee" })

    expect(partClasses("rich-tooltip-content")).toEqual(
      expect.arrayContaining([
        "w-60",
        "gap-related",
        "rounded-lg",
        "bg-popover",
        "p-3",
        "text-popover-foreground",
        "text-xs",
        "shadow-popover",
        "ring-1",
        "ring-border",
        "ring-inset",
      ])
    )
    expect(partClasses("rich-tooltip-title")).toEqual(
      expect.arrayContaining(["font-medium", "text-sm"])
    )
    expect(partClasses("rich-tooltip-description")).toContain("text-muted-foreground")
  })

  it("lists only state behaviour the source has", () => {
    for (const { from } of tooltipStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })
})
