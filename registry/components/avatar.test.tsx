import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/avatar.tsx"
import { artPalette } from "@/lib/generated-art.ts"

function people(count: number) {
  return Array.from({ length: count }, (_, index) => `P${index}`).map((initials) => (
    <Avatar key={initials}>
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  ))
}

describe("Avatar", () => {
  it("draws a 2px outline on a focused group", () => {
    render(<AvatarGroup label="3 watchers" render={<button type="button" />} />)

    const classes = screen.getByRole("button", { name: "3 watchers" }).className.split(" ")

    expect(classes).toContain("[&:is(button,a)]:focus-visible:outline-2")
    expect(classes.filter((name) => /outline-(hidden|none)/.test(name))).toEqual([])
  })

  it("is hidden from screen readers, so the control around it carries the name", () => {
    render(
      <button type="button">
        <Avatar>
          <AvatarFallback>MO</AvatarFallback>
        </Avatar>
        Mira Okafor
      </button>
    )

    expect(screen.getByRole("button").textContent).toContain("MO")
    expect(screen.getByRole("button", { name: "Mira Okafor" })).toBeTruthy()
  })

  it("draws the seed's palette, the same palette artPalette gives that seed", () => {
    render(
      <Avatar seed="usr_1027">
        <AvatarFallback>MO</AvatarFallback>
      </Avatar>
    )

    const avatar = screen.getByText("MO").parentElement
    const { tier, style } = artPalette("usr_1027")
    expect(avatar?.dataset.tier).toBe(tier)
    expect(avatar?.style.getPropertyValue("--art-hue-1")).toBe(style["--art-hue-1"])
    expect(avatar?.style.getPropertyValue("--art-hue-3")).toBe(style["--art-hue-3"])
  })

  it("keeps the caller's style beside the seed's hues", () => {
    render(
      <Avatar seed="usr_1027" style={{ marginInlineStart: "4px" }}>
        <AvatarFallback>MO</AvatarFallback>
      </Avatar>
    )

    const avatar = screen.getByText("MO").parentElement
    expect(avatar?.style.marginInlineStart).toBe("4px")
    expect(avatar?.style.getPropertyValue("--art-hue-1")).not.toBe("")
  })

  it("passes the caller's style function the state and keeps the seed's hues", () => {
    render(
      <Avatar seed="usr_1027" style={() => ({ marginInlineStart: "4px" })}>
        <AvatarFallback>MO</AvatarFallback>
      </Avatar>
    )

    const avatar = screen.getByText("MO").parentElement
    expect(avatar?.style.marginInlineStart).toBe("4px")
    expect(avatar?.style.getPropertyValue("--art-hue-1")).toBe(
      artPalette("usr_1027").style["--art-hue-1"]
    )
  })

  it("draws the gradient on the avatar itself, so initials passed as text still sit on it", () => {
    render(<Avatar seed="usr_1027">MO</Avatar>)

    const avatar = screen.getByText("MO")
    expect(avatar.dataset.tier).toBe("shiny")
    expect(avatar.className).toContain("data-art:from-art-avatar-start")
  })

  it("ends the shiny band by 25% of the diagonal, so it never crosses the initials", () => {
    render(<Avatar seed="usr_1027">MO</Avatar>)

    const className = screen.getByText("MO").className
    const stops = [/after:from-(\d+)%/, /after:via-(\d+)%/, /after:to-(\d+)%/].map((stop) =>
      Number(className.match(stop)?.[1])
    )
    expect(stops).toEqual([5, 15, 25])
  })

  it("draws no art without a seed", () => {
    render(
      <Avatar>
        <AvatarFallback>MO</AvatarFallback>
      </Avatar>
    )

    expect(screen.getByText("MO").parentElement?.hasAttribute("data-art")).toBe(false)
  })
})

describe("AvatarGroup", () => {
  it("draws three avatars, then +N for the rest", () => {
    render(<AvatarGroup>{people(6)}</AvatarGroup>)

    expect(screen.getByText("P2")).toBeTruthy()
    expect(screen.queryByText("P3")).toBeNull()
    expect(screen.getByText("+3")).toBeTruthy()
  })

  it("draws a fourth avatar instead of +1", () => {
    render(<AvatarGroup>{people(4)}</AvatarGroup>)

    expect(screen.getByText("P3")).toBeTruthy()
    expect(screen.queryByText("+1")).toBeNull()
  })

  it("is named by its label when it renders as a trigger", () => {
    render(
      <AvatarGroup label="6 watchers" render={<button type="button" />}>
        {people(6)}
      </AvatarGroup>
    )

    expect(screen.getByRole("button", { name: "6 watchers" })).toBeTruthy()
  })
})
