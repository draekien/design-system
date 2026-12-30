import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { bulletSpecification, bulletStates } from "./bullet.specifications.tsx"

function classesOf(container: HTMLElement, selector: string): ReadonlyArray<string> {
  return container.querySelector(selector)?.className.split(" ") ?? []
}

describe("bullet specifications", () => {
  it("lists only classes the registry source holds", () => {
    const source = registrySource("components/bullet.tsx", "components/avatar.tsx")

    expect(missingClasses(sourcedClasses(bulletSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    const source = registrySource("components/bullet.tsx", "components/list.tsx")
    for (const { from } of bulletStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the sizes the component takes", () => {
    const size = /size\?: ([^\n]+)/.exec(registrySource("components/bullet.tsx"))?.[1]

    expect(size).toBe('"default" | "lg"')
    expect(bulletSpecification.variants?.[0].rows.map(({ name }) => name)).toEqual([
      'size="default"',
      'size="lg"',
    ])
  })

  it("puts each anatomy class on the rendered part", () => {
    const { container } = render(
      <Bullet>
        <BulletMedia>
          <svg />
        </BulletMedia>
        <BulletLabel>High</BulletLabel>
      </Bullet>
    )
    const parts: Readonly<Record<string, ReadonlyArray<string>>> = {
      Container: classesOf(container, "[data-size]"),
      Media: classesOf(container, "[data-slot=bullet-media]"),
      Label: classesOf(container, "[data-slot=bullet-label]"),
    }

    for (const { name, details } of bulletSpecification.anatomy?.parts ?? []) {
      for (const { from } of details) {
        for (const className of from?.split(" ") ?? []) {
          expect(parts[name]).toContain(className)
        }
      }
    }
  })
})
