import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { entitySpecification, entityStates } from "./entity.specifications.tsx"

function classesOf(container: HTMLElement, slot: string): ReadonlyArray<string> {
  return container.querySelector(`[data-slot=${slot}]`)?.className.split(" ") ?? []
}

function drawn() {
  return render(
    <Entity>
      <EntityMedia>PS</EntityMedia>
      <EntityName>Priya Shah</EntityName>
      <EntityDescription>Finance</EntityDescription>
    </Entity>
  ).container
}

describe("entity specifications", () => {
  it("lists only classes the registry source holds", () => {
    const source = registrySource(
      "components/entity.tsx",
      "components/inline-item.tsx",
      "components/avatar.tsx"
    )

    expect(missingClasses(sourcedClasses(entitySpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    const source = registrySource(
      "components/entity.tsx",
      "components/inline-item.tsx",
      "components/list.tsx"
    )
    for (const { from } of entityStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the shapes and sizes the media takes", () => {
    const source = registrySource("components/avatar.tsx")

    expect(/shape\?: ([^\n]+)/.exec(source)?.[1]).toBe('"circle" | "square"')
    expect(/size\?: ([^\n]+)/.exec(source)?.[1]).toBe('"default" | "lg"')
  })

  it("puts each anatomy class on the rendered part", () => {
    const container = drawn()
    const parts: Readonly<Record<string, ReadonlyArray<string>>> = {
      Container: classesOf(container, "entity"),
      Media: classesOf(container, "avatar"),
      Name: classesOf(container, "entity-name"),
      Description: classesOf(container, "entity-description"),
    }

    for (const { name, details } of entitySpecification.anatomy?.parts ?? []) {
      for (const { from } of details) {
        for (const className of from?.split(" ") ?? []) {
          expect(parts[name]).toContain(className)
        }
      }
    }
  })
})
