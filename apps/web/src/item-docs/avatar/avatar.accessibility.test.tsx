import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { contrastRatio, readThemes } from "@/tokens/contrast.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { registrySource } from "../section-testing.ts"
import { avatarAccessibility } from "./avatar.accessibility.tsx"
import { AvatarGroupPopover } from "./avatar.group-popover.example.tsx"
import { Person, Watchers } from "./avatar-parts.specifications.tsx"

function gradientStops(theme: string): ReadonlyArray<readonly [number, number]> {
  const css = registrySource("styles/seed.gen.css")
  const block = css.slice(css.indexOf(`${theme} {`), css.indexOf("}", css.indexOf(`${theme} {`)))
  return [...block.matchAll(/--art-avatar-\w+: oklch\(([\d.]+) ([\d.]+) var/g)].map(
    ([, lightness, chroma]) => [Number(lightness), Number(chroma)] as const
  )
}

describe("avatar accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={avatarAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the avatar accessibility tab states", () => {
  it.each([
    ["light", "[data-art]"],
    ["dark", ".dark[data-art], .dark [data-art]"],
  ] as const)("draws %s initials at 4.5:1 or more on every hue's gradient", (theme, art) => {
    const themes = readThemes(registrySource("styles/tokens.gen.css"))
    const { foreground } = themes[theme]
    if (foreground === null || foreground === undefined) {
      throw new Error(`The ${theme} theme has no foreground.`)
    }
    const stops = gradientStops(art)
    const ratios = stops.flatMap(([lightness, chroma]) =>
      Array.from({ length: 360 }, (_, hue) => contrastRatio(foreground, [lightness, chroma, hue]))
    )

    expect(stops).toHaveLength(3)
    expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5)
  })

  it("takes no focus on an avatar or a plain group", async () => {
    render(
      <>
        <Person initials="MO" />
        <Watchers count={3} />
      </>
    )

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it.each(["{Enter}", " "])("opens the group's names with %j and closes on Esc", async (key) => {
    render(<AvatarGroupPopover />)

    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "5 watchers" }))
    await userEvent.keyboard(key)
    expect(await screen.findByRole("dialog")).toBeDefined()
    await userEvent.keyboard("{Escape}")

    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("stops the spread animating under reduced motion", () => {
    const { container } = render(<Watchers count={3} />)

    expect(container.firstElementChild?.className).toContain(
      "motion-reduce:*:data-[slot=avatar]:transition-none"
    )
  })
})
