import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { inlineItemSpecification, inlineItemStates } from "./inline-item.specifications.tsx"

function classesOf(container: HTMLElement, slot: string): ReadonlyArray<string> {
  return container.querySelector(`[data-slot=${slot}]`)?.className.split(" ") ?? []
}

describe("inline item specifications", () => {
  it("lists only classes the registry source holds", () => {
    const source = registrySource("components/inline-item.tsx", "components/avatar.tsx")

    expect(missingClasses(sourcedClasses(inlineItemSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    const source = registrySource("components/inline-item.tsx", "components/list.tsx")
    for (const { from } of inlineItemStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the sizes the component takes", () => {
    const sizes = /size: \{([\s\S]*?)\n {6}\}/.exec(
      registrySource("components/inline-item.tsx")
    )?.[1]

    expect([...(sizes ?? "").matchAll(/^\s+(\w+):/gm)].map(([, name]) => name)).toEqual([
      "sm",
      "md",
    ])
    expect(inlineItemSpecification.variants?.[0].rows.map(({ name }) => name)).toEqual([
      'size="sm"',
      'size="md"',
      "No size",
    ])
  })

  it("puts each anatomy class on the rendered part", () => {
    const { container } = render(
      <InlineItem>
        <InlineItemMedia>
          <svg />
        </InlineItemMedia>
        <InlineItemLabel>High</InlineItemLabel>
        <InlineItemAddon>since 3 Oct</InlineItemAddon>
      </InlineItem>
    )
    const parts: Readonly<Record<string, ReadonlyArray<string>>> = {
      Container: [...(container.firstElementChild?.classList ?? [])],
      Media: classesOf(container, "inline-item-media"),
      Label: classesOf(container, "inline-item-label"),
      Addon: classesOf(container, "inline-item-addon"),
    }

    for (const { name, details } of inlineItemSpecification.anatomy?.parts ?? []) {
      for (const { from } of details) {
        for (const className of from?.split(" ") ?? []) {
          expect(parts[name]).toContain(className)
        }
      }
    }
  })

  it("lists the state dot's ring token in the Tokens section", () => {
    expect(Object.keys(tokensOf("inline-item") ?? {})).toEqual(["ring"])
  })
})
