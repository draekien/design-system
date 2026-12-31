import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import {
  avatarShapes,
  avatarSizes,
  avatarSpecification,
  avatarStates,
} from "./avatar.specifications.tsx"
import { Person, Watchers } from "./avatar-parts.specifications.tsx"

const source = registrySource("components/avatar.tsx")

function classesOf(element: Element | null): ReadonlyArray<string> {
  return element?.className.split(" ") ?? []
}

describe("avatar specifications", () => {
  it("lists only classes the registry source holds", () => {
    expect(missingClasses(sourcedClasses(avatarSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    for (const { from } of avatarStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the shapes and sizes the component takes", () => {
    expect(source).toContain(`shape?: ${avatarShapes.map(({ shape }) => `"${shape}"`).join(" | ")}`)
    expect(source).toContain(`size?: ${avatarSizes.map(({ size }) => `"${size}"`).join(" | ")}`)
  })

  it("puts the container and initials classes on the rendered avatar", () => {
    const { container } = render(<Person initials="MO" />)

    expect(classesOf(container.querySelector("[data-slot=avatar]"))).toEqual(
      expect.arrayContaining([
        "bg-muted",
        "text-micro",
        "font-medium",
        "uppercase",
        "text-muted-foreground",
        "rounded-full",
        "[--avatar-size:--spacing(5)]",
      ])
    )
  })

  it("puts the team radius and the lg size on the rendered avatar", () => {
    const { container } = render(<Person initials="ST" shape="square" size="lg" />)

    expect(classesOf(container.querySelector("[data-slot=avatar]"))).toEqual(
      expect.arrayContaining(["rounded-sm", "[--avatar-size:--spacing(6)]"])
    )
  })

  it("puts the ring, spread and trigger classes on the rendered group", () => {
    const { container } = render(<Watchers count={3} render={<button type="button" />} />)

    expect(classesOf(container.querySelector("button"))).toEqual(
      expect.arrayContaining([
        "*:data-[slot=avatar]:ring-2",
        "min-h-6",
        "[&:is(button,a)]:pointer-coarse:min-h-11",
      ])
    )
  })

  it("lists the overlap token in the Tokens section", () => {
    expect(Object.keys(tokensOf("avatar") ?? {})).toEqual(["overlap"])
  })
})
